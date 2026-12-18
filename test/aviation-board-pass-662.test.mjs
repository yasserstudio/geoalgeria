// The 2026-12-18 airport-board pass (#662, #645). The app's Guide shows a leg
// only when its evidence is `verified`, so these legs reach the Air Algérie
// Guide only while they stay verified. The three that stay `listed` carry the
// reason in research/_flight-routes/verification-2026-12-18-boards.md.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const routes = JSON.parse(readFileSync(join(ROOT, "packages", "aviation", "data", "routes.json"), "utf-8"));
const byId = new Map(routes.map((r) => [r.id, r]));

const VERIFIED = {
  "aae-lys": "AH 1156", "lys-aae": "AH 1157",
  "qsf-lys": "AH 1154", "lys-qsf": "AH 1155",
  "bja-lys": "AH 1138", "lys-bja": "AH 1139",
  "blj-lys": "AH 1038", "lys-blj": "AH 1039",
  "bsk-lys": "AH 1258", "lys-bsk": "AH 1259",
  "alg-lys": "AH 1032", "czl-lys": "AH 1460", "orn-lys": "AH 1080",
  "alg-etz": "AH 1216", "etz-alg": "AH 1217", "etz-czl": null,
  "alg-mpl": "AH 1070", "mpl-alg": "AH 1071",
  "orn-mpl": "AH 1072", "mpl-orn": "AH 1073",
  "alg-rtm": "AH 2084", "rtm-alg": "AH 2085",
};
const STILL_LISTED = ["czl-etz", "alg-fco", "fco-alg"];

test("every leg the board pass walked ships verified, with its flight number where one is published", () => {
  for (const [id, flight] of Object.entries(VERIFIED)) {
    const r = byId.get(id);
    assert.ok(r, `${id} missing`);
    assert.equal(r.carrier, "AH", id);
    assert.equal(r.evidence, "verified", id);
    assert.equal(r.flight, flight, id);
  }
});

test("Rotterdam flies Tuesday and Saturday, as the airport's own data shows", () => {
  assert.deepEqual(byId.get("alg-rtm").days, ["tue", "sat"]);
  assert.deepEqual(byId.get("rtm-alg").days, ["tue", "sat"]);
});

test("the legs no board confirmed stay listed and keep shipping", () => {
  for (const id of STILL_LISTED) {
    const r = byId.get(id);
    assert.ok(r, `${id} missing`);
    assert.equal(r.evidence, "listed", id);
    assert.equal(r.status, "active", id);
  }
});
