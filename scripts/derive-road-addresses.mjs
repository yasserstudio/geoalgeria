#!/usr/bin/env node
// Build the road address tables (scripts/lib/road-address.mjs, private tracker #606).
//
// Needs an OpenStreetMap road extract as GeoJSON text sequence, for example from
// the Geofabrik Algeria file:
//
//   osmium tags-filter algeria-latest.osm.pbf w/highway -o hw.pbf
//   osmium tags-filter hw.pbf w/name w/name:fr -o named.pbf
//   osmium export -f geojsonseq --geometry-types=linestring -a type,id named.pbf -o roads.geojsonseq
//
//   node scripts/derive-road-addresses.mjs --roads roads.geojsonseq --extract-date 2026-12-11
//
// Writes quality/road-addresses/<pkg>.json for each package in ROAD_ADDRESS_PACKAGES,
// then re-emit the packages (apply-overrides.mjs, pharmacies fetch --reemit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import {
  ROAD_ADDRESS_MAX_METRES,
  ROAD_ADDRESS_PACKAGES,
  ROAD_CLASSES,
  buildRoadIndex,
  deriveRoadAddresses,
} from "./lib/road-address.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const { values } = parseArgs({ options: { roads: { type: "string" }, "extract-date": { type: "string" } } });
if (!values.roads || !/^\d{4}-\d{2}-\d{2}$/.test(values["extract-date"] ?? ""))
  throw new Error("usage: derive-road-addresses.mjs --roads <roads.geojsonseq> --extract-date YYYY-MM-DD");

const roads = [];
for (const line of readFileSync(values.roads, "utf8").split("\n")) {
  const text = line.replace(/^\x1e/, "").trim();
  if (!text) continue;
  const feature = JSON.parse(text);
  if (feature.geometry?.type !== "LineString") continue;
  const p = feature.properties;
  roads.push({ id: `way/${p["@id"]}`, highway: p.highway, name: p.name, "name:fr": p["name:fr"], coordinates: feature.geometry.coordinates });
}
const index = buildRoadIndex(roads);

const outDir = join(ROOT, "quality", "road-addresses");
mkdirSync(outDir, { recursive: true });
for (const pkg of ROAD_ADDRESS_PACKAGES) {
  const file = `${pkg}.json`;
  const records = JSON.parse(readFileSync(join(ROOT, "packages", pkg, "data", file), "utf8"));
  const entries = deriveRoadAddresses(records, index);
  const sorted = Object.fromEntries(Object.entries(entries).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  const table = {
    file,
    source: "OpenStreetMap highway ways (Geofabrik Algeria extract), ODbL 1.0",
    extract_date: values["extract-date"],
    max_metres: ROAD_ADDRESS_MAX_METRES,
    road_classes: [...ROAD_CLASSES].sort(),
    records: sorted,
  };
  const body = JSON.stringify(table, null, 2).replace(/\{\n\s+("street"[^{}]*?)\n\s+\}/g, (_, inner) => `{ ${inner.replace(/,\n\s+/g, ", ")} }`);
  writeFileSync(join(outDir, file), body + "\n");
  console.log(`${pkg}: ${Object.keys(sorted).length} road addresses`);
}
