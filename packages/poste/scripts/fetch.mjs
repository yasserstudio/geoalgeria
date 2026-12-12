#!/usr/bin/env node
/**
 * Fetch Algeria post offices + ATMs from Algérie Poste (baridimap.poste.dz)
 * and emit JSON, CSV, and GeoJSON to ../data.
 *
 * Source API (public, unauthenticated):
 *   https://baridimap-api.poste.dz/api/postoffices
 *   https://baridimap-api.poste.dz/api/atms
 *
 * Usage: node scripts/fetch.mjs            # live pull
 *        node scripts/fetch.mjs --cache    # offline replay, see REPLAY below
 *
 * REPLAY. Every other `--cache` in this repo replays a raw capture under
 * sources/<pkg>/, and this package has none: BaridiMap is geo-blocked from
 * outside Algeria, so the only pulls that ever ran produced no committed
 * capture. The rows this package already ships are therefore the replay's own
 * input, exactly as scripts/apply-overrides.mjs treats them. They are already
 * v2 records, so the MIGRATIONS map is NOT applied a second time (it reads the
 * raw provider field names), and the dates come from the committed metadata
 * (resolveDates with offline=true) so a replay never stamps a `retrieved` no
 * request was made on. A replay with nothing excluded is byte-identical to what
 * it read, which is what makes it safe to use to apply a removal.
 *
 * CASING. Latin names and addresses are cased as they are read, on a live run
 * and on a replay alike, before the review ledger sees them (private tracker
 * #536, #539): a ledger `expect` or `patch` on `name` or `address` is written
 * in the cased form. The replay casing is idempotent, so a replay of cased
 * records is still byte-identical.
 */

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  MIGRATIONS,
  writePackageV2,
  resolveDates,
  readCommitted,
  readRetiredIds,
} from "../../../scripts/lib/v2-transforms.mjs";
import {
  canonicalCommuneForCode,
  normalizeProviderCommune,
} from "../../../scripts/lib/commune-index.mjs";
import { reconcileCurrentWilayaByCommune } from "../../../scripts/lib/current-wilaya-by-commune.mjs";
import { caseLatin } from "../../../scripts/lib/build-utils.mjs";
import { PACKAGE_CASE_KEEP, caseRecord } from "../../../scripts/lib/casing.mjs";
import { repairMojibake } from "../../../scripts/lib/mojibake.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
// Canonical output for this package, plus the byte-identical mirror inside the
// geoalgeria dataset (dataset/data/poste). validateMirror only *detects* drift,
// it never re-syncs, so this run must write both trees itself to keep the
// guarantee the README makes ("the mirror never drifts").
const OUT_DIR = join(__dirname, "..", "data");
const MIRROR_DIR = join(__dirname, "..", "..", "dataset", "data", "poste");
const API = "https://baridimap-api.poste.dz/api";
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (geoalgeria-poste dataset builder)",
  Origin: "https://baridimap.poste.dz",
  Referer: "https://baridimap.poste.dz/",
  Accept: "application/json",
};

// Military and police locations, each with the reason it is logged under. Owner
// decisions of 2026-10-29 (no military location anywhere in the project) and 2026-11-17
// (no police place either, Gendarmerie and DGSN alike; private tracker #603), so these
// upstream records never become published ones, however BaridiMap keeps listing them.
// Keyed on the operator's own id, which is the published id too, so the exclusion holds
// across every refresh. An office whose ADDRESS merely names the ANP, the gendarmerie or
// a "cité police" is not one of these, nor is one whose name happens to be a person's
// ("404 AHCENE ASKRI"); only a service point sited inside such a facility is listed here.
//
// A published id is a join key: the ids dropped here are reserved forever in
// data/retired-ids.json, so no later record can be handed one. They forward
// nowhere, because the records are removed and not merged into anything.
const SECURITY_IDS = {
  // Inside the Ain Naadja central military hospital.
  "postoffices.json": new Map([["2532", "military"]]),
  "atms.json": new Map([
    // Inside the naval school, Mostaganem (13519), and inside the army's family rest
    // centre (Centre de Repos Familial, CRF) at Sidi Fredj, Staoueli (13104).
    ["13519", "military"],
    ["13104", "military"],
    // Inside the judicial police directorate at Chateau Neuf, Ben Aknoun (13502).
    ["13502", "police"],
  ]),
};

// ATMs BaridiMap lists with no coordinate, placed at their host post office's own
// BaridiMap point (the operator's published location, Owner rule of 2026-10-25).
// The ATM is the office's: same postal code, and the same name or the office's
// second machine ("BARAKI 2" beside ATM 1512 "BARAKI", which BaridiMap puts 20 m
// from office 748). The point is the office building's, not a survey of the
// machine, so `geo_method` says so. An ATM that gains its own coordinate upstream
// keeps it; a key whose ATM or office is gone stops the build.
const ATM_HOST_OFFICE = {
  1513: 748, // BARAKI 2 -> BARAKI, 16027
  1772: 234, // AHMER EL AIN, 42005
  2335: 206, // AIN TAYA, 16019
};
const placeAtHostOffice = (atms, offices) => {
  const officeById = new Map(offices.map((o) => [String(o.id), o]));
  const atmById = new Map(atms.map((a) => [String(a.id), a]));
  for (const [atmId, officeId] of Object.entries(ATM_HOST_OFFICE)) {
    const atm = atmById.get(atmId), office = officeById.get(String(officeId));
    if (!atm || !office || office.lat == null) throw new Error(`poste: ATM_HOST_OFFICE ${atmId} -> ${officeId}: ATM or office missing`);
    if (atm.postal_code !== office.postal_code) throw new Error(`poste: ATM_HOST_OFFICE ${atmId}: postal code ${atm.postal_code} is not office ${officeId}'s ${office.postal_code}`);
    if (atm.lat != null) continue;
    Object.assign(atm, { lat: office.lat, lng: office.lng, geo_precision: office.geo_precision, geo_method: "baridimap_host_office" });
  }
};

// Post offices BaridiMap lists with no coordinate, placed on the office's own
// OpenStreetMap node (amenity=post_office, operator Algérie Poste), read from the
// OpenStreetMap API at the version named on 2026-10-29. Each tie is stated; an
// office that gains its own coordinate upstream keeps it.
const OFFICE_OSM_POINT = {
  // node "El Biar": the record's own address (118 BD ALI KHODJA), postal code 16138
  // and class R2. Office 3112 "EL BIAR" is the Place Kennedy office (16003).
  2905: { osm: "node/2754485098", version: 20, lat: 36.7692213, lng: 3.0267566 },
  // node "Bureau de poste de Club des Pins". Club des Pins is a suburb of Chéraga
  // (OSM node 3405300437, place=suburb; the Owner's reading of 2026-10-29), and
  // the node lies inside Chéraga's outline: the commune BaridiMap names (STAOUELI)
  // is corrected in quality/overrides/poste.json.
  3062: { osm: "node/4147407047", version: 19, lat: 36.7687292, lng: 2.8848159 },
  // Two Votes: an untitled post office node, 17 m from BaridiMap's own point for
  // ATM 2139 "TIZI OUZOU KRIM BELKACEM" (postal code 15161, the office's).
  2458: { osm: "node/3739168414", version: 18, lat: 36.700328, lng: 4.0564974 },
};
const placeOfficesOnOsm = (offices) => {
  const byId = new Map(offices.map((o) => [String(o.id), o]));
  for (const [id, p] of Object.entries(OFFICE_OSM_POINT)) {
    const office = byId.get(id);
    if (!office) throw new Error(`poste: OFFICE_OSM_POINT ${id}: office missing`);
    if (office.lat != null) continue;
    Object.assign(office, { lat: p.lat, lng: p.lng, geo_precision: "exact", geo_method: "osm_node" });
  }
};

const num = (v) => {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
const clean = (v) => (v === undefined ? null : v);
// Latin names and addresses in normal case (see CASING above); Arabic is untouched.
// Poste's own acronyms (EP) are kept here: once lowered, the writer cannot raise them.
// Garbled UTF-8 is repaired before casing (#524): cased, "NÂ°" becomes "Nâ°" and no
// longer decodes.
const cased = (v) => (typeof v === "string" ? caseLatin(repairMojibake(v), PACKAGE_CASE_KEEP.poste) : (v ?? null));
const padWilayaCode = (value) =>
  value == null || value === "" ? null : String(value).padStart(2, "0");

async function getJSON(path) {
  const res = await fetch(`${API}${path}`, { headers: HEADERS });
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`);
  const body = await res.json();
  const rows = Array.isArray(body) ? body : body?.data;
  if (!Array.isArray(rows)) throw new Error(`${path} -> unexpected response shape`);
  return rows;
}

// --- normalizers ----------------------------------------------------------
export function normPostOffice(o) {
  const c = o.commune || {};
  const w = c.wilaya || {};
  const communeCodes = normalizeProviderCommune({
    wilayaCode: w.id,
    commune: c.name_fr,
    communeAr: c.name_ar,
    sourceCode: c.code,
  });
  const currentCommune = canonicalCommuneForCode(communeCodes.commune_code);
  const sourceWilayaCode = padWilayaCode(w.id);
  const currentWilayaCode = padWilayaCode(
    currentCommune?.wilaya_code ?? sourceWilayaCode,
  );
  return {
    id: o.id,
    name: cased(o.nom),
    name_ar: o.intitule_ar ?? null,
    class: o.classe ?? null,
    postal_code: o.cp ?? null,
    postal_code_old: o.cp_old ?? null,
    address: cased(o.adresse),
    ...communeCodes,
    ...(Number(currentWilayaCode) !== Number(sourceWilayaCode)
      ? { source_wilaya_code: sourceWilayaCode }
      : {}),
    commune_fr: c.name_fr ?? null,
    commune_ar: c.name_ar ?? null,
    wilaya_code: currentWilayaCode,
    wilaya_fr: w.name_fr ?? null,
    wilaya_ar: w.name_ar ?? null,
    lat: num(o.gps?.lat),
    lng: num(o.gps?.lng),
  };
}

export function normAtm(a) {
  const record = {
    id: clean(a.atm_id),
    name: cased(a.name),
    status: clean(a.status),
    postal_code: a.cp ?? null,
    postal_code_old: a.cp_old ?? null,
    address: cased(a.adresse),
    commune_fr: a.commune_fr ?? null,
    commune_ar: a.commune_ar ?? null,
    wilaya_code: a.wilaya_id ?? null,
    wilaya_fr: a.wilaya_fr ?? null,
    wilaya_ar: a.wilaya_ar ?? null,
    lat: num(a.latitude),
    lng: num(a.longitude),
  };
  return { ...record, ...reconcileCurrentWilayaByCommune(record) };
}

// --- main ------------------------------------------------------------------
async function main() {
  const OFFLINE = process.argv.includes("--cache");
  const cfg = MIGRATIONS.poste;
  const mapOf = (f) => cfg.files.find((s) => s.file === f).map;

  // Military and police locations leave the package before anything else sees them,
  // and each id they leave behind joins the reserved set, on a live run and on a replay
  // alike, so the ledger states the same thing whichever one applied the removal.
  const retiredIds = readRetiredIds(OUT_DIR);
  const withoutSecurity = (rows, file) => {
    const drop = SECURITY_IDS[file];
    const kept = [];
    const excludedBy = {};
    for (const r of rows) {
      const reason = drop.get(String(r.id));
      if (reason) {
        retiredIds.add(String(r.id));
        excludedBy[reason] = (excludedBy[reason] ?? 0) + 1;
      } else kept.push(r);
    }
    for (const [reason, n] of Object.entries(excludedBy)) {
      console.log(`  ${reason}: ${n} ${file} record(s) excluded`);
    }
    return kept;
  };

  // v2 rows for each file. A live run maps the raw provider payload; a replay
  // reads the committed records, which are v2 already.
  let offices;
  let atms;
  if (OFFLINE) {
    console.log("Replaying the committed records (no network)…");
    offices = withoutSecurity(readCommitted(OUT_DIR, "postoffices.json").map((r) => caseRecord(r, "poste")), "postoffices.json");
    atms = withoutSecurity(readCommitted(OUT_DIR, "atms.json").map((r) => caseRecord(r, "poste")), "atms.json");
  } else {
    console.log("Fetching post offices…");
    offices = withoutSecurity(
      (await getJSON("/postoffices")).map(normPostOffice).map(mapOf("postoffices.json")),
      "postoffices.json",
    );
    console.log("Fetching ATMs…");
    atms = withoutSecurity(
      (await getJSON("/atms")).map(normAtm).map(mapOf("atms.json")),
      "atms.json",
    );
  }
  placeOfficesOnOsm(offices);
  placeAtHostOffice(atms, offices);
  console.log(`  ${offices.length} post offices`);
  console.log(`  ${atms.length} ATMs`);

  // Emit v2 via the shared writer to BOTH the package tree and the dataset
  // mirror, so the two stay byte-identical. A live run stamps its own date; a
  // replay reuses the committed one, because it asked the upstream nothing.
  // Fresh rows per destination: writePackageV2 sorts/demotes in place.
  const { updated, retrieved } = resolveDates(OUT_DIR, OFFLINE);
  for (const dir of [OUT_DIR, MIRROR_DIR]) {
    writePackageV2({
      pkg: "poste",
      dir,
      files: [
        { file: "postoffices.json", rows: structuredClone(offices) },
        { file: "atms.json", rows: structuredClone(atms) },
      ],
      meta: cfg.meta,
      updated,
      retrieved,
      retiredIds,
    });
  }
  console.log(`Wrote ${offices.length} post offices + ${atms.length} ATMs → v2 (package + dataset mirror).`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
