// Guards the hand-checked double mappings of scripts/lib/known-double-mappings.mjs
// (private tracker #607): each nameless twin is gone from the package, its id is
// retired, and the ledger forwards it to the named record that is the same place.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { KNOWN_DOUBLE_MAPPINGS, retireKnownDoubleMappings } from "../scripts/lib/known-double-mappings.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (pkg, file) => JSON.parse(readFileSync(join(ROOT, "packages", pkg, "data", file), "utf8"));

const rec = (id, osm) => ({ id, refs: { osm } });

test("a known double mapping drops its element, retires the id and forwards it", () => {
  const [pair] = KNOWN_DOUBLE_MAPPINGS.pharmacies;
  const rows = [rec("07-00005", pair.dropped), rec("07-00031", pair.kept), rec("07-00040", "node/1")];
  const retiredIds = new Set();
  const migrations = {};
  const live = retireKnownDoubleMappings({ pkg: "pharmacies", rows, committed: rows, retiredIds, migrations });
  assert.deepEqual(live.map((r) => r.id), ["07-00031", "07-00040"]);
  assert.deepEqual([...retiredIds], ["07-00005"]);
  assert.equal(migrations["07-00005"].merged_into, "07-00031");
  assert.deepEqual(migrations["07-00005"].osm, [pair.kept, pair.dropped]);
});

test("a pair whose kept element is no longer published stops the build", () => {
  const [pair] = KNOWN_DOUBLE_MAPPINGS.pharmacies;
  const rows = [rec("07-00005", pair.dropped)];
  assert.throws(
    () => retireKnownDoubleMappings({ pkg: "pharmacies", rows, committed: rows, retiredIds: new Set(), migrations: {} }),
    /not published/,
  );
});

test("a dropped element that has gained a name stops the build", () => {
  const [pair] = KNOWN_DOUBLE_MAPPINGS.pharmacies;
  const rows = [{ ...rec("07-00005", pair.dropped), name_fr: "Pharmacie Nouvelle" }, rec("07-00031", pair.kept)];
  assert.throws(
    () => retireKnownDoubleMappings({ pkg: "pharmacies", rows, committed: rows, retiredIds: new Set(), migrations: {} }),
    /now has a name/,
  );
});

for (const [pkg, pairs] of Object.entries(KNOWN_DOUBLE_MAPPINGS)) {
  test(`${pkg}: every known double mapping is merged in the shipped data`, () => {
    const records = read(pkg, `${pkg}.json`);
    const ledger = read(pkg, "retired-ids.json");
    for (const { dropped, kept, id } of pairs) {
      assert.ok(!records.some((r) => r.refs?.osm === dropped), `${dropped} still published`);
      assert.ok(!records.some((r) => r.id === id), `${id} still live`);
      const survivor = records.find((r) => r.refs?.osm === kept);
      assert.ok(survivor, `${kept} not published`);
      assert.ok(ledger.ids.includes(id), `${id} not retired`);
      assert.equal(ledger.migrations?.[id]?.merged_into, survivor.id);
      assert.deepEqual(ledger.migrations[id].osm, [kept, dropped]);
    }
  });
}
