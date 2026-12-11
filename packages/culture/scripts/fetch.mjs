#!/usr/bin/env node
/**
 * Build Algeria's cultural-atlas dataset and emit JSON, CSV, and GeoJSON to
 * ../data.
 *
 * Source (authoritative): the Ministry of Culture's "Cartes du Patrimoine
 * Culturel Algérien" portal (cartes.patrimoineculturelalgerien.org, Drupal 7 +
 * getlocations). The portal's FR and AR catalogs are disjoint node sets, so the
 * full bilingual dataset was assembled and translated once and is curated at
 * research/patrimoine/patrimoine-cultural-2026-06-28.json (1,090 places across
 * 11 typed layers, every place carrying a source coordinate + has_virtual_tour).
 * This script is the deterministic transform of that curated input into the
 * published package shape: it does NOT re-pull the portal (that would lose the
 * hand-built FR↔AR translations); a live refresh is a separate future step.
 *
 * Geography (layered on): each place is assigned to its current wilaya + commune
 * by nearest commune centroid over the flagship geoalgeria set (the portal files
 * places under pre-2019 wilaya codes; the source points are exact, so geography
 * is the reliable signal: this auto-tracks the flagship's administrative scheme,
 * incl. the 2019 + Law 26-06 reorganizations). The repo ships only centroids, not
 * boundary polygons, so commune is best-effort.
 *
 * CASING. Latin names are cased by writePackageV2 (#536, #546); id carry-over
 * keys on the portal node, never a name; acronyms
 * in LATIN_CASE_KEEP (CNRPAH, OGEBC ...) and every Arabic value stay as published.
 *
 * Usage: node scripts/fetch.mjs
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { MIGRATIONS, writePackageV2, committedDates, carryOverIds, readCommitted, readRetiredIds } from "../../../scripts/lib/v2-transforms.mjs";
import { resolveCommune } from "../../../scripts/lib/build-utils.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "data");
const REPO_ROOT = join(__dirname, "..", "..", "..");
const CURATED = join(REPO_ROOT, "research", "patrimoine", "patrimoine-cultural-2026-06-28.json");
const PORTAL = "https://cartes.patrimoineculturelalgerien.org";
const DEG = Math.PI / 180;

// --- type taxonomy ---------------------------------------------------------
// layer (from the curated data) -> short id code, category, and bilingual label.
const TYPES = {
  "protected-cultural-property": { code: "bcp", category: "heritage", fr: "Bien culturel protégé", ar: "ممتلك ثقافي محمي" },
  "museum": { code: "museum", category: "heritage", fr: "Musée", ar: "متحف" },
  "museum-moudjahid": { code: "moudjahid", category: "heritage", fr: "Musée du Moudjahid", ar: "متحف المجاهد" },
  "theatre": { code: "theatre", category: "heritage", fr: "Théâtre", ar: "مسرح" },
  "library": { code: "library", category: "heritage", fr: "Bibliothèque", ar: "مكتبة" },
  "cultural-house": { code: "maison", category: "establishment", fr: "Maison de la culture", ar: "دار الثقافة" },
  "cultural-palace": { code: "palais", category: "establishment", fr: "Palais de la culture", ar: "قصر الثقافة" },
  "cultural-center": { code: "centre", category: "establishment", fr: "Centre culturel", ar: "مركز ثقافي" },
  "cultural-directorate": { code: "direction", category: "establishment", fr: "Direction de la culture", ar: "مديرية الثقافة" },
  "cinema": { code: "cinema", category: "establishment", fr: "Salle de cinéma", ar: "قاعة سينما" },
  "arts-school": { code: "ecole", category: "establishment", fr: "École d'art", ar: "مدرسة الفنون" },
};

// --- helpers ---------------------------------------------------------------
const num = (v) => (Number.isFinite(+v) ? +v : null);
const wcode = (n) => (Number.isInteger(n) && n > 0 ? String(n).padStart(2, "0") : null);
function slugify(s) {
  if (!s) return "";
  return s
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// --- reference data (flagship geoalgeria) ----------------------------------
function loadWilayas() {
  const wj = JSON.parse(readFileSync(join(REPO_ROOT, "packages", "dataset", "data", "wilayas.json"), "utf-8")).wilayas;
  const byCode = new Map();
  for (const w of wj) byCode.set(Number(w.code), { name_fr: w.name_fr, name_ar: w.name_ar });
  return byCode;
}
function loadCommunes() {
  const dir = join(REPO_ROOT, "packages", "dataset", "data");
  const files = ["communes_w1_w23.json", "communes_w24_w48.json", "communes_w49_w69.json"];
  const byWilaya = new Map(); // wilaya_code(int) -> [{name_fr, code_commune, lat, lng}]
  const all = [];
  for (const f of files) {
    for (const c of JSON.parse(readFileSync(join(dir, f), "utf-8"))) {
      if (!Number.isFinite(c.latitude) || !Number.isFinite(c.longitude)) continue;
      const e = { name_fr: c.name_fr, code_commune: c.code_commune ?? null, lat: c.latitude, lng: c.longitude, wilaya_code: c.wilaya_code };
      (byWilaya.get(c.wilaya_code) || byWilaya.set(c.wilaya_code, []).get(c.wilaya_code)).push(e);
      all.push(e);
    }
  }
  if (!all.length) throw new Error("no commune centroids loaded: check packages/dataset/data");
  return { byWilaya, all };
}
// The shared administrative-linkage rule, scripts/lib/build-utils.mjs
// resolveCommune(): the commune whose OpenStreetMap outline contains the point wins
// outright, searched over the whole country, with the wilaya taken from the commune
// registry; only where no outline holds the point does distance decide, inside the
// wilaya whose shipped polygon does. The matched commune
// carries the CURRENT wilaya_code, so a place the portal tags "01- Adrar" but that
// sits in Timimoun is rescoped to wilaya 49, and one it tags "26- Médéa" sitting in
// Ksar El Boukhari to wilaya 67, without a hardcoded split map, auto-tracking the
// flagship scheme as it moves (2019 + Law 26-06).
//
// It replaces an unrestricted nearest-centroid search over the whole flagship set,
// which put one site (19-bcp-09, inside the wilaya 19 polygon) into wilaya 5 when
// the 2026-09-29 batch moved 245 commune centres.
function nearestCommune(lat, lng, communes, publishedWilayaCode = null) {
  return resolveCommune(lat, lng, communes.all, publishedWilayaCode).commune;
}

// Deep-desert protected sites where nearest-commune lands the point in Tabelbala
// (Béchar, 08), the only commune centroid for hundreds of km, while the source
// point sits well inside another wilaya per the boundary polygons (200–390 km from
// Tabelbala, and Béchar borders neither Adrar nor Tindouf). Pin the wilaya to the
// containing one, keyed by the stable patrimoine node id (nid_ar); commune is left
// unresolved (no honest centroid that far out). Ids stay put via carryOverIds.
// Keyed by nid_ar only: the FR/AR node id spaces are disjoint (see header), so a
// nid_fr fallback could only match by coincidence and misassign an unrelated place.
const DESERT_FIX = { 1535: 1, 1365: 37, 1539: 37, 1538: 37 };
const desertFixMatched = new Set(); // guard: every key must hit ≥1 record (see main)

// Military locations, by AR patrimoine node id (nid_ar only, as DESERT_FIX: the FR
// and AR id spaces are disjoint). Owner decision of 2026-10-29: no military location anywhere in the
// project. Named heritage barracks and army museums stay; these two generic
// listings name a barracks whose use today is unknown, so they leave the package
// (Owner, 11 Dec 2026, private tracker #534) and their ids stay reserved in
// data/retired-ids.json.
//   - 961  "Caserne militaire", Sidi Mezghiche (published as 21-bcp-01)
//   - 1424 "Caserne militaire et place d'armes", Sour El Ghozlane (published as 10-bcp-05)
const MILITARY_NODE_IDS = new Set([961, 1424]);
const militaryMatched = new Set(); // guard: every key must hit a record (see main)

// --- build -----------------------------------------------------------------
function build(curated, wilByCode, communes, stats, published) {
  const rows = [];
  for (const r of curated) {
    if (MILITARY_NODE_IDS.has(Number(r.nid_ar))) { militaryMatched.add(Number(r.nid_ar)); stats.military++; continue; }
    const t = TYPES[r.layer];
    if (!t) { stats.unknown_type++; continue; }
    const lat = num(r.lat), lng = num(r.lng);
    if (lat == null || lng == null) { stats.no_coords++; continue; }
    const legacyCode = parseInt(r.wilaya_code, 10);
    const fixW = DESERT_FIX[Number(r.nid_ar)];
    if (fixW !== undefined) desertFixMatched.add(Number(r.nid_ar));
    // The wilaya the record shipped in, keyed on the patrimoine node id exactly as
    // carryOverIds keys ids. It is what the linkage keeps for a point no wilaya
    // polygon contains (11 of these sites are outside the simplified outline).
    const nc = nearestCommune(lat, lng, communes, published.get(`p:${r.nid_ar ?? r.nid_fr}`) ?? null);
    const code = fixW ?? (nc ? nc.wilaya_code : legacyCode); // current wilaya scheme (from the matched commune)
    const w = wilByCode.get(code);
    if (!w) { stats.unknown_wilaya++; continue; }
    if (code !== legacyCode) stats.rescoped++;
    const commune = fixW ? null : nc ? nc.name_fr : null;
    const commune_code = fixW ? null : nc ? nc.code_commune : null;
    const name_fr = r.name_fr || null;
    const name_ar = r.name_ar || null;
    const name = name_fr || name_ar;
    const nidFr = r.nid_fr ? Number(r.nid_fr) : null;
    const nidAr = r.nid_ar ? Number(r.nid_ar) : null;
    // Canonical node URL (Drupal /node/{nid} resolves for every place).
    const url = nidFr ? `${PORTAL}/fr/node/${nidFr}` : nidAr ? `${PORTAL}/ar/node/${nidAr}` : null;
    rows.push({
      name,
      name_ar,
      name_fr,
      type: r.layer,
      category: t.category,
      type_label_fr: t.fr,
      type_label_ar: t.ar,
      has_virtual_tour: !!r.has_virtual_tour,
      wilaya: w.name_fr,
      wilaya_ar: w.name_ar,
      wilaya_code: wcode(code),
      commune,
      commune_code,
      source: "patrimoineculturel",
      geo_precision: "source_point",
      url,
      node_id_fr: nidFr,
      node_id_ar: nidAr,
      slug: slugify(name),
      lat: Number(lat.toFixed(6)),
      lng: Number(lng.toFixed(6)),
    });
  }
  return rows;
}

// Drop exact duplicate nodes the portal lists twice (same name + type + point).
function dedupe(rows, stats) {
  const seen = new Set(), out = [];
  for (const r of rows) {
    const k = `${r.type}|${(r.name || "").toLowerCase()}|${r.lat.toFixed(5)},${r.lng.toFixed(5)}`;
    if (seen.has(k)) { stats.dropped_dup++; continue; }
    seen.add(k);
    out.push(r);
  }
  return out;
}

// Stable id `{wilaya_code}-{type_code}-{seq}`, seq ordered by name for determinism.
function assignIds(rows) {
  const groups = new Map();
  for (const r of rows) {
    const k = `${r.wilaya_code}-${TYPES[r.type].code}`;
    (groups.get(k) || groups.set(k, []).get(k)).push(r);
  }
  for (const [k, list] of groups) {
    list.sort((a, b) => (a.name || "").localeCompare(b.name || "", "en"));
    const width = Math.max(2, String(list.length).length); // widen if a group ever exceeds 99
    list.forEach((r, i) => { r.id = `${k}-${String(i + 1).padStart(width, "0")}`; });
  }
  rows.sort((a, b) =>
    a.wilaya_code !== b.wilaya_code ? a.wilaya_code.localeCompare(b.wilaya_code, "en") : a.id.localeCompare(b.id, "en"),
  );
}

// --- main ------------------------------------------------------------------
// The curated input is committed (no live re-pull), so this always replays offline
// and preserves the committed retrieved/updated dates.
function main() {
  const curated = JSON.parse(readFileSync(CURATED, "utf-8"));
  console.log(`Loaded ${curated.length} curated cultural places from ${CURATED.replace(REPO_ROOT + "/", "")}`);
  const wilByCode = loadWilayas();
  const communes = loadCommunes();

  const stats = { military: 0, unknown_type: 0, unknown_wilaya: 0, no_coords: 0, dropped_dup: 0, rescoped: 0 };
  const committed = readCommitted(OUT_DIR, "culture.json") ?? [];
  const published = new Map();
  for (const r of committed) {
    if (r.refs?.patrimoine && r.wilaya_code) published.set(`p:${r.refs.patrimoine}`, r);
  }
  let rows = build(curated, wilByCode, communes, stats, published);
  // Every DESERT_FIX key must have hit a record; an unmatched key means the
  // patrimoine node id was renamed/retired upstream and the pin silently reverted.
  const unmatched = Object.keys(DESERT_FIX).filter((k) => !desertFixMatched.has(Number(k)));
  if (unmatched.length) throw new Error(`culture: DESERT_FIX key(s) [${unmatched.join(", ")}] matched no record: the patrimoine node id was renamed or retired upstream; update DESERT_FIX in scripts/fetch.mjs.`);
  const militaryUnmatched = [...MILITARY_NODE_IDS].filter((k) => !militaryMatched.has(k));
  if (militaryUnmatched.length) throw new Error(`culture: MILITARY_NODE_IDS key(s) [${militaryUnmatched.join(", ")}] matched no record: the patrimoine node id was renamed or retired upstream; update MILITARY_NODE_IDS in scripts/fetch.mjs.`);
  rows = dedupe(rows, stats);
  assignIds(rows);

  const cfg = MIGRATIONS.culture;
  const { updated, retrieved } = committedDates(OUT_DIR);
  // Carry ids over by the stable portal node id so the root commune fix shows up as
  // corrected wilaya/commune, not as a re-sequencing of every id in those wilayas.
  const v2 = rows.map(cfg.map);
  // A military place that shipped once keeps its id reserved, so no later build
  // can hand that public join key to another place.
  const retiredIds = readRetiredIds(OUT_DIR);
  // The record's url names its AR node only when it has no FR node, so this
  // matches the AR id space the exclusion keys on.
  for (const r of committed)
    if (MILITARY_NODE_IDS.has(Number(r.refs?.patrimoine)) && r.url === `${PORTAL}/ar/node/${r.refs.patrimoine}`) retiredIds.add(r.id);
  carryOverIds(v2, committed, (r) => (r.refs?.patrimoine ? `p:${r.refs.patrimoine}` : null), "culture", retiredIds);
  const { records, metadata } = writePackageV2({
    pkg: "culture",
    dir: OUT_DIR,
    files: [{ file: "culture.json", rows: v2 }],
    meta: cfg.meta,
    updated,
    retrieved,
    retiredIds,
  });
  console.log(
    `Wrote ${records.length} cultural places → v2 (${metadata.wilayas_covered} wilayas); ` +
      `${stats.rescoped} rescoped; dropped ${stats.military} military, ${stats.dropped_dup} dup, ${stats.no_coords} no-coords, ` +
      `${stats.unknown_type} unknown-type, ${stats.unknown_wilaya} unknown-wilaya.`,
  );
}

main();
