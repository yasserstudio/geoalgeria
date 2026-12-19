// Constantine and Basel-Mulhouse (#646). Air Algérie files the leg under MLH,
// so it ships under MLH (collection rules, Basel-Mulhouse). Both airports' own
// boards carry AH 1170 out and AH 1171 back, with times that give the block,
// so both legs are verified and reach the Guide
// (research/_flight-routes/verification-2026-12-19-czl-mlh.md).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const routes = JSON.parse(readFileSync(join(ROOT, "packages", "aviation", "data", "routes.json"), "utf-8"));
const byId = new Map(routes.map((r) => [r.id, r]));

test("Constantine-Mulhouse ships both ways under MLH, Air Algérie, verified on both boards", () => {
  for (const [id, flight] of [["czl-mlh", "AH 1170"], ["mlh-czl", "AH 1171"]]) {
    const r = byId.get(id);
    assert.ok(r, `${id} missing`);
    assert.equal(r.carrier, "AH", id);
    assert.equal(r.flight, flight, id);
    assert.equal(r.status, "active", id);
    assert.equal(r.evidence, "verified", id);
    assert.deepEqual(r.days, ["tue", "thu", "sat"], id);
    assert.ok(r.sources.some((u) => u.includes("egsa-constantine.dz")), `${id} cites the Constantine board`);
    assert.ok(r.sources.some((u) => u.includes("euroairport.com")), `${id} cites the EuroAirport board`);
  }
  assert.ok(!byId.has("czl-bsl") && !byId.has("bsl-czl"), "no BSL duplicate");
});
