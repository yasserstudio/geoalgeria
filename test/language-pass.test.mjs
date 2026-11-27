// The language pass (ADR 0007, private tracker #489): one record and the table of
// our own Communes in, the record out with each missing language field filled from
// the first rung that has it and a `<field>_source` placed right after the field.
// Cases are real records: an ecoles school in Adrar with no Arabic commune, and a
// BaridiMap post office whose Arabic commune is Algérie Poste's own spelling.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { languageFields, languageProblems, communeTable } from "../scripts/lib/language-pass.mjs";

// Two real Communes: 0101 Adrar, 1601 Alger Centre.
const table = new Map([
  ["0101", "أدرار"],
  ["1601", "الجزائر الوسطى"],
]);

const school = (fields = {}) => ({
  id: "osm-n1",
  name: "Ecole primaire",
  wilaya_code: "01",
  commune_code: "0101",
  commune: "Adrar",
  lat: 27.87,
  lng: -0.29,
  ...fields,
});

test("a record with a commune_code and no Arabic commune gets it from our Communes, marked derived", () => {
  const row = languageFields(school(), table);
  assert.equal(row.commune_ar, "أدرار");
  assert.equal(row.commune_ar_source, "derived");
});

test("commune_ar sits right after commune, and its _source right after it", () => {
  const keys = Object.keys(languageFields(school(), table));
  assert.deepEqual(keys.slice(keys.indexOf("commune"), keys.indexOf("commune") + 3), [
    "commune",
    "commune_ar",
    "commune_ar_source",
  ]);
});

test("a publisher commune_ar is never changed, and is marked publisher", () => {
  // BaridiMap writes "ادرار" without the hamza; the Communes write "أدرار".
  const row = languageFields(school({ commune_ar: "ادرار" }), table);
  assert.equal(row.commune_ar, "ادرار");
  assert.equal(row.commune_ar_source, "publisher");
});

test("a named source is kept as it is", () => {
  const row = languageFields(school({ commune_ar: "أدرار", commune_ar_source: "osm" }), table);
  assert.equal(row.commune_ar_source, "osm");
});

test("a publisher value arriving on the next pass replaces our derived one", () => {
  const derived = languageFields(school(), table);
  assert.equal(derived.commune_ar_source, "derived");
  // The next fetch carries the publisher's own Arabic, with no _source of ours.
  const { commune_ar_source, ...fetched } = { ...derived, commune_ar: "ادرار" };
  const row = languageFields(fetched, table);
  assert.equal(row.commune_ar, "ادرار");
  assert.equal(row.commune_ar_source, "publisher");
});

test("a derived value follows a corrected Communes name on the next pass", () => {
  const published = school({ commune_ar: "ادرار", commune_ar_source: "derived" });
  const row = languageFields(published, table);
  assert.equal(row.commune_ar, "أدرار");
  assert.equal(row.commune_ar_source, "derived");
});

test("a record with no commune_code is left as it is", () => {
  const record = school({ commune_code: null, commune: "Adrar" });
  assert.deepEqual(languageFields(record, table), record);
});

test("an empty commune_ar counts as missing", () => {
  const row = languageFields(school({ commune_ar: "" }), table);
  assert.equal(row.commune_ar, "أدرار");
  assert.equal(row.commune_ar_source, "derived");
});

test("a second pass changes nothing", () => {
  for (const record of [school(), school({ commune_ar: "ادرار" }), school({ commune_code: null })]) {
    const once = languageFields(record, table);
    assert.deepEqual(languageFields(once, table), once);
    assert.equal(JSON.stringify(languageFields(once, table)), JSON.stringify(once));
  }
});

test("the real Communes table answers by code, padded or not", () => {
  const communes = communeTable();
  assert.equal(communes.size, 1541);
  assert.equal(languageFields(school({ commune_code: "101" }), communes).commune_ar, "أدرار");
});

// The validator's language check (seam 2), over one record and over published data.

const enabled = ["commune_ar"];

test("validation refuses a missing language for an enabled field", () => {
  assert.equal(languageProblems(school(), { enabled }).length, 1);
  assert.equal(languageProblems(school({ commune_ar: "", commune_ar_source: "derived" }), { enabled }).length, 1);
});

test("validation refuses a language field with no _source", () => {
  assert.equal(languageProblems(school({ commune_ar: "أدرار" }), { enabled }).length, 1);
});

test("validation refuses a _source outside publisher, a named source, derived or translation", () => {
  const ok = (source) => languageProblems(school({ commune_ar: "أدرار", commune_ar_source: source }), { enabled, sources: ["osm"] });
  for (const source of ["publisher", "derived", "translation", "osm"]) assert.deepEqual(ok(source), [], source);
  for (const source of ["registry", "", null, "Derived"]) assert.equal(ok(source).length, 1, String(source));
});

test("validation leaves a field alone when the ticket has not enabled it, or the record has no commune_code", () => {
  assert.deepEqual(languageProblems(school(), { enabled: [] }), []);
  assert.deepEqual(languageProblems(school({ commune_code: null }), { enabled }), []);
});

test("every published record with a commune_code has its Arabic commune and a valid _source, placed right after it", () => {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const problems = [];
  let checked = 0;
  for (const pkg of readdirSync(join(root, "packages"))) {
    const dirs = [join(root, "packages", pkg, "data")];
    if (pkg === "dataset") dirs.push(join(root, "packages", pkg, "data", "poste"));
    for (const dir of dirs) {
      if (!existsSync(join(dir, "metadata.json"))) continue;
      const sources = (JSON.parse(readFileSync(join(dir, "metadata.json"), "utf8")).sources ?? []).map((s) => s.key);
      for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && !["metadata.json", "manifest.json", "retired-ids.json"].includes(f))) {
        const rows = JSON.parse(readFileSync(join(dir, file), "utf8"));
        if (!Array.isArray(rows)) continue;
        for (const row of rows) {
          if (row?.commune_code != null) checked++;
          for (const problem of languageProblems(row, { enabled, sources })) problems.push(`${pkg}/${file} id=${row.id}: ${problem}`);
          // Wherever a _source is published, it sits right after its field.
          const keys = Object.keys(row ?? {});
          if ("commune_ar_source" in (row ?? {}) && keys[keys.indexOf("commune_ar") + 1] !== "commune_ar_source")
            problems.push(`${pkg}/${file} id=${row.id}: commune_ar_source is not right after commune_ar`);
        }
      }
    }
  }
  assert.ok(checked > 40000, `checked ${checked}`);
  assert.deepEqual(problems.slice(0, 10), [], `${problems.length} problem(s)`);
});
