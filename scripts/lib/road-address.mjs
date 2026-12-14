// A road address (CONTEXT.md) is the nearest named OpenStreetMap street to a
// record that has no address of its own, written "street, commune" (private
// tracker #606). It is our inference, not an operator's or a mapper's address,
// so every one carries `address_source: "derived_osm_road"` and the READMEs say so.
//
// Measured 12 Dec 2026 on the three OSM packages: within 25 m a sample of urban
// pharmacies, clinics and schools landed on the street they face; beyond 50 m the
// nearest named road was often a trunk road or a bypass. Hence the rule: 25 m,
// street classes only, `exact` points only, never over an address the record has.
//
// The derivation needs a road extract (scripts/derive-road-addresses.mjs); the
// result is committed per package under quality/road-addresses/, so a re-emit
// applies the same table without the extract. An entry stores the point it was
// derived for and is refused if the record has moved.

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { caseRecord } from "./casing.mjs";
import { ARABIC_LETTER, LATIN_LETTER } from "./name-script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export const ROAD_ADDRESS_MAX_METRES = 25;
export const ROAD_ADDRESS_SOURCE = "derived_osm_road";
/** The OSM highway classes a building is addressed on. No trunk or motorway. */
export const ROAD_CLASSES = Object.freeze(
  new Set(["primary", "secondary", "tertiary", "unclassified", "residential", "living_street"]),
);
/** The packages that apply a table. */
export const ROAD_ADDRESS_PACKAGES = Object.freeze(["cliniques", "ecoles", "pharmacies"]);

// A street-type word alone or with one or two initials ("Passage", "Rue H", "Rue KL",
// "Rue H.L"), or a short vowelless token ("Rvv"). Numbered streets ("Rue 24") are real names.
const PLACEHOLDER =
  /^(?:(?:rue|route|passage|chemin|impasse|avenue|boulevard|allée|cité|شارع|طريق|نهج|ممر)(?: (?:\p{L}\.?){1,2})?|[b-df-hj-np-tv-z]{1,4})$/iu;

const SMALL_WORDS = new Set(["de", "du", "des", "la", "le", "les", "d", "el", "et", "à", "au", "aux", "n", "ar", "en", "sur"]);

/** A name a mapper typed all in lower case, in normal case: each word capitalised but the small ones. */
const capitalise = (name) =>
  name === name.toLowerCase() && LATIN_LETTER.test(name)
    ? name.replace(/[\p{L}\p{N}]+/gu, (word, at) => (at > 0 && SMALL_WORDS.has(word) ? word : word[0].toUpperCase() + word.slice(1)))
    : name;

/**
 * One street name from an OSM name value, or null when nothing usable is left. A
 * `;` list ("Rue Slimani Mohamed;شارع سليماني محمد") gives its Latin part, which
 * pairs with the Latin commune; an Arabic-only value stays Arabic.
 */
export function cleanStreetName(value) {
  if (typeof value !== "string") return null;
  const parts = value.split(";").map((part) => part.replace(/\s+/g, " ").trim()).filter(Boolean);
  let name = parts.find((part) => LATIN_LETTER.test(part)) ?? parts[0] ?? "";
  // A name pasted twice, with or without a space between the copies.
  const doubled = /^(.{4,}?) ?\1$/u.exec(name);
  if (doubled) name = doubled[1].trim();
  if (!LATIN_LETTER.test(name) && !ARABIC_LETTER.test(name)) return null;
  // A placeholder names no street, and markup debris ("vlaouc>>>at") is an editing slip.
  if (PLACEHOLDER.test(name) || /[<>]/.test(name)) return null;
  return capitalise(name);
}

const CELL = 0.01; // grid cell, in degrees: about 1.1 km, far wider than the 25 m radius
/** How far, in degrees, a record's point may sit from the table's before the entry counts as stale (about 0.1 m). */
const SAME_POINT = 1e-6;
const cellKey = (x, y) => `${Math.floor(x / CELL)}:${Math.floor(y / CELL)}`;

/**
 * A grid index over named street segments.
 * @param {{ id: string, highway: string, name?: string, "name:fr"?: string, coordinates: number[][] }[]} roads
 */
export function buildRoadIndex(roads) {
  const cells = new Map();
  for (const road of roads) {
    if (!ROAD_CLASSES.has(road.highway)) continue;
    const street = cleanStreetName(road["name:fr"]) ?? cleanStreetName(road.name);
    if (!street) continue;
    const pts = road.coordinates;
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1];
      const [x2, y2] = pts[i];
      const seg = { street, way: road.id, x1, y1, x2, y2 };
      for (let cx = Math.floor(Math.min(x1, x2) / CELL); cx <= Math.floor(Math.max(x1, x2) / CELL); cx++)
        for (let cy = Math.floor(Math.min(y1, y2) / CELL); cy <= Math.floor(Math.max(y1, y2) / CELL); cy++) {
          const key = `${cx}:${cy}`;
          if (!cells.has(key)) cells.set(key, []);
          cells.get(key).push(seg);
        }
    }
  }
  return cells;
}

/** Metres from (lng, lat) to a segment, on a local equirectangular plane. */
function segmentMetres(lng, lat, s) {
  const kx = 111320 * Math.cos((lat * Math.PI) / 180);
  const ky = 110540;
  const ax = (s.x1 - lng) * kx, ay = (s.y1 - lat) * ky;
  const bx = (s.x2 - lng) * kx, by = (s.y2 - lat) * ky;
  const dx = bx - ax, dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len));
  return Math.hypot(ax + t * dx, ay + t * dy);
}

function nearest(index, lng, lat) {
  let best = null;
  const seen = new Set();
  for (let dx = -1; dx <= 1; dx++)
    for (let dy = -1; dy <= 1; dy++)
      for (const seg of index.get(cellKey(lng + dx * CELL, lat + dy * CELL)) ?? []) {
        if (seen.has(seg)) continue;
        seen.add(seg);
        const metres = segmentMetres(lng, lat, seg);
        if (!best || metres < best.metres) best = { street: seg.street, way: seg.way, metres };
      }
  return best;
}

/** The record without a road address an earlier emit gave it: a re-emit reads shipped rows. */
export function withoutRoadAddress(record) {
  if (record.address_source !== ROAD_ADDRESS_SOURCE) return record;
  const { address_source, ...rest } = record;
  return { ...rest, address: null };
}

const derivable = (record) =>
  record.geo_precision === "exact" &&
  record.address == null &&
  typeof record.lat === "number" &&
  typeof record.lng === "number";

/**
 * The table entries for every record that a named street lies within the radius of.
 * @returns {Record<string, { street: string, way: string, metres: number, lat: number, lng: number }>}
 */
export function deriveRoadAddresses(records, index) {
  const out = {};
  for (const shipped of records) {
    const record = withoutRoadAddress(shipped);
    if (!derivable(record)) continue;
    const hit = nearest(index, record.lng, record.lat);
    if (!hit || hit.metres > ROAD_ADDRESS_MAX_METRES) continue;
    out[record.id] = { street: hit.street, way: hit.way, metres: Math.round(hit.metres * 10) / 10, lat: record.lat, lng: record.lng };
  }
  return out;
}

/** The record with its road address, or the record unchanged when the entry does not apply. */
export function applyRoadAddress(shipped, entry) {
  const record = withoutRoadAddress(shipped);
  const street = entry && cleanStreetName(entry.street);
  if (!street || !derivable(record)) return record;
  if (Math.abs(entry.lat - record.lat) > SAME_POINT || Math.abs(entry.lng - record.lng) > SAME_POINT) return record;
  const arabic = !LATIN_LETTER.test(street);
  const commune = arabic ? (record.commune_ar ?? record.commune) : (record.commune ?? record.commune_ar);
  const address = commune ? `${street}${arabic ? "، " : ", "}${commune}` : street;
  return { ...record, address, address_source: ROAD_ADDRESS_SOURCE };
}

/** The committed table for a package file, or null when there is none. */
export function loadRoadAddresses(pkg, file = `${pkg}.json`) {
  const path = join(ROOT, "quality", "road-addresses", `${pkg}.json`);
  if (!existsSync(path)) return null;
  const table = JSON.parse(readFileSync(path, "utf8"));
  if (table.file !== file) return null;
  // A malformed table would silently strip every road address on the next emit.
  if (!table.records || typeof table.records !== "object" || table.max_metres !== ROAD_ADDRESS_MAX_METRES)
    throw new Error(`${path}: not a road-address table for ${file} at ${ROAD_ADDRESS_MAX_METRES} m; rerun scripts/derive-road-addresses.mjs`);
  return table.records;
}

/**
 * Every row with its road address, cased like any address, from `table` or, when it is
 * undefined, the package's committed table. A row the table does not name loses a road
 * address an earlier emit gave it, so a review-ledger patch that sets `address` on such
 * a row must also drop its `address_source`. Both writers (writePackageV2 and the pharmacies
 * fetcher) call this last, so no operator, mapper or reviewed address is replaced.
 */
export function withRoadAddresses(rows, pkg, file, table = loadRoadAddresses(pkg, file)) {
  return rows.map((row) => {
    const out = applyRoadAddress(row, table?.[row.id]);
    return out === row ? row : caseRecord(out, pkg);
  });
}
