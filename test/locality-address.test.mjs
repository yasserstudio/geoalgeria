// A locality-only address (CONTEXT.md) is published as null (#605).
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  LOCALITY_ADDRESS_FIELDS,
  dropLocalityAddress,
  isLocalityOnly,
} from "../scripts/lib/locality-address.mjs";

const oran = { commune: "Oran", commune_ar: "وهران", commune_code: "3101", wilaya_code: "31" };
const esSenia = { commune: "Es Senia", commune_code: "3102", wilaya_code: "31" };

test("the record's own commune, daira or wilaya, in any locale and case, is locality-only", () => {
  for (const value of ["Oran", "ORAN", "وهران", "Commune de Oran", "Oran Centre", "Centre ville, Oran"])
    assert.equal(isLocalityOnly(value, oran), true, value);
  // On a record with no commune, its wilaya's name is its only place.
  assert.equal(isLocalityOnly("Oran", { wilaya_code: "31" }), true);
  assert.equal(isLocalityOnly("حي وسط المدينة, وهران", oran), true);
});

test("another commune's name is kept, even the daira or wilaya seat", () => {
  // Es Senia sits in wilaya 31: "Oran" names another commune, possibly the record's real one.
  assert.equal(isLocalityOnly("Oran", esSenia), false);
});

test("filler alone is locality-only", () => {
  for (const value of ["Chef Lieu", "Centre Ville", "centre-ville"]) assert.equal(isLocalityOnly(value, esSenia), true, value);
});

test("a street, a quarter or another commune is kept", () => {
  for (const value of ["Rue 20 Aout", "Cite Souk", "Local N 01", "Bir El Djir", "Cité 400 logs Oran", "Hai Nasr"])
    assert.equal(isLocalityOnly(value, oran), false, value);
  assert.equal(isLocalityOnly(null, oran), false);
  assert.equal(isLocalityOnly("", oran), false);
});

test("dropLocalityAddress clears the value and its provenance mark, and nothing else", () => {
  const record = { ...oran, id: "x", address: "Oran", address_ar: "وهران", address_ar_source: "translation", phone: "1" };
  assert.deepEqual(dropLocalityAddress(record), { ...record, address: null, address_ar: null, address_ar_source: null });
  const kept = { ...oran, address: "Rue Larbi Ben Mhidi" };
  assert.equal(dropLocalityAddress(kept), kept);
});

test("a locality-only translated Arabic address takes its misspelt Latin source with it", () => {
  const record = { commune: "FERRAOUN", commune_ar: "فرعون", address: "Feraoune Centre", address_ar: "مركز فرعون", address_ar_source: "translation" };
  assert.deepEqual(dropLocalityAddress(record), { ...record, address: null, address_ar: null, address_ar_source: null });
  // A `derived` Arabic (the commune name standing in) or the source's own does not judge the Latin one.
  for (const source of ["derived", "source"])
    assert.equal(dropLocalityAddress({ ...record, address_ar_source: source }).address, "Feraoune Centre", source);
});

test("a derived Arabic stand-in stays beside a Latin address that is kept", () => {
  const record = { commune: "Chettia", commune_ar: "الشطية", address: "Chettia VSA", address_ar: "الشطية", address_ar_source: "derived" };
  assert.equal(dropLocalityAddress(record), record);
  // With no Latin address to stand in for, it goes.
  assert.equal(dropLocalityAddress({ ...record, address: "Chettia" }).address_ar, null);
});

test("tourisme omits a dropped address instead of publishing null", () => {
  const out = dropLocalityAddress({ ...oran, address: "Centre ville" }, "tourisme");
  assert.equal("address" in out, false);
});

// The writer applies the rule, so no shipped record may still carry one.
test("no shipped address is locality-only", () => {
  const root = new URL("..", import.meta.url).pathname;
  const offenders = [];
  for (const pkg of readdirSync(join(root, "packages"))) {
    const dir = join(root, "packages", pkg, "data");
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && !/metadata|index/.test(f))) {
      const rows = JSON.parse(readFileSync(join(dir, file), "utf8"));
      if (!Array.isArray(rows)) continue;
      for (const row of rows)
        if (row && dropLocalityAddress(row, pkg) !== row) offenders.push(`${pkg}/${file} ${row.id} ${row.address} | ${row.address_ar}`);
    }
  }
  assert.deepEqual(offenders.slice(0, 10), [], `${offenders.length} locality-only address(es)`);
});
