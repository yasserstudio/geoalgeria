// The publish gate for @geoalgeria/aviation's Airlines and its route stamp
// (ADR 0009, #660, #612). The shipped data passing proves little on its own; these
// fixtures prove the gate refuses what it exists to refuse.
import test from "node:test";
import assert from "node:assert/strict";
import { airlineProblems, leadSourceProblems, routesAsOfProblems } from "../scripts/lib/aviation-gate.mjs";

const AH = {
  iata: "AH", icao: "DAH",
  name_en: "Air Algérie", name_en_source: "publisher",
  name_fr: "Air Algérie", name_fr_source: "publisher",
  name_ar: "الخطوط الجوية الجزائرية", name_ar_source: "publisher",
  country: "DZ", website: "https://airalgerie.dz", sources: ["https://airalgerie.dz"],
};
const TK = { ...AH, iata: "TK", icao: "THY", name_en: "Turkish Airlines", name_fr: "Turkish Airlines", name_ar: "الخطوط الجوية التركية", country: "TR", website: null };
const leg = (from, to, carrier, id = `${from}-${to}`.toLowerCase()) => ({ id, from, to, carrier });

test("a clean set has no problems, domestic legs included", () => {
  const routes = [leg("ALG", "IST", "AH"), leg("ALG", "IST", "TK", "alg-ist-tk"), leg("ALG", "TMR", "AH")];
  assert.deepEqual(airlineProblems({ airlines: [AH, TK], routes }), []);
});

test("a Route whose carrier is not an Airline is refused", () => {
  const p = airlineProblems({ airlines: [AH], routes: [leg("ALG", "IST", "TK", "alg-ist-tk")] });
  assert.match(p.join(), /alg-ist-tk: carrier TK/);
});

test("a codeshare copy, the same leg twice for one Airline, is refused", () => {
  const p = airlineProblems({ airlines: [AH], routes: [leg("ALG", "CDG", "AH"), leg("ALG", "CDG", "AH", "alg-cdg-2")] });
  assert.match(p.join(), /ALG>CDG\/AH/);
});

test("two Routes sharing an id are refused", () => {
  const p = airlineProblems({ airlines: [AH, TK], routes: [leg("ALG", "IST", "AH"), leg("ALG", "IST", "TK", "alg-ist")] });
  assert.match(p.join(), /id alg-ist/);
});

test("an Airline missing a name, its origin, or Arabic script is refused", () => {
  const { name_fr, ...noFr } = AH;
  assert.match(airlineProblems({ airlines: [noFr], routes: [] }).join(), /AH: no name_fr/);
  assert.match(airlineProblems({ airlines: [{ ...AH, name_ar_source: "guess" }], routes: [] }).join(), /name_ar_source/);
  assert.match(airlineProblems({ airlines: [{ ...AH, name_ar: "Air Algerie" }], routes: [] }).join(), /not Arabic/);
});

test("a routes_as_of older than the newest verification note is refused (#612)", () => {
  const notes = ["verification-2026-10-09.md", "verification-2026-11-28.md", "README.md"];
  assert.match(routesAsOfProblems({ asOf: "2026-10-09", notes }).join(), /older than verification-2026-11-28/);
  assert.deepEqual(routesAsOfProblems({ asOf: "2026-11-28", notes }), []);
  assert.match(routesAsOfProblems({ asOf: "9 Oct", notes }).join(), /not a YYYY-MM-DD/);
});

test("a Route change written only in collection-rules.md also moves the stamp (#612)", () => {
  const notes = ["verification-2026-11-28.md"];
  const rules = [
    "## 39. One Landed rotation retires an entry (Owner decision, 2026-11-28)",
    "## 40. Bamako resumes, and a resumption is planned until it flies (2026-12-11)",
    "Body text mentioning (2027-01-01) is not a heading.",
  ].join("\n");
  assert.match(routesAsOfProblems({ asOf: "2026-11-28", notes, rules }).join(), /older than collection-rules.md section 40/);
  assert.deepEqual(routesAsOfProblems({ asOf: "2026-12-11", notes, rules }), []);
});

test("a Route id outside the Airline id scheme is refused", () => {
  const p = airlineProblems({ airlines: [AH, TK], routes: [leg("ALG", "IST", "TK", "alg-ist")] });
  assert.match(p.join(), /id alg-ist: should be alg-ist-tk/);
});

test("an Airline's country and website are checked", () => {
  assert.match(airlineProblems({ airlines: [{ ...AH, country: "Algeria" }], routes: [] }).join(), /country/);
  assert.match(airlineProblems({ airlines: [{ ...AH, website: "airalgerie.dz" }], routes: [] }).join(), /website/);
});

test("a Route citing a lead-only site as its source is refused (#661)", () => {
  const at = (source) => ({ ...leg("AAE", "CDG", "AH"), source, sources: [source] });
  for (const url of [
    "https://en.wikipedia.org/wiki/Rabah_Bitat_Airport",
    "https://fr.m.wikipedia.org/wiki/A%C3%A9roport_d%27Annaba",
    "https://mcp.flysoar.ai/routes/aae-cdg",
    "https://aerodatabox.p.rapidapi.com/flights/airports/iata/AAE",
  ]) assert.match(leadSourceProblems([at(url)]).join(), /aae-cdg: source .* is a lead, not a source/);
  // A lead may stay further down the citation list; only the shipped `source` is barred.
  const ok = { ...at("https://www.parisaeroport.fr/en/passengers/flights/airlines/ah"),
    sources: ["https://www.parisaeroport.fr/en/passengers/flights/airlines/ah", "https://en.wikipedia.org/wiki/Rabah_Bitat_Airport"] };
  assert.deepEqual(leadSourceProblems([ok]), []);
  // Look-alike hosts are not leads.
  assert.deepEqual(leadSourceProblems([at("https://notwikipedia.org.example.com/x")]), []);
});
