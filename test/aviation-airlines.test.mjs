// @geoalgeria/aviation covers every Airline serving Algeria (ADR 0009, #660).
// These are the promises a consumer relies on, proved through the package's own
// functions: each Route's `carrier` names an Airline the package describes, in
// the three languages, and no leg is recorded twice for one Airline.
import test from "node:test";
import assert from "node:assert/strict";
import aviation, { airlines, airlineByIata, routes, plannedRoutes } from "../packages/aviation/index.js";

test("airlines() lists Air Algérie and Domestic Airlines by their IATA and ICAO codes", () => {
  const byCode = Object.fromEntries(airlines().map((a) => [a.iata, a.icao]));
  // Codes from the IATA/ICAO designators: Domestic Airlines kept Tassili's SF/DTH.
  assert.equal(byCode.AH, "DAH");
  assert.equal(byCode.SF, "DTH");
  assert.equal(typeof aviation.airlines, "function", "the default export carries it too");
});

test("every Airline is named in English, French and Arabic, each with its origin", () => {
  for (const a of airlines()) {
    for (const lang of ["en", "fr", "ar"]) {
      assert.ok(a[`name_${lang}`], `${a.iata}: no name_${lang}`);
      assert.ok(
        ["publisher", "translation"].includes(a[`name_${lang}_source`]),
        `${a.iata}: name_${lang}_source must say publisher or translation`,
      );
    }
    assert.match(a.name_ar, /[\u0600-\u06FF]/, `${a.iata}: name_ar is not Arabic script`);
  }
});

test("airlineByIata finds an Airline case-insensitively and returns null otherwise", () => {
  assert.equal(airlineByIata("ah").iata, "AH");
  assert.equal(airlineByIata("ZZ"), null);
});

test("every Route's carrier resolves to an Airline", () => {
  const unresolved = [...routes(), ...plannedRoutes()].filter((r) => !airlineByIata(r.carrier));
  assert.deepEqual(unresolved.map((r) => r.id), []);
});

test("one Route per direction and Airline, and ids unique across Airlines", () => {
  const all = [...routes(), ...plannedRoutes()];
  const legs = all.map((r) => `${r.from}>${r.to}/${r.carrier}`);
  assert.equal(new Set(legs).size, legs.length, "a leg is recorded twice for one Airline");
  assert.equal(new Set(all.map((r) => r.id)).size, all.length, "two Routes share an id");
});

test("Air Algérie Route ids keep their published from-to form", () => {
  // Ids are linked from the Web and from consumers' stored data: adding Airlines
  // must not rename a single existing one.
  const ah = [...routes(), ...plannedRoutes()].filter((r) => r.carrier === "AH");
  const off = ah.filter((r) => r.id !== `${r.from}-${r.to}`.toLowerCase());
  assert.deepEqual(off.map((r) => r.id), []);
  assert.ok(ah.some((r) => r.id === "alg-cdg"));
});
