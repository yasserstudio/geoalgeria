// Roads under construction through the public read, checked against the committed
// facts (scripts/road-works-2026.json), never against the OSM pull the geometry
// comes from (#688). The pure helpers are checked on small hand-made inputs.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import roads, { roadWorks, motorways, nationalRoads, metadata } from "../index.js";
import { build, matches, project } from "../scripts/fetch-works.mjs";
import { packageDate } from "../scripts/package-date.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const FACTS = JSON.parse(readFileSync(join(HERE, "..", "scripts", "road-works-2026.json"), "utf-8"));
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const rows = roadWorks();
const sum = (sections) => sections.reduce((km, s) => km + s.km, 0);

const way = (id, tags, line) => ({ id, tags: { highway: "construction", construction: "motorway", ...tags }, line });
const road = (over = {}) => ({
  id: "x", name: "Pénétrante X", name_ar: "منفذ س", name_en: "X Link Motorway", length_km: 20,
  finished_sections: [], progress_pct: null, progress_date: null, works_status: "in_progress", works_status_date: "2026-11-12",
  sources: [{ key: "ada-x", title: "ADA", url: "https://ada.dz/x" }], match: { ref: "P1" }, ...over,
});
const capture = (ways) => ({ osm_base: "2026-12-03T00:00:00Z", ways });

test("matches a way by ref, by name, or by an unnamed way's place", () => {
  const at = (tags, coords = [[1.25, 36.2], [1.26, 36.2]]) => ({ tags: { construction: "motorway", ...tags }, coords });
  assert.ok(matches(at({ ref: "P18" }), { ref: "P18" }));
  assert.ok(!matches(at({ ref: "P1" }), { ref: "P18" }));
  assert.ok(matches(at({ "name:fr": "Pénétrante de Guelma" }), { name: "Pénétrante de Guelma" }));
  assert.ok(!matches(at({ ref: "A20" }), { ref: "A20", bbox: [4.9, 36, 5.2, 37] }));
  assert.ok(matches(at({}), { unnamed: true, bbox: [1.2, 36.1, 1.3, 36.36] }));
  assert.ok(!matches(at({ name: "Autre route" }), { unnamed: true, bbox: [1.2, 36.1, 1.3, 36.36] }));
  assert.ok(!matches(at({ construction: "trunk" }), { unnamed: true, bbox: [1.2, 36.1, 1.3, 36.36] }));
});

test("keeps only roads under works from the pull, never planned ones", () => {
  const el = (id, tags) => ({ type: "way", id, tags, geometry: [{ lon: 3, lat: 36 }, { lon: 3.1, lat: 36 }] });
  const kept = project({ osm3s: { timestamp_osm_base: "t" }, elements: [
    el(2, { highway: "construction", construction: "motorway", source: "x" }),
    el(1, { highway: "proposed", proposed: "motorway" }),
    el(3, { highway: "construction", construction: "residential" }),
  ] });
  assert.deepEqual(kept.ways, [{ id: 2, tags: { highway: "construction", construction: "motorway" }, line: "3,36 3.1,36" }]);
});

test("a road needs both a drawn line and an official source", () => {
  const ways = [way(1, { ref: "P1" }, "3,36 3.1,36"), way(2, { ref: "P9" }, "4,36 4.1,36")];
  const { records } = build(capture(ways), [], { roads: [road()] });
  assert.deepEqual(records.map((r) => [r.id, r.osm_ways]), [["x", [1]]]);
  assert.throws(() => build(capture(ways), [], { roads: [road({ match: { ref: "P7" } })] }), /no line/i);
  assert.throws(() => build(capture(ways), [], { roads: [road({ sources: [] })] }), /source/i);
});

test("leaves out ways in a military area", () => {
  const military = [{ type: "way", id: 9, rings: [[[3, 36.7], [3.1, 36.7], [3.1, 36.8], [3, 36.8], [3, 36.7]]] }];
  const ways = [
    way(1, { ref: "P1" }, "3.05,36.75 3.06,36.75"),
    way(2, { ref: "P1", access: "military" }, "3.5,36.5 3.6,36.5"),
    way(3, { ref: "P1" }, "3.5,36.5 3.6,36.5"),
  ];
  const { records, report } = build(capture(ways), military, { roads: [road()] });
  assert.deepEqual(records[0].osm_ways, [3]);
  assert.equal(report.excluded_military, 2);
});

test("ships every road on the committed list, with its facts unchanged", () => {
  assert.deepEqual(rows.map((r) => r.id), FACTS.roads.map((r) => r.id));
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  FACTS.roads.forEach((fact, i) => {
    for (const k of ["name", "name_ar", "name_en", "length_km", "finished_sections", "progress_pct", "progress_date", "works_status", "works_status_date"])
      assert.deepEqual(rows[i][k], fact[k], `${fact.id} ${k}`);
  });
  assert.equal(roads.roadWorks().length, rows.length);
});

test("every fact is dated and every source key resolves", () => {
  for (const r of rows) {
    const keys = r.sources.map((s) => s.key);
    assert.equal(new Set(keys).size, keys.length, r.id);
    assert.equal(keys.at(-1), "osm", r.id);
    assert.ok(r.sources.length >= 2, `${r.id} has no official source`);
    for (const s of r.sources) assert.match(s.url, /^https:\/\//);
    assert.ok(["in_progress", "stopped"].includes(r.works_status), r.id);
    assert.match(r.works_status_date, DATE);
    assert.equal(r.progress_pct == null, r.progress_date == null, `${r.id} progress without its date`);
    if (r.progress_pct != null) assert.ok(r.progress_pct > 0 && r.progress_pct < 100 && DATE.test(r.progress_date), r.id);
    for (const s of r.finished_sections) {
      assert.ok(s.km > 0 && DATE.test(s.as_of), r.id);
      assert.ok(keys.includes(s.source), `${r.id} finished section cites ${s.source}`);
    }
    assert.ok(sum(r.finished_sections) < r.length_km, `${r.id} is finished: it must leave the list`);
    for (const f of ["name_ar_source", "name_en_source"]) assert.equal(r[f], "translation");
    assert.ok(![r.name, r.name_ar, r.name_en].some((n) => n.includes("\u2014")), r.id);
  }
});

test("the drawn line fits the length still to build", () => {
  for (const r of rows) {
    assert.ok(r.drawn_km > 0);
    // OSM may lag an opening or run on a little; it never draws more than the whole road.
    assert.ok(r.drawn_km <= r.length_km * 1.1, `${r.id}: ${r.drawn_km} km drawn of ${r.length_km}`);
    assert.equal(r.geometry.type, "MultiLineString");
    for (const line of r.geometry.coordinates) for (const [x, y] of line) assert.ok(x > -2.5 && x < 9 && y > 34 && y < 37.2, r.id);
    assert.ok(r.wilaya_codes.length > 0);
  }
});

test("roads under construction stay out of the Motorway and National road files", () => {
  const open = new Set([...motorways(), ...nationalRoads()].flatMap((r) => r.osm_ways));
  for (const r of rows) assert.deepEqual(r.osm_ways.filter((w) => open.has(w)), [], r.id);
  const meta = metadata();
  assert.equal(meta.road_works, rows.length);
  assert.equal(meta.record_count, motorways().length);
  assert.match(meta.road_works_osm_base, /^\d{4}-\d{2}-\d{2}T/);
  assert.match(meta.road_works_retrieved, DATE);
});

test("the package date is never older than any retrieval date it holds", () => {
  const meta = metadata();
  const dates = [meta.road_works_retrieved, meta.national_roads_retrieved, ...meta.sources.map((s) => s.retrieved)].filter(Boolean);
  for (const d of dates) assert.ok(meta.updated >= d, `updated ${meta.updated} is older than ${d}`);
});

test("the CSV gives the finished length with the date of its latest section", () => {
  const csv = readFileSync(new URL("../data/csv/road-works.csv", import.meta.url), "utf-8").trim().split("\n");
  assert.match(csv[0], /,finished_km,finished_as_of,/);
  for (const r of rows) {
    const last = r.finished_sections.map((s) => s.as_of).sort().at(-1) ?? "";
    const line = csv.find((l) => l.startsWith(`${r.id},`));
    assert.ok(line.includes(`,${Number(sum(r.finished_sections).toFixed(2))},${last},`), r.id);
  }
});

test("packageDate takes the newest date any writer left, whichever ran last", () => {
  const base = { updated: "2026-12-19", sources: [{ retrieved: "2026-12-18" }] };
  assert.equal(packageDate(base), "2026-12-19");
  assert.equal(packageDate({ ...base, road_works_retrieved: "2026-12-21" }), "2026-12-21");
  assert.equal(packageDate({ ...base, national_roads_retrieved: "2026-12-20" }), "2026-12-20");
  assert.equal(packageDate({ ...base, sources: [{ retrieved: "2026-12-22" }] }), "2026-12-22");
});
