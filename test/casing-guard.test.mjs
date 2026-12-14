// The casing guard (private tracker #536, #537): no ALL CAPS Latin word outside the
// keep-list reaches a shipped name or address of any package.
import test from "node:test";
import assert from "node:assert/strict";
import { caseLatin } from "../packages/schema/index.js";
import {
  CASING_FIELDS,
  PACKAGE_CASE_KEEP,
  packageCaseKeep,
  caseRecord,
  casingReview,
  casingViolations,
  describeViolation,
  shippedCasingValues,
} from "../scripts/lib/casing.mjs";

test("no package ships an ALL CAPS Latin word in a name or address", () => {
  const found = casingViolations(shippedCasingValues());
  assert.deepEqual(found.map(describeViolation), []);
});

test("caseLatin keeps the extra acronyms it is given, and only those", () => {
  assert.equal(caseLatin("EP BEN SI KHALED", ["EP"]), "EP Ben Si Khaled");
  assert.equal(caseLatin("EP BEN SI KHALED"), "Ep Ben Si Khaled");
});

test("a package's own acronyms stay in capitals there and nowhere else", () => {
  // EP is a school or post office in ecoles and poste, "épouse" in mobilis.
  assert.equal(caseRecord({ name: "JIJEL EP ITINERANT 1" }, "poste").name, "Jijel EP Itinerant 1");
  assert.equal(caseRecord({ name: "MORCELI FATMA EP BEDERIAT" }, "mobilis").name, "Morceli Fatma Ep Bederiat");
  assert.throws(() => caseRecord({ name: "X" }, "postes"), /unknown package "postes"/);
  const value = (pkg) => ({ pkg, file: "f", field: "name", id: `${pkg}:1`, value: "EP Ben Si Khaled" });
  assert.deepEqual(casingViolations([value("ecoles")]), []);
  assert.equal(casingViolations([value("mobilis")]).length, 1);
  // The dataset copy of a package follows that package's acronyms.
  assert.deepEqual(casingViolations([{ ...value("dataset"), file: "packages/dataset/data/poste/postoffices.json" }]), []);
});

test("a package's own acronyms ship in capitals, never lowered", () => {
  const lowered = [];
  for (const { pkg, file, id, field, value } of shippedCasingValues([...Object.keys(PACKAGE_CASE_KEEP), "dataset"])) {
    for (const word of packageCaseKeep({ pkg, file }) ?? []) {
      const cased = word[0] + word.slice(1).toLowerCase();
      if (new RegExp(`(^|[^\\p{L}])${cased}($|[^\\p{L}])`, "u").test(value)) lowered.push(`${pkg} ${file} ${id} ${field}: ${value}`);
    }
  }
  assert.deepEqual(lowered, []);
});

test("a finding names package, file, field, record id and word", () => {
  const [finding, ...rest] = casingViolations([
    { pkg: "poste", file: "packages/poste/data/postoffices.json", field: "name", id: "poste:01-001", value: "ADRAR RP" },
  ]);
  assert.equal(rest.length, 0);
  assert.equal(
    describeViolation(finding),
    'poste: packages/poste/data/postoffices.json poste:01-001 name: "ADRAR" is ALL CAPS (cased: "Adrar"); case it at the source with caseLatin, or add a real acronym to LATIN_CASE_KEEP (PACKAGE_CASE_KEEP if it is a word elsewhere)',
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

test("caseRecord repairs garbled UTF-8 before casing, so a live fetch matches a replay", async () => {
  const { caseRecord } = await import("../scripts/lib/casing.mjs");
  const out = caseRecord({ address: "ROUTE NATIONALE NÂ° 11" }, "poste");
  assert.equal(out.address, "Route Nationale N° 11");
});
