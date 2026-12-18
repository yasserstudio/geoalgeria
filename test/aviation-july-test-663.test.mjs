// The July test on every leg the Wikipedia pass used to ship as `unclear` and on
// the 21 Air Algérie legs #661 took out of routes() (#663). A leg stays when it
// flew in about the last 24 months or has a published forward schedule
// (collection-rules.md section 2); otherwise it goes, with its reason in
// research/_flight-routes/verification-2026-12-18-july-test.md.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const routes = JSON.parse(readFileSync(join(ROOT, "packages", "aviation", "data", "routes.json"), "utf-8"));
const byId = new Map(routes.map((r) => [r.id, r]));

// id: [status, flight]
const KEPT = {
  "aae-cdg": ["active", "AH 1544"], "aae-ory": ["active", "AH 1144"],
  "aae-mrs": ["active", "AH 1150"], "aae-ist": ["active", "AH 3020"],
  "bja-ory": ["active", "AH 1112"], "bja-cdg": ["active", "AH 1114"],
  "bja-mrs": ["active", "AH 1196"], "blj-mrs": ["active", "AH 1106"],
  "bsk-cdg": ["active", "AH 1124"], "cfk-cdg": ["active", "AH 1148"],
  "czl-cdg": ["active", "AH 1528"], "czl-ory": ["active", "AH 1122"],
  "czl-mrs": ["active", "AH 1426"], "czl-jed": ["active", "AH 468"],
  "czl-med": ["active", "AH 326"], "elu-cdg": ["active", "AH 1162"],
  "orn-mrs": ["active", "AH 1068"], "orn-bcn": ["active", "AH 2018"],
  "tlm-cdg": ["active", "AH 1286"], "tlm-ory": ["active", "AH 1286"],
  "alg-abj": ["active", "AH 5318"], "alg-jed": ["active", "AH 484"],
  "alg-fra": ["active", null],
  "alg-hrg": ["seasonal", null], "czl-mir": ["seasonal", null],
  "czl-lil": ["active", "AH 1180"], "lil-czl": ["active", "AH 1181"],
};

const REMOVED = [
  "alg-add", "alg-ayt", "alg-nim", "alg-opo", "bsk-ory", "alg-vlc",
  "qsf-lil", "tlm-lil", "djg-cdg", "gjl-mrs", "alg-ssh", "orn-ssh",
];

test("no operating Route is left unclear", () => {
  // Planned routes are their own collection (section 10) and keep `unclear`
  // until they fly; the July test is about what routes() draws.
  const unclear = routes.filter((r) => !r.planned && r.status === "unclear").map((r) => r.id);
  assert.deepEqual(unclear, []);
});

test("every kept leg ships with its status, flight and a cited page", () => {
  for (const [id, [status, flight]] of Object.entries(KEPT)) {
    const r = byId.get(id);
    assert.ok(r, `${id} missing`);
    assert.equal(r.carrier, "AH", id);
    assert.equal(r.status, status, id);
    assert.equal(r.flight, flight, id);
    assert.equal(r.planned, false, id);
    assert.ok(r.source && !r.source.includes("wikipedia.org"), `${id}: no citable source`);
  }
});

test("a leg that failed the test is out of routes()", () => {
  for (const id of REMOVED) assert.equal(byId.get(id), undefined, `${id} still ships`);
});

test("AH 486 is Annaba's Jeddah number; Algiers flies AH 484 on Tuesdays", () => {
  assert.equal(byId.get("aae-jed").flight, "AH 486");
  assert.deepEqual(byId.get("alg-jed").days, ["tue"]);
});

test("Tlemcen's AH 1286 alternates CDG and Orly, so neither leg claims weekdays", () => {
  assert.equal(byId.get("tlm-cdg").days, null);
  assert.equal(byId.get("tlm-ory").days, null);
});

test("a leg two numbers serve, or a number that alternates airports, claims no weekdays", () => {
  // AH 1144 and AH 1112 switch between CDG and Orly; Constantine-Jeddah has AH 464 too.
  for (const id of ["aae-ory", "bja-ory", "czl-jed"]) assert.equal(byId.get(id).days, null, id);
});

test("no Wikipedia table row ships untested, in either collection (#672)", () => {
  // The generator keeps \`listed_at\` only on a row that came straight from the
  // table. Such a row may ship only as a suspension (section 43); ALG-VLC once
  // shipped \`seasonal\` this way on an article about Budapest via Vienna.
  const ds = JSON.parse(readFileSync(join(ROOT, "research", "_flight-routes", "route-dataset.json"), "utf-8"));
  const untested = [...ds.routes, ...ds.planned]
    .filter((r) => "listed_at" in r && r.status !== "suspended")
    .map((r) => `${r.from}-${r.to}`);
  assert.deepEqual(untested, []);
});
