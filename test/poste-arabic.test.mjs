// Post office Arabic fields (private tracker #476). Cases are real BaridiMap
// records: an address that only repeats the office's name or its commune gets
// that name's published Arabic, anything else gets null, and nothing is
// transliterated.

import { test } from "node:test";
import assert from "node:assert/strict";
import { postOfficeArabicFields, postOfficeArabicProblems } from "../scripts/lib/poste-arabic.mjs";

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

test("a street address gets null, never a transliteration", () => {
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

test("an address that repeats both, with no Arabic name, gets the Arabic commune", () => {
  const row = postOfficeArabicFields(
    office({ name: "OULED KIHAL", name_ar: "NULL", commune: "OULED KIHAL", commune_ar: "أولاد كحيل", address: "OULED KIHAL" }),
  );
  assert.equal(row.name_ar, null);
  assert.equal(row.address_ar, "أولاد كحيل");
});

test("address_ar sits right after address", () => {
  const keys = Object.keys(postOfficeArabicFields(office({ review_status: "corrected" })));
  assert.equal(keys[keys.indexOf("address") + 1], "address_ar");
});

test("a second pass changes nothing", () => {
  const once = postOfficeArabicFields(office({ name: "ZEHANA", name_ar: "زهانة", address: "ZEHANA" }));
  assert.deepEqual(postOfficeArabicFields(once), once);
});

test("validation refuses an address_ar that is not a published Arabic name of the record", () => {
  assert.deepEqual(postOfficeArabicProblems(office({ address_ar: null })), []);
  assert.deepEqual(postOfficeArabicProblems(office({ address_ar: "أدرار" })), []);
  assert.deepEqual(postOfficeArabicProblems(office({ address_ar: "أدرار م ر" })), []);
  assert.equal(postOfficeArabicProblems(office({ address_ar: "شارع المريتيم" })).length, 1);
  assert.equal(postOfficeArabicProblems(office({})).length, 1, "address_ar missing");
});

test("validation refuses a name_ar with no Arabic text", () => {
  assert.equal(postOfficeArabicProblems(office({ name_ar: "NULL", address_ar: null })).length, 1);
  assert.equal(postOfficeArabicProblems(office({ name_ar: "", address_ar: null })).length, 1);
  assert.deepEqual(postOfficeArabicProblems(office({ name_ar: null, address_ar: null })), []);
});
