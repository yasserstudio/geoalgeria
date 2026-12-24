#!/usr/bin/env node
// @geoalgeria/roads: Roads under construction as lines (#688).
//
// Which roads ship, and every fact about them, comes from the committed list
// scripts/road-works-2026.json. Geometry comes from OpenStreetMap: motorway and trunk
// ways tagged highway=construction, captured into sources/roads/osm-road-works.json.
// A listed road with no line fails the build; a drawn one the list lacks is reported.
//
// Usage:
//   node scripts/fetch-works.mjs --from-json <file>  capture a saved Overpass
//                                                    response (QUERY), then build
//   node scripts/fetch-works.mjs --cache             rebuild from the committed capture

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { toCSV, round6 } from "../../schema/index.js";
import { writeCapture, readCapture, captureMeta } from "../../../scripts/lib/source-store.mjs";
import { militaryRings, vertexInMilitary, lineInMilitary } from "./military.mjs";
import { mergeLines, readWay, simplify, wayKm, wilayasCrossed } from "./fetch-national.mjs";
import { packageDate } from "./package-date.mjs";

const PKG_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(PKG_DIR, "data");
const LIST_PATH = join(PKG_DIR, "scripts", "road-works-2026.json");
export const QUERY = `[out:json][timeout:300];
area["ISO3166-1"="DZ"][admin_level=2]->.dz;
way(area.dz)["highway"="construction"]["construction"~"^(motorway|trunk)$"];
out tags geom qt;`;

// Finer than the National roads' 50 m: ten short roads weigh little.
const SIMPLIFY_M = 10;
const CLASSES = new Set(["motorway", "trunk"]);
const TAGS = ["highway", "construction", "ref", "name", "name:fr", "oneway", "access"];
const OSM_CITATION = { key: "osm", title: "OpenStreetMap contributors (geometry, ODbL 1.0)", url: "https://www.openstreetmap.org/copyright" };
const round1 = (n) => Math.round(n * 10) / 10;

/** The trimmed projection the build reads; roads only planned are dropped here. */
export function project(overpass) {
  const pick = (tags) => Object.fromEntries(TAGS.filter((k) => k in tags).map((k) => [k, tags[k]]));
  const r5 = (v) => Math.round(v * 1e5) / 1e5;
  const ways = (overpass.elements ?? [])
    .filter((e) => e.type === "way" && e.geometry?.length >= 2 && e.tags?.highway === "construction" && CLASSES.has(e.tags.construction))
    .map((e) => ({ id: e.id, tags: pick(e.tags), line: e.geometry.map((p) => `${r5(p.lon)},${r5(p.lat)}`).join(" ") }))
    .sort((a, b) => a.id - b.id);
  return { osm_base: overpass.osm3s?.timestamp_osm_base ?? null, ways };
}

/** Does a way belong to a listed road? Every condition in `match` must hold. */
export function matches({ tags, coords }, { ref, name, unnamed, bbox }) {
  if (ref && tags.ref !== ref) return false;
  if (name && tags.name !== name && tags["name:fr"] !== name) return false;
  if (unnamed && (tags.ref || tags.name || tags["name:fr"] || tags.construction !== "motorway")) return false;
  if (bbox && !coords.every(([x, y]) => x >= bbox[0] && y >= bbox[1] && x <= bbox[2] && y <= bbox[3])) return false;
  return Boolean(ref || name || unnamed);
}

/** Join each listed road to its OSM ways. Military areas stay out, as for the other roads. */
export function build(capture, military, list) {
  const rings = militaryRings(military);
  const all = capture.ways.map(readWay);
  const ways = all.filter((w) => w.tags.access !== "military" && !vertexInMilitary(w.coords, rings));
  const used = new Set();
  const records = list.roads.map(({ match, sources, id, name, name_ar, name_en, ...facts }) => {
    if (!sources.length) throw new Error(`${id}: no official source`);
    const mine = ways.filter((w) => matches(w, match));
    if (!mine.length) throw new Error(`${id}: no line in OpenStreetMap; it opened, or its match is stale`);
    for (const w of mine) used.add(w.id);
    const round = (line) => line.map(([x, y]) => [round6(x), round6(y)]);
    return {
      id,
      name,
      name_ar,
      name_ar_source: "translation",
      name_en,
      name_en_source: "translation",
      ...facts,
      drawn_km: round1(mine.reduce((km, w) => km + wayKm(w), 0)),
      wilaya_codes: wilayasCrossed(mine),
      osm_ways: mine.map((w) => w.id),
      sources: [...sources, OSM_CITATION],
      geometry: {
        type: "MultiLineString",
        coordinates: mergeLines(mine.map((w) => w.coords)).map((full) => {
          const line = round(simplify(full, SIMPLIFY_M));
          return lineInMilitary(line, rings) ? round(full) : line;
        }),
      },
    };
  });
  const unlisted = new Map();
  for (const w of ways.filter((w) => !used.has(w.id))) {
    const label = [w.tags.ref, w.tags["name:fr"] ?? w.tags.name].filter(Boolean).join(" ") || "no ref or name";
    const u = unlisted.get(label) ?? { ways: 0, km: 0 };
    unlisted.set(label, { ways: u.ways + 1, km: u.km + wayKm(w) });
  }
  return { records, report: { osm_base: capture.osm_base, excluded_military: all.length - ways.length, unlisted } };
}

const CSV_COLUMNS = ["id", "name", "name_ar", "name_en", "length_km", "finished_km", "finished_as_of", "progress_pct", "progress_date", "works_status", "works_status_date", "drawn_km", "wilaya_codes", "osm_way_count"];

function emit({ records, report }, list) {
  mkdirSync(join(DATA, "csv"), { recursive: true });
  mkdirSync(join(DATA, "geojson"), { recursive: true });
  writeFileSync(join(DATA, "road-works.json"), JSON.stringify(records) + "\n");
  const csvRows = records.map((r) => ({
    ...r,
    finished_km: Math.round(r.finished_sections.reduce((km, s) => km + s.km, 0) * 100) / 100,
    finished_as_of: r.finished_sections.map((s) => s.as_of).sort().at(-1) ?? null,
    wilaya_codes: r.wilaya_codes.join(";"),
    osm_way_count: r.osm_ways.length,
  }));
  writeFileSync(join(DATA, "csv", "road-works.csv"), toCSV(csvRows, CSV_COLUMNS));
  const features = records.map(({ geometry, osm_ways, ...properties }) => ({ type: "Feature", id: properties.id, properties, geometry }));
  writeFileSync(join(DATA, "geojson", "road-works.geojson"), JSON.stringify({ type: "FeatureCollection", features }) + "\n");

  const metaPath = join(DATA, "metadata.json");
  const meta = JSON.parse(readFileSync(metaPath, "utf-8"));
  meta.sources = meta.sources.filter((s) => !s.key.startsWith("road-works-"));
  meta.sources.push({ key: "road-works-press", name: "Ministry of Public Works and ADA statements, as reported by the press (cited on each record)", license: "Facts only, each report credited", evidence_type: "official", retrieved: list.retrieved });
  meta.road_works = records.length;
  meta.road_works_osm_base = report.osm_base;
  meta.road_works_retrieved = list.retrieved;
  meta.updated = packageDate(meta);
  writeFileSync(metaPath, JSON.stringify(meta, null, 2) + "\n");
  writeFileSync(join(PKG_DIR, "OSM-REPORT-WORKS.md"), reportMarkdown(records, report));
}

function reportMarkdown(records, report) {
  return [
    "# OpenStreetMap report: Roads under construction",
    "",
    `Generated by \`scripts/fetch-works.mjs\` from the OSM data of ${report.osm_base}. For the Owner: OSM edits are decided and written by hand, never by this script.`,
    "",
    "| Road | Whole road km | Finished km | Drawn as under construction km | OSM ways |",
    "| --- | ---: | ---: | ---: | ---: |",
    ...records.map((r) => `| ${r.name} | ${r.length_km} | ${round1(r.finished_sections.reduce((km, s) => km + s.km, 0))} | ${r.drawn_km} | ${r.osm_ways.length} |`),
    "",
    "## Under construction in OSM, not on the list",
    "",
    "No official source checked, or a short work on an open road.",
    "",
    ...[...report.unlisted].sort(([a], [b]) => (a < b ? -1 : 1)).map(([label, u]) => `- ${label}: ${u.ways} ${u.ways === 1 ? "way" : "ways"}, ${round1(u.km)} km`),
    "",
    // Military outlines are counted, never named or located (project rule).
    `Ways left out for a military area: ${report.excluded_military}.`,
    "",
  ].join("\n");
}

function main() {
  const args = process.argv.slice(2);
  let capture;
  if (args.includes("--cache")) capture = readCapture("roads", "osm-road-works");
  else {
    const file = args[args.indexOf("--from-json") + 1];
    if (!args.includes("--from-json") || !file) throw new Error(`Pass --from-json <file>: run QUERY on overpass-turbo and export the raw JSON. QUERY:\n${QUERY}`);
    capture = project(JSON.parse(readFileSync(file, "utf-8")));
    writeCapture("roads", "osm-road-works", capture, {
      url: "https://overpass-turbo.eu/",
      records: capture.ways.length,
      note: "Trimmed projection: motorway and trunk ways tagged highway=construction in Algeria (id, the tags the build reads, line as a \"lng,lat lng,lat\" string at 5 decimals). From QUERY in packages/roads/scripts/fetch-works.mjs.",
    });
  }
  const list = JSON.parse(readFileSync(LIST_PATH, "utf-8"));
  const built = build(capture, readCapture("roads", "osm-motorways").military, list);
  emit(built, list);
  for (const r of built.records) console.log(`  ${r.id}: ${r.drawn_km} km drawn of ${r.length_km}, wilayas ${r.wilaya_codes.join(" ")}, ${r.geometry.coordinates.length} lines`);
  console.log(`  ${built.report.excluded_military} ways left out for a military area; captured ${captureMeta("roads", "osm-road-works").retrieved}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
