// Place-like names (private tracker #493): a 5G coverage point or an ATM whose name is
// only a Commune of its own wilaya, with at most a trailing number, gets that Commune's
// Arabic name as `name_ar`, marked derived. Cases are real records from
// packages/telecom and packages/poste.

import { test } from "node:test";
import assert from "node:assert/strict";
import { languageFields, languageProblems } from "../scripts/lib/language-pass.mjs";
import { placeNameArabic, PLACE_NAME_FILES } from "../scripts/lib/place-name-ar.mjs";
import { canonicalCommunes } from "../scripts/lib/commune-index.mjs";

const site = (fields = {}) => ({
  id: "mobilis-x",
  name: "El Bouni",
  wilaya_code: "23",
  commune_code: null,
  commune: "EL BOUNI",
  lat: 36.86,
  lng: 7.72,
  ...fields,
});

test("a name that is only a Commune of the wilaya gets its Arabic name", () => {
  assert.equal(placeNameArabic(site()), "البوني");
});

test("a trailing number after a space, an underscore or glued to the name is kept as written", () => {
  assert.equal(placeNameArabic(site({ name: "El Bouni 2" })), "البوني 2");
  assert.equal(placeNameArabic(site({ name: "El Bouni_02" })), "البوني 02");
  assert.equal(placeNameArabic(site({ name: "El Bouni1" })), "البوني 1");
});

test("case, accents and separators are ignored", () => {
  assert.equal(placeNameArabic(site({ name: "EL-BOUNI" })), "البوني");
});

test("a name that is more than a Commune, or a Commune of another wilaya, gets nothing", () => {
  assert.equal(placeNameArabic(site({ name: "El Bouni Centre" })), null);
  assert.equal(placeNameArabic(site({ name: "Hippodrome" })), null);
  assert.equal(placeNameArabic(site({ name: "Adrar" })), null);
});

test("the record's own commune_code wins over a same-named Commune", () => {
  assert.equal(placeNameArabic(site({ name: "Annaba", commune_code: "2301", wilaya_code: "23" })), "عنابة");
});

test("only the opted-in files get the field, placed after name with its _source", () => {
  const out = languageFields(site(), new Map(), null, "5g-mobilis.json");
  const keys = Object.keys(out);
  assert.deepEqual(keys.slice(keys.indexOf("name"), keys.indexOf("name") + 3), ["name", "name_ar", "name_ar_source"]);
  assert.equal(out.name_ar, "البوني");
  assert.equal(out.name_ar_source, "derived");
  assert.equal("name_ar" in languageFields(site(), new Map(), null, "stores.json"), false);
  assert.ok(PLACE_NAME_FILES.has("atms.json"));
});

test("an unmatched name in an opted-in file gets no field at all", () => {
  assert.equal("name_ar" in languageFields(site({ name: "Hippodrome" }), new Map(), null, "5g-djezzy.json"), false);
});

test("a publisher name_ar is kept, and a second pass changes nothing", () => {
  const kept = languageFields(site({ name_ar: "البوني المركز" }), new Map(), null, "atms.json");
  assert.equal(kept.name_ar, "البوني المركز");
  assert.equal(kept.name_ar_source, "publisher");
  const once = languageFields(site(), new Map(), null, "atms.json");
  assert.deepEqual(languageFields(once, new Map(), null, "atms.json"), once);
});

test("a derived name that no longer matches is removed on the next pass", () => {
  const once = languageFields(site(), new Map(), null, "atms.json");
  const renamed = languageFields({ ...once, name: "Hippodrome" }, new Map(), null, "atms.json");
  assert.equal("name_ar" in renamed, false);
  assert.equal("name_ar_source" in renamed, false);
});

test("validation refuses a name_ar with no _source, or a derived one the rule no longer gives", () => {
  const opts = { enabled: ["commune_ar"], file: "atms.json" };
  assert.deepEqual(languageProblems(site({ name_ar: "البوني" }), opts), ["name_ar_source is missing"]);
  const stale = { ...languageFields(site(), new Map(), null, "atms.json"), name: "Hippodrome" };
  assert.equal(languageProblems(stale, opts).length, 1);
  assert.deepEqual(languageProblems(languageFields(site(), new Map(), null, "atms.json"), opts), []);
});

test("a translation of a place-like name gives way to the derived one", () => {
  const out = languageFields(site({ name_ar: "بوني", name_ar_source: "translation" }), new Map(), null, "atms.json");
  assert.equal(out.name_ar, "البوني");
  assert.equal(out.name_ar_source, "derived");
});

test("separators are ignored like #476: Birkhadem and Bir Khadem are one name", () => {
  const birkhadem = canonicalCommunes.find((c) => c.name_fr === "Birkhadem");
  const out = placeNameArabic({ name: "Bir Khadem 4", wilaya_code: birkhadem.wilaya_code });
  assert.equal(out, `${birkhadem.name_ar} 4`);
});
