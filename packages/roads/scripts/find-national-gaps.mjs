#!/usr/bin/env node
// @geoalgeria/roads: the OSM ways that close the cuts in the National roads (#688).
//
// fetch-national.mjs takes the ways whose `ref` names an RN number. Where a mapper left
// the ref off a stretch, the road shows a cut though OSM draws it. For each cut this
// script finds the shortest road between the two loose ends in the Geofabrik extract and
// keeps a stretch only when all of these hold:
//   - the whole route is direct: at most DIRECT times the cut, plus DIRECT_SLACK_KM;
//   - its ways are trunk, primary or secondary (at most SECONDARY_KM of secondary, the
//     main street of a town) and carry no ref, or by now carry this road's own number;
//   - it starts at the road itself and ends at the road or at another National road.
// A stretch another National road's ref covers is not added: the map draws it already,
// and the ref does not say two roads share it. A stretch with a point inside a military
// outline stays out and is only counted. Everything else stays open and is reported.
//
// Usage:
//   osmium tags-filter algeria-latest.osm.pbf w/highway -o roads.osm.pbf
//   osmium export roads.osm.pbf -f geojsonseq -x print_record_separator=false \
//     --geometry-types=linestring -a type,id -o roads.geojsonl
//   node scripts/find-national-gaps.mjs --roads roads.geojsonl --osm-base <timestamp>
//   node scripts/fetch-national.mjs --cache

import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { haversine } from "../../schema/index.js";
import { readCapture, writeCapture } from "../../../scripts/lib/source-store.mjs";
import { build, pickTags, readWay, rnNumbers } from "./fetch-national.mjs";
import { militaryRings, vertexInMilitary } from "./military.mjs";

const EXTRACT = "https://download.geofabrik.de/africa/algeria.html";
// Pieces nearer than this read as one line: the two carriageways of one road.
export const JOINED_KM = 0.025;
export const DIRECT = 1.6;
export const DIRECT_SLACK_KM = 0.3;
export const SECONDARY_KM = 10;
// Cost of a kilometre by road class: the main road wins over a slightly shorter side road.
const COST = { motorway: 4, trunk: 1, primary: 1, secondary: 1.15, tertiary: 1.4 };
const MAIN = new Set(["trunk", "primary", "secondary"]);
const roadClass = (way) => way.tags.highway.replace("_link", "");

export const usable = (tags) => roadClass({ tags }) in COST && !["military", "private", "no"].includes(tags.access);

const key = (p) => `${p[0]},${p[1]}`;
const km = (a, b) => haversine(a[1], a[0], b[1], b[0]) / 1000;
const lineKm = (coords) => coords.reduce((sum, p, i) => (i ? sum + km(coords[i - 1], p) : 0), 0);

/** The pieces of one road: ways that share a point or come within JOINED_KM. */
export function pieces(ways) {
  const parent = ways.map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const cell = JOINED_KM / 80;
  const grid = new Map();
  ways.forEach((w, i) => {
    for (const p of w.coords) {
      const k = `${Math.floor(p[0] / cell)},${Math.floor(p[1] / cell)}`;
      (grid.get(k) ?? grid.set(k, []).get(k)).push([p, i]);
    }
  });
  for (const [k, points] of grid) {
    const [cx, cy] = k.split(",").map(Number);
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++)
        for (const [q, j] of grid.get(`${cx + dx},${cy + dy}`) ?? [])
          for (const [p, i] of points) if (find(i) !== find(j) && km(p, q) <= JOINED_KM) parent[find(i)] = find(j);
  }
  const out = new Map();
  ways.forEach((w, i) => (out.get(find(i)) ?? out.set(find(i), []).get(find(i))).push(w));
  return [...out.values()];
}

/** The cuts of a road: the shortest set of links that would join all its pieces. */
export function cuts(parts) {
  const points = parts.flatMap((ways, part) => ways.flatMap((w) => w.coords.map((p) => [p, part])));
  const best = new Map();
  parts.forEach((ways, a) => {
    for (const w of ways)
      for (const end of [w.coords[0], w.coords.at(-1)]) {
        const kx = Math.cos((end[1] * Math.PI) / 180);
        for (const [p, b] of points) {
          if (a === b) continue;
          const d = ((p[0] - end[0]) * kx) ** 2 + (p[1] - end[1]) ** 2;
          const pair = a < b ? a * parts.length + b : b * parts.length + a;
          if (!(best.get(pair)?.d <= d)) best.set(pair, { d, a, b, from: end, to: p });
        }
      }
  });
  const parent = parts.map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) i = parent[i]; return i; };
  return [...best.values()]
    .sort((x, y) => x.d - y.d)
    .filter(({ a, b }) => find(a) !== find(b) && ((parent[find(a)] = find(b)), true))
    .map(({ a, b, from, to }) => ({ a, b, km: km(from, to) }));
}

/** Directed road graph over the points of the ways. */
export function roadGraph(ways) {
  const graph = new Map();
  const add = (from, to, cost, d, way) => (graph.get(from) ?? graph.set(from, []).get(from)).push({ to, cost, d, way });
  for (const way of ways) {
    const cost = COST[roadClass(way)];
    const oneway = way.tags.oneway ?? (way.tags.junction === "roundabout" ? "yes" : "no");
    for (let i = 1; i < way.coords.length; i++) {
      const a = key(way.coords[i - 1]), b = key(way.coords[i]);
      const d = km(way.coords[i - 1], way.coords[i]);
      if (oneway !== "-1") add(a, b, d * cost, d, way);
      if (oneway !== "yes" && oneway !== "1") add(b, a, d * cost, d, way);
    }
  }
  return graph;
}

/**
 * The cheapest route from any point of `from` to any point of `to`: its length and ways in
 * order. Infinitely long when every route passes `maxCost`, null when no road joins the two.
 */
export function route(graph, from, to, maxCost) {
  const heap = [];
  const push = (cost, node) => {
    let i = heap.push([cost, node]) - 1;
    for (let up; i && heap[(up = (i - 1) >> 1)][0] > heap[i][0]; i = up) [heap[i], heap[up]] = [heap[up], heap[i]];
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        let s = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c][0] < heap[s][0]) s = c;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };
  const cost = new Map(), via = new Map(), done = new Set();
  for (const node of from) cost.set(node, 0), push(0, node);
  while (heap.length) {
    const [c, node] = pop();
    if (c > maxCost) return { km: Infinity, ways: [] };
    if (done.has(node)) continue;
    done.add(node);
    if (to.has(node)) {
      const steps = [];
      for (let at = node; via.has(at); at = via.get(at).from) steps.unshift(via.get(at).edge);
      const ways = [];
      for (const s of steps) if (ways.at(-1) !== s.way) ways.push(s.way);
      return { km: steps.reduce((sum, s) => sum + s.d, 0), ways };
    }
    for (const edge of graph.get(node) ?? []) {
      const next = c + edge.cost;
      if (next < (cost.get(edge.to) ?? Infinity)) cost.set(edge.to, next), via.set(edge.to, { from: node, edge }), push(next, edge.to);
    }
  }
  return null;
}

/** What a way on the route says about road `n`: "open" (no ref, or n's own), "shared" (another RN) or "other". */
function kind(way, n) {
  const numbers = rnNumbers(way);
  if (numbers.includes(n)) return "open";
  if (numbers.length) return "shared";
  return !way.tags.ref && MAIN.has(roadClass(way)) ? "open" : "other";
}

/** The stretches of a direct route that belong to road `n`, and what kept the others out. */
export function stretches(ways, n, inMilitary) {
  const runs = [];
  for (const way of ways) {
    const k = kind(way, n);
    if (runs.at(-1)?.kind === k) runs.at(-1).ways.push(way);
    else runs.push({ kind: k, ways: [way] });
  }
  const kept = [], between = [], reasons = new Set();
  runs.forEach((run, i) => {
    if (run.kind !== "open") return reasons.add(run.kind);
    if (run.ways.some(inMilitary)) return reasons.add("military");
    const sides = [runs[i - 1], runs[i + 1]];
    if (sides.some((s) => s?.kind === "other")) return;
    if (sides.every((s) => s)) return between.push(...run.ways), reasons.add("between"); // two other roads: not reached from this one
    if (run.ways.reduce((sum, w) => sum + (roadClass(w) === "secondary" ? lineKm(w.coords) : 0), 0) > SECONDARY_KM) return reasons.add("other");
    kept.push(...run.ways);
  });
  return { kept, between, reasons };
}

/**
 * Close the cuts of every road. `roads` maps an RN number to its ways, `network` is every
 * usable road way. Returns the ways to add with the numbers they close, and the cuts left.
 */
export function closeCuts(roads, network, military = []) {
  const rings = militaryRings(military);
  const inMilitary = (way) => vertexInMilitary(way.coords, rings) != null;
  const graph = roadGraph(network);
  const added = new Map(), open = [];
  let closed = 0, militaryCuts = 0;
  for (const [n, ways] of roads) {
    const parts = pieces(ways);
    if (parts.length < 2) continue;
    const nodes = parts.map((part) => new Set(part.flatMap((w) => w.coords.map(key))));
    const own = new Set(ways.map((w) => w.id));
    for (const cut of cuts(parts)) {
      const limit = cut.km * DIRECT + DIRECT_SLACK_KM;
      const reasons = new Set(), between = [];
      let whole = false;
      for (const [from, to] of [[cut.a, cut.b], [cut.b, cut.a]]) {
        const found = route(graph, nodes[from], nodes[to], limit * Math.max(...Object.values(COST)));
        if (!found) continue;
        if (found.km > limit) { reasons.add("indirect"); continue; }
        const s = stretches(found.ways, n, inMilitary);
        for (const r of s.reasons) reasons.add(r);
        between.push(...s.between);
        if (!s.reasons.size) whole = true;
        for (const way of s.kept) {
          if (own.has(way.id)) continue;
          const entry = added.get(way.id) ?? added.set(way.id, { way, roads: new Set() }).get(way.id);
          entry.roads.add(n);
        }
      }
      if (whole) closed++;
      else if (reasons.has("military")) militaryCuts++;
      else open.push({ number: n, km: Math.round(cut.km * 100) / 100, reason: ["other", "indirect", "between", "shared"].find((r) => reasons.has(r)) ?? "no_road", between });
    }
  }
  // The road on both sides may close the stretch between them as a cut of its own: then the map draws it.
  const left = open.map(({ between, ...cut }) => cut.reason === "between" && between.every((w) => added.has(w.id)) ? { ...cut, reason: "shared" } : cut);
  return {
    ways: [...added.values()].map(({ way, roads }) => ({ id: way.id, tags: way.tags, coords: way.coords, roads: [...roads].sort() })).sort((a, b) => a.id - b.id),
    open: left,
    closed,
    military: militaryCuts,
  };
}

async function main() {
  const option = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null);
  const file = option("--roads"), osmBase = option("--osm-base");
  if (!file || !osmBase) throw new Error("Pass --roads <roads.geojsonl> --osm-base <timestamp of the extract>; the header says how to make the file.");
  const r5 = (v) => Math.round(v * 1e5) / 1e5;
  const network = [];
  for await (const line of createInterface({ input: createReadStream(file) })) {
    const { properties, geometry } = JSON.parse(line);
    if (!usable(properties)) continue;
    const tags = pickTags(properties);
    if (properties.junction) tags.junction = properties.junction;
    network.push({ id: properties["@id"], tags, coords: geometry.coordinates.map(([x, y]) => [r5(x), r5(y)]) });
  }
  const capture = readCapture("roads", "osm-national-roads");
  const military = readCapture("roads", "osm-motorways").military;
  const byId = new Map(capture.ways.map((w) => [w.id, w]));
  const roads = new Map(build(capture, military).records.map((r) => [r.number, r.osm_ways.map((id) => readWay(byId.get(id)))]));
  const found = closeCuts(roads, network, military);
  const ways = found.ways.map(({ coords, ...w }) => ({ ...w, tags: pickTags(w.tags), line: coords.map((p) => p.join(",")).join(" ") }));
  writeCapture("roads", "osm-national-gaps", { osm_base: osmBase, roads_osm_base: capture.osm_base, closed: found.closed, military: found.military, open: found.open, ways }, {
    url: EXTRACT,
    records: ways.length,
    note: "Ways without an RN ref that close a cut in a National road (`roads`: the numbers each one closes), and the cuts left open with the reason. Found by packages/roads/scripts/find-national-gaps.mjs in the Geofabrik Algeria extract; the rules are in its header. Geofabrik keeps only the latest extract, so a new run can choose other ways; the package builds from this capture. Tied to the osm-national-roads pull in `roads_osm_base`: refresh both together.",
  });
  const left = Object.entries(Object.groupBy(found.open, (o) => o.reason)).map(([r, list]) => `${r} ${list.length}`).join(", ");
  console.log(`  ${network.length} road ways; ${found.closed} cuts closed with ${ways.length} ways; left open: ${left}, military ${found.military}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
