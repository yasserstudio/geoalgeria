// One-off: relabel the committed outline-centre points per ADR 0008, then re-emit
// each package through its writer (see README.md). A later pull recomputes every
// centre from the current outline, and the writers label it exact on their own.
import { readFileSync, writeFileSync } from "node:fs";
import { OUTLINE_METHODS, geoAtMeasured } from "../../scripts/lib/v2-transforms.mjs";

const root = process.argv[2] ?? ".";
const FILES = { ecoles: "ecoles.json", mosquees: "mosquees.json", cliniques: "cliniques.json", pharmacies: "pharmacies.json" };
const off = JSON.parse(readFileSync(`${root}/research/_outline-precision/off-outline.json`, "utf8"));
const offIds = new Set(off.records.map((r) => `${r.package}/${r.id}`));

for (const [pkg, file] of Object.entries(FILES)) {
  const path = `${root}/packages/${pkg}/data/${file}`;
  const rows = JSON.parse(readFileSync(path, "utf8"));
  let n = 0;
  for (const r of rows) {
    if (!OUTLINE_METHODS.has(r.geo_method) || r.geo_precision !== "approximate" || offIds.has(`${pkg}/${r.id}`)) continue;
    // the writers' own rule, so a rounded placeholder stays approximate
    r.geo_precision = geoAtMeasured(r, "exact", r.geo_method).geo_precision;
    if (r.geo_precision === "exact") n++;
  }
  writeFileSync(path, JSON.stringify(rows, null, 2) + "\n");
  console.log(`${pkg}: ${n} outline centres relabelled exact`);
}
