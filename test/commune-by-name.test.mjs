// The commune-by-name join (private tracker #490): a record with a commune label and
// no commune_code gets the one Commune that label names in its wilaya, or a reason it
// was left alone. Cases are real records from mobilis pdv.json (no coordinates) and
// sports facilities.json (SIG coordinates, used only as a check).

import { test } from "node:test";
import assert from "node:assert/strict";
import { communeByName, withCommuneByName } from "../scripts/lib/commune-by-name.mjs";

const pdv = (wilaya_code, commune) => ({
  id: "pdv-x",
  name: "PDV",
  wilaya_code,
  commune_code: null,
  commune,
  lat: null,
  lng: null,
});

test("an exact current label resolves in its own wilaya", () => {
  const got = communeByName(pdv("01", "ADRAR"));
  assert.equal(got.commune_code, "0101");
  assert.equal(got.wilaya_code, "01");
});

test("a spelling within the edit tolerance resolves when it is the only near name", () => {
  // Mobilis writes AIN OULMANE, the table has Ain Oulmene.
  assert.equal(communeByName(pdv("19", "AIN OULMANE")).commune_code, "1928");
  // The compact form of a name written with an apostrophe.
  assert.equal(communeByName(pdv("05", "TKOUT")).commune_code, "0544");
});

test("a commune now in a 2026 wilaya moves the record there and keeps the published wilaya", () => {
  // Aflou was in Laghouat (03); since Decree 26-206 it is in wilaya 59.
  const got = communeByName(pdv("03", "AFLOU"));
  assert.equal(got.commune_code, "0319");
  assert.equal(got.wilaya_code, "59");
  assert.equal(got.source_wilaya_code, "03");
});

test("two equally near names, an abbreviation and no label go to review", () => {
  assert.match(communeByName(pdv("19", "TELAA")).review, /more than one/);
  assert.match(communeByName(pdv("34", "B. B. ARRERIDJ")).review, /no commune/);
  assert.match(communeByName(pdv("01", null)).review, /no commune label/);
});

test("a short name gets a tighter tolerance", () => {
  // CHORFA is two edits from Annaba's Cheurfa: too loose for six letters.
  assert.match(communeByName(pdv("23", "CHORFA")).review, /no commune/);
});

test("a coordinate far from the named commune sends the record to review", () => {
  // sports 00277: labelled AFLOU, but the SIG point is in Laghouat, 79 km away.
  const got = communeByName({ ...pdv("03", "AFLOU"), lat: 33.7953, lng: 2.8647 });
  assert.equal(got.commune_code, undefined);
  assert.match(got.review, /outside Aflou, \d+ km from its centre/);
});

test("a coordinate inside the named commune confirms it", () => {
  const got = communeByName({ ...pdv("01", "ADRAR"), lat: 27.8806, lng: -0.2857 });
  assert.equal(got.commune_code, "0101");
});

test("withCommuneByName fills only a missing code and keeps field order", () => {
  const coded = { ...pdv("01", "ADRAR"), commune_code: "0102" };
  assert.equal(withCommuneByName(coded), coded);
  const missing = pdv("01", "::");
  assert.equal(withCommuneByName(missing), missing);
  const moved = withCommuneByName(pdv("03", "AFLOU"));
  assert.deepEqual(Object.keys(moved), [
    "id", "name", "wilaya_code", "source_wilaya_code", "commune_code", "commune", "lat", "lng",
  ]);
  assert.equal(moved.commune_code, "0319");
  // Idempotent: a second pass sees the code and leaves the row alone.
  assert.equal(withCommuneByName(moved), moved);
});

test("the committed review list is current", async () => {
  const { readFileSync } = await import("node:fs");
  const { reviewList } = await import("../scripts/commune-review.mjs");
  const committed = JSON.parse(readFileSync(new URL("../quality/commune-by-name-review.json", import.meta.url), "utf8"));
  assert.deepEqual(committed, reviewList());
  for (const p of Object.values(committed.packages))
    for (const l of p.labels) assert.doesNotMatch(l.reason, /resolvable/, `${l.commune}: re-emit the package`);
});
