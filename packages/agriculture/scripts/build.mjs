#!/usr/bin/env node
// Re-emit @geoalgeria/agriculture (agriculture.json, its CSV/GeoJSON mirrors and the
// canonical metadata.json) from its own committed records.
//
// WHY A BUILD SCRIPT AT ALL. This package has no generator: the MADR listing was
// parsed and geocoded once by the Python steps under research/agriculture/, and the
// published records have been corrected in place since (commune codes, wilaya
// capitals), so the committed records ARE the source. They are already v2, so they
// pass straight through the shared writer with no map; it owns the id sort, the
// published-name rules, the shared-point demotion, the mirrors, the language pass and
// the derived metadata. A second run is a no-op.
//
// CASING. Latin names and addresses are cased (shared caseRecord, #536, #544) before
// the writer; acronyms in LATIN_CASE_KEEP (GVAPRO, ANDI, AGF ...) and every Arabic
// value stay as published. A refresh through the Python steps in research/agriculture
// has to be followed by this build, which is where the casing happens.
//
// Offline by construction: it reads `data/`, never the network.
//
// Usage: node scripts/build.mjs   (or `pnpm --filter @geoalgeria/agriculture build`)

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { MIGRATIONS, committedDates, writePackageV2 } from "../../../scripts/lib/v2-transforms.mjs";
import { caseRecord } from "../../../scripts/lib/casing.mjs";

const DATA = join(dirname(fileURLToPath(import.meta.url)), "..", "data");
const read = (file) => JSON.parse(readFileSync(join(DATA, file), "utf-8"));

const cfg = MIGRATIONS.agriculture;
const oldMeta = read("metadata.json");
const { records, metadata } = writePackageV2({
  pkg: "agriculture",
  dir: DATA,
  files: [{ file: cfg.file, rows: read(cfg.file).map(caseRecord) }],
  meta: cfg.meta,
  // The committed dates: re-emitting the same records is not a new capture.
  ...committedDates(DATA),
  oldMeta,
});
console.log(`Wrote ${records.length} institutions (${metadata.wilayas_covered} wilayas).`);
