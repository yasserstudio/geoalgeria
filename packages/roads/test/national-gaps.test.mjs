// The rules that close cuts in the National roads (#688), on small hand-made maps.
// Coordinates sit on one parallel: 0.01 degree of longitude is about 0.9 km.

import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "../scripts/fetch-national.mjs";
import { closeCuts } from "../scripts/find-national-gaps.mjs";

const way = (id, from, to, tags = {}, y = 36) => ({ id, tags: { highway: "primary", ...tags }, coords: [[from, y], [to, y]] });
const west = way(1, 3, 3.1, { ref: "RN 5" }), east = way(2, 3.12, 3.2, { ref: "RN 5" });
const close = (between, military) => closeCuts(new Map([["5", [west, east]]]), [west, east, ...between], military);
const ids = (r) => r.ways.map((w) => w.id);

test("closes a cut with the untagged main road between its two ends", () => {
  const r = close([way(3, 3.1, 3.11), way(4, 3.11, 3.12, { highway: "trunk" })]);
  assert.deepEqual(ids(r), [3, 4]);
  assert.deepEqual(r.ways[0].roads, ["5"]);
  assert.equal(r.closed, 1);
  assert.deepEqual(r.open, []);
});

test("closes both carriageways of a cut", () => {
  const r = close([
    { id: 3, tags: { highway: "trunk", oneway: "yes" }, coords: [[3.1, 36], [3.12, 36]] },
    { id: 4, tags: { highway: "trunk", oneway: "yes" }, coords: [[3.12, 36], [3.11, 36.0002], [3.1, 36]] },
  ]);
  assert.deepEqual(ids(r), [3, 4]);
});

test("leaves a cut open where the road between carries another number or is a side road", () => {
  for (const tags of [{ ref: "CW 12" }, { ref: "A1", highway: "motorway" }, { highway: "tertiary" }]) {
    const r = close([way(3, 3.1, 3.12, tags)]);
    assert.deepEqual(ids(r), [], JSON.stringify(tags));
    assert.equal(r.open[0].reason, "other");
  }
});

test("does not add a stretch another National road covers, only the untagged part up to it", () => {
  const r = close([way(3, 3.1, 3.11), way(4, 3.11, 3.12, { ref: "RN 9" })]);
  assert.deepEqual(ids(r), [3]);
  assert.equal(r.open[0].reason, "shared");
});

test("leaves a cut open where the only road between goes a long way round", () => {
  const r = close([{ id: 3, tags: { highway: "primary" }, coords: [[3.1, 36], [3.11, 36.05], [3.12, 36]] }]);
  assert.deepEqual(ids(r), []);
  assert.equal(r.open[0].reason, "indirect");
});

test("says no road is there only when none joins the two ends", () => {
  assert.equal(close([way(3, 3.1, 3.11)]).open[0].reason, "no_road");
});

test("reports an untagged stretch between two other National roads as its own open cut", () => {
  const r = close([way(3, 3.1, 3.105, { ref: "RN 9" }), way(4, 3.105, 3.115), way(5, 3.115, 3.12, { ref: "RN 9" })]);
  assert.deepEqual(ids(r), []);
  assert.equal(r.open[0].reason, "between");
});

test("a stretch between two others that their own road closes is drawn, so the cut counts as shared", () => {
  const rn9 = [way(3, 3.1, 3.105, { ref: "RN 9" }), way(5, 3.115, 3.12, { ref: "RN 9" })];
  const r = closeCuts(new Map([["5", [west, east]], ["9", rn9]]), [west, east, ...rn9, way(4, 3.105, 3.115)]);
  assert.deepEqual(r.ways.map((w) => [w.id, w.roads]), [[4, ["9"]]]);
  assert.deepEqual(r.open.map((o) => [o.number, o.reason]), [["5", "shared"]]);
});

test("the build refuses gaps found against another pull of the National roads", () => {
  const gaps = { roads_osm_base: "old", closed: 0, military: 0, open: [], ways: [] };
  assert.throws(() => build({ osm_base: "new", ways: [] }, [], { confirmed: [], decrees: [], not_applied: [] }, gaps), /find-national-gaps/);
});

test("never closes a cut through a military outline, and gives no location for it", () => {
  const military = [{ type: "way", id: 9, rings: [[[3.105, 35.9], [3.115, 35.9], [3.115, 36.1], [3.105, 36.1], [3.105, 35.9]]] }];
  const r = close([way(3, 3.1, 3.11), way(4, 3.11, 3.12)], military);
  assert.deepEqual(ids(r), []);
  assert.deepEqual(r.open, []);
  assert.equal(r.military, 1);
});

test("the build draws a closing way as part of the roads it closes", () => {
  const capture = {
    osm_base: "t",
    ways: [
      { id: 1, tags: { highway: "primary", ref: "RN 5" }, line: "3,36 3.1,36" },
      { id: 2, tags: { highway: "primary", ref: "RN 5" }, line: "3.12,36 3.2,36" },
    ],
  };
  const gaps = { osm_base: "t", roads_osm_base: "t", closed: 1, military: 0, open: [], ways: [{ id: 3, tags: { highway: "primary" }, line: "3.1,36 3.12,36", roads: ["5"] }] };
  const list = { confirmed: ["5"], decrees: [], not_applied: [] };
  assert.equal(build(capture, [], list).records[0].geometry.coordinates.length, 2);
  const { records } = build(capture, [], list, gaps);
  assert.deepEqual(records[0].osm_ways, [1, 2, 3]);
  assert.equal(records[0].geometry.coordinates.length, 1);
});
