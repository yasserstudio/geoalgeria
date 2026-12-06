// Guards packages/dataset/data/geojson/wilaya-boundaries-detailed.geojson, the wilaya
// outline dissolved from the commune coverage (private tracker #567). The display file
// wilaya-boundaries.geojson is the same dissolve simplified at 800 m; this one must
// agree with it on territory and follow the communes vertex for vertex.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import polygonClipping from "polygon-clipping";
import { pointInGeometry } from "../packages/schema/src/geo.js";
import { build, serialise } from "../scripts/build-wilaya-boundaries.mjs";
import { WILAYA_BOUNDARIES_DETAILED_PATH } from "../scripts/lib/build-utils.mjs";
import { bboxOf, km2At, multiArea, polygonsOf, ringArea, ringIsSimple } from "../scripts/lib/commune-boundaries.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const G = join(ROOT, "packages", "dataset", "data", "geojson");
const read = (p) => JSON.parse(readFileSync(p, "utf-8"));
const detailed = read(WILAYA_BOUNDARIES_DETAILED_PATH).features;
const meta = read(join(G, "wilaya-boundaries-detailed.metadata.json"));
const simplified = new Map(read(join(G, "wilaya-boundaries.geojson")).features.map((f) => [f.properties.code, f.geometry]));
const communes = read(join(G, "commune-boundaries.geojson")).features;
const records = read(join(ROOT, "packages", "dataset", "data", "algeria.json")).flatMap((w) => w.communes);

/** Overlap between two wilayas: the coverage has shared boundaries, so 0 (measured 2026-12-06). */
const MAX_PAIR_OVERLAP_KM2 = 0;
/** Territory must agree with the display outline; the worst wilaya measures 0.79% (2026-12-06). */
const MAX_AREA_DIFF = 0.01;
/** Area of a wilaya that is not its communes, or of its communes that is not it: measured 0 (2026-12-06). */
const MAX_AREA_MISMATCH = 1e-9;

test("69 wilayas, codes 1 to 69, each carrying only its code", () => {
  assert.equal(detailed.length, 69);
  assert.deepEqual(detailed.map((f) => f.properties), Array.from({ length: 69 }, (_, i) => ({ code: i + 1 })));
  assert.equal(meta.feature_count, 69);
});

test("every geometry is valid: closed, simple, counter-clockwise exterior, 4 decimals", () => {
  for (const f of detailed) {
    for (const poly of polygonsOf(f.geometry)) {
      poly.forEach((ring, i) => {
        assert.ok(ring.length >= 4);
        assert.deepEqual(ring[0], ring[ring.length - 1]);
        assert.equal(ringArea(ring) > 0, i === 0, `wilaya ${f.properties.code} winding`);
        assert.ok(ringIsSimple(ring), `wilaya ${f.properties.code} ring ${i} is not simple`);
        for (const [x, y] of ring) assert.ok(Math.abs(x * 1e4 - Math.round(x * 1e4)) < 1e-6 && Math.abs(y * 1e4 - Math.round(y * 1e4)) < 1e-6);
      });
    }
  }
});

test("each wilaya is the union of its own communes: nothing outside, nothing missing", () => {
  for (const f of detailed) {
    const code = f.properties.code;
    const mine = communes.filter((c) => c.properties.wilaya_code === code).flatMap((c) => polygonsOf(c.geometry));
    const area = multiArea(polygonsOf(f.geometry));
    const outside = multiArea(polygonClipping.difference(mine, polygonsOf(f.geometry)));
    const uncovered = multiArea(polygonClipping.difference(polygonsOf(f.geometry), mine));
    // The dissolve fills nothing and cuts nothing, so both measure 0 (2026-12-06): a lost
    // island, a cut coast or a filled gap shows here.
    assert.ok(outside / area < MAX_AREA_MISMATCH, `wilaya ${code}: communes stick out by ${outside / area}`);
    assert.ok(uncovered / area < MAX_AREA_MISMATCH, `wilaya ${code}: ${uncovered / area} of it is not a commune`);
  }
});

test("territory agrees with the simplified wilaya outline", () => {
  for (const f of detailed) {
    const a = multiArea(polygonsOf(f.geometry));
    const b = multiArea(polygonsOf(simplified.get(f.properties.code)));
    assert.ok(Math.abs(a / b - 1) <= MAX_AREA_DIFF, `wilaya ${f.properties.code}: ${a / b}`);
  }
});

test("wilayas do not overlap", () => {
  const boxes = detailed.map((f) => bboxOf(polygonsOf(f.geometry)));
  for (let i = 0; i < detailed.length; i++) {
    for (let j = i + 1; j < detailed.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      if (a[0] > b[2] || b[0] > a[2] || a[1] > b[3] || b[1] > a[3]) continue;
      const km2 = km2At(multiArea(polygonClipping.intersection(polygonsOf(detailed[i].geometry), polygonsOf(detailed[j].geometry))), (a[1] + a[3]) / 2);
      assert.ok(km2 <= MAX_PAIR_OVERLAP_KM2, `wilayas ${detailed[i].properties.code} / ${detailed[j].properties.code} overlap ${km2} km2`);
    }
  }
});

test("every outline vertex is a vertex of its own communes", () => {
  // The property the app relies on to draw this file over the commune outlines
  // without the two lines parting: no vertex of a wilaya outline that is not a
  // vertex of one of that wilaya's own communes.
  for (const f of detailed) {
    const code = f.properties.code;
    const own = new Set();
    for (const c of communes.filter((c) => c.properties.wilaya_code === code)) {
      for (const poly of polygonsOf(c.geometry)) for (const ring of poly) for (const [x, y] of ring) own.add(`${x},${y}`);
    }
    const stray = [];
    for (const poly of polygonsOf(f.geometry)) for (const ring of poly) for (const [x, y] of ring) if (!own.has(`${x},${y}`)) stray.push([x, y]);
    assert.deepEqual(stray.slice(0, 5), [], `wilaya ${code}: ${stray.length} outline vertices on none of its communes`);
  }
});

test("every commune edge on a wilaya's edge is on its outline, coast and border included", () => {
  // The reverse of the test above: the outline may not skip a stretch of the line the
  // communes draw. A vertex two communes of different wilayas share must be a vertex of
  // both wilayas' outlines. And every commune edge no other commune of the same wilaya
  // shares (the line between two wilayas, the coast, the national border, an island)
  // must be an edge of that wilaya's outline, and the outline has no other edge.
  const owners = new Map();
  for (const c of communes) {
    const w = c.properties.wilaya_code;
    for (const poly of polygonsOf(c.geometry)) for (const ring of poly) for (const [x, y] of ring) {
      const k = `${x},${y}`;
      if (!owners.has(k)) owners.set(k, new Set());
      owners.get(k).add(w);
    }
  }
  const onOutline = new Map(detailed.map((f) => [f.properties.code, new Set(polygonsOf(f.geometry).flat(2).map(([x, y]) => `${x},${y}`))]));
  const missing = [];
  for (const [k, ws] of owners) {
    if (ws.size < 2) continue;
    for (const w of ws) if (!onOutline.get(w).has(k)) missing.push(`w${w} ${k}`);
  }
  assert.deepEqual(missing.slice(0, 5), [], `${missing.length} vertices between wilayas missing from an outline`);

  const edge = (a, b) => {
    const p = `${a[0]},${a[1]}`;
    const q = `${b[0]},${b[1]}`;
    return p < q ? `${p}|${q}` : `${q}|${p}`;
  };
  const edgesOf = (geometry, add) => {
    for (const poly of polygonsOf(geometry)) for (const ring of poly) for (let i = 0; i < ring.length - 1; i++) add(edge(ring[i], ring[i + 1]));
  };
  let ownedOnce = 0;
  const edgeMissing = [];
  const edgeExtra = [];
  for (const f of detailed) {
    const code = f.properties.code;
    const count = new Map();
    for (const c of communes.filter((c) => c.properties.wilaya_code === code)) edgesOf(c.geometry, (e) => count.set(e, (count.get(e) ?? 0) + 1));
    const outline = new Set();
    edgesOf(f.geometry, (e) => outline.add(e));
    for (const [e, n] of count) {
      if (n !== 1) continue;
      ownedOnce++;
      if (!outline.has(e)) edgeMissing.push(`w${code} ${e}`);
    }
    for (const e of outline) if (count.get(e) !== 1) edgeExtra.push(`w${code} ${e}`);
  }
  assert.ok(ownedOnce > 50_000, `only ${ownedOnce} commune edges on a wilaya's edge`);
  assert.deepEqual(edgeMissing.slice(0, 5), [], `${edgeMissing.length} commune edges on a wilaya's edge missing from its outline`);
  assert.deepEqual(edgeExtra.slice(0, 5), [], `${edgeExtra.length} outline edges that are not a commune edge on the wilaya's edge`);
});

test("the wilayas tile the country with no hole and no false exclave", () => {
  // A gap the clean did not fill, or a fragment it left, would ship silently: the area
  // and overlap checks cannot see either. The union of the 69 has holes only where the
  // commune coverage itself has one (none), and every part of a wilaya other than its
  // largest is an island: it touches no other wilaya.
  const union = polygonClipping.union(...detailed.map((f) => polygonsOf(f.geometry)));
  assert.deepEqual(union.filter((p) => p.length > 1).map((p) => p.length - 1), [], "holes in the national union");
  const exclaves = [];
  for (const f of detailed) {
    const parts = polygonsOf(f.geometry);
    if (parts.length < 2) continue;
    const others = detailed.filter((g) => g !== f);
    for (const part of parts.sort((a, b) => Math.abs(ringArea(b[0])) - Math.abs(ringArea(a[0]))).slice(1)) {
      const keys = new Set(part[0].map(([x, y]) => `${x},${y}`));
      const touches = others.filter((g) => polygonsOf(g.geometry).flat(2).some(([x, y]) => keys.has(`${x},${y}`)));
      if (touches.length) exclaves.push(`w${f.properties.code} part at ${part[0][0]} touches w${touches.map((g) => g.properties.code).join(",")}`);
    }
  }
  assert.deepEqual(exclaves, [], "a wilaya part other than its largest touches a neighbour");
});

test("every commune point lies in its own wilaya's detailed outline, bar the measured few", () => {
  const by = new Map(detailed.map((f) => [f.properties.code, f.geometry]));
  const outside = records.filter((r) => !pointInGeometry(r.longitude, r.latitude, by.get(r.wilaya_code))).map((r) => r.code_commune);
  assert.deepEqual(outside, EXPECTED_POINTS_OUTSIDE);
});

const EXPECTED_POINTS_OUTSIDE = [];

test("both wilaya files and their sidecars are exactly what the builder produces", async () => {
  const out = serialise(await build());
  assert.equal(out.size, 4);
  for (const [path, body] of out) assert.equal(readFileSync(path, "utf-8"), body, path);
});
