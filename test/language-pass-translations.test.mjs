// The language pass reading a package's translation table (ADR 0007, private tracker
// #491). A record and the table go in; the published record comes out with each
// missing language filled from a checked table entry, marked `translation`, and
// placed right after the field it translates. Cases are real records: a sports hall
// from the MJS SIG, a clinic whose Arabic label our own fetch script wrote, and a
// vocational-training centre whose type label MFEP publishes in Arabic.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { languageFields, languageProblems, textMatchKey, translationTable } from "../scripts/lib/language-pass.mjs";

const communes = new Map();

const sportsTable = {
  package: "sports",
  fields: [{ field: "type_label", source: "type_label_fr", lang: "fr", fill: { ar: "type_label_ar", en: "type_label_en" } }],
  entries: [
    { field: "type_label", text: "Salle OMS", ar: "قاعة متعددة الرياضات", en: "Sports hall", review: "checked" },
    { field: "type_label", text: "Grand stade", ar: "ملعب كبير", en: "Major stadium", review: "pending" },
  ],
};

const hall = (fields = {}) => ({
  id: "00012",
  name: "Salle OMS 1er Novembre",
  type: "SOMS",
  type_label_fr: "Salle OMS",
  daira: "Adrar",
  ...fields,
});

test("a type label with no Arabic or English gets both from the table, marked translation", () => {
  const row = languageFields(hall(), communes, sportsTable);
  assert.equal(row.type_label_ar, "قاعة متعددة الرياضات");
  assert.equal(row.type_label_ar_source, "translation");
  assert.equal(row.type_label_en, "Sports hall");
  assert.equal(row.type_label_en_source, "translation");
});

test("the filled languages sit right after the source label, each followed by its _source", () => {
  const keys = Object.keys(languageFields(hall(), communes, sportsTable));
  assert.deepEqual(keys.slice(keys.indexOf("type_label_fr"), keys.indexOf("type_label_fr") + 6), [
    "type_label_fr",
    "type_label_ar",
    "type_label_ar_source",
    "type_label_en",
    "type_label_en_source",
    "daira",
  ]);
});

test("the source label itself is never changed and carries no _source", () => {
  const row = languageFields(hall(), communes, sportsTable);
  assert.equal(row.type_label_fr, "Salle OMS");
  assert.equal("type_label_fr_source" in row, false);
});

test("an entry still pending review is not published", () => {
  const row = languageFields(hall({ type_label_fr: "Grand stade" }), communes, sportsTable);
  assert.equal("type_label_ar" in row, false);
  assert.equal("type_label_en" in row, false);
});

test("a label the table does not have leaves the record as it is", () => {
  const record = hall({ type_label_fr: "Patinoire" });
  assert.deepEqual(languageFields(record, communes, sportsTable), record);
});

test("a publisher or named-source Arabic label is kept; only the missing English is filled", () => {
  const row = languageFields(hall({ type_label_ar: "قاعة أومنيسبور", type_label_ar_source: "publisher" }), communes, sportsTable);
  assert.equal(row.type_label_ar, "قاعة أومنيسبور");
  assert.equal(row.type_label_ar_source, "publisher");
  assert.equal(row.type_label_en_source, "translation");
});

test("an unmarked Arabic label our own fetch script wrote is replaced by the table and marked translation", () => {
  const table = {
    package: "cliniques",
    fields: [{ field: "type_label", source: "type_label_fr", lang: "fr", fill: { ar: "type_label_ar", en: "type_label_en" }, ours: ["ar"] }],
    entries: [{ field: "type_label", text: "Polyclinique", ar: "عيادة متعددة الخدمات", en: "Polyclinic", review: "checked" }],
  };
  const clinic = { id: "cl-1", type: "polyclinique", type_label_fr: "Polyclinique", type_label_ar: "عيادة متعددة التخصصات", commune: "Adrar" };
  const row = languageFields(clinic, communes, table);
  assert.equal(row.type_label_ar, "عيادة متعددة الخدمات");
  assert.equal(row.type_label_ar_source, "translation");
  assert.deepEqual(Object.keys(row).slice(2, 7), ["type_label_fr", "type_label_ar", "type_label_ar_source", "type_label_en", "type_label_en_source"]);
});

test("an Arabic source label fills French and English after it", () => {
  const table = {
    package: "formation-professionnelle",
    fields: [{ field: "type_label", source: "type_label", lang: "ar", fill: { fr: "type_label_fr", en: "type_label_en" } }],
    entries: [
      {
        field: "type_label",
        text: "مركز التكوين المهني والتمهين",
        fr: "Centre de formation professionnelle et d'apprentissage",
        en: "Vocational Training and Apprenticeship Centre",
        review: "checked",
      },
    ],
  };
  const centre = { id: "00002", type: "cfpa", type_label: "مركز التكوين المهني والتمهين", abreviation: "CFPA" };
  const row = languageFields(centre, communes, table);
  assert.deepEqual(Object.keys(row), ["id", "type", "type_label", "type_label_fr", "type_label_fr_source", "type_label_en", "type_label_en_source", "abreviation"]);
  assert.equal(row.type_label, "مركز التكوين المهني والتمهين");
  assert.equal(row.type_label_fr_source, "translation");
});

test("an entry keyed by id applies to that record only while its source text is unchanged", () => {
  const table = {
    package: "sports",
    fields: [{ field: "type_label", source: "type_label_fr", lang: "fr", fill: { ar: "type_label_ar", en: "type_label_en" } }],
    entries: [{ field: "type_label", id: "00012", text: "Salle OMS", ar: "قاعة متعددة الرياضات", en: "Sports hall", review: "checked" }],
  };
  assert.equal(languageFields(hall(), communes, table).type_label_en, "Sports hall");
  assert.equal("type_label_en" in languageFields(hall({ id: "00013" }), communes, table), false);
  // The source text changed since it was translated: the entry is outdated, not applied.
  assert.equal("type_label_en" in languageFields(hall({ type_label_fr: "Salle spécialisée" }), communes, table), false);
});

test("a corrected table entry replaces our earlier translation on the next pass", () => {
  const published = languageFields(hall(), communes, sportsTable);
  const corrected = structuredClone(sportsTable);
  corrected.entries[0].en = "Multi-sports hall";
  assert.equal(languageFields(published, communes, corrected).type_label_en, "Multi-sports hall");
});

test("a second pass changes nothing", () => {
  const once = languageFields(hall(), communes, sportsTable);
  assert.equal(JSON.stringify(languageFields(once, communes, sportsTable)), JSON.stringify(once));
});

test("validation refuses a label without its English, or a filled language without _source", () => {
  const options = { enabled: [], sources: [], translations: sportsTable };
  assert.deepEqual(languageProblems(hall(), options), ["type_label_ar is missing", "type_label_en is missing"]);
  assert.deepEqual(languageProblems(languageFields(hall(), communes, sportsTable), options), []);
  const unmarked = { ...languageFields(hall(), communes, sportsTable) };
  delete unmarked.type_label_en_source;
  assert.deepEqual(languageProblems(unmarked, options), ["type_label_en_source is missing"]);
  assert.deepEqual(languageProblems({ ...unmarked, type_label_en_source: "google" }, options).length, 1);
});

test("a translation whose entry is withdrawn is removed, so the validator then fails", () => {
  const published = languageFields(hall(), communes, sportsTable);
  const withdrawn = structuredClone(sportsTable);
  withdrawn.entries[0].review = "pending";
  const row = languageFields(published, communes, withdrawn);
  for (const key of ["type_label_ar", "type_label_ar_source", "type_label_en", "type_label_en_source"]) assert.equal(key in row, false, key);
  assert.deepEqual(languageProblems(row, { enabled: [], translations: withdrawn }), ["type_label_ar is missing", "type_label_en is missing"]);
});

test("a translation of an older source text is removed when the source changes", () => {
  const published = languageFields(hall(), communes, sportsTable);
  const row = languageFields({ ...published, type_label_fr: "Patinoire" }, communes, sportsTable);
  assert.equal("type_label_ar" in row, false);
  assert.equal("type_label_en" in row, false);
});

test("validation refuses a published translation that is not the table's checked one", () => {
  const published = languageFields(hall(), communes, sportsTable);
  const options = { enabled: [], translations: sportsTable };
  assert.deepEqual(languageProblems({ ...published, type_label_en: "Gym" }, options), [
    'type_label_en "Gym" is not the checked translation in translations/sports.json',
  ]);
  // A publisher value is the publisher's to word; the table does not judge it.
  assert.deepEqual(languageProblems({ ...published, type_label_ar: "قاعة", type_label_ar_source: "publisher" }, options), []);
});

// Seam 2: the published data. Every type label in every package is a source field of
// its package's translation table, so a new package or label field cannot ship in one
// language; the validator then checks each language and its _source on every row.
test("every published label field is translated by its package's table", () => {
  const packages = join(dirname(fileURLToPath(import.meta.url)), "..", "packages");
  const LABEL = /^(?:[a-z]+_)?label(?:_fr)?$|^[a-z]+_label_ar$/;
  const uncovered = [];
  let rows = 0;
  for (const pkg of readdirSync(packages)) {
    const dir = join(packages, pkg, "data");
    if (!existsSync(dir)) continue;
    const table = translationTable(pkg);
    const covered = new Set((table?.fields ?? []).flatMap((f) => [f.source, ...Object.values(f.fill)].flat()));
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "metadata.json")) {
      const data = JSON.parse(readFileSync(join(dir, file), "utf8"));
      if (!Array.isArray(data)) continue;
      const seen = new Set();
      for (const row of data) if (row && typeof row === "object") for (const key of Object.keys(row)) if (LABEL.test(key)) seen.add(key);
      for (const key of seen) if (!covered.has(key)) uncovered.push(`${pkg}/${file} ${key}`);
      if (seen.size) rows += data.length;
    }
  }
  assert.deepEqual(uncovered, []);
  assert.ok(rows >= 26125, `checked ${rows} labelled rows`);
});

test("a draft table is not applied, so a half-written table never empties published fields (#492)", () => {
  const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "translations");
  const drafts = readdirSync(dir)
    .filter((f) => f.endsWith(".json") && f !== "glossary.json")
    .filter((f) => JSON.parse(readFileSync(join(dir, f), "utf8")).draft === true);
  for (const file of drafts) assert.equal(translationTable(file.replace(/\.json$/, "")), null, file);
});

test("a table field scoped to one file leaves the package's other files alone (#492)", () => {
  const table = {
    package: "poste",
    fields: [{ field: "name", source: "name", lang: "fr", file: "postoffices.json", fill: { ar: "name_ar" } }],
    entries: [{ field: "name", text: "ORAN USTO", ar: "وهران الأوستو", review: "checked" }],
  };
  const office = { id: "3984", name: "ORAN USTO", name_ar: null };
  const atm = { id: "11610", name: "ORAN USTO" };
  assert.equal(languageFields(office, communes, table, "postoffices.json").name_ar, "وهران الأوستو");
  assert.deepEqual(languageFields(atm, communes, table, "atms.json"), atm);
  assert.deepEqual(languageProblems(atm, { enabled: [], translations: table, file: "atms.json" }), []);
  assert.equal(languageProblems({ id: "1", name: "X" }, { enabled: [], translations: table, file: "postoffices.json" }).length, 1);
});

// Two fields can fill the same label from different source text, one file each: buses
// Lines take their Arabic from the Latin `name`, Operators from `name_fr`, since an
// Operator's `name` is a short label such as "ETO" (#610).
test("a table field may name several files, and a file it does not name is left alone (#610)", () => {
  const table = {
    package: "buses",
    fields: [
      { field: "name", source: "name", lang: "fr", script: "latin", file: ["lines.json", "stations.json"], fill: { ar: "name_ar" } },
      { field: "operator_name", source: "name_fr", lang: "fr", script: "latin", file: "operators.json", fill: { ar: "name_ar" } },
    ],
    entries: [
      { field: "name", text: "Gare routière", ar: "المحطة البرية", review: "checked" },
      { field: "operator_name", text: "Entreprise de transport d'Oran", ar: "مؤسسة النقل لوهران", review: "checked" },
    ],
  };
  const station = { id: "s1", name: "Gare routière", name_ar: null };
  const operator = { id: "etus-oran", name: "ETO", name_fr: "Entreprise de transport d'Oran", name_ar: null };
  assert.equal(languageFields(station, communes, table, "stations.json").name_ar, "المحطة البرية");
  const out = languageFields(operator, communes, table, "operators.json");
  assert.equal(out.name_ar, "مؤسسة النقل لوهران");
  assert.equal(out.name_ar_source, "translation");
  assert.deepEqual(languageProblems(out, { enabled: [], translations: table, file: "operators.json" }), []);
  // The French name changes: our Arabic of the old one no longer ships.
  const renamed = { ...out, name_fr: "Entreprise de transport urbain et suburbain d'Oran" };
  assert.equal(languageFields(renamed, communes, table, "operators.json").name_ar, undefined);
});

// Casing at the source (#536, #537) never re-keys a table: lookup by text ignores case.
const capitalsTable = {
  package: "poste",
  fields: [{ field: "name", source: "name", lang: "fr", fill: { ar: "name_ar" } }],
  entries: [
    { field: "name", text: "ADRAR RP", ar: "أدرار القباضة الرئيسية", review: "checked" },
    { field: "name", id: "poste:01-002", text: "REGGANE CENTRE", ar: "رقان المركز", review: "checked" },
    { field: "name", text: "RUE 1 ER NOVEMBRE", ar: "شارع أول نوفمبر", review: "checked" },
  ],
};

test("a cased source value finds its table entry written in capitals", () => {
  const row = languageFields({ id: "poste:01-001", name: "Adrar RP" }, communes, capitalsTable);
  assert.equal(row.name_ar, "أدرار القباضة الرئيسية");
  assert.equal(row.name_ar_source, "translation");
  assert.deepEqual(languageProblems(row, { enabled: [], translations: capitalsTable }), []);
});

test("an entry keyed by id still applies once its source text is cased", () => {
  const row = languageFields({ id: "poste:01-002", name: "Reggane Centre" }, communes, capitalsTable);
  assert.equal(row.name_ar, "رقان المركز");
});

test("a cased value whose ordinal was joined (1 ER to 1er, #586) finds its entry in capitals", () => {
  const row = languageFields({ id: "poste:01-003", name: "Rue 1er Novembre" }, communes, capitalsTable);
  assert.equal(row.name_ar, "شارع أول نوفمبر");
});

test("checked text entries that differ only by case agree on every language, since lookup ignores case", () => {
  const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "translations");
  const conflicts = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "glossary.json")) {
    const seen = new Map();
    for (const entry of JSON.parse(readFileSync(join(dir, file), "utf8")).entries ?? []) {
      if (entry.id != null || entry.review !== "checked") continue;
      const key = `${entry.field}\u0000${textMatchKey(entry.text)}`;
      const langs = JSON.stringify([entry.ar, entry.fr, entry.en]);
      if (seen.has(key) && seen.get(key) !== langs) conflicts.push(`${file} ${entry.field}: ${entry.text}`);
      seen.set(key, langs);
    }
  }
  assert.deepEqual(conflicts, []);
});

// Mosques from Wikidata whose only label is English (#496, Owner 12 Dec 2026): the
// fetch put that English label in name_fr too. The table reads the English name as
// its source and writes our French and Arabic; an unmarked name_fr is ours to replace
// only on a record the table has a checked entry for, so an OpenStreetMap mosque's
// own French name is kept.
const mosqueTable = {
  package: "mosquees",
  fields: [{ field: "name", source: "name", lang: "en", fill: { fr: "name_fr", ar: "name_ar" }, ours_if_entry: ["fr"] }],
  entries: [
    {
      field: "name",
      text: "Imam Malik bin Anas mosque in Akabli",
      fr: "Mosquée Imam Malik ibn Anas",
      ar: "مسجد الإمام مالك بن أنس",
      review: "checked",
    },
  ],
};

const wikidataMosque = (fields = {}) => ({
  id: "01-0001",
  name: "Imam Malik bin Anas mosque in Akabli",
  name_fr: "Imam Malik bin Anas mosque in Akabli",
  name_ar: null,
  wilaya_code: "01",
  source: "wikidata",
  ...fields,
});

test("an English source name fills French and Arabic, replacing the English label in name_fr (#496)", () => {
  const row = languageFields(wikidataMosque(), communes, mosqueTable);
  assert.equal(row.name, "Imam Malik bin Anas mosque in Akabli");
  assert.equal(row.name_fr, "Mosquée Imam Malik ibn Anas");
  assert.equal(row.name_fr_source, "translation");
  assert.equal(row.name_ar, "مسجد الإمام مالك بن أنس");
  assert.equal(row.name_ar_source, "translation");
  assert.deepEqual(languageProblems(row, { enabled: [], translations: mosqueTable }), []);
});

test("an unmarked French name with no table entry is the publisher's and is kept (#496)", () => {
  const osm = { id: "16-0001", name: "Mosquée El Feth", name_fr: "Mosquée El Feth", name_ar: "مسجد الفتح", source: "osm" };
  const row = languageFields(osm, communes, mosqueTable);
  assert.equal(row.name_fr, "Mosquée El Feth");
  assert.equal(row.name_fr_source, "publisher");
  assert.equal(row.name_ar_source, "publisher");
});

test("an English source name passes twice to the same record (#496)", () => {
  const once = languageFields(wikidataMosque(), communes, mosqueTable);
  assert.deepEqual(languageFields(once, communes, mosqueTable), once);
});

test("a merged mosque keeps OpenStreetMap's French name even when its English label has an entry (#496)", () => {
  const merged = wikidataMosque({ name_fr: "Mosquée Imam Malik", source: "wikidata+osm" });
  const row = languageFields(merged, communes, mosqueTable);
  assert.equal(row.name_fr, "Mosquée Imam Malik");
  assert.equal(row.name_fr_source, "publisher");
  assert.equal(row.name_ar, "مسجد الإمام مالك بن أنس");
});

// A `name` or `address` field mixes scripts: most mosques and most pharmacy
// addresses are already Arabic. `script: "latin"` scopes a table field to records
// whose source text is Latin only, so an Arabic name is neither filled nor required
// to carry the other languages by this table (#496).
const latinOnlyTable = {
  ...mosqueTable,
  fields: [{ ...mosqueTable.fields[0], script: "latin" }],
};

test("a Latin-only table field leaves an Arabic source name alone (#496)", () => {
  const arabic = { id: "16-0002", name: "مسجد الفتح", name_ar: "مسجد الفتح", source: "osm" };
  const row = languageFields(arabic, communes, latinOnlyTable);
  assert.deepEqual(row, arabic);
  assert.deepEqual(languageProblems(row, { enabled: [], translations: latinOnlyTable }), []);
});

test("a Latin-only table field leaves a mixed-script source name alone (#496)", () => {
  const mixed = { id: "16-0003", name: "Mosquée El Feth مسجد الفتح", name_ar: null, source: "osm" };
  assert.deepEqual(languageFields(mixed, communes, latinOnlyTable), mixed);
  assert.deepEqual(languageProblems(mixed, { enabled: [], translations: latinOnlyTable }), []);
});

test("a Latin-only table field still fills and checks a Latin source name (#496)", () => {
  const row = languageFields(wikidataMosque(), communes, latinOnlyTable);
  assert.equal(row.name_ar, "مسجد الإمام مالك بن أنس");
  assert.deepEqual(languageProblems(row, { enabled: [], translations: latinOnlyTable }), []);
  const unfilled = wikidataMosque({ name: "Another mosque", name_fr: "Another mosque" });
  assert.match(languageProblems(languageFields(unfilled, communes, latinOnlyTable), { enabled: [], translations: latinOnlyTable }).join("\n"), /name_ar is missing/);
});

test("a table field with an unknown script is refused (#496)", () => {
  const typo = { ...mosqueTable, fields: [{ ...mosqueTable.fields[0], script: "Latin" }] };
  assert.throws(() => languageFields(wikidataMosque(), communes, typo), /unknown script "Latin"/);
});

test("a translation is removed and refused once its source text is no longer Latin-only (#496)", () => {
  const filled = languageFields(wikidataMosque(), communes, latinOnlyTable);
  const nowMixed = { ...filled, name: "Imam Malik bin Anas mosque in Akabli مسجد" };
  assert.match(languageProblems(nowMixed, { enabled: [], translations: latinOnlyTable }).join("\n"), /name_ar.*not covered/);
  const row = languageFields(nowMixed, communes, latinOnlyTable);
  assert.equal(row.name_ar, undefined);
  assert.equal(row.name_fr, undefined);
});

// Most Arabic-only names keep their Arabic in `name` itself, with no Latin name on
// the record at all (#611). `script: "arabic"` scopes a table field to those records:
// the source text is Arabic with no Latin letter, and neither `name` nor a fill field
// holds a Latin name we did not write.
const arabicOnlyTable = {
  package: "protection-civile",
  fields: [{ field: "name", source: "name", lang: "ar", fill: { fr: "name_fr", en: "name_en" }, script: "arabic" }],
  entries: [
    { field: "name", text: "الوحدة الرئيسية أدرار", fr: "Unité principale d'Adrar", en: "Adrar Main Unit", review: "checked" },
  ],
};

const unit = (fields = {}) => ({ id: "01-001", name: "الوحدة الرئيسية أدرار", name_ar: "الوحدة الرئيسية أدرار", wilaya_code: "01", ...fields });

test("an Arabic-only name fills French and English, marked translation (#611)", () => {
  const row = languageFields(unit(), communes, arabicOnlyTable);
  assert.equal(row.name_fr, "Unité principale d'Adrar");
  assert.equal(row.name_fr_source, "translation");
  assert.equal(row.name_en, "Adrar Main Unit");
  assert.equal(row.name_en_source, "translation");
  assert.deepEqual(languageProblems(row, { enabled: [], translations: arabicOnlyTable }), []);
  assert.deepEqual(languageFields(row, communes, arabicOnlyTable), row);
});

test("an Arabic-only name with no checked entry is refused (#611)", () => {
  const other = unit({ name: "الوحدة الثانوية أولف", name_ar: "الوحدة الثانوية أولف" });
  assert.match(languageProblems(languageFields(other, communes, arabicOnlyTable), { enabled: [], translations: arabicOnlyTable }).join("\n"), /name_fr is missing/);
});

test("an Arabic-only table field leaves Latin and mixed source names alone (#611)", () => {
  for (const name of ["Unité principale Adrar", "Unité principale الوحدة الرئيسية"]) {
    const row = unit({ name });
    assert.deepEqual(languageFields(row, communes, arabicOnlyTable), row);
    assert.deepEqual(languageProblems(row, { enabled: [], translations: arabicOnlyTable }), []);
  }
});

test("an Arabic name whose record already has a publisher Latin name is not covered (#611)", () => {
  const ecole = { id: "e1", name: "ثانوية قروط بوعلام", name_fr: "Lycée Kerrouat Boualem", name_ar: "ثانوية قروط بوعلام" };
  assert.deepEqual(languageFields(ecole, communes, arabicOnlyTable), ecole);
  assert.deepEqual(languageProblems(ecole, { enabled: [], translations: arabicOnlyTable }), []);
  const jeunesse = { id: "j1", name: "Maison de jeunes", name_ar: "الوحدة الرئيسية أدرار" };
  const byNameAr = { ...arabicOnlyTable, fields: [{ ...arabicOnlyTable.fields[0], source: "name_ar" }] };
  assert.deepEqual(languageFields(jeunesse, communes, byNameAr), jeunesse);
});

test("a publisher Latin name arriving later removes our translations (#611)", () => {
  const filled = languageFields(unit(), communes, arabicOnlyTable);
  const { name_fr_source: _ours, ...published } = { ...filled, name_fr: "Unité principale Adrar (DGPC)" };
  assert.match(languageProblems(published, { enabled: [], translations: arabicOnlyTable }).join("\n"), /name_en.*not covered/);
  const row = languageFields(published, communes, arabicOnlyTable);
  assert.equal(row.name_fr, "Unité principale Adrar (DGPC)");
  assert.equal(row.name_en, undefined);
});

// jeunesse publishes an Arabic name in `name` on some records and only in `name_ar` on
// others: a field whose source lists both reads the first one set (#611).
test("a table field with a list of sources reads the first one set (#611)", () => {
  const table = {
    ...arabicOnlyTable,
    fields: [{ ...arabicOnlyTable.fields[0], source: ["name", "name_ar"] }],
    entries: [
      ...arabicOnlyTable.entries,
      { field: "name", text: "دار الشباب أولف", fr: "Maison de jeunes d'Aoulef", en: "Aoulef Youth Centre", review: "checked" },
    ],
  };
  const fromName = languageFields(unit({ name_ar: "دار الشباب أولف" }), communes, table);
  assert.equal(fromName.name_en, "Adrar Main Unit");
  const { name: _name, ...noName } = unit({ name_ar: "دار الشباب أولف" });
  const fromNameAr = languageFields(noName, communes, table);
  assert.equal(fromNameAr.name_fr, "Maison de jeunes d'Aoulef");
  assert.equal(fromNameAr.name_en_source, "translation");
  for (const row of [fromName, fromNameAr]) {
    assert.deepEqual(languageProblems(row, { enabled: [], translations: table }), []);
    assert.deepEqual(languageFields(row, communes, table), row);
  }
  assert.deepEqual(languageFields({ id: "x", wilaya_code: "01" }, communes, table), { id: "x", wilaya_code: "01" });
});

test("an entry matches its source text whether the name dash is raw or folded (#611)", () => {
  // The writer translates before foldNameDashes turns a name's en dash into " - ",
  // and the validator reads the folded text: one entry has to serve both.
  const table = {
    ...arabicOnlyTable,
    entries: [{ field: "name", text: "معهد - ابن رشد", fr: "Institut, Ibn Rochd", en: "Institute, Ibn Rochd", review: "checked" }],
  };
  const raw = languageFields(unit({ name: "معهد – ابن رشد" }), communes, table);
  assert.equal(raw.name_fr, "Institut, Ibn Rochd");
  const folded = { ...raw, name: "معهد - ابن رشد" };
  assert.deepEqual(languageProblems(folded, { enabled: [], translations: table }), []);
});
