#!/usr/bin/env node
// Re-emit @geoalgeria/aviation's airports (airports.json, its CSV/GeoJSON mirrors and
// the canonical metadata.json) from its own committed records.
//
// WHY A BUILD SCRIPT. The generator, scripts/fetch.mjs, reads ANAC's live map and keeps
// no capture, so it cannot replay offline. The committed records are v2 already and pass
// straight through the shared writer with no map, the way scripts/apply-overrides.mjs
// re-emits them: each source's committed `snapshot` is carried over, and the route
// count and its as-of stamp come back through `meta.preserve`. The routes themselves
// are scripts/build-routes.mjs's files and are not touched. A second run is a no-op.
//
// CASING. Airport names and addresses are cased (shared caseRecord, #536, #545) before
// the writer; acronyms in LATIN_CASE_KEEP (ENNA, AVA ...) and every Arabic value stay
// as published. A live fetch cases the same way.
//
// Offline by construction: it reads `data/`, never the network.
//
// Usage: node scripts/build.mjs   (or `pnpm --filter @geoalgeria/aviation build`)

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { MIGRATIONS, committedDates, writePackageV2 } from "../../../scripts/lib/v2-transforms.mjs";
import { caseRecord } from "../../../scripts/lib/casing.mjs";

const DATA = join(dirname(fileURLToPath(import.meta.url)), "..", "data");
const read = (file) => JSON.parse(readFileSync(join(DATA, file), "utf-8"));

const cfg = MIGRATIONS.aviation;
const oldMeta = read("metadata.json");
const snapshots = Object.fromEntries(
  (oldMeta.sources ?? []).filter((s) => s.snapshot).map((s) => [s.key, s.snapshot]),
);
const { records, metadata } = writePackageV2({
  pkg: "aviation",
  dir: DATA,
  files: [{ file: cfg.file, rows: read(cfg.file).map(caseRecord) }],
  meta: cfg.meta,
  // The committed dates: re-emitting the same records is not a new capture.
  ...committedDates(DATA),
  snapshots,
  oldMeta,
});
console.log(`Wrote ${records.length} airports (${metadata.wilayas_covered} wilayas).`);
