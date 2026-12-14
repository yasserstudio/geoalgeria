// Arabic for place-like names (private tracker #493, parent #488, ADR 0007).
//
// Many 5G coverage points and ATMs are named after a place only: "El Bouni",
// "Dar El Beida_1", "Bab El Oued1". When such a name is exactly a Commune of the
// record's own wilaya (its own commune_code first, then any current name or Former name
// in that wilaya), with at most a trailing number, the Arabic name is that Commune's
// Arabic name from our Communes, followed by the same number as written. Anything
// else ("El Bouni Centre", "Hippodrome") is left for the package's translation table.
//
// The fold is #476's: case, accents and every separator ignored, so "Birkhadem",
// "Bir Khadem" and "Bir-Khadem" are one name. A folded name two Communes of the
// wilaya share matches neither, and a current name wins over a Former name.

import { canonicalCommuneForCode, canonicalCommunes, latinNameKey, nameHistory } from "./commune-index.mjs";

const fold = (value) => latinNameKey(value).replace(/[^\p{L}\p{N}]+/gu, "");

function foldedIndex(entries) {
  const index = new Map();
  const shared = new Set();
  for (const [wilaya, name, commune] of entries) {
    const key = `${Number(wilaya)}|${fold(name)}`;
    if (!fold(name) || shared.has(key)) continue;
    if (index.has(key) && index.get(key) !== commune) {
      index.delete(key);
      shared.add(key);
    } else index.set(key, commune);
  }
  return index;
}

const byCurrentName = foldedIndex(canonicalCommunes.map((row) => [row.wilaya_code, row.name_fr, row]));
const byFormerName = foldedIndex(
  nameHistory.communes.flatMap((entry) =>
    entry.former_names_fr.map((name) => [entry.wilaya_code, name, canonicalCommuneForCode(entry.code_commune)]),
  ),
);

/** The published files whose names are often only a place. */
export const PLACE_NAME_FILES = new Set(["5g-mobilis.json", "5g-djezzy.json", "5g-ooredoo.json", "atms.json"]);

// "El Bouni 2", "El Bouni_02", "El Bouni-2" and "El Bouni1" all split into the name and
// the number; a name that is only digits is not a place.
const TRAILING_NUMBER = /^(.*?[^\d\s_-])[\s_-]*(\d{1,3})$/u;

function splitTrailingNumber(name) {
  const trimmed = String(name ?? "").trim();
  const match = TRAILING_NUMBER.exec(trimmed);
  return match ? { base: match[1], number: match[2] } : { base: trimmed, number: null };
}

/** The Arabic name a place-like record's name derives to, or null. */
export function placeNameArabic(record) {
  const { base, number } = splitTrailingNumber(record.name);
  const key = fold(base);
  if (!key || record.wilaya_code == null) return null;
  const own = record.commune_code ? canonicalCommuneForCode(record.commune_code) : null;
  const scoped = `${Number(record.wilaya_code)}|${key}`;
  const commune =
    own && fold(own.name_fr) === key ? own : (byCurrentName.get(scoped) ?? byFormerName.get(scoped));
  if (!commune?.name_ar) return null;
  return number ? `${commune.name_ar} ${number}` : commune.name_ar;
}
