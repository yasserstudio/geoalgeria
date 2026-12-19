// The domestic network comes back (ADR 0009, #664): every nonstop leg inside
// Algeria, recorded under the Airline that flies it. Proved through the
// package's own functions and its GeoJSON, which is what a consumer reads.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { routes, routesFrom, routeEndpoints } from "../packages/aviation/index.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const geojson = JSON.parse(
  readFileSync(join(ROOT, "packages", "aviation", "data", "geojson", "routes.geojson"), "utf-8"),
);
const algerian = new Set(routeEndpoints().filter((e) => e.country === "DZ").map((e) => e.iata));
const domestic = routes().filter((r) => algerian.has(r.from) && algerian.has(r.to));

test("routes() carries Domestic Airlines' legs inside Algeria", () => {
  const sf = domestic.filter((r) => r.carrier === "SF");
  assert.equal(sf.length, 22, "Domestic Airlines legs in routes()");
  assert.equal(domestic.filter((r) => r.carrier === "AH").length, 83, "Air Algérie domestic legs");
  for (const r of sf) assert.match(r.id, /-sf$/, `${r.id}: an SF leg keeps its Airline in its id`);
});

test("routesFrom an Algerian airport includes its domestic departures", () => {
  for (const leg of domestic) {
    const ids = routesFrom(leg.from.toLowerCase()).map((r) => r.id);
    assert.ok(ids.includes(leg.id), `routesFrom(${leg.from}) misses ${leg.id}`);
  }
});

test("every domestic leg ships listed, never verified (collection-rules section 44)", () => {
  const wrong = domestic.filter((r) => r.evidence !== "listed").map((r) => r.id);
  assert.deepEqual(wrong, []);
});

test("a leg flown under several numbers ships with null flight and days", () => {
  for (const id of ["alg-czl", "czl-alg", "czl-gha"]) {
    const leg = routes().find((r) => r.id === id);
    assert.ok(leg, `${id} missing`);
    assert.equal(leg.flight, null, `${id} flight`);
    assert.equal(leg.days, null, `${id} days`);
  }
});

test("the GeoJSON draws every domestic leg", () => {
  const drawn = new Set(geojson.features.map((f) => f.properties.id));
  const missing = domestic.filter((r) => !drawn.has(r.id)).map((r) => r.id);
  assert.deepEqual(missing, [], "domestic legs missing from routes.geojson");
});

test("Constantine's own board lands as listed legs, one per Airline", () => {
  const ah = routes().find((r) => r.id === "czl-orn");
  assert.equal(ah?.carrier, "AH");
  assert.equal(ah?.flight, "AH 6169");
  assert.deepEqual(ah?.days, ["mon", "tue", "wed", "thu", "fri"]);
  assert.equal(ah?.evidence, "listed");
  const sf = routes().find((r) => r.id === "czl-tmx-sf");
  assert.equal(sf?.carrier, "SF");
  assert.equal(sf?.flight, "SF 2302");
  assert.equal(sf?.evidence, "listed");
  assert.match(sf?.source ?? "", /egsa-constantine\.dz/);
  // One board page per weekday, so every day the leg claims is cited.
  assert.equal(ah?.sources.length, 5, "czl-orn cites the board page of each of its five days");
});
