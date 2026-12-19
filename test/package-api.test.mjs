// Public-API smoke tests for the scoped data packages.
//
// These guard a bug class the data validator cannot see by construction: the
// loaders in index.js compare a caller-supplied key against a field in the
// committed JSON, so a v2 type change (wilaya_code int → zero-padded string,
// id int → zero-padded string) turns a lookup into a silent `[]` / `null` for
// EVERY input while the data itself stays perfectly valid. Two packages shipped
// exactly that. One row per lookup here; add a row when a package gains one.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = (name) => import(join(ROOT, "packages", name, "index.js"));
const data = (name, file) =>
  JSON.parse(readFileSync(join(ROOT, "packages", name, "data", file), "utf-8"));

/** [package, data file, name of the *ByWilaya export] */
const BY_WILAYA = [
  ["livraison", "stopdesks.json", "stopdesksByWilaya"],
  ["industrie-pharmaceutique", "industrie-pharmaceutique.json", "manufacturersByWilaya"],
  ["jeunesse", "institutions.json", "institutionsByWilaya"],
  ["sports", "facilities.json", "facilitiesByWilaya"],
  ["formation-professionnelle", "establishments.json", "establishmentsByWilaya"],
  ["enseignement-superieur", "institutions.json", "institutionsByWilaya"],
  ["aviation", "airports.json", "airportsByWilaya"],
  ["agriculture", "agriculture.json", "institutionsByWilaya"],
  ["ferroviaire", "stations.json", "stationsByWilaya"],
  ["gares-routieres", "stations.json", "stationsByWilaya"],
  ["buses", "stations.json", "stationsByWilaya"],
  ["ooredoo", "stores.json", "storesByWilaya"],
  ["pharmacies", "pharmacies.json", "pharmaciesByWilaya"],
  ["protection-civile", "protection-civile.json", "unitsByWilaya"],
  ["cliniques", "cliniques.json", "cliniquesByWilaya"],
  ["tourisme", "lodging.json", "byWilaya"],
];

for (const [name, file, fnName] of BY_WILAYA) {
  test(`${name}: ${fnName} accepts both the string and the numeric wilaya code`, async () => {
    const m = await pkg(name);
    const fn = m[fnName];
    assert.equal(typeof fn, "function", `${name} exports no ${fnName}`);

    // Alger (16) exists in every dataset listed above.
    assert.ok(fn("16").length > 0, `${fnName}("16") returned no records`);
    assert.ok(fn(16).length > 0, `${fnName}(16) returned no records`);
    assert.equal(fn("16").length, fn(16).length);

    // Zero-padding path: a code the package actually carries, in both forms.
    const code = data(name, file)[0].wilaya_code;
    assert.match(String(code), /^\d{2}$/, `${name} wilaya_code is not a 2-digit string`);
    assert.ok(fn(code).length > 0, `${fnName}("${code}") returned no records`);
    assert.equal(fn(Number(code)).length, fn(code).length);
  });
}

/** [package, data file, name of the *ById export] */
const BY_ID = [
  ["jeunesse", "institutions.json", "institutionById"],
  ["sports", "facilities.json", "facilityById"],
  ["formation-professionnelle", "establishments.json", "establishmentById"],
  ["enseignement-superieur", "institutions.json", "institutionById"],
  ["industrie-pharmaceutique", "industrie-pharmaceutique.json", "manufacturerById"],
  ["livraison", "carriers.json", "carrierById"],
  ["protection-civile", "protection-civile.json", "unitById"],
  ["cliniques", "cliniques.json", "cliniqueById"],
  ["buses", "stations.json", "stationById"],
];

for (const [name, file, fnName] of BY_ID) {
  test(`${name}: ${fnName} resolves an id that exists in the data`, async () => {
    const m = await pkg(name);
    const fn = m[fnName];
    assert.equal(typeof fn, "function", `${name} exports no ${fnName}`);
    const id = data(name, file)[0].id;
    assert.ok(fn(id), `${fnName}(${JSON.stringify(id)}) returned null`);
    // Zero-padded numeric ids must still resolve from their unpadded number.
    if (/^\d+$/.test(String(id))) {
      assert.ok(fn(Number(id)), `${fnName}(${Number(id)}) returned null`);
    }
  });
}

/**
 * Value lookups: every export that filters the data on one of its own fields.
 * [package, data file, export name, the record field it claims to filter on]
 *
 * Driven by EVERY distinct value in the file, not just the first: a lookup
 * that reads a renamed field returns [] for every input, and asserting the
 * per-value totals sum back to the record count catches both that and a
 * partial mismatch (e.g. a case-normalization that only fits some values).
 */
const BY_VALUE = [
  ["sports", "facilities.json", "facilitiesByType", "type"],
  ["jeunesse", "institutions.json", "institutionsByType", "type"],
  ["agriculture", "agriculture.json", "institutionsByType", "type"],
  ["ferroviaire", "stations.json", "stationsByType", "type"],
  ["formation-professionnelle", "establishments.json", "establishmentsByType", "type"],
  ["ooredoo", "stores.json", "storesByType", "type"],
  ["enseignement-superieur", "institutions.json", "institutionsByType", "type"],
  ["enseignement-superieur", "institutions.json", "institutionsBySector", "sector"],
  ["industrie-pharmaceutique", "industrie-pharmaceutique.json", "manufacturersByNature", "nature"],
  ["livraison", "stopdesks.json", "stopdesksByCarrier", "operator"],
  ["banques", "branches.json", "branchesByBank", "bank_id"],
  ["buses", "lines.json", "linesByOperator", "operator"],
  ["protection-civile", "protection-civile.json", "unitsByStatut", "statut"],
  ["cliniques", "cliniques.json", "cliniquesByType", "type"],
];

for (const [name, file, fnName, field] of BY_VALUE) {
  test(`${name}: ${fnName} matches every ${field} present in the data`, async () => {
    const m = await pkg(name);
    const fn = m[fnName];
    assert.equal(typeof fn, "function", `${name} exports no ${fnName}`);

    const rows = data(name, file);
    const values = [...new Set(rows.map((r) => r[field]).filter((v) => v != null))];
    assert.ok(values.length > 0, `${name}.${file} carries no ${field} values to test with`);

    let matched = 0;
    for (const v of values) {
      const hits = fn(v);
      assert.ok(hits.length > 0, `${fnName}(${JSON.stringify(v)}) returned no records`);
      matched += hits.length;
    }
    // Every record carrying the field must be reachable through the lookup.
    const withField = rows.filter((r) => r[field] != null).length;
    assert.equal(matched, withField, `${fnName} reached ${matched} of ${withField} records`);
  });
}

// aviation gained a second natural key when IATA codes were backfilled. Both
// lookups must reach every record, and neither may be fooled by a null code:
// `iata` is typed nullable on purpose, so an unguarded `a.iata === code` would
// hand back the first uncoded airport for airportByIata(null).
test("aviation: airportByIcao and airportByIata reach every record, and null matches nothing", async () => {
  const m = await pkg("aviation");
  const rows = data("aviation", "airports.json");

  for (const [fn, field] of [[m.airportByIcao, "icao"], [m.airportByIata, "iata"]]) {
    assert.equal(typeof fn, "function", `aviation exports no lookup for ${field}`);
    const coded = rows.filter((r) => r[field] != null);
    assert.ok(coded.length > 0, `no ${field} values to test with`);
    for (const r of coded) {
      assert.equal(fn(r[field])?.id, r.id, `${field} lookup missed ${r[field]}`);
      assert.equal(fn(r[field].toLowerCase())?.id, r.id, `${field} lookup is case-sensitive`);
    }
    for (const empty of [null, undefined, ""])
      assert.equal(fn(empty), null, `${field} lookup returned a record for ${JSON.stringify(empty)}`);
    assert.equal(fn("ZZZ"), null, `${field} lookup returned a record for a code that does not exist`);
  }
});

test("autoroutes: motorwayByRef reaches every Motorway, and null matches nothing", async () => {
  const m = await pkg("autoroutes");
  const rows = data("autoroutes", "motorways.json");
  assert.ok(rows.length > 0, "no motorways to test with");
  for (const r of rows) {
    assert.equal(m.motorwayByRef(r.ref)?.id, r.id, `ref lookup missed ${r.ref}`);
    assert.equal(m.motorwayByRef(r.ref.toLowerCase())?.id, r.id, "ref lookup is case-sensitive");
  }
  for (const empty of [null, undefined, ""])
    assert.equal(m.motorwayByRef(empty), null, `ref lookup returned a record for ${JSON.stringify(empty)}`);
  assert.equal(m.motorwayByRef("A9"), null, "ref lookup returned a record for a ref that does not exist");
});

// Routes are a RELATION, not a place collection, so they get their own checks:
// every route must resolve to two real endpoints, be directional, carry a source,
// and never be a codeshare (those are excluded at build time, not marked).
test("aviation: routes resolve to endpoints, are directional, and carry a source", async () => {
  const m = await pkg("aviation");
  const routes = m.routes();
  const planned = m.plannedRoutes();
  const endpoints = new Set(m.routeEndpoints().map((e) => e.iata));

  assert.ok(routes.length > 0, "aviation ships no routes");
  for (const r of [...routes, ...planned]) {
    assert.ok(endpoints.has(r.from), `${r.id}: origin ${r.from} is not in routeEndpoints()`);
    assert.ok(endpoints.has(r.to), `${r.id}: destination ${r.to} is not in routeEndpoints()`);
    assert.notEqual(r.from, r.to, `${r.id}: starts and ends at the same airport`);
    assert.ok(r.source && /^https?:\/\//.test(r.source), `${r.id}: no checkable source`);
    assert.ok(["verified", "listed"].includes(r.evidence), `${r.id}: bad evidence tier`);
    assert.ok(r.great_circle_km > 50, `${r.id}: ${r.great_circle_km} km is not a route`);
  }

  // The two collections must not overlap: an announced route is never also a
  // flying one, which is the whole reason they are separate.
  const flying = new Set(routes.map((r) => r.id));
  for (const p of planned)
    assert.ok(!flying.has(p.id), `${p.id} is in both routes() and plannedRoutes()`);
  assert.ok(routes.every((r) => r.planned === false), "routes() leaked a planned route");
  assert.ok(planned.every((r) => r.planned === true), "plannedRoutes() leaked a flying route");

  // routesFrom is departures only, not everything touching the airport.
  const alg = m.routesFrom("alg");
  assert.ok(alg.length > 0, "no routes from ALG");
  assert.ok(alg.every((r) => r.from === "ALG"), "routesFrom returned arrivals");
});

// Berlin launched on 14 Sep 2026, so it moved out of plannedRoutes(). The test
// keeps the same shape as before the launch, with the collections swapped: what
// it is really guarding is that a launch moves a pair rather than duplicating it.
test("aviation: the launched Berlin route is operating and still directional", async () => {
  const m = await pkg("aviation");
  const berlin = m.routes().filter((r) => r.from === "BER" || r.to === "BER");

  assert.deepEqual(
    berlin.map((r) => ({
      id: r.id,
      flight: r.flight,
      status: r.status,
      days: r.days,
      evidence: r.evidence,
    })),
    [
      {
        id: "alg-ber",
        flight: "AH 2072",
        status: "active",
        days: ["mon"],
        evidence: "verified",
      },
      {
        id: "ber-alg",
        flight: "AH 2073",
        status: "active",
        days: ["mon"],
        evidence: "verified",
      },
    ],
  );
  assert.ok(
    !m.plannedRoutes().some((r) => r.from === "BER" || r.to === "BER"),
    "Berlin is operating and must not also sit in plannedRoutes()",
  );
  assert.deepEqual(
    m.routeEndpoints().find((e) => e.iata === "BER"),
    {
      iata: "BER",
      name: "Aéroport de Berlin-Brandebourg",
      name_en: "Berlin Brandenburg Airport",
      name_ar: "مطار برلين براندنبرغ",
      lat: 52.361738,
      lng: 13.502341,
      country: "DE",
    },
  );
});

test("aviation: the reported Korea route stays directional and planned", async () => {
  const m = await pkg("aviation");
  const korea = m
    .plannedRoutes()
    .filter((r) => r.from === "ICN" || r.to === "ICN");

  assert.deepEqual(
    korea.map((r) => ({
      id: r.id,
      carrier: r.carrier,
      flight: r.flight,
      status: r.status,
      days: r.days,
      evidence: r.evidence,
    })),
    [
      {
        id: "alg-icn",
        carrier: "AH",
        flight: null,
        status: "unclear",
        days: null,
        evidence: "listed",
      },
      {
        id: "icn-alg",
        carrier: "AH",
        flight: null,
        status: "unclear",
        days: null,
        evidence: "listed",
      },
    ],
  );
  assert.ok(
    !m.routes().some((r) => r.from === "ICN" || r.to === "ICN"),
    "Korea leaked into the operating-route collection before launch",
  );
  assert.deepEqual(
    m.routeEndpoints().find((e) => e.iata === "ICN"),
    {
      iata: "ICN",
      name: "Aéroport international d'Incheon",
      name_en: "Incheon International Airport",
      name_ar: "مطار إنتشون الدولي",
      lat: 37.469101,
      lng: 126.450996,
      country: "KR",
    },
  );
});

test("aviation: the newer schedule sweep preserves direction and lifecycle", async () => {
  const m = await pkg("aviation");
  const byId = new Map(
    [...m.routes(), ...m.plannedRoutes()].map((r) => [r.id, r]),
  );
  const pick = (id) => {
    const r = byId.get(id);
    assert.ok(r, `${id}: route missing`);
    return {
      flight: r.flight,
      status: r.status,
      days: r.days,
      evidence: r.evidence,
      planned: r.planned,
    };
  };

  // Shanghai, both ways now. The outbound FLEW on Monday 26 Oct 2026, carried by
  // APS and a second report of that date. The return caught up on 30 Oct, when
  // AH 3083's own flight history showed two legs out of Pudong landed at Algiers,
  // 27 and 29 Oct. The pair's days stay different, which is the directional
  // record's whole point: the aircraft does not come home on the day it leaves.
  assert.deepEqual(pick("alg-pvg"), {
    flight: "AH 3082",
    status: "active",
    days: ["mon", "wed", "sat"],
    evidence: "verified",
    planned: false,
  });
  assert.deepEqual(pick("pvg-alg"), {
    flight: "AH 3083",
    status: "active",
    days: ["tue", "thu", "sun"],
    evidence: "verified",
    planned: false,
  });
  // Delhi was withdrawn before it ever operated (12 Sep 2026) and both legs left.
  // The Owner put them back on 21 Nov 2026 on a tentative refiling for March 2027
  // (collection-rules section 37), so they are planned, never flying, and their
  // endpoint ships again. Their sources are pinned in aviation-route-sources.
  assert.deepEqual(pick("alg-del"), {
    flight: "AH 3104",
    status: "unclear",
    days: ["tue", "thu", "sun"],
    evidence: "listed",
    planned: true,
  });
  assert.deepEqual(pick("del-alg"), {
    flight: "AH 3105",
    status: "unclear",
    days: ["mon", "wed", "fri"],
    evidence: "listed",
    planned: true,
  });
  assert.ok(
    m.routeEndpoints().some((e) => e.iata === "DEL"),
    "DEL is missing although planned routes reference it",
  );

  // The new Africa bookings. Brazzaville flew both ways in the 26 to 29 Oct window,
  // observed on AH 5390's and AH 5391's own histories, so neither leg is planned any
  // more. The pair's days differ by a day, which is the whole point of the
  // directional record: the aircraft reaches Maya-Maya after midnight and leaves
  // again before dawn, so the return's day is never the outbound's.
  assert.deepEqual(pick("alg-bzv"), {
    flight: "AH 5390",
    status: "active",
    days: ["mon", "wed", "sat"],
    evidence: "verified",
    planned: false,
  });
  assert.deepEqual(pick("bzv-alg"), {
    flight: "AH 5391",
    status: "active",
    days: ["tue", "thu", "sun"],
    evidence: "verified",
    planned: false,
  });
  // Conakry flew both ways: the outbound landed at Ahmed Sékou Touré in the night of
  // 25 to 26 Oct 2026, and AH 5359's history put three returns on the ground at
  // Algiers on 26, 28 and 30 Oct, which is also where the return's days come from.
  assert.deepEqual(pick("alg-cky"), {
    flight: "AH 5358",
    status: "active",
    days: ["tue", "thu", "sun"],
    evidence: "verified",
    planned: false,
  });
  assert.deepEqual(pick("cky-alg"), {
    flight: "AH 5359",
    status: "active",
    days: ["mon", "wed", "fri"],
    evidence: "verified",
    planned: false,
  });

  // Both Lagos legs flew too, on AH 5354's history: the nonstop out of Algiers on
  // Thursday 29 Oct and the Monday rotation's leg home out of Lagos on Tuesday
  // 27 Oct. The days are the ones each row already carried.
  assert.deepEqual(
    ["alg-los", "los-alg"].map((id) => ({
      id,
      ...pick(id),
    })),
    [
      { id: "alg-los", flight: "AH 5354", status: "active", days: ["thu"], evidence: "verified", planned: false },
      { id: "los-alg", flight: "AH 5354", status: "active", days: ["tue"], evidence: "verified", planned: false },
    ],
  );

  // Both Abuja directions operate: the outbound since the 6 Apr 2025 inaugural
  // flight, the return on that same launch schedule's Friday. The 2026-10-02 pass
  // moved abv-alg out of plannedRoutes(), where it had sat on the NW26 sale
  // inventory as though the leg had never flown.
  assert.deepEqual(pick("alg-abv"), {
    flight: "AH 5354",
    status: "active",
    days: ["mon"],
    evidence: "verified",
    planned: false,
  });
  assert.deepEqual(pick("abv-alg"), {
    flight: "AH 5354",
    status: "active",
    days: ["fri"],
    evidence: "verified",
    planned: false,
  });
  assert.deepEqual(pick("alg-dje"), {
    flight: "AH 4708",
    status: "seasonal",
    days: null,
    evidence: "verified",
    planned: false,
  });
  assert.deepEqual(pick("czl-ssh"), {
    flight: null,
    status: "seasonal",
    days: null,
    evidence: "verified",
    planned: false,
  });

  assert.deepEqual(
    m
      .routeEndpoints()
      .filter((e) => ["BZV", "CKY", "DJE", "LOS"].includes(e.iata))
      .map((e) => [e.iata, e.country]),
    [
      ["BZV", "CG"],
      ["CKY", "GN"],
      ["DJE", "TN"],
      ["LOS", "NG"],
    ],
  );
});

// The 2026-09-27 pass: an airport correction, a triangle, and a suspension. Each
// one is a shape the collection rules single out, so each gets an assertion.
test("aviation: Batna serves Orly, the Gulf triangle is planned, Dubai is suspended", async () => {
  const m = await pkg("aviation");
  const routes = m.routes();
  const byId = new Map([...routes, ...m.plannedRoutes()].map((r) => [r.id, r]));
  const shape = (id) => {
    const r = byId.get(id);
    assert.ok(r, `${id}: route missing`);
    return { flight: r.flight, status: r.status, days: r.days, evidence: r.evidence, planned: r.planned };
  };

  // Batna's Paris service is at Orly. The corrected id must not coexist with the
  // wrong one, which the Wikipedia table would otherwise re-add as a listed row.
  assert.ok(!byId.has("blj-cdg"), "blj-cdg is back: the wrong-airport guard is not holding");
  assert.deepEqual(shape("blj-ory"), {
    flight: "AH 1120", status: "active", days: null, evidence: "verified", planned: false,
  });
  assert.deepEqual(shape("ory-blj"), {
    flight: "AH 1121", status: "active", days: null, evidence: "verified", planned: false,
  });

  // A triangle yields one-directional nonstops: three rows, not four or six. The
  // Kuwait-Amman middle leg joined on 2026-10-02 under the amended scope rule
  // (collection-rules.md section 33), and the two legs the rotation never flies
  // nonstop still must not appear.
  //
  // All three carry AH 4064, the one number the 29 Jun 2026 NW26 filing gives the
  // whole rotation. Its 26 Oct 2026 start did not happen, so since 2026-11-21
  // (collection-rules.md section 38) the legs are `listed` with no days: the
  // filed Monday and Tuesday belonged to that passed start. They stay PLANNED,
  // because the route is still announced and nothing says it was withdrawn.
  assert.deepEqual(shape("alg-kwi"), {
    flight: "AH 4064", status: "unclear", days: null, evidence: "listed", planned: true,
  });
  assert.deepEqual(shape("kwi-amm"), {
    flight: "AH 4064", status: "unclear", days: null, evidence: "listed", planned: true,
  });
  assert.deepEqual(shape("amm-alg"), {
    flight: "AH 4064", status: "unclear", days: null, evidence: "listed", planned: true,
  });
  for (const id of ["kwi-alg", "alg-amm", "amm-kwi"])
    assert.ok(!byId.has(id), `${id}: not a nonstop leg of the announced triangle`);
  assert.deepEqual(
    m.routeEndpoints().find((e) => e.iata === "KWI"),
    {
      iata: "KWI",
      name: "Aéroport international de Koweït",
      name_en: "Kuwait International Airport",
      name_ar: "مطار الكويت الدولي",
      lat: 29.224487,
      lng: 47.969813,
      country: "KW",
    },
  );

  // A suspension dims an arc and never deletes it, so the row stays in routes().
  assert.deepEqual(shape("alg-dxb"), {
    flight: null, status: "suspended", days: null, evidence: "listed", planned: false,
  });
  assert.match(byId.get("alg-dxb").source, /^https:\/\//);
});

// The 2026-10-02 winter-programme pass. The lifecycle boundary is the thing under
// test throughout: a route whose launch date is still ahead stays planned no matter
// how firm the announcement, and a route only leaves plannedRoutes() on a dated
// report that it flew.
test("aviation: the winter 2026 programme is planned until it has flown", async () => {
  const m = await pkg("aviation");
  const byId = new Map([...m.routes(), ...m.plannedRoutes()].map((r) => [r.id, r]));
  const shape = (id) => {
    const r = byId.get(id);
    assert.ok(r, `${id}: route missing`);
    return { flight: r.flight, status: r.status, days: r.days, evidence: r.evidence, planned: r.planned };
  };

  // Tripoli is MITIGA. Every report of the resumption that names an airport names
  // Mitiga, so TIP must never appear beside MJI: that is the Batna mistake, and the
  // guard against it is in the generator rather than in anyone's memory.
  // The outbound flew on 28 Oct 2026 as AH 4006 (verification-2026-10-28.md). The
  // return is its own fact and got its own evidence on 30 Oct: AH 4007's history
  // has it landing at Algiers at 15:06 that same Wednesday, which is also the first
  // source to give this direction a flight number (verification-2026-10-30.md).
  assert.deepEqual(shape("alg-mji"), {
    flight: "AH 4006", status: "active", days: ["wed", "fri"], evidence: "verified", planned: false,
  });
  assert.deepEqual(shape("mji-alg"), {
    flight: "AH 4007", status: "active", days: ["wed", "fri"], evidence: "verified", planned: false,
  });
  for (const id of ["alg-tip", "tip-alg"])
    assert.ok(!byId.has(id), `${id}: Tripoli's service is at Mitiga, not Tripoli International`);
  assert.deepEqual(
    m.routeEndpoints().find((e) => e.iata === "MJI"),
    {
      iata: "MJI",
      name: "Aéroport de Mitiga",
      name_en: "Mitiga International Airport",
      name_ar: "مطار إمعيتيقة الدولي",
      lat: 32.89177,
      lng: 13.287878,
      country: "LY",
    },
  );

  // Doha flew: Hamad International welcomed the first Air Algérie arrival on
  // 30 Sep 2026, so the pair is no longer "announced, not yet operating".
  for (const id of ["alg-doh", "doh-alg"])
    assert.deepEqual(
      { days: shape(id).days, status: shape(id).status, planned: shape(id).planned },
      { days: ["sun", "tue", "fri"], status: "active", planned: false },
      `${id}: the resumed Doha service is not recorded as operating`,
    );

  // Moscow did NOT. An announced 2 Oct resumption date passing is not a flight, and
  // no dated report of one exists, so both legs stay planned with the reported days
  // on the outbound only.
  assert.deepEqual(shape("alg-svo"), {
    flight: null, status: "unclear", days: ["mon", "wed", "fri"], evidence: "listed", planned: true,
  });
  assert.deepEqual(shape("svo-alg"), {
    flight: null, status: "unclear", days: null, evidence: "listed", planned: true,
  });

  // The two Nigeria triangles, one per direction of travel, each with its middle
  // leg. The days are what makes them triangles rather than six loose arcs, and
  // every sector is operating since the 30 Oct pass read them off AH 5354's
  // history, the one number both rotations fly.
  //
  // Two days CHANGED there, and they are the correction worth keeping a guard on.
  // The middle sectors used to carry the day the filing gives the ROTATION,
  // abv-los mon and los-abv thu. A sector's day is its own local departure day:
  // the Monday rotation reaches Abuja at 00:06 and leaves for Lagos at 01:21, so
  // abv-los departs on TUESDAY, and the Thursday rotation leaves Lagos at 01:13 on
  // FRIDAY. Read each row's day down the list and the two triangles close:
  // mon-tue-tue out via Abuja, thu-fri-fri out via Lagos.
  assert.deepEqual(
    ["alg-abv", "abv-los", "los-alg", "alg-los", "los-abv", "abv-alg"].map((id) => [
      id,
      shape(id).days,
      shape(id).planned,
    ]),
    [
      ["alg-abv", ["mon"], false],
      ["abv-los", ["tue"], false],
      ["los-alg", ["tue"], false],
      ["alg-los", ["thu"], false],
      ["los-abv", ["fri"], false],
      ["abv-alg", ["fri"], false],
    ],
  );

  // Conakry and Brazzaville gained the days their programme report publishes, on
  // the Algiers departures only: no report gives either return leg's own day. Both
  // returns got theirs from observations instead (30 Oct), and NEITHER is its
  // outbound's days, which is why mirroring an outbound was never allowed. Each
  // return runs a day after its outbound, because both aircraft land after midnight
  // and leave again before dawn. A day later is still a different day, and only the
  // observations say so: nothing published dates either departure.
  assert.deepEqual(shape("alg-cky").days, ["tue", "thu", "sun"]);
  assert.deepEqual(shape("cky-alg").days, ["mon", "wed", "fri"]);
  assert.deepEqual(shape("alg-bzv").days, ["mon", "wed", "sat"]);
  assert.deepEqual(shape("bzv-alg").days, ["tue", "thu", "sun"]);

  // Every day name is lowercase and a real day, in every row, not only the new ones.
  const DAYS = new Set(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);
  for (const r of byId.values())
    for (const d of r.days ?? [])
      assert.ok(DAYS.has(d), `${r.id}: "${d}" is not a lowercase day name`);
});
