// Garbled text gate (private tracker #524). Cases are real Djezzy 5G site names
// that shipped double-encoded: validation refuses any published string that
// still holds a garbled UTF-8 sequence, whatever the package or field.

import { test } from "node:test";
import assert from "node:assert/strict";
import { garbledErrors, repairMojibake } from "../scripts/lib/mojibake.mjs";

test("a published string still holding garbled text is an error naming where it is", () => {
  const json = [
    { id: "djezzy-6dde442f3f", name: "HÃ´tel Holiday Inn", address: null },
    { id: "djezzy-5a131f35f7", name: "Cite Universitaire N°02", address: "Cite Universitaire NÂ°02" },
  ];
  assert.deepEqual(garbledErrors([{ label: "telecom/5g-djezzy.json", json }]), [
    'telecom/5g-djezzy.json: garbled text at /0/name "HÃ´tel Holiday Inn", repair it or correct it in quality/overrides/',
    'telecom/5g-djezzy.json: garbled text at /1/address "Cite Universitaire NÂ°02", repair it or correct it in quality/overrides/',
  ]);
});

test("clean text, accented Latin and Arabic pass", () => {
  const json = [{ id: "djezzy-8532f71e59", name: "Cité EPLF Beb Ezzouar", name_ar: "حي", note: "Âge d'or, N° 3" }];
  assert.deepEqual(garbledErrors([{ label: "telecom/5g-djezzy.json", json }]), []);
});

test("the Djezzy names the writer repairs come out clean", () => {
  assert.equal(repairMojibake("UniversitÃ© 20 Aout 1955_Skikda"), "Université 20 Aout 1955_Skikda");
  assert.equal(repairMojibake("Zone de DepÃ´t"), "Zone de Depôt");
  assert.equal(repairMojibake("Micro_Hechemi_BvnÂ°3"), "Micro_Hechemi_Bvn°3");
});
