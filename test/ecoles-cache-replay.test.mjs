import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import committed from "../packages/ecoles/data/ecoles.json" with { type: "json" };
import { main } from "../packages/ecoles/scripts/fetch.mjs";

// Private tracker #677: the #604 ledger entries quote the translation table's labels,
// which a pulled row did not have yet, so a refresh from OpenStreetMap stopped.
test("a replay of the committed OSM capture gives the committed schools", async () => {
  const outDir = mkdtempSync(join(tmpdir(), "ecoles-replay-"));
  try {
    await main({ argv: ["--cache"], outDir });
    const replayed = JSON.parse(readFileSync(join(outDir, "ecoles.json"), "utf8"));
    const byId = new Map(replayed.map((row) => [row.id, row]));
    const differing = committed.filter((row) => JSON.stringify(byId.get(row.id)) !== JSON.stringify(row));
    assert.deepEqual(differing.map((row) => row.id), []);
    assert.equal(replayed.length, committed.length);
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
});
