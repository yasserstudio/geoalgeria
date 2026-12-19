// @geoalgeria/autoroutes through its public read, checked against the committed
// transcription of the Arrêté of 29 March 2022 (scripts/arrete-2022.json), never
// against the OSM pull the geometry comes from: the facts and the geometry are
// derived from different sources, so neither can vouch for itself (#658).

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { motorways, motorwayByRef, metadata } from "../index.js";
import { containingWilayaCode } from "../../../scripts/lib/build-utils.mjs";
import { project } from "../scripts/fetch.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..", "..");
const ARRETE = JSON.parse(readFileSync(join(HERE, "..", "scripts", "arrete-2022.json"), "utf-8")).motorways;
const LINEAGE = JSON.parse(readFileSync(join(ROOT, "packages", "dataset", "data", "wilaya-lineage.json"), "utf-8")).wilayas;
const TOLERANCE = 0.1;

const rows = motorways();
const byRef = new Map(rows.map((m) => [m.ref, m]));
const pad = (n) => String(n).padStart(2, "0");

test("ships exactly the 8 A-numbers of the Arrêté, each once", () => {
  assert.deepEqual(rows.map((m) => m.ref).sort(), ARRETE.map((a) => a.ref).sort());
  assert.equal(new Set(rows.map((m) => m.id)).size, rows.length);
  for (const m of rows) assert.equal(m.id, m.ref.toLowerCase());
  assert.equal(metadata().motorways, ARRETE.length);
});

test("names, start and end are the Arrêté's French, with Arabic and English", () => {
  for (const a of ARRETE) {
    const m = byRef.get(a.ref);
    assert.equal(m.name, a.name, a.ref);
    assert.equal(m.start, a.start, a.ref);
    assert.equal(m.end, a.end, a.ref);
    for (const field of ["name", "start", "end"])
      for (const lang of ["ar", "en"]) {
        assert.ok(m[`${field}_${lang}`]?.trim(), `${a.ref} ${field}_${lang} is empty`);
        assert.ok(m[`${field}_${lang}_source`], `${a.ref} ${field}_${lang}_source is missing`);
      }
  }
});

test("length_km is the Arrêté's and the OSM geometry measures within tolerance", () => {
  for (const a of ARRETE) {
    const m = byRef.get(a.ref);
    assert.equal(m.length_km, a.length_km, a.ref);
    const gap = Math.abs(m.measured_km - a.length_km) / a.length_km;
    assert.ok(gap <= TOLERANCE, `${a.ref}: measured ${m.measured_km} km vs ${a.length_km} km`);
  }
});

test("geometry is a non-empty MultiLineString, one line per OSM way, inside Algeria", () => {
  for (const m of rows) {
    assert.equal(m.geometry.type, "MultiLineString", m.ref);
    assert.ok(m.geometry.coordinates.length > 0, m.ref);
    assert.equal(m.geometry.coordinates.length, m.osm_ways.length, m.ref);
    m.geometry.coordinates.forEach((line, i) => {
      assert.ok(line.length >= 2, `${m.ref} way ${m.osm_ways[i]} has fewer than 2 points`);
      const [lng, lat] = line[Math.floor(line.length / 2)];
      assert.ok(containingWilayaCode(lat, lng), `${m.ref} way ${m.osm_ways[i]} lies outside Algeria`);
    });
  }
});

test("no OSM way belongs to two motorways", () => {
  const seen = new Map();
  for (const m of rows)
    for (const id of m.osm_ways) {
      assert.ok(!seen.has(id), `way ${id} is in ${seen.get(id)} and ${m.ref}`);
      seen.set(id, m.ref);
    }
});

test("wilaya codes are the current wilayas descending from the Arrêté's", () => {
  const from58 = new Map();
  for (const w of LINEAGE) {
    const parent = pad(w.wilaya_code_58);
    if (!from58.has(parent)) from58.set(parent, new Set());
    from58.get(parent).add(pad(w.code));
  }
  for (const a of ARRETE) {
    const m = byRef.get(a.ref);
    assert.ok(m.wilaya_codes.length > 0, a.ref);
    const allowed = new Set(a.wilayas.flatMap((w) => [...from58.get(w.code)]));
    for (const code of m.wilaya_codes) assert.ok(allowed.has(code), `${a.ref} crosses ${code}, not in the Arrêté's wilayas`);
    for (const w of a.wilayas)
      assert.ok(m.wilaya_codes.some((c) => from58.get(w.code).has(c)), `${a.ref} never crosses ${w.name}`);
  }
});

test("every motorway cites the Arrêté first and OpenStreetMap for the geometry", () => {
  for (const m of rows) {
    assert.equal(m.sources[0].key, "joradp-2022-036", m.ref);
    assert.ok(m.sources.some((s) => s.key === "ada"), m.ref);
    assert.ok(m.sources.some((s) => s.key === "osm"), m.ref);
  }
});

test("motorwayByRef accepts any case and misses with null", () => {
  assert.equal(motorwayByRef("a2")?.ref, "A2");
  assert.equal(motorwayByRef("A2")?.ref, "A2");
  assert.equal(motorwayByRef("A61"), null);
});

// The military exclusion only works on closed outlines: a pull without geometry
// once stored every area with no rings, and a relation's outer ways were kept as
// open pieces, so the check saw slivers instead of the area (#658).
test("every military outline in the committed OSM capture is a closed ring", () => {
  const capture = JSON.parse(readFileSync(join(ROOT, "sources", "autoroutes", "osm-motorways.json"), "utf-8"));
  const rings = capture.military.flatMap((m) => m.rings.map((r) => ({ id: `${m.type}/${m.id}`, r })));
  assert.ok(rings.length > 0);
  const open = rings.filter(({ r }) => r.length < 4 || String(r[0]) !== String(r.at(-1))).map(({ id }) => id);
  assert.deepEqual(open, []);
});

const pt = (lon, lat) => ({ lon, lat });
const military = (members) => ({ elements: [{ type: "relation", id: 9, tags: { landuse: "military" }, members }] });

test("project joins a relation's outer ways into one closed ring", () => {
  const side = (a, b) => ({ type: "way", role: "outer", geometry: [a, b] });
  const [sw, se, ne, nw] = [pt(3, 36), pt(3.1, 36), pt(3.1, 36.1), pt(3, 36.1)];
  // Four 2-node sides, one of them drawn backwards.
  const { military: [area] } = project(military([side(sw, se), side(ne, se), side(ne, nw), side(nw, sw)]));
  assert.equal(area.rings.length, 1);
  assert.equal(area.rings[0].length, 5);
  assert.deepEqual(area.rings[0][0], area.rings[0].at(-1));
});

test("project refuses a military area pulled without geometry", () => {
  assert.throws(() => project({ elements: [{ type: "way", id: 2, tags: { landuse: "military" } }] }), /way\/2/);
  assert.throws(() => project(military([{ type: "way", role: "outer" }])), /relation\/9/);
});

// A piece cut off from the rest is a section the Arrêté does not classify (the
// RN 1 stub south of Boughezoul, tagged A1 in OSM, was one). Pieces join when an
// end of one lies within 1 km of an end of another.
test("each motorway's geometry is one connected line", () => {
  const km = ([ax, ay], [bx, by]) => Math.hypot((ax - bx) * 111.32 * Math.cos((ay * Math.PI) / 180), (ay - by) * 110.57);
  for (const m of rows) {
    const lines = m.geometry.coordinates;
    const parent = lines.map((_, i) => i);
    const root = (i) => (parent[i] === i ? i : (parent[i] = root(parent[i])));
    const ends = lines.map((l) => [l[0], l[l.length - 1]]);
    for (let i = 0; i < lines.length; i++)
      for (let j = i + 1; j < lines.length; j++)
        if (ends[i].some((a) => ends[j].some((b) => km(a, b) < 1))) parent[root(i)] = root(j);
    const groups = new Set(lines.map((_, i) => root(i)));
    assert.equal(groups.size, 1, `${m.ref} splits into ${groups.size} pieces`);
  }
});
