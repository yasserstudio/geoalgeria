// A road address (CONTEXT.md) is the nearest named OSM street, derived by us (#606).
import assert from "node:assert/strict";
import { test } from "node:test";

import {
  ROAD_ADDRESS_MAX_METRES,
  applyRoadAddress,
  buildRoadIndex,
  cleanStreetName,
  deriveRoadAddresses,
} from "../scripts/lib/road-address.mjs";

// A street running east-west along lat 36.7, from lng 3.0 to 3.01.
const road = (id, name, highway = "residential", lat = 36.7, tags = {}) => ({
  id,
  highway,
  name,
  ...tags,
  coordinates: [[3.0, lat], [3.01, lat]],
});
// ~11 m north of lat 36.7 per 0.0001 degree.
const school = (id, dLat, extra = {}) => ({
  id,
  lat: 36.7 + dLat,
  lng: 3.005,
  geo_precision: "exact",
  address: null,
  commune: "Alger Centre",
  commune_ar: "الجزائر الوسطى",
  ...extra,
});

test("cleanStreetName keeps one name: the Latin part of a ; list, a doubled name once", () => {
  assert.equal(cleanStreetName("Rue Slimani Mohamed;شارع سليماني محمد"), "Rue Slimani Mohamed");
  assert.equal(cleanStreetName("Rue Bennacer H'midaRue Bennacer H'mida"), "Rue Bennacer H'mida");
  assert.equal(cleanStreetName("Rue Bennacer H'mida Rue Bennacer H'mida"), "Rue Bennacer H'mida");
  assert.equal(cleanStreetName("  Avenue Pasteur  "), "Avenue Pasteur");
  assert.equal(cleanStreetName(""), null);
  assert.equal(cleanStreetName(null), null);
  assert.equal(cleanStreetName("12"), null, "a bare number is not a street name");
  for (const value of ["Passage", "Rue H", "rue k", "Rue KL", "Rue H.L", "rue H.E.", "Rvv", "شارع", "avriḍ n vlaouc>>>at"])
    assert.equal(cleanStreetName(value), null, value);
  // Numbered streets are real names, kept as given.
  for (const value of ["Rue 24", "RN 15", "Rue n°12"]) assert.equal(cleanStreetName(value), value, value);
  // A lower-case name is put in normal case; a `;` list gives its Latin part.
  assert.equal(cleanStreetName("rue marhoub mohamed"), "Rue Marhoub Mohamed");
  assert.equal(cleanStreetName("boulevard de la soummam"), "Boulevard de la Soummam");
  assert.equal(cleanStreetName("شارع سليماني محمد;Rue Slimani Mohamed"), "Rue Slimani Mohamed");
  assert.equal(cleanStreetName("Rue 5"), "Rue 5", "a numbered street is a street");
});

test("a record within the radius of a named street gets it; farther or on a trunk road it does not", () => {
  const index = buildRoadIndex([road("way/1", "Rue Didouche Mourad"), road("way/2", "Évitement Nord", "trunk", 36.7004), road("way/3", "Place des Martyrs", "pedestrian", 36.7003)]);
  const entries = deriveRoadAddresses(
    [school("a", 0.0001), school("b", 0.0004), school("c", 0.00035)],
    index,
  );
  assert.deepEqual(Object.keys(entries), ["a"]);
  assert.equal(entries.a.street, "Rue Didouche Mourad");
  assert.equal(entries.a.way, "way/1");
  assert.ok(entries.a.metres > 9 && entries.a.metres < 13, String(entries.a.metres));
  assert.ok(ROAD_ADDRESS_MAX_METRES === 25);
});

test("only exact points that have no address are derived", () => {
  const index = buildRoadIndex([road("way/1", "Rue Didouche Mourad")]);
  const entries = deriveRoadAddresses(
    [school("approx", 0.0001, { geo_precision: "approximate" }), school("has", 0.0001, { address: "Rue X" }), school("none", 0.0001, { lat: null })],
    index,
  );
  assert.deepEqual(entries, {});
});

test("the French name wins over the default name, and an Arabic-only street pairs with the Arabic commune", () => {
  const index = buildRoadIndex([road("way/1", "شارع العربي بن مهيدي", "tertiary", 36.7, { "name:fr": "Rue Larbi Ben M'hidi" }), road("way/2", "شارع الحرية", "residential", 36.71)]);
  const e = deriveRoadAddresses([school("fr", 0.0001), school("ar", 0.0101)], index);
  assert.equal(e.fr.street, "Rue Larbi Ben M'hidi");
  assert.equal(e.ar.street, "شارع الحرية");
  assert.equal(applyRoadAddress(school("fr", 0.0001), e.fr).address, "Rue Larbi Ben M'hidi, Alger Centre");
  assert.equal(applyRoadAddress(school("ar", 0.0101), e.ar).address, "شارع الحرية، الجزائر الوسطى");
});

test("applyRoadAddress fills an empty address, marks it derived, and refuses a stale entry", () => {
  const rec = school("a", 0.0001);
  const entry = { street: "Rue Didouche Mourad", way: "way/1", metres: 11, lat: rec.lat, lng: rec.lng };
  const out = applyRoadAddress(rec, entry);
  assert.equal(out.address, "Rue Didouche Mourad, Alger Centre");
  assert.equal(out.address_source, "derived_osm_road");
  assert.equal(rec.address, null, "input untouched");
  // The record gained its own address since the table was built: keep it, no mark.
  const own = applyRoadAddress({ ...rec, address: "12 Rue Ben Boulaid" }, entry);
  assert.equal(own.address, "12 Rue Ben Boulaid");
  assert.equal("address_source" in own, false);
  // The point moved: the entry no longer describes this record.
  assert.equal(applyRoadAddress({ ...rec, lat: rec.lat + 0.001 }, entry).address, null);
  // The point is no longer exact.
  assert.equal(applyRoadAddress({ ...rec, geo_precision: "approximate" }, entry).address, null);
  // A table built before the cleaning rule tightened cannot ship what it now refuses.
  assert.equal(applyRoadAddress(rec, { ...entry, street: "Rue H" }).address, null);
  assert.equal(applyRoadAddress(rec, { ...entry, street: "rue tagor" }).address, "Rue Tagor, Alger Centre");
  // No entry, no change.
  assert.equal(applyRoadAddress(rec, undefined), rec);
});

test("a re-emit drops a road address whose entry is gone and derives from shipped rows again", () => {
  const rec = school("a", 0.0001);
  const entry = { street: "Rue Didouche Mourad", way: "way/1", metres: 11, lat: rec.lat, lng: rec.lng };
  const shipped = applyRoadAddress(rec, entry);
  assert.deepEqual(applyRoadAddress(shipped, entry), shipped, "idempotent");
  const dropped = applyRoadAddress(shipped, undefined);
  assert.equal(dropped.address, null);
  assert.equal("address_source" in dropped, false);
  const index = buildRoadIndex([road("way/1", "Rue Didouche Mourad")]);
  assert.deepEqual(Object.keys(deriveRoadAddresses([shipped], index)), ["a"]);
});
