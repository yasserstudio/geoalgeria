#!/usr/bin/env node
// @geoalgeria/telecom: regenerate the 5G coverage datasets from operator maps.
//
// Sources:
//   Djezzy  https://www.djezzy5g.dz/map.html:  markers in an XOR-encoded blob
//   Mobilis https://mobilis.dz/map/5g/data:    JSON endpoint (browser headers)
//   Ooredoo https://www.ooredoo.dz/.../5g:     /o/c/communes, read via a real
//           browser session (the site self-authenticates; see fetchOoredoo).
//           Requires the `agent-browser` CLI on PATH.
//
// Output (via the shared v2 writer): data/5g-<operator>.json + csv/ + geojson/
// mirrors + canonical metadata.json.
// Writes are all-or-nothing: if any operator fetch fails, nothing is overwritten
// (so a partial fetch can't silently clobber good committed data). Raw payloads
// are the exception: each operator's response is captured to sources/telecom/
// the moment it arrives, so the evidence survives even an aborted run.
// Casing: Latin names and addresses are cased by writePackageV2 (#536, #546)
// at emit, after ids and the military filter; commune labels stay as published.
// Run: node scripts/fetch.mjs            # live pull (captures to sources/telecom/)
//      node scripts/fetch.mjs --cache    # offline rebuild from sources/telecom/

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { MIGRATIONS, writePackageV2, resolveDates, readRetiredIds } from "../../../scripts/lib/v2-transforms.mjs";
import { writeCapture, readCapture, stableStringify } from "../../../scripts/lib/source-store.mjs";
import { reconcileCurrentWilayaByCommune } from "../../../scripts/lib/current-wilaya-by-commune.mjs";
import { repairMojibake } from "../../../scripts/lib/mojibake.mjs";

// Offline replay: rebuild from the committed captures with no network, a dead
// or WAF-blocked operator site never blocks re-emission.
const OFFLINE = process.argv.includes("--cache");

const PKG = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(PKG, "data");
const TECH = "5G";
const SOURCE_MANIFEST_PATH = join(PKG, "..", "..", "sources", "telecom", "manifest.json");

// ── wilaya name → zero-padded code, from the geoalgeria flagship ────────────
const WILAYAS = JSON.parse(
  readFileSync(join(PKG, "..", "dataset", "data", "wilayas.json"), "utf8"),
).wilayas;
const norm = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const NAME_TO_CODE = new Map();
for (const w of WILAYAS) {
  for (const n of [w.name_fr, w.name_en]) if (n) NAME_TO_CODE.set(norm(n), w.code);
}
// Known operator-spelling → geoalgeria aliases (extend as sources drift).
const ALIASES = {
  alger: "Alger",
  bordjbouarreridj: "Bordj Bou Arreridj",
  insalah: "In Salah",
  timimoun: "Timimoun",
  touggourt: "Touggourt",
  tindouf: "Tindouf",
  elmeniaa: "El Meniaa",
  elmghair: "El M'Ghair",
  mostaghanem: "Mostaganem",
  djanet: "Djanet",
  beniabbes: "Beni Abbes",
  ouleddjellal: "Ouled Djellal",
};
const unmatched = new Set();
const dropped = { djezzy: 0, mobilis: 0, ooredoo: 0 };
const duplicates = { mobilis: 0 };

function wilayaCode(name) {
  let code = NAME_TO_CODE.get(norm(name));
  if (code == null && ALIASES[norm(name)]) code = NAME_TO_CODE.get(norm(ALIASES[norm(name)]));
  if (code == null) {
    unmatched.add(name);
    return null;
  }
  return String(code).padStart(2, "0");
}

// Deterministic id, stable per operator + coordinates + label. Coords are
// fixed-precision so numeric/string formatting from a source can't shift the id;
// the label keeps two distinct sites at the same point apart.
const id = (operator, lat, lng, extra = "") =>
  `${operator}-${createHash("sha1")
    .update(`${TECH}|${operator}|${Number(lat).toFixed(6)}|${Number(lng).toFixed(6)}|${extra}`)
    .digest("hex")
    .slice(0, 10)}`;

// Ooredoo occasionally corrects a commune spelling without changing the
// published point. The label participates in the historical public id, so use
// the spelling that originally minted that id while still publishing the
// corrected current label. Extend this map when the operator makes another
// label-only correction; a real coordinate change remains a new point/id.
const OOREDOO_ID_LABEL = new Map([
  ["DRAA BEN KHEDDA", "DRAA BEN KHEDA"],
  ["EL M'GHAIR", "EL MEGAIER"],
  ["GUE DE CONSTANTINE", "DJASR KASSENTINA"],
  ["LARBAA NATH IRATHEN", "LARBAE NATH IRATHENE"],
  ["OUM EL BOUAGHI", "OUM BOUAGHI"],
]);

// Military and police locations, by site id, each with the reason it is logged
// under. Owner decisions of 2026-10-29 (no military location anywhere in the project)
// and 2026-11-17 (no police place either, Gendarmerie and DGSN alike; private tracker
// #603), so these never enter the package, whatever a later pull renames them to. The
// id is this package's stable source key (a hash of operator + coordinates + the
// operator's own label), so a site keeps its id across pulls and a different site can
// never take it. Every id here is retired in data/retired-ids.json and never reused. A
// record whose label only mentions such a place without pinpointing it ("Cite Police
// Sahraoui_1", a neighbourhood) is not listed: the test is whether the point locates
// the facility.
//   - djezzy-e5a11f8ee5 "HOPITAL MILITAIRE DE AIN NAADJA", Kouba (Alger)
//   - djezzy-978cf32ab9 "Groupement gendarmerie nationale", El Khroub (Constantine)
const SECURITY_SITE_IDS = new Map([
  ["djezzy-e5a11f8ee5", "military"],
  ["djezzy-978cf32ab9", "police"],
]);

// Algeria bounding box: reject coordinates outside it (catches comma-decimal or
// swapped lat/lng introduced by a source format change).
const inAlgeria = (lat, lng) =>
  Number.isFinite(lat) && Number.isFinite(lng) && lat >= 18 && lat <= 38 && lng >= -9 && lng <= 12;

// ooredoo.dz and djezzy5g.dz can take well over a minute to load or answer;
// every agent-browser call shares this ceiling so the sites cannot drift apart.
const AB_TIMEOUT_MS = 180_000;

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Safari/605.1.15";
async function get(url, headers = {}) {
  const res = await fetch(url, { headers: { "User-Agent": UA, ...headers } });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res;
}

// The operator endpoints expose location collections as sets. Canonicalize
// their array order before capture so an upstream reordering alone cannot
// change source hashes or generate noisy diffs.
const sortUnordered = (rows) =>
  [...rows].sort((a, b) => {
    const left = stableStringify(a, 0);
    const right = stableStringify(b, 0);
    return left < right ? -1 : left > right ? 1 : 0;
  });

// ── Djezzy ──────────────────────────────────────────────────────────────────
// The map fetches wilayas.enc and decrypts it client-side (XOR with a key built
// from page constants + the footer data-version-id), populating a top-level
// `wilayas` binding. Node fetch to djezzy5g.dz is blocked at the network layer,
// so, as with Ooredoo, we drive a real browser and read the page's own
// already-decrypted `wilayas`, which also means no XOR key to maintain here.
// Requires the `agent-browser` CLI on PATH.
async function fetchDjezzy() {
  const base = "https://www.djezzy5g.dz";
  let byWilaya;
  if (OFFLINE) {
    byWilaya = readCapture("telecom", "djezzy-5g");
  } else {
    const ab = (...args) => execFileSync("agent-browser", args, { encoding: "utf8", timeout: AB_TIMEOUT_MS });
    try {
      ab("open", `${base}/map.html`);
      ab("wait", "8000"); // let the .enc fetch + decrypt populate `wilayas`
      // `wilayas` is a top-level `let` (global lexical binding, not a window prop).
      byWilaya = abEval(
        "JSON.stringify((typeof wilayas !== 'undefined' && wilayas) || window.wilayas || {})",
      );
    } finally {
      try {
        ab("close", "--all");
      } catch {
        /* ignore */
      }
    }
    byWilaya = Object.fromEntries(
      Object.entries(byWilaya).map(([name, wilaya]) => [
        name,
        { ...wilaya, markers: sortUnordered(wilaya.markers ?? []) },
      ]),
    );
    // Raw capture before validation, so the evidence survives an aborted run.
    writeCapture("telecom", "djezzy-5g", byWilaya, {
      url: `${base}/map.html`,
      records: Object.values(byWilaya).reduce((n, w) => n + (w.markers?.length ?? 0), 0),
    });
  }

  const sites = [];
  for (const [wname, w] of Object.entries(byWilaya)) {
    const code = wilayaCode(wname);
    for (const m of w.markers || []) {
      const lat = Number(m.lat),
        lng = Number(m.lng);
      if (!inAlgeria(lat, lng)) {
        dropped.djezzy++;
        continue;
      }
      sites.push({
        id: id("djezzy", lat, lng, m.name || ""),
        technology: TECH,
        operator: "djezzy",
        // Some labels arrive double-encoded ("CitÃ©", private tracker #524); the id above keeps
        // hashing the raw label, so repairing the text never moves a public id.
        name: repairMojibake(m.name) || null,
        address: repairMojibake(m.address) || null,
        commune: null,
        commune_ar: null,
        commune_code: null,
        wilaya_code: code,
        lat,
        lng,
        source: `${base}/map.html`,
      });
    }
  }
  if (sites.length === 0) throw new Error("decoded 0 Djezzy sites (wilayas empty: page/format drift?)");
  return sites;
}

// ── Mobilis ───────────────────────────────────────────────────────────────────
async function fetchMobilis() {
  let rows;
  if (OFFLINE) {
    rows = readCapture("telecom", "mobilis-5g");
  } else {
    const res = await get("https://mobilis.dz/map/5g/data", {
      "X-Requested-With": "XMLHttpRequest",
      Referer: "https://mobilis.dz/map/5g",
      Accept: "application/json, text/plain, */*",
    });
    rows = sortUnordered(await res.json());
    writeCapture("telecom", "mobilis-5g", rows, { url: "https://mobilis.dz/map/5g/data" });
  }
  const sites = [];
  // The 2026-08 re-import ships exact duplicate rows (same coords + commune);
  // keep the first of each: they hash to the same id and the writer rejects dupes.
  const seen = new Set();
  for (const r of rows) {
    const [latS, lngS] = String(r.coordonnes || "").split(",");
    const lat = Number(latS),
      lng = Number(lngS);
    if (!inAlgeria(lat, lng)) {
      dropped.mobilis++;
      continue;
    }
    const siteId = id("mobilis", lat, lng, r.commune || "");
    if (seen.has(siteId)) {
      duplicates.mobilis++;
      continue;
    }
    seen.add(siteId);
    const site = {
      id: siteId,
      technology: TECH,
      operator: "mobilis",
      name: r.commune || null,
      address: null,
      commune: r.commune || null,
      commune_ar: r.commune_ar || null,
      commune_code: null,
      wilaya_code: r.wilaya_id != null ? String(r.wilaya_id).padStart(2, "0") : wilayaCode(r.wilaya?.name),
      lat,
      lng,
      source: "https://mobilis.dz/map/5g",
    };
    sites.push({ ...site, ...reconcileCurrentWilayaByCommune(site) });
  }
  if (sites.length === 0) throw new Error("got 0 Mobilis sites");
  return sites;
}

// ── Ooredoo ─────────────────────────────────────────────────────────────────
// Ooredoo's 5G page authenticates itself client-side and exposes a public read
// API of its 5G-covered communes (/o/c/communes). We drive a real browser via
// the `agent-browser` CLI so the SITE performs its own auth, then read that
// endpoint from the page's session: we never handle or replay credentials.
// This step therefore requires the agent-browser CLI on PATH; without it the
// fetch aborts (rather than silently dropping Ooredoo). Coverage here is
// commune-level (one point per covered commune), unlike Djezzy/Mobilis sites.
function abEval(js) {
  const out = execFileSync("agent-browser", ["eval", js], {
    encoding: "utf8",
    timeout: AB_TIMEOUT_MS,
    maxBuffer: 64 * 1024 * 1024,
  });
  for (const line of out.split("\n").map((s) => s.trim()).reverse()) {
    if (!line || line.startsWith("✓") || line.startsWith("✗")) continue;
    try {
      let v = JSON.parse(line);
      if (typeof v === "string") v = JSON.parse(v); // agent-browser quotes string returns
      return v;
    } catch {
      /* keep scanning earlier lines */
    }
  }
  throw new Error("could not parse agent-browser eval output");
}

async function fetchOoredoo() {
  const url = "https://www.ooredoo.dz/fr/particuliers/internet/5g";
  let items;
  if (OFFLINE) {
    items = readCapture("telecom", "ooredoo-5g");
  } else {
    const ab = (...args) => execFileSync("agent-browser", args, { encoding: "utf8", timeout: AB_TIMEOUT_MS });
    try {
      ab("open", url);
      ab("wait", "5000");
      items = abEval(
        "fetch(location.origin+'/o/c/communes?pageSize=3000&filter='+encodeURIComponent('(latitude ne 0 or longitude ne 0)')," +
          "{headers:{Authorization:sessionStorage.getItem('tokenbearer'),Accept:'application/json'}})" +
          ".then(r=>r.json()).then(d=>JSON.stringify(d.items))",
      );
    } finally {
      try {
        ab("close", "--all");
      } catch {
        /* ignore */
      }
    }
    items = sortUnordered(items);
    writeCapture("telecom", "ooredoo-5g", items, { url });
  }
  // Projection happens here, in reviewable Node code, not in the browser eval:
  // the capture keeps the items as received.
  const rows = items.map((it) => ({
    w: it.villayaId && it.villayaId.key,
    c: it.communeId && it.communeId.name,
    lat: it.latitude,
    lng: it.longitude,
  }));
  const sites = [];
  for (const r of rows) {
    const lat = Number(r.lat),
      lng = Number(r.lng);
    if (!inAlgeria(lat, lng)) {
      dropped.ooredoo++;
      continue;
    }
    sites.push({
      id: id("ooredoo", lat, lng, OOREDOO_ID_LABEL.get(r.c) ?? r.c ?? ""),
      technology: TECH,
      operator: "ooredoo",
      name: r.c || null,
      address: null,
      commune: r.c || null,
      commune_ar: null,
      commune_code: null,
      wilaya_code: r.w ? String(r.w).padStart(2, "0") : null,
      lat,
      lng,
      source: url,
    });
  }
  if (sites.length === 0) throw new Error("got 0 Ooredoo communes");
  return sites;
}

// ── outputs ───────────────────────────────────────────────────────────────────
async function main() {
  const extractors = { djezzy: fetchDjezzy, mobilis: fetchMobilis, ooredoo: fetchOoredoo };
  const perOperator = {};
  const failures = [];
  const excludedBy = {};
  for (const [op, fn] of Object.entries(extractors)) {
    try {
      const sites = await fn();
      // Applied to every operator, on the id, before anything is published.
      const kept = sites.filter((site) => {
        const reason = SECURITY_SITE_IDS.get(site.id);
        if (reason) excludedBy[reason] = (excludedBy[reason] ?? 0) + 1;
        return !reason;
      });
      perOperator[op] = kept;
      console.log(`  ${op}: ${kept.length} sites`);
    } catch (e) {
      failures.push(op);
      console.error(`  ${op}: FAILED: ${e.message}`);
    }
  }
  // All-or-nothing: never overwrite the combined data with a partial set.
  if (failures.length) {
    console.error(`Aborting (no files written): ${failures.join(", ")} failed.`);
    process.exit(1);
  }

  // Emit v2 via the shared writer, mapping each operator's v1-shaped rows
  // through the same per-file maps the cutover used (ids are content-
  // deterministic, so no carry-over pass is needed). Latin names and addresses
  // are cased here, after the ids (hashed from source text) and the security
  // filter, and before the review ledger; `commune` stays as the operator wrote it.
  const cfg = MIGRATIONS.telecom;
  const files = cfg.files.map((s) => {
    const op = s.file.replace(/^5g-/, "").replace(/\.json$/, "");
    return { file: s.file, rows: perOperator[op].map(s.map) };
  });
  // A live pull stamps today; a --cache replay reuses the committed dates, so an
  // offline rebuild reproduces the committed files whatever day it runs on.
  const { updated, retrieved } = resolveDates(DATA, OFFLINE);
  // Read after all live extractors finish: writeCapture updates this file, so a
  // module-start snapshot would stamp fresh data with the previous run's date.
  const sourceManifest = JSON.parse(readFileSync(SOURCE_MANIFEST_PATH, "utf8"));
  const sources = cfg.meta.sources.map((source) => {
    const capture = sourceManifest[`${source.key}-5g`];
    if (!capture?.retrieved)
      throw new Error(`source manifest has no retrieval date for ${source.key}-5g`);
    return { ...source, retrieved: capture.retrieved };
  });
  // A military or police location that was published once keeps its id reserved forever, so
  // no later pull can hand that public join key to another site.
  const retiredIds = readRetiredIds(DATA);
  for (const siteId of SECURITY_SITE_IDS.keys()) retiredIds.add(siteId);
  const { records, metadata } = writePackageV2({
    pkg: "telecom",
    dir: DATA,
    files,
    meta: { ...cfg.meta, sources },
    updated,
    retrieved,
    retiredIds,
  });

  console.log(`  combined: ${records.length} sites across ${metadata.wilayas_covered} wilayas`);
  for (const [reason, n] of Object.entries(excludedBy))
    console.log(`  ${reason} exclusion: ${n} site(s) left out (Owner decisions 2026-10-29, 2026-11-17)`);
  if (unmatched.size) console.warn(`  ⚠ unmatched wilaya names: ${[...unmatched].join(", ")}`);
  const totalDropped = dropped.djezzy + dropped.mobilis + dropped.ooredoo;
  if (totalDropped)
    console.warn(
      `  ⚠ dropped ${totalDropped} out-of-Algeria point(s) (djezzy ${dropped.djezzy}, mobilis ${dropped.mobilis}, ooredoo ${dropped.ooredoo})`,
    );
  if (duplicates.mobilis)
    console.warn(`  ⚠ skipped ${duplicates.mobilis} exact duplicate Mobilis row(s) (same coords + commune)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
