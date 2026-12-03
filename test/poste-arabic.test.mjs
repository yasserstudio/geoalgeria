// Post office Arabic fields (private tracker #476). Cases are real BaridiMap
// records: an address that only repeats the office's name or its commune gets
// that name's published Arabic; anything else is left null for the reviewed
// table (translations/poste.json), and validation requires both Arabic fields
// on every office (#492).

import { test } from "node:test";
import assert from "node:assert/strict";
import { postOfficeArabicFields, postOfficeArabicProblems } from "../scripts/lib/poste-arabic.mjs";
import { isGarbled, repairMojibake } from "../scripts/lib/mojibake.mjs";

const office = (fields) => ({
  id: "1",
  name: "ADRAR RP",
  name_ar: "أدرار م ر",
  commune: "ADRAR",
  commune_ar: "أدرار",
  address: "ADRAR CENTRE RUE DES MARYTIM",
  ...fields,
});

test("an address that repeats the name gets the Arabic name", () => {
  const row = postOfficeArabicFields(office({ name: "TIZI NBERBER", name_ar: "تيزي نبربر", address: "TIZI N'BERBER" }));
  assert.equal(row.address_ar, "تيزي نبربر");
});

test("an address that repeats only the commune gets the Arabic commune", () => {
  const row = postOfficeArabicFields(
    office({ name: "IGHIL NSEBT", name_ar: "إغيل نسبت", commune: "BENI DJELLIL", commune_ar: "بني جليل", address: "BENI DJELLIL" }),
  );
  assert.equal(row.address_ar, "بني جليل");
});

test("the name wins when the address repeats both", () => {
  const row = postOfficeArabicFields(office({ name: "ADRAR", name_ar: "أدرار البريد", address: " Adrar " }));
  assert.equal(row.address_ar, "أدرار البريد");
});

test("the derive step leaves a street address null for the translation table", () => {
  assert.equal(postOfficeArabicFields(office()).address_ar, null);
});

test("a name_ar with no Arabic text becomes null, and the commune can still answer", () => {
  const row = postOfficeArabicFields(
    office({ name: "TAMDJET", name_ar: "NULL", commune: "MEDIOUNA", commune_ar: "مديونة", address: "TAMDJET" }),
  );
  assert.equal(row.name_ar, null);
  assert.equal(row.address_ar, null);
  assert.equal(postOfficeArabicFields(office({ name_ar: "" })).name_ar, null);
});

test("a name that repeats the commune, with no Arabic name, gets the Arabic commune as derived (#492)", () => {
  const row = postOfficeArabicFields(
    office({ name: "OULED KIHAL", name_ar: "NULL", commune: "OULED KIHAL", commune_ar: "أولاد كحيل", address: "OULED KIHAL" }),
  );
  assert.equal(row.name_ar, "أولاد كحيل");
  assert.equal(row.name_ar_source, "derived");
  assert.equal(row.address_ar, "أولاد كحيل");
  assert.equal(row.address_ar_source, "derived");
});

test("address_ar and its source sit right after address, name_ar_source after name_ar", () => {
  const keys = Object.keys(postOfficeArabicFields(office({ review_status: "corrected" })));
  assert.deepEqual(keys.slice(keys.indexOf("address"), keys.indexOf("address") + 3), ["address", "address_ar", "address_ar_source"]);
  assert.equal(keys[keys.indexOf("name_ar") + 1], "name_ar_source");
});

test("sources: Algérie Poste's Arabic name is publisher, a copied name is derived, null has no source (#492)", () => {
  const street = postOfficeArabicFields(office());
  assert.equal(street.name_ar_source, "publisher");
  assert.equal(street.address_ar, null);
  assert.equal(street.address_ar_source, null);
  const none = postOfficeArabicFields(office({ name: "TAMDJET", name_ar: "NULL", commune: "MEDIOUNA", commune_ar: "مديونة" }));
  assert.equal(none.name_ar, null);
  assert.equal(none.name_ar_source, null);
});

test("a name_ar we wrote is never taken for the publisher's on the next pass (#492)", () => {
  const ours = postOfficeArabicFields(
    office({ name: "ORAN USTO", name_ar: "وهران يو إس تي أو", name_ar_source: "translation", commune: "ORAN", commune_ar: "وهران", address: "ORAN-USTO" }),
  );
  assert.equal(ours.name_ar, null, "the language pass writes it again from the table");
  assert.equal(ours.name_ar_source, null);
  assert.equal(ours.address_ar, null);
});

test("garbled text is repaired before anything reads it (#492)", () => {
  const once = postOfficeArabicFields(office({ address: "Route Principale, CitÃ© Bensalah", name: "BOUIRA nouveau siÃ©ge" }));
  assert.equal(once.address, "Route Principale, Cité Bensalah");
  assert.equal(once.name, "BOUIRA nouveau siége");
  const twice = postOfficeArabicFields(office({ address: "ROUTE NLE NÃ‚Â°7 " }));
  assert.equal(twice.address, "ROUTE NLE N°7 ");
});

test("garbled text that cannot be decoded is left for a reviewed correction", () => {
  const raw = "BT I N?Â‚Ã‚Â°1 CITE 500 LOGTS";
  assert.equal(repairMojibake(raw), raw);
  assert.equal(isGarbled(raw), true);
  assert.equal(isGarbled("Cité Âge d'or, N° 3"), false);
});

test("a second pass changes nothing", () => {
  for (const fields of [
    { name: "ZEHANA", name_ar: "زهانة", address: "ZEHANA" },
    { name: "OULED KIHAL", name_ar: "NULL", commune: "OULED KIHAL", commune_ar: "أولاد كحيل", address: "CitÃ© OULED KIHAL" },
  ]) {
    const once = postOfficeArabicFields(office(fields));
    assert.deepEqual(postOfficeArabicFields(once), once);
  }
});

const published = (fields) => office({ name_ar_source: "publisher", address_ar: "شارع الشهداء", address_ar_source: "translation", ...fields });

test("validation refuses a derived address_ar that is not a published Arabic name of the record", () => {
  assert.deepEqual(postOfficeArabicProblems(published({})), []);
  assert.deepEqual(postOfficeArabicProblems(published({ address_ar: "أدرار", address_ar_source: "derived" })), []);
  assert.deepEqual(postOfficeArabicProblems(published({ address_ar: "أدرار م ر", address_ar_source: "derived" })), []);
  assert.equal(postOfficeArabicProblems(published({ address_ar: "شارع الشهداء", address_ar_source: "derived" })).length, 1);
  assert.equal(postOfficeArabicProblems(office({ name_ar_source: "publisher" })).length, 1, "address_ar missing");
});

test("validation takes a translated address_ar (the table is checked by the language pass)", () => {
  assert.deepEqual(postOfficeArabicProblems(published({ address_ar: "شارع الشهداء", address_ar_source: "translation" })), []);
});

test("validation refuses a translated address that repeats the name but not its Arabic (#476 rule kept)", () => {
  const usto = { name: "ORAN USTO", name_ar: "وهران الأوستو", name_ar_source: "translation", commune: "ORAN", commune_ar: "وهران", address: "ORAN-USTO" };
  assert.deepEqual(postOfficeArabicProblems(published({ ...usto, address_ar: "وهران الأوستو", address_ar_source: "translation" })), []);
  assert.equal(postOfficeArabicProblems(published({ ...usto, address_ar: "وهران يو إس تي أو", address_ar_source: "translation" })).length, 1);
});

test("validation refuses an Arabic value without its source, or a source without a value", () => {
  assert.equal(postOfficeArabicProblems(published({ address_ar: "أدرار", address_ar_source: null })).length, 1);
  assert.ok(postOfficeArabicProblems(published({ address_ar: null, address_ar_source: "derived" })).some((p) => p.startsWith("address_ar_source")));
  assert.equal(postOfficeArabicProblems(published({ name_ar_source: null })).length, 1);
  assert.equal(postOfficeArabicProblems(published({ name_ar_source: "guess" })).length, 1);
  assert.ok(postOfficeArabicProblems(published({ name_ar: null })).some((p) => p.startsWith("name_ar_source")));
});

test("validation refuses a derived name_ar that is not the Arabic commune", () => {
  assert.deepEqual(postOfficeArabicProblems(published({ name_ar: "أدرار", name_ar_source: "derived" })), []);
  assert.equal(postOfficeArabicProblems(published({ name_ar: "تيمي", name_ar_source: "derived" })).length, 1);
});

test("validation refuses a name_ar with no Arabic text", () => {
  assert.equal(postOfficeArabicProblems(published({ name_ar: "NULL" })).length, 1);
  assert.equal(postOfficeArabicProblems(published({ name_ar: "" })).length, 1);
});

test("validation refuses garbled text in the name or address (#492)", () => {
  assert.equal(postOfficeArabicProblems(published({ address: "CitÃ© Bensalah" })).length, 1);
  assert.equal(postOfficeArabicProblems(published({ name: "N\u00c2\u00b0 3" })).length, 1);
});

test("validation requires an Arabic name and address on every office: three languages (#492)", () => {
  const noAddress = postOfficeArabicProblems(published({ address_ar: null, address_ar_source: null }));
  assert.deepEqual(noAddress, ['address_ar is null; every office needs an Arabic address (translations/poste.json)']);
  const noName = postOfficeArabicProblems(published({ name_ar: null, name_ar_source: null }));
  assert.deepEqual(noName, ['name_ar is null; every office needs an Arabic name (translations/poste.json)']);
  const latin = postOfficeArabicProblems(published({ address_ar: "CAPER" }));
  assert.deepEqual(latin, ['address_ar "CAPER" has no Arabic text']);
});
