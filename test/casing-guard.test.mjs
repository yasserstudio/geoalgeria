// The casing guard (private tracker #536, #537): no ALL CAPS Latin word outside the
// keep-list reaches a shipped name or address of a migrated package.
import test from "node:test";
import assert from "node:assert/strict";
import { CASING_FIELDS, casingReview, casingViolations, describeViolation, shippedCasingValues } from "../scripts/lib/casing.mjs";

/**
 * Packages whose builders case their names and addresses. Each casing ticket
 * (#538-#545) adds its package; #546 deletes this list so the guard covers every
 * package.
 */
const MIGRATED = [];

test("migrated packages ship no ALL CAPS Latin word in a name or address", () => {
  const found = casingViolations(shippedCasingValues(MIGRATED));
  assert.deepEqual(found.map(describeViolation), []);
});

test("a finding names package, file, field, record id and word", () => {
  const [finding, ...rest] = casingViolations([
    { pkg: "poste", file: "packages/poste/data/postoffices.json", field: "name", id: "poste:01-001", value: "ADRAR RP" },
  ]);
  assert.equal(rest.length, 0);
  assert.equal(
    describeViolation(finding),
    'poste: packages/poste/data/postoffices.json poste:01-001 name: "ADRAR" is ALL CAPS (cased: "Adrar"); case it at the source with caseLatin, or add a real acronym to LATIN_CASE_KEEP',
  );
});

test("a cased value, Arabic text and keep-list acronyms raise no finding", () => {
  const values = ["Adrar RP", "APC Oran II", "مكتب بريد أدرار", "PDV CNL N°12"].map((value) => ({
    pkg: "x", file: "f", field: "name", id: "x:1", value,
  }));
  assert.deepEqual(casingViolations(values), []);
});

test("the review counts changed words and flags lowered 2 to 4 letter words", () => {
  const values = ["ADRAR RP", "RUE DE ADRAR", "ECOLE OSRA", "Adrar"].map((value) => ({ value }));
  const review = casingReview(values);
  assert.equal(review.values, 4);
  assert.equal(review.changed, 3);
  assert.deepEqual(review.words, [
    { from: "ADRAR", to: "Adrar", count: 2 },
    { from: "DE", to: "de", count: 1 },
    { from: "ECOLE", to: "Ecole", count: 1 },
    { from: "OSRA", to: "Osra", count: 1 },
    { from: "RUE", to: "Rue", count: 1 },
  ]);
  assert.deepEqual(review.flagged.map((w) => w.from), ["OSRA", "RUE"]);
});

test("the shipped reader finds names and addresses in record files only", () => {
  const values = shippedCasingValues(["poste"]);
  assert.ok(values.length > 5000);
  assert.ok(values.every((v) => CASING_FIELDS.includes(v.field)));
  assert.ok(values.every((v) => !v.file.endsWith("metadata.json") && !v.file.includes("/geojson/")));
  assert.ok(values.some((v) => v.field === "address"));
});

test("records keyed by a code and nested record arrays are read too", () => {
  const aviation = shippedCasingValues(["aviation"]);
  assert.ok(aviation.some((v) => v.file.endsWith("route-endpoints.json") && /^[A-Z]{3}$/.test(v.id)));
  const campuses = shippedCasingValues(["enseignement-superieur"]).filter((v) => /^\d+\.campuses\[\d+\]$/.test(v.id));
  assert.ok(campuses.some((v) => v.value === "Campus Targa Ouzemour"));
});
