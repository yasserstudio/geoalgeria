#!/usr/bin/env node
// @geoalgeria/roads: Algeria's National roads (routes nationales) as lines (#658).
//
// Which numbers ship comes from the committed list scripts/national-roads-2026.json:
// the numbers a secondary list of national routes confirms, plus the numbers the
// décrets since 2002 create. Geometry comes from OpenStreetMap: every highway way
// whose `ref` names an RN number, captured once into
// sources/roads/osm-national-roads.json, plus the ways without a ref that close a cut
// (sources/roads/osm-national-gaps.json, from find-national-gaps.mjs). A number OSM tags that neither the list
// nor a décret has is left out and reported, never shipped.
//
// Décret 26-379 (16 Nov 2026) also takes stretches out of the network by kilometre
// point. OSM geometry has no kilometre points, so those stretches are reported in
// OSM-REPORT, not cut.
//
// The lines are simplified to SIMPLIFY_M metres: the National road network is about
// 30,000 km, and the full OSM geometry is too heavy for a map layer and the package.
//
// Usage:
//   node scripts/fetch-national.mjs --from-json <file>  capture a saved Overpass
//                                                       response (QUERY), then build
//   node scripts/fetch-national.mjs --cache             rebuild from the committed capture

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { toCSV, haversine, round6 } from "../../schema/index.js";
import { writeCapture, readCapture, captureMeta } from "../../../scripts/lib/source-store.mjs";
import { containingWilayaCode } from "../../../scripts/lib/build-utils.mjs";
import { militaryRings, vertexInMilitary, lineInMilitary } from "./military.mjs";
import { packageExtent, readData } from "./fetch.mjs";
import { packageDate } from "./package-date.mjs";

const PKG_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(PKG_DIR, "data");
const LIST = JSON.parse(readFileSync(join(PKG_DIR, "scripts", "national-roads-2026.json"), "utf-8"));
const OVERPASS = "https://overpass-api.de/api/interpreter";
export const QUERY = `[out:json][timeout:600];
area["ISO3166-1"="DZ"][admin_level=2]->.dz;
way(area.dz)["highway"]["ref"~"(^|[;,-]) *(RN|N) ?[0-9]",i];
out tags geom qt;`;

export const SIMPLIFY_M = 50;
const MIN_WILAYA_KM = 0.5;
// A stray piece: ways of a road shorter than STRAY_KM in all, more than STRAY_GAP_KM
// from the rest of the road (#682).
export const STRAY_KM = 2;
export const STRAY_GAP_KM = 50;
// Ways that carry an RN ref but are not the road itself: works, plans, paths beside it.
const NOT_ROAD = new Set(["construction", "proposed", "abandoned", "disused", "razed", "platform", "bus_stop", "services", "rest_area", "footway", "path", "cycleway", "steps", "pedestrian", "bridleway", "corridor", "elevator"]);
const TAGS = ["highway", "ref", "name", "oneway", "access"];
const OSM_CITATION = { key: "osm", title: "OpenStreetMap contributors (geometry, ODbL 1.0)", url: "https://www.openstreetmap.org/copyright" };
// Arabic letters for the suffix of an RN number, as the Motorway data already writes
// "RN 90 A" (الطريق الوطني رقم 90 أ).
const AR_LETTER = { A: "أ", B: "ب", C: "ج", D: "د", E: "هـ" };

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

/** The RN number in one `ref` part ("RN 05A" -> "5A"), or null. */
export function rnNumber(part) {
  // Arabic vowel marks typed into a Latin ref ("RN 52َA") are dropped first.
  const m = /^(?:RN|N)\s*0*(\d+)\s*([A-Z]*)$/i.exec(String(part).replace(/[\u064B-\u065F\u0670]/g, "").trim());
  return m ? `${m[1]}${m[2].toUpperCase()}` : null;
}

/** Every RN number of a way; refs are split on ";" (OSM), "," and " - " (both seen in Algeria). */
export const rnNumbers = (way) => [...new Set(String(way.tags.ref ?? "").split(/;|,| - /).map(rnNumber).filter(Boolean))];
const looksRn = (ref) => /(^|[;,-])\s*(RN|N)\s?\d/i.test(String(ref ?? ""));

/** The numbers that ship, with the décret that creates each (if any). */
export function shippedNumbers(list = LIST) {
  const out = new Map(list.confirmed.map((n) => [n, null]));
  for (const d of list.decrees) for (const n of d.creates) out.set(n, d);
  return out;
}

/** Names in French, Arabic and English for an RN number. */
export function names(number) {
  const [, digits, letters] = /^(\d+)([A-Z]*)$/.exec(number);
  const ar = letters
    ? `${digits} ${[...letters].map((l) => AR_LETTER[l] ?? (() => { throw new Error(`No Arabic letter for "${l}" in RN ${number}`); })()).join("")}`
    : digits;
  return { name: `Route nationale ${number}`, name_ar: `الطريق الوطني رقم ${ar}`, name_en: `National Road ${number}` };
}

export const pickTags = (tags = {}) => Object.fromEntries(TAGS.filter((k) => k in tags).map((k) => [k, tags[k]]));

/**
 * The trimmed projection the build reads: way ids, the tags it uses, and the line
 * as one "lng,lat lng,lat" string at 5 decimals (about 1 m, far under SIMPLIFY_M),
 * which keeps the capture of ~18,000 ways under the store's 20 MB.
 */
export function project(overpass) {
  const r5 = (v) => Math.round(v * 1e5) / 1e5;
  const ways = (overpass.elements ?? [])
    .filter((e) => e.type === "way" && e.geometry?.length >= 2)
    .map((e) => ({ id: e.id, tags: pickTags(e.tags), line: e.geometry.map((p) => `${r5(p.lon)},${r5(p.lat)}`).join(" ") }))
    .sort((a, b) => a.id - b.id);
  return { osm_base: overpass.osm3s?.timestamp_osm_base ?? null, ways };
}

/** A captured way with its line read back into coordinates. */
export const readWay = (way) => ({ ...way, coords: way.line.split(" ").map((p) => p.split(",").map(Number)) });

export const isOneway = (way) => way.tags.oneway === "yes" || way.tags.oneway === "-1" || way.tags.oneway === "1";

function lineKm(coords) {
  let m = 0;
  for (let i = 1; i < coords.length; i++) m += haversine(coords[i - 1][1], coords[i - 1][0], coords[i][1], coords[i][0]);
  return m / 1000;
}

/** A way's length as road: a oneway carriageway counts half, its twin the other half. */
export const wayKm = (way) => lineKm(way.coords) / (isOneway(way) ? 2 : 1);

/** Join lines that share an end point into longer lines, so the simplified network keeps no seams. */
export function mergeLines(lines) {
  const key = (p) => `${p[0]},${p[1]}`;
  const ends = new Map();
  const add = (k, i) => ends.set(k, [...(ends.get(k) ?? []), i]);
  lines.forEach((l, i) => (add(key(l[0]), i), add(key(l.at(-1)), i)));
  const used = new Set();
  const take = (k) => {
    const i = (ends.get(k) ?? []).find((j) => !used.has(j));
    if (i === undefined) return null;
    used.add(i);
    return key(lines[i][0]) === k ? lines[i] : [...lines[i]].reverse();
  };
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (used.has(i)) continue;
    used.add(i);
    let line = [...lines[i]];
    // Only through a node where exactly two lines meet: at a fork, chains stop.
    const degree = (k) => (ends.get(k) ?? []).length;
    for (let next; degree(key(line.at(-1))) === 2 && (next = take(key(line.at(-1)))); ) line = line.concat(next.slice(1));
    for (let prev; degree(key(line[0])) === 2 && (prev = take(key(line[0]))); ) line = [...prev].reverse().slice(0, -1).concat(line);
    out.push(line);
  }
  return out;
}

/** Douglas-Peucker in metres on a local equirectangular projection. */
export function simplify(coords, tolerance = SIMPLIFY_M) {
  if (coords.length <= 2) return coords;
  const k = Math.cos((coords[0][1] * Math.PI) / 180) * 111320;
  const xy = coords.map(([x, y]) => [x * k, y * 110540]);
  const keep = new Uint8Array(coords.length);
  keep[0] = keep[coords.length - 1] = 1;
  const stack = [[0, coords.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = xy[a];
    const [bx, by] = xy[b];
    const dx = bx - ax, dy = by - ay;
    const len2 = dx * dx + dy * dy;
    let worst = -1, at = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = xy[i];
      const t = len2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2)) : 0;
      const d = Math.hypot(px - ax - t * dx, py - ay - t * dy);
      if (d > worst) (worst = d), (at = i);
    }
    if (worst > tolerance) {
      keep[at] = 1;
      stack.push([a, at], [at, b]);
    }
  }
  return coords.filter((_, i) => keep[i]);
}

/** Current wilaya codes a road's ways run through, by carriageway length. */
export function wilayasCrossed(ways) {
  const km = new Map();
  for (const w of ways)
    for (let i = 1; i < w.coords.length; i++) {
      const [ax, ay] = w.coords[i - 1];
      const [bx, by] = w.coords[i];
      const code = containingWilayaCode((ay + by) / 2, (ax + bx) / 2);
      if (code != null) km.set(code, (km.get(code) ?? 0) + haversine(ay, ax, by, bx) / 1000 / (isOneway(w) ? 2 : 1));
    }
  const crossed = [...km].filter(([, d]) => d >= MIN_WILAYA_KM).map(([c]) => c);
  // A road shorter than MIN_WILAYA_KM (RN 48A in OSM) still lies in one wilaya.
  if (!crossed.length && km.size) crossed.push([...km].sort((a, b) => b[1] - a[1])[0][0]);
  return crossed.sort();
}


/**
 * Split a road's ways into the ones that ship and its stray pieces (#682). A piece is
 * the ways that come within STRAY_GAP_KM of one another; a piece other than the
 * longest is a stray when it measures under STRAY_KM. OSM tags a few city streets with
 * the number of a road at the other end of the country (RN 24 in Oran, RN 3 and RN 7
 * across the Tunisian border); a real stretch past a gap in the mapping is longer or nearer.
 */
export function splitStrays(ways) {
  const parent = ways.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  // Points about 1 km apart along each way, in grid cells at least STRAY_GAP_KM wide:
  // a degree of longitude is over 80 km south of 43.9° N.
  const cell = STRAY_GAP_KM / 80;
  const grid = new Map();
  ways.forEach((w, i) => {
    let since = Infinity;
    w.coords.forEach(([x, y], j) => {
      if (j) since += haversine(w.coords[j - 1][1], w.coords[j - 1][0], y, x) / 1000;
      if (since < 1 && j < w.coords.length - 1) return;
      since = 0;
      const k = `${Math.floor(x / cell)},${Math.floor(y / cell)}`;
      (grid.get(k) ?? grid.set(k, []).get(k)).push([x, y, i]);
    });
  });
  for (const [k, points] of grid) {
    const [cx, cy] = k.split(",").map(Number);
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++)
        for (const [x2, y2, j] of grid.get(`${cx + dx},${cy + dy}`) ?? [])
          for (const [x, y, i] of points)
            if (find(i) !== find(j) && haversine(y, x, y2, x2) <= STRAY_GAP_KM * 1000) parent[find(i)] = find(j);
  }
  const pieces = new Map();
  ways.forEach((w, i) => (pieces.get(find(i)) ?? pieces.set(find(i), []).get(find(i))).push(w));
  const km = (piece) => piece.reduce((sum, w) => sum + wayKm(w), 0);
  const [, ...rest] = [...pieces.values()].sort((a, b) => km(b) - km(a));
  const strays = rest.filter((piece) => km(piece) < STRAY_KM);
  return { kept: ways.filter((w) => !strays.some((piece) => piece.includes(w))), strays };
}

const sortNumbers = (a, b) => parseInt(a) - parseInt(b) || (a < b ? -1 : a > b ? 1 : 0);

/**
 * Select and group the ways of every shipped RN number. `military` is the
 * landuse=military outlines of the Motorway capture: a way with a vertex inside
 * one stays off the map, as for Motorways (military.mjs). A simplified line that would
 * cut across an outline keeps its full detail instead. `gaps` is the capture of
 * find-national-gaps.mjs: each of its ways names in `roads` the numbers it belongs to.
 */
export function build(capture, military = [], list = LIST, gaps = { roads_osm_base: capture.osm_base, ways: [], open: [], closed: 0, military: 0 }) {
  // Gaps found against an older pull would draw a stretch twice once its ways are split or retagged.
  if (gaps.roads_osm_base !== capture.osm_base)
    throw new Error(`The gaps were found against the National roads of ${gaps.roads_osm_base}, not ${capture.osm_base}: run find-national-gaps.mjs again.`);
  const shipped = shippedNumbers(list);
  const rings = militaryRings(military);
  const inMilitary = (way) => vertexInMilitary(way.coords, rings);

  const report = { osm_base: capture.osm_base, not_road: {}, excluded_military: [], unconfirmed: {}, unreadable: [], missing: [], not_applied: list.not_applied, gaps };
  const byNumber = new Map();
  // A mapper may have added the ref since: the tagged way wins over the gap entry.
  const tagged = new Set(capture.ways.map((w) => w.id));
  for (const way of [...capture.ways, ...gaps.ways.filter((w) => !tagged.has(w.id))].map(readWay)) {
    const numbers = way.roads ?? rnNumbers(way);
    if (!numbers.length) {
      if (looksRn(way.tags.ref)) report.unreadable.push({ way: way.id, ref: way.tags.ref });
      continue;
    }
    if (NOT_ROAD.has(way.tags.highway)) {
      report.not_road[way.tags.highway] = (report.not_road[way.tags.highway] ?? 0) + 1;
      continue;
    }
    const military = way.tags.access === "military" ? "access=military" : inMilitary(way);
    if (military) {
      report.excluded_military.push({ way: way.id, ref: way.tags.ref, reason: military });
      continue;
    }
    for (const n of numbers) {
      if (shipped.has(n)) byNumber.set(n, [...(byNumber.get(n) ?? []), way]);
      else {
        const r = (report.unconfirmed[n] ??= { ways: 0, km: 0, refs: new Set() });
        r.ways++;
        r.km += wayKm(way);
        r.refs.add(way.tags.ref);
      }
    }
  }
  for (const r of Object.values(report.unconfirmed)) (r.km = Math.round(r.km * 10) / 10), (r.refs = [...r.refs].sort());
  report.missing = [...shipped.keys()].filter((n) => !byNumber.has(n)).sort(sortNumbers);
  report.strays = [];
  for (const n of [...byNumber.keys()].sort(sortNumbers)) {
    const { kept, strays } = splitStrays(byNumber.get(n));
    byNumber.set(n, kept);
    for (const piece of strays)
      report.strays.push({
        ref: `RN ${n}`,
        ways: piece.map((w) => w.id).sort((a, b) => a - b),
        km: Math.round(piece.reduce((km, w) => km + wayKm(w), 0) * 100) / 100,
        wilaya_codes: wilayasCrossed(piece),
      });
  }

  const records = [...byNumber.keys()].sort(sortNumbers).map((n) => {
    const ways = byNumber.get(n);
    const decree = shipped.get(n);
    const lines = mergeLines(ways.map((w) => w.coords))
      .map((full) => {
        const line = simplify(full).map(([x, y]) => [round6(x), round6(y)]);
        return lineInMilitary(line, rings) ? full.map(([x, y]) => [round6(x), round6(y)]) : line;
      });
    return {
      id: `rn-${n.toLowerCase()}`,
      ref: `RN ${n}`,
      number: n,
      ...withSources(names(n)),
      measured_km: Math.round(ways.reduce((km, w) => km + wayKm(w), 0) * 10) / 10,
      wilaya_codes: wilayasCrossed(ways),
      classified_by: decree?.key ?? null,
      osm_ways: ways.map((w) => w.id).sort((a, b) => a - b),
      sources: [...(decree ? [{ key: decree.key, title: decree.title, url: decree.url }] : []), OSM_CITATION],
      geometry: { type: "MultiLineString", coordinates: lines },
    };
  });
  // Network length counts a way once, though two numbers can share it (RN 1 and RN 8 run together).
  const seen = new Map();
  for (const ways of byNumber.values()) for (const w of ways) seen.set(w.id, w);
  report.network_km = Math.round([...seen.values()].reduce((km, w) => km + wayKm(w), 0));
  return { records, report };
}

// Our names: the French is the decrees' own form, Arabic and English are ours.
const withSources = ({ name, name_ar, name_en }) => ({ name, name_ar, name_ar_source: "translation", name_en, name_en_source: "translation" });

const CSV_COLUMNS = ["id", "ref", "number", "name", "name_ar", "name_en", "measured_km", "wilaya_codes", "classified_by", "osm_way_count"];

function emit({ records, report }, retrieved) {
  mkdirSync(join(DATA, "csv"), { recursive: true });
  mkdirSync(join(DATA, "geojson"), { recursive: true });
  writeFileSync(join(DATA, "national-roads.json"), JSON.stringify(records) + "\n");
  const csvRows = records.map((r) => ({ ...r, wilaya_codes: r.wilaya_codes.join(";"), osm_way_count: r.osm_ways.length }));
  writeFileSync(join(DATA, "csv", "national-roads.csv"), toCSV(csvRows, CSV_COLUMNS));
  const features = records.map(({ geometry, osm_ways, ...properties }) => ({ type: "Feature", id: properties.id, properties, geometry }));
  writeFileSync(join(DATA, "geojson", "national-roads.geojson"), JSON.stringify({ type: "FeatureCollection", features }) + "\n");

  const metaPath = join(DATA, "metadata.json");
  const meta = JSON.parse(readFileSync(metaPath, "utf-8"));
  meta.sources = meta.sources.filter((s) => !LIST.decrees.some((d) => d.key === s.key));
  for (const d of LIST.decrees)
    meta.sources.push({ key: d.key, name: d.title, url: d.url, license: "Official journal text, factual (credit)", evidence_type: "official", retrieved: d.retrieved });
  Object.assign(meta, packageExtent(readData("motorways.json"), records));
  meta.national_roads = records.length;
  meta.national_roads_osm_base = report.osm_base;
  meta.national_roads_retrieved = retrieved;
  meta.updated = packageDate(meta);
  writeFileSync(metaPath, JSON.stringify(meta, null, 2) + "\n");
  writeFileSync(join(PKG_DIR, "OSM-REPORT-NATIONAL.md"), reportMarkdown(records, report));
}

const OPEN_KM = 0.1;
const OPEN_REASON = {
  shared: "runs along another National road",
  other: "the road between carries another number (motorway, wilaya road) or is a side road",
  indirect: "the main road between goes a long way round",
  between: "an unnumbered stretch between two other National roads, so nothing says which road it belongs to",
  no_road: "no trunk to tertiary road between in OSM",
};

function gapLines(ways) {
  const byRoad = new Map();
  for (const w of ways) for (const n of w.roads) byRoad.set(n, [...(byRoad.get(n) ?? []), w]);
  return [...byRoad].sort(([a], [b]) => sortNumbers(a, b)).map(([n, list]) => {
    const km = Math.round(list.reduce((sum, w) => sum + wayKm(readWay(w)), 0) * 10) / 10;
    return `- RN ${n}: ${km} km (${list.length === 1 ? "way" : "ways"} ${list.map((w) => w.id).join(", ")})`;
  });
}

function reportMarkdown(records, report) {
  return [
    "# OpenStreetMap report: National roads",
    "",
    `Generated by \`scripts/fetch-national.mjs\` from the OSM pull of ${report.osm_base}. For the Owner: OSM edits are decided and written by hand, never by this script.`,
    "",
    `${records.length} National roads shipped, ${report.network_km} km of road (a way two numbers share counted once), simplified to ${SIMPLIFY_M} m.`,
    "",
    "## Numbers with no OSM line",
    "",
    "Confirmed or created by a décret, but no OSM way carries the number yet: not on the map.",
    "",
    report.missing.length ? report.missing.map((n) => `RN ${n}`).join(", ") : "None.",
    "",
    "## RN numbers in OSM that no source confirms",
    "",
    "Left off the map. Each is a typo, an old number or a road no décret we hold has classified.",
    "",
    ...(Object.keys(report.unconfirmed).length
      ? Object.entries(report.unconfirmed)
          .sort(([a], [b]) => sortNumbers(a, b))
          .map(([n, r]) => `- RN ${n}: ${r.ways} ${r.ways === 1 ? "way" : "ways"}, ${r.km} km (ref ${r.refs.map((x) => `\`${x}\``).join(", ")})`)
      : ["None."]),
    "",
    "## Stray pieces left out",
    "",
    `Ways under ${STRAY_KM} km in all, more than ${STRAY_GAP_KM} km from the rest of the road their ref names: a wrong ref in OSM, or a road across the border.`,
    "",
    ...(report.strays.length
      ? report.strays.map((s) => `- ${s.ref}: ${s.km} km${s.wilaya_codes.length ? ` in wilaya ${s.wilaya_codes.join(", ")}` : " outside Algeria"} (${s.ways.length === 1 ? "way" : "ways"} ${s.ways.join(", ")})`)
      : ["None."]),
    "",
    "## Ways with no RN ref that close a cut",
    "",
    `Main-road ways without a \`ref\` that join two pieces of a National road, found in the OSM extract of ${report.gaps.osm_base} by \`scripts/find-national-gaps.mjs\`. They are drawn as part of the road; adding the ref in OSM is the lasting fix. ${report.gaps.closed} cuts closed this way.`,
    "",
    ...gapLines(report.gaps.ways),
    "",
    "## Cuts left open",
    "",
    `Cuts of ${OPEN_KM} km or more that no untagged main road closes. A cut along another National road shows no gap on the map: that road's line is there. ${report.gaps.military} more run through a military area and are only counted.`,
    "",
    ...["shared", "between", "other", "indirect", "no_road"].flatMap((reason) => {
      const list = report.gaps.open.filter((o) => o.reason === reason && o.km >= OPEN_KM);
      return list.length ? [`- ${OPEN_REASON[reason]}: ${list.map((o) => `RN ${o.number} (${o.km} km)`).join(", ")}`] : [];
    }),
    "",
    "## Stretches décret 26-379 takes out of the network",
    "",
    "Located by kilometre point only, which OSM does not carry, so not cut from the lines.",
    "",
    "| Annex | Wilaya | Road | PK | km |",
    "| ---: | --- | --- | --- | ---: |",
    ...report.not_applied.map((s) => `| ${s.annex} | ${s.wilaya} | RN ${s.rn} | ${s.pk[0]} to ${s.pk[1]} | ${s.km} |`),
    "",
    "## Ways left out",
    "",
    ...Object.entries(report.not_road).sort().map(([h, n]) => `- highway=${h}: ${n} ${n === 1 ? "way" : "ways"}`),
    // Military outlines are counted, never named or located (project rule).
    `- with a point inside a military area: ${report.excluded_military.length} ${report.excluded_military.length === 1 ? "way" : "ways"}`,
    ...report.unreadable.map((u) => `- way ${u.way}: ref \`${u.ref}\` names no RN number the build can read`),
    "",
  ].join("\n");
}

async function main() {
  let capture;
  if (flag("--cache")) capture = readCapture("roads", "osm-national-roads");
  else {
    const file = option("--from-json");
    if (!file) throw new Error(`Pass --from-json <file>: run QUERY on overpass-turbo and export the raw JSON. QUERY:\n${QUERY}`);
    capture = project(JSON.parse(readFileSync(file, "utf-8")));
    writeCapture("roads", "osm-national-roads", capture, {
      url: OVERPASS,
      records: capture.ways.length,
      note: "Trimmed projection: every highway way in Algeria whose ref names an RN number (id, the tags the build reads, line as a \"lng,lat lng,lat\" string at 5 decimals). Query: QUERY in packages/roads/scripts/fetch-national.mjs, run on overpass-turbo.",
    });
  }
  // The oldest of the two pulls: the package is only as fresh as that one.
  const retrieved = ["osm-national-roads", "osm-national-gaps"].map((name) => captureMeta("roads", name).retrieved).sort()[0];
  const military = readCapture("roads", "osm-motorways").military;
  const built = build(capture, military, LIST, readCapture("roads", "osm-national-gaps"));
  emit(built, retrieved);
  console.log(`  ${built.records.length} National roads, ${built.report.network_km} km; missing ${built.report.missing.join(" ")}; unconfirmed ${Object.keys(built.report.unconfirmed).join(" ")}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
