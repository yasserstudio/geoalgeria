import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { reviewLedgerFor, writePackageV2 } from "../scripts/lib/v2-transforms.mjs";

const row = {
  id: "sante:16-00001",
  name: "Old name",
  wilaya_code: "16",
  commune_code: null,
  commune: null,
  lat: 36.7657,
  lng: 3.0587,
  geo_precision: "exact",
  geo_method: "official_locator",
  source: "msp",
};

const evidence = [
  {
    url: "https://example.com/health-register",
    checked_at: "2026-08-28",
  },
];

const ledger = (expect = { name: "Old name" }) => ({
  schema_version: 1,
  dataset: "sante",
  reviewer: "reviewer@example.com",
  reviewed_at: "2026-08-28",
  decisions: [
    {
      file: "sante.json",
      record_id: row.id,
      status: "corrected",
      publish_action: "patch",
      expect,
      patch: { name: "Reviewed name" },
      evidence,
    },
  ],
});

const write = (dir, reviewLedger) =>
  writePackageV2({
    pkg: "sante",
    dir,
    files: [{ file: "sante.json", rows: [{ ...row }] }],
    meta: {
      sources: [
        {
          key: "msp",
          name: "Ministry of Health",
          license: "Open data",
          evidence_type: "official",
        },
      ],
      license: "Open data",
    },
    updated: "2026-08-28",
    retrieved: "2026-08-28",
    reviewLedger,
  });

test("canonical writer applies the reviewed ledger before validation and emit", () => {
  const dir = mkdtempSync(join(tmpdir(), "geoalgeria-review-writer-"));
  const result = write(dir, ledger());
  const emitted = JSON.parse(readFileSync(join(dir, "sante.json"), "utf8"));
  assert.equal(emitted[0].name, "Reviewed name");
  assert.deepEqual(result.review, {
    reviewed: 1,
    patched: 1,
    excluded: 0,
    kept: 0,
  });
});

test("canonical writer rejects stale reviewed corrections before emitting data", () => {
  const dir = mkdtempSync(join(tmpdir(), "geoalgeria-review-stale-"));
  assert.throws(() => write(dir, ledger({ name: "Older upstream name" })), /stale decision/);
});

// A builder that emits outside writePackageV2 (packages/pharmacies) goes through
// the same helper, so a decision aimed at a file it does not write fails the build
// instead of being skipped: applyReviewedOverrides only ever sees one file's
// decisions, so a mistyped `file` would otherwise never be read.
test("a decision aimed at a file the builder does not own fails instead of being skipped", () => {
  const pharmacy = { ...row, id: "10-00019" };
  const mistyped = {
    schema_version: 1,
    dataset: "pharmacies",
    reviewer: "reviewer@example.com",
    reviewed_at: "2026-08-28",
    decisions: [
      {
        file: "pharmacy.json",
        record_id: pharmacy.id,
        status: "duplicate",
        publish_action: "exclude",
        expect: { ...pharmacy },
        evidence,
      },
    ],
  };
  assert.throws(
    () => reviewLedgerFor("pharmacies", ["pharmacies.json"], mistyped),
    /review ledger targets file\(s\) not owned by this writer: pharmacy\.json/,
  );
  assert.throws(
    () => reviewLedgerFor("pharmacies", ["pharmacies.json"], { ...mistyped, dataset: "sante" }),
    /review ledger dataset is "sante"/,
  );

  const fixed = { ...mistyped, decisions: [{ ...mistyped.decisions[0], file: "pharmacies.json" }] };
  const applied = reviewLedgerFor("pharmacies", ["pharmacies.json"], fixed).apply("pharmacies.json", [pharmacy]);
  assert.deepEqual(applied.records, []);
  assert.equal(applied.stats.excluded, 1);
});

test("no ledger applies nothing", () => {
  const applied = reviewLedgerFor("pharmacies", ["pharmacies.json"], null).apply("pharmacies.json", [row]);
  assert.deepEqual(applied.records, [row]);
  assert.deepEqual(applied.stats, { reviewed: 0, patched: 0, excluded: 0, kept: 0 });
});

// Casing runs once, in the writer, for every package (private tracker #546), the
// way the dash fold does: before the review ledger, whose `expect` values are
// written cased, and without touching the caller's rows.
test("canonical writer cases Latin names and addresses before the review ledger", () => {
  const dir = mkdtempSync(join(tmpdir(), "geoalgeria-review-writer-"));
  const input = { ...row, name: "OLD NAME", address: "RUE DES MARTYRS APC" };
  writePackageV2({
    pkg: "sante",
    dir,
    files: [{ file: "sante.json", rows: [input] }],
    meta: { sources: [{ key: "msp", name: "Ministry of Health", license: "Open data", evidence_type: "official" }], license: "Open data" },
    updated: "2026-08-28",
    retrieved: "2026-08-28",
    reviewLedger: ledger({ name: "Old Name" }),
  });
  const [emitted] = JSON.parse(readFileSync(join(dir, "sante.json"), "utf8"));
  assert.equal(emitted.name, "Reviewed name");
  assert.equal(emitted.address, "Rue des Martyrs APC");
  assert.equal(input.name, "OLD NAME");
});
