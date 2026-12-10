#!/usr/bin/env node
// Re-emit @geoalgeria/industrie-pharmaceutique (industrie-pharmaceutique.json, its
// CSV/GeoJSON mirrors and the canonical metadata.json) from its own committed records.
//
// WHY A BUILD SCRIPT AT ALL. This package has never had a generator: the MIP register
// pull of 2026-07-05 that produced it was not kept, so the committed records ARE the
// source. They are already v2, so they pass straight through the shared writer with no
// map; it owns the id sort, the published-name rules, the shared-point demotion, the
// mirrors, the language pass and the derived metadata. A second run is a no-op.
//
// CASING. Latin names are cased (shared caseRecord, #536, #543) before the writer;
// legal forms and acronyms in LATIN_CASE_KEEP (SARL, SPA, EURL, IMC) stay in capitals.
//
// Offline by construction: it reads `data/`, never the network.
//
// Usage: node scripts/build.mjs   (or `pnpm --filter @geoalgeria/industrie-pharmaceutique build`)

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { MIGRATIONS, committedDates, writePackageV2 } from "../../../scripts/lib/v2-transforms.mjs";
import { caseRecord } from "../../../scripts/lib/casing.mjs";

const DATA = join(dirname(fileURLToPath(import.meta.url)), "..", "data");
const read = (file) => JSON.parse(readFileSync(join(DATA, file), "utf-8"));

const cfg = MIGRATIONS["industrie-pharmaceutique"];
const oldMeta = read("metadata.json");
const { records, metadata } = writePackageV2({
  pkg: "industrie-pharmaceutique",
  dir: DATA,
  files: [{ file: cfg.file, rows: read(cfg.file).map(caseRecord) }],
  meta: cfg.meta,
  // The committed dates: re-emitting the same records is not a new capture.
  ...committedDates(DATA),
  oldMeta,
});
console.log(`Wrote ${records.length} manufacturers (${metadata.wilayas_covered} wilayas).`);
