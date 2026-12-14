// ADR 0008: the centre of a facility's own OpenStreetMap outline is a per-facility
// point, so it is `exact` (a Pin), not `approximate` (the Dot a commune centre gets).
// The exception is research/_outline-precision/off-outline.json: points measured
// more than 20 m outside their outline, or whose outline left OpenStreetMap, which
// stay `approximate` until the next pull recomputes them, as does a rounded
// placeholder (CONTEXT.md).

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MIGRATIONS, OUTLINE_METHODS, geoAtMeasured } from "../scripts/lib/v2-transforms.mjs";

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));
const FILES = {
  ecoles: "ecoles.json",
  mosquees: "mosquees.json",
  cliniques: "cliniques.json",
  pharmacies: "pharmacies.json",
};
const off = read("research/_outline-precision/off-outline.json");
const offIds = new Set(off.records.map((r) => `${r.package}/${r.id}`));

const v1 = (extra) => ({ id: "16-00001", name: "x", wilaya_code: "16", lat: 36.7531234, lng: 3.0581234, ...extra });

test("the writers keep a measured off-outline point approximate on every pull", () => {
  // A merged Wikidata mosque keeps its own coordinate and only borrows the OSM id, so a
  // re-pull cannot fix it: the off-outline list must reach the writer itself.
  for (const rec of off.records) {
    const extra = rec.package === "mosquees" ? { osm_id: rec.osm } : { geo_precision: "osm_centroid", osm_id: rec.osm };
    if (rec.package === "pharmacies") continue;
    const r = MIGRATIONS[rec.package].map(v1(extra));
    assert.equal(r.geo_precision, "approximate", `${rec.package}/${rec.id}`);
  }
});

test("the writers map an outline centre to exact", () => {
  for (const pkg of ["ecoles", "cliniques"]) {
    const r = MIGRATIONS[pkg].map(v1({ geo_precision: "osm_centroid", osm_id: "way/1" }));
    assert.equal(r.geo_precision, "exact", pkg);
    assert.equal(r.geo_method, "osm_centroid", pkg);
  }
  for (const kind of ["way", "relation"]) {
    const r = MIGRATIONS.mosquees.map(v1({ osm_id: `${kind}/1` }));
    assert.equal(r.geo_precision, "exact", kind);
    assert.equal(r.geo_method, `osm_${kind}`, kind);
  }
});

test("shipped outline centres are exact unless measured off their outline", () => {
  let promoted = 0;
  for (const [pkg, file] of Object.entries(FILES)) {
    for (const r of read(`packages/${pkg}/data/${file}`)) {
      if (!OUTLINE_METHODS.has(r.geo_method)) continue;
      // A rounded placeholder stays approximate under the writers' own rule.
      const expected = offIds.has(`${pkg}/${r.id}`) ? "approximate" : geoAtMeasured(r, "exact", r.geo_method).geo_precision;
      assert.equal(r.geo_precision, expected, `${pkg}/${r.id} (${r.geo_method})`);
      if (expected === "exact") promoted++;
    }
  }
  assert.ok(promoted > 14000, `only ${promoted} outline centres are exact`);
});

test("every off-outline record still exists as an outline centre", () => {
  const shipped = new Map();
  for (const [pkg, file] of Object.entries(FILES))
    for (const r of read(`packages/${pkg}/data/${file}`)) shipped.set(`${pkg}/${r.id}`, r);
  for (const key of offIds) {
    const r = shipped.get(key);
    assert.ok(r, `${key} is listed but no longer shipped`);
    assert.ok(OUTLINE_METHODS.has(r.geo_method), `${key} is no longer an outline centre`);
  }
});
