// Constantine and Basel-Mulhouse (#646). Air Algérie files the leg under MLH,
// so it ships under MLH (collection rules, Basel-Mulhouse). The Constantine
// airport's own weekly board names AH 1170 out and AH 1171 in; no tracker
// history shows a landing yet, so both legs ship `listed` and stay off the
// Guide until one does (verification-2026-12-19-czl-mlh.md).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const routes = JSON.parse(readFileSync(join(ROOT, "packages", "aviation", "data", "routes.json"), "utf-8"));
const byId = new Map(routes.map((r) => [r.id, r]));

test("Constantine-Mulhouse ships both ways under MLH, Air Algérie, on the airport board", () => {
  for (const [id, flight] of [["czl-mlh", "AH 1170"], ["mlh-czl", "AH 1171"]]) {
    const r = byId.get(id);
    assert.ok(r, `${id} missing`);
    assert.equal(r.carrier, "AH", id);
    assert.equal(r.flight, flight, id);
    assert.equal(r.status, "active", id);
    assert.equal(r.evidence, "listed", id);
  }
  assert.ok(!byId.has("czl-bsl") && !byId.has("bsl-czl"), "no BSL duplicate");
});

test("Mulhouse to Constantine runs on the three days the board lists its arrival", () => {
  assert.deepEqual(byId.get("mlh-czl").days, ["tue", "thu", "sat"]);
});

test("Constantine to Mulhouse keeps null days: no Tuesday departure for the Tuesday arrival is a silence", () => {
  assert.equal(byId.get("czl-mlh").days, null);
});
