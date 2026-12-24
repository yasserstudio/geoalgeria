// National roads through the public read, checked against the committed number list
// (scripts/national-roads-2026.json), never against the OSM pull the geometry comes
// from (#658). The pure helpers are checked on small hand-made inputs.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { nationalRoads, nationalRoadByRef, motorways, metadata } from "../index.js";
import { rnNumber, names, mergeLines, simplify, build, SIMPLIFY_M, STRAY_KM, STRAY_GAP_KM } from "../scripts/fetch-national.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const LIST = JSON.parse(readFileSync(join(HERE, "..", "scripts", "national-roads-2026.json"), "utf-8"));
const allowed = new Set([...LIST.confirmed, ...LIST.decrees.flatMap((d) => d.creates)]);
const rows = nationalRoads();

test("reads RN numbers the ways OSM writes them", () => {
  assert.equal(rnNumber("RN 5"), "5");
  assert.equal(rnNumber("RN05A"), "5A");
  assert.equal(rnNumber("N 1"), "1");
  assert.equal(rnNumber("rn 17ac"), "17AC");
  assert.equal(rnNumber("RN 1 bis"), "1BIS");
  assert.equal(rnNumber("CW 61"), null);
  assert.equal(rnNumber("A1"), null);
});

test("names a road in French, Arabic and English, suffix letters in Arabic", () => {
  assert.deepEqual(names("5"), { name: "Route nationale 5", name_ar: "الطريق الوطني رقم 5", name_en: "National Road 5" });
  assert.equal(names("90A").name_ar, "الطريق الوطني رقم 90 أ");
  assert.equal(names("44AB").name_ar, "الطريق الوطني رقم 44 أب");
});

test("joins lines through a node two lines share, and stops at a fork", () => {
  const a = [[0, 0], [1, 0]], b = [[2, 0], [1, 0]], c = [[2, 0], [3, 0]];
  assert.deepEqual(mergeLines([a, b, c]), [[[0, 0], [1, 0], [2, 0], [3, 0]]]);
  const fork = [[1, 0], [1, 1]];
  assert.equal(mergeLines([a, b, fork]).length, 3);
});

test("simplifies a straight line to its ends and keeps a real bend", () => {
  assert.deepEqual(simplify([[3, 36], [3.0005, 36.00001], [3.001, 36]]), [[3, 36], [3.001, 36]]);
  const bend = [[3, 36], [3.01, 36.01], [3.02, 36]];
  assert.deepEqual(simplify(bend), bend);
});

test("ships only confirmed or décret-created numbers, and reports the rest", () => {
  const capture = {
    osm_base: "t",
    ways: [
      { id: 1, tags: { highway: "primary", ref: "RN 5" }, line: "3.0,36.7 3.1,36.7" },
      { id: 2, tags: { highway: "primary", ref: "RN 9BIS" }, line: "5.0,36.7 5.1,36.7" },
      { id: 3, tags: { highway: "construction", ref: "RN 5" }, line: "3.1,36.7 3.2,36.7" },
    ],
  };
  const { records, report } = build(capture, [], { confirmed: ["5"], decrees: [], not_applied: [] });
  assert.deepEqual(records.map((r) => r.ref), ["RN 5"]);
  assert.deepEqual(records[0].osm_ways, [1]);
  assert.deepEqual(Object.keys(report.unconfirmed), ["9BIS"]);
  assert.equal(report.not_road.construction, 1);
});

test("leaves out a way inside a military outline", () => {
  const capture = { osm_base: "t", ways: [{ id: 1, tags: { highway: "primary", ref: "RN 5" }, line: "3.05,36.75 3.06,36.75" }] };
  const military = [{ type: "way", id: 9, rings: [[[3, 36.7], [3.1, 36.7], [3.1, 36.8], [3, 36.8], [3, 36.7]]] }];
  const { records, report } = build(capture, military, { confirmed: ["5"], decrees: [], not_applied: [] });
  assert.equal(records.length, 0);
  assert.equal(report.excluded_military[0].reason, "way/9");
  assert.equal(report.network_km, 0);
});

test("keeps a public road that only passes through a military outline, and its simplified line goes around", () => {
  // Both vertices sit outside the square; the road between them passes through. Cutting it
  // would leave a gap that marks the outline.
  const military = [{ type: "way", id: 9, rings: [[[3, 36.7], [3.1, 36.7], [3.1, 36.8], [3, 36.8], [3, 36.7]]] }];
  const through = { osm_base: "t", ways: [{ id: 1, tags: { highway: "primary", ref: "RN 5" }, line: "2.9,36.75 3.2,36.75" }] };
  assert.equal(build(through, military, { confirmed: ["5"], decrees: [], not_applied: [] }).records.length, 1);
  // A road that turns around the square's corner within 50 m of a straight chord:
  // simplifying would cut the corner across the outline, so the full line ships.
  const around = { osm_base: "t", ways: [{ id: 2, tags: { highway: "primary", ref: "RN 5" }, line: "3.0995,36.6999 3.1001,36.6999 3.1001,36.7005" }] };
  const [road] = build(around, military, { confirmed: ["5"], decrees: [], not_applied: [] }).records;
  assert.equal(road.geometry.coordinates[0].length, 3);
});

test("reads refs split by commas or dashes, and reports a ref it cannot read", () => {
  const capture = {
    osm_base: "t",
    ways: [
      { id: 1, tags: { highway: "primary", ref: "RN 78, RN 28" }, line: "3.0,36.7 3.1,36.7" },
      { id: 2, tags: { highway: "primary", ref: "RN17A - RN17" }, line: "4.0,36.7 4.1,36.7" },
      { id: 3, tags: { highway: "primary", ref: "RN 52\u064eA" }, line: "5.0,36.7 5.1,36.7" },
      { id: 4, tags: { highway: "primary", ref: "RN 5 / CW 3" }, line: "6.0,36.7 6.1,36.7" },
    ],
  };
  const { records, report } = build(capture, [], { confirmed: ["17", "17A", "28", "52A", "78"], decrees: [], not_applied: [] });
  assert.deepEqual(records.map((r) => r.ref), ["RN 17", "RN 17A", "RN 28", "RN 52A", "RN 78"]);
  assert.deepEqual(report.unreadable, [{ way: 4, ref: "RN 5 / CW 3" }]);
});

test("leaves out a stray piece: tiny and far from the rest of its road, with its wilaya", () => {
  // RN 24 in OSM: Algiers to Bejaia, plus a few ways in Oran city tagged RN 24 (#682).
  const capture = {
    osm_base: "t",
    ways: [
      { id: 1, tags: { highway: "primary", ref: "RN 24" }, line: "3.10,36.75 3.25,36.76 3.40,36.77" },
      { id: 2, tags: { highway: "primary", ref: "RN 24" }, line: "-0.6390,35.6840 -0.6430,35.6890" },
    ],
  };
  const { records, report } = build(capture, [], { confirmed: ["24"], decrees: [], not_applied: [] });
  const [road] = records;
  assert.ok(!road.wilaya_codes.includes("31"), road.wilaya_codes.join(","));
  assert.deepEqual(road.osm_ways, [1]);
  assert.equal(road.geometry.coordinates.length, 1);
  assert.ok(road.measured_km > 25 && road.measured_km < 30, `${road.measured_km} km`);
  assert.deepEqual(report.strays.map((s) => [s.ref, s.ways, s.wilaya_codes]), [["RN 24", [2], ["31"]]]);
  assert.equal(report.network_km, Math.round(road.measured_km));
});

test("keeps a piece past a mapping gap, and a far piece longer than STRAY_KM", () => {
  const list = { confirmed: ["5"], decrees: [], not_applied: [] };
  const body = { id: 1, tags: { highway: "primary", ref: "RN 5" }, line: "3.10,36.75 3.40,36.77" };
  // A short piece under STRAY_GAP_KM away: a road OSM has not mapped in full.
  const near = { id: 2, tags: { highway: "primary", ref: "RN 5" }, line: "3.70,36.77 3.71,36.77" };
  // A piece far away, but long enough to be a real stretch of the road.
  const long = { id: 3, tags: { highway: "primary", ref: "RN 5" }, line: "-0.60,35.70 -0.55,35.72" };
  // The near piece is 27 km off, the long one 5 km long.
  assert.ok(STRAY_GAP_KM > 27 && STRAY_KM < 5);
  const { records, report } = build({ osm_base: "t", ways: [body, near, long] }, [], list);
  assert.deepEqual(records[0].osm_ways, [1, 2, 3]);
  assert.deepEqual(report.strays, []);
});

test("refuses a suffix letter it has no Arabic for", () => {
  assert.throws(() => names("9BIS"), /No Arabic letter/);
});

test("every shipped road has an allowed number, a unique id and a wilaya", () => {
  assert.ok(rows.length > 150, `${rows.length} roads`);
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  for (const r of rows) {
    assert.ok(allowed.has(r.number), r.ref);
    assert.equal(r.ref, `RN ${r.number}`);
    assert.equal(r.id, `rn-${r.number.toLowerCase()}`);
    assert.ok(r.wilaya_codes.length > 0, `${r.ref} has no wilaya`);
    assert.ok(r.geometry.coordinates.length > 0, `${r.ref} has no line`);
  }
  assert.equal(metadata().national_roads, rows.length);
});

test("décret numbers say which décret, the older network says none", () => {
  const byDecree = new Map(LIST.decrees.flatMap((d) => d.creates.map((n) => [n, d.key])));
  for (const r of rows) {
    assert.equal(r.classified_by, byDecree.get(r.number) ?? null, r.ref);
    if (r.classified_by) assert.equal(r.sources[0].key, r.classified_by, r.ref);
    assert.equal(r.sources.at(-1).key, "osm", r.ref);
  }
});

test("the long trunk roads measure what a map shows", () => {
  // RN 1 Algiers to the Niger border and RN 3 Skikda to Djanet / Tamanrasset run past
  // 2,000 km; a pull that lost the Sahara would fall far short.
  for (const n of ["1", "3", "6"]) assert.ok(nationalRoadByRef(`RN ${n}`).measured_km > 1800, `RN ${n}`);
  assert.equal(nationalRoadByRef("rn5a")?.ref, "RN 5A");
  assert.equal(nationalRoadByRef("RN 05A")?.ref, "RN 5A");
  assert.equal(nationalRoadByRef("RN 999"), null);
});

test("RN 24 runs Bejaia to Algiers, with no stray Oran ways (#682)", () => {
  assert.deepEqual(nationalRoadByRef("RN 24").wilaya_codes, ["06", "15", "16", "35"]);
});

test("simplified to SIMPLIFY_M: the package file stays small next to the motorways", () => {
  const vertices = rows.reduce((n, r) => n + r.geometry.coordinates.reduce((m, l) => m + l.length, 0), 0);
  assert.ok(vertices < 150_000, `${vertices} vertices at ${SIMPLIFY_M} m`);
  assert.equal(motorways().length, 8);
});
