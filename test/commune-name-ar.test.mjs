import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import {
  NAME_AR_REPAIRS,
  TATWEEL,
  repairsByCode,
  repairsByName,
} from "../scripts/lib/commune-name-ar-repairs.mjs";
import { COMMUNE_COUNT } from "./lib/commune-carriers.mjs";
import { NAME_AR_CARRIERS } from "./lib/commune-name-ar-carriers.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

test("the repair set is one reviewed row per commune", () => {
  assert.equal(NAME_AR_REPAIRS.length, 26);
  const codes = NAME_AR_REPAIRS.map((r) => r.code_commune);
  assert.equal(new Set(codes).size, codes.length, "a commune is repaired twice");
  for (const repair of NAME_AR_REPAIRS) {
    assert.notEqual(repair.from, repair.to, `${repair.name_fr}: from equals to`);
    if (repair.repair === "tatweel") {
      assert.equal(
        repair.from.replaceAll(TATWEEL, ""),
        repair.to,
        `${repair.name_fr} is filed as a tatweel repair but changes a letter`,
      );
    }
  }
  // Four rows are not tatweel removals: Souk El Tenine's definite article, and the three
  // wilaya seat communes whose name_ar disagreed with their own wilaya's name.
  assert.deepEqual(
    NAME_AR_REPAIRS.filter((r) => r.repair !== "tatweel").map((r) => r.code_commune),
    [608, 3301, 3401, 5301],
  );
  // A seat repair has to agree with the wilaya table it was repaired from, which is the
  // only reason those three rows changed.
  const wilayaNameAr = new Map(
    JSON.parse(readFileSync(join(ROOT, "packages", "dataset", "data", "wilayas.json"), "utf-8")).wilayas.map(
      (w) => [w.code, w.name_ar],
    ),
  );
  for (const repair of NAME_AR_REPAIRS.filter((r) => r.repair === "seat")) {
    assert.equal(
      repair.to,
      wilayaNameAr.get(repair.wilaya_code),
      `${repair.name_fr}: a seat repair must land on its own wilaya's name_ar`,
    );
  }
});

for (const [label, read, scope] of NAME_AR_CARRIERS) {
  // A carrier that quotes a subset of the registry states how much of it it holds, so
  // the floor stays exact for it too: see NAME_AR_CARRIERS for `scope`.
  const expectedRows = scope?.rows ?? COMMUNE_COUNT;
  const expectedRepairs = scope?.repairs ?? NAME_AR_REPAIRS.length;

  test(`${label} carries every repaired name_ar`, () => {
    const rows = read();
    assert.equal(rows.length, expectedRows, `${label} holds ${rows.length} communes`);
    const byCode = repairsByCode();
    const byName = repairsByName();
    let seen = 0;
    for (const row of rows) {
      const repair = row.code === null ? byName.get(`${row.wilaya_code}|${row.name_fr}`) : byCode.get(row.code);
      if (!repair) continue;
      seen++;
      assert.equal(row.name_ar, repair.to, `${label}: ${repair.name_fr} (${repair.code_commune})`);
    }
    assert.equal(seen, expectedRepairs, `${label} matched ${seen} of the repaired communes`);
  });

  test(`${label} carries no tatweel in a commune name_ar`, () => {
    // A kashida is justification typography, never part of a name: it folds away
    // in every search key and renders as broken type in a search snippet. Once
    // the 26 repairs are applied there is none left in this repository's commune
    // names, so the floor is zero rather than "no more than before".
    const hits = read()
      .filter((row) => row.name_ar?.includes(TATWEEL))
      .map((row) => `${row.wilaya_code}|${row.name_fr} (${row.name_ar})`);
    assert.deepEqual(hits, [], `${label} carries tatweel`);
  });
}

test("both communes named Souk El Tenine spell it the same way", () => {
  // 608 (Bejaia) and 1557 (Tizi Ouzou) are the same name. The repair aligns 608
  // with the spelling 1557 has always carried, which is why it needs no external
  // source: this repository is its own witness.
  const rows = NAME_AR_CARRIERS.find(([label]) => label === "data/algeria.json")[1]();
  const bejaia = rows.find((row) => row.code === 608);
  const tiziOuzou = rows.find((row) => row.code === 1557);
  assert.equal(bejaia.name_ar, tiziOuzou.name_ar);
});

test("the fix script agrees that every carrier is corrected", () => {
  // The same acceptance the script's own --check runs, so a carrier that drifts
  // fails here as well as under `node scripts/fix-commune-name-ar.mjs --check`.
  execFileSync(process.execPath, [join(import.meta.dirname, "../scripts/fix-commune-name-ar.mjs"), "--check"], {
    stdio: "pipe",
  });
});
