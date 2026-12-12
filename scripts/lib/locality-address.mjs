// A locality-only address (CONTEXT.md) is not an address (private tracker #605).
//
// Operators often fill their address slot with the place the record already sits
// in: Djezzy 5G sites read "Oran", MJS sports facilities "Laghouat" or "Chef Lieu",
// Arabic pharmacy rows "وهران". Shown on a card under the commune line, that value
// repeats the commune and reads like a street address it is not. The shared writer
// (writePackageV2) therefore publishes `null` for an address that, folded, is
// exactly the record's own commune, daira or wilaya name in any locale, alone or
// behind "Chef lieu" or "Centre ville", or is "Chef lieu" alone. A short real street
// ("Rue 20 Aout", "Cite Souk") is kept, and so is a commune name the record does not
// sit in, because that one says something the commune field does not.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { looseKey } from "../../packages/normalize/index.js";
import { canonicalCommunes, padCommuneCode } from "./commune-index.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/** The address fields the rule reads. Each is cleared on its own. */
export const LOCALITY_ADDRESS_FIELDS = Object.freeze(["address", "address_ar"]);
// Only a translation: a `derived` Arabic is the commune name standing in for a
// Latin address it could not translate ("Chettia VSA" -> الشطية), so it says less.
// Packages whose optional fields are absent when unknown, never null (tourisme
// README: "absent otherwise, never null"): the address key is removed there.
const OMITS_ABSENT_FIELDS = new Set(["tourisme"]);
const FROM_LATIN_SOURCES = new Set(["translation"]);

// Words that, before or after a place name, still say only "the locality itself".
// The folded key turns ة into ه, so the Arabic phrases accept either.
const FILLER = /^(chef ?lieu|centre ?ville|centre|ville|commune|wilaya|daira|(حي )?وسط المدين[ةه]|مركز|وسط|بلدي[ةه]|ولاي[ةه]|دائر[ةه]|مقر)( (de|d|du|of))?(?=\s|$) ?/;
const FILLER_TAIL = / (chef ?lieu|centre ?ville|centre|ville|مركز|وسط)$/;
const BARE = new Set(["chef lieu", "chef lieux", "cheflieu", "centre ville", "مركز", "وسط المدينة", "وسط المدينه", "حي وسط المدينه"]);

const stripArticle = (key) => key.replace(/^(el|al|ال)[ -]?/, "");

/** Fold a value to the key the rule compares, with its filler words removed. */
export function localityKey(value) {
  let key = looseKey(String(value ?? "")).replace(/[.,;:/\\-]+/g, " ").replace(/\s+/g, " ").trim();
  if (BARE.has(key)) return "";
  for (let i = 0; i < 2; i++) key = key.replace(FILLER, "").replace(FILLER_TAIL, "").trim();
  return key;
}

const wilayas = JSON.parse(readFileSync(join(ROOT, "packages", "dataset", "data", "wilayas.json"), "utf8")).wilayas;
const wilayaNames = new Map(wilayas.map((w) => [String(w.code).padStart(2, "0"), [w.name_fr, w.name_ar, w.name_en]]));
const communeNames = new Map(canonicalCommunes.map((c) => [padCommuneCode(c.code_commune), [c.name_fr, c.name_ar]]));

/** Every folded name the record already carries as its place: its commune's,
 *  in every locale. A daira or wilaya name counts only on a record with no
 *  commune: on one that has a commune, it names another commune (the daira or
 *  wilaya seat), which says something the commune field does not, and may be
 *  the only evidence that the record sits in the wrong commune. */
export function placeKeys(record) {
  const commune = [
    record.commune, record.commune_ar, record.commune_fr,
    ...(communeNames.get(padCommuneCode(record.commune_code)) ?? []),
  ].filter((name) => typeof name === "string" && name.trim());
  const names = commune.length
    ? commune
    : [
        record.daira, record.daira_ar, record.wilaya, record.wilaya_ar, record.wilaya_fr,
        ...(wilayaNames.get(record.wilaya_code == null ? "" : String(record.wilaya_code).padStart(2, "0")) ?? []),
      ];
  const keys = new Set();
  for (const name of names) {
    if (typeof name !== "string" || !name.trim()) continue;
    const key = localityKey(name);
    if (key) keys.add(key).add(stripArticle(key));
  }
  return keys;
}

/** True when `value` names only the record's own place, or only "Chef lieu". */
export function isLocalityOnly(value, record, keys = placeKeys(record)) {
  if (typeof value !== "string" || !value.trim()) return false;
  const key = localityKey(value);
  if (key === "") return true;
  return keys.has(key) || keys.has(stripArticle(key));
}

/** The record with each locality-only address field published as null. */
export function dropLocalityAddress(record, pkg) {
  let keys = null;
  let out = record;
  for (const field of LOCALITY_ADDRESS_FIELDS) {
    const value = record[field];
    if (typeof value !== "string" || !value.trim()) continue;
    keys ??= placeKeys(record);
    if (!isLocalityOnly(value, record, keys)) continue;
    // A `derived` Arabic is the commune name standing in for a Latin address that
    // stays published ("Chettia VSA" -> الشطية): it is a stand-in by design, kept.
    if (field === "address_ar" && record.address_ar_source === "derived" && out.address != null) continue;
    if (out === record) out = { ...record };
    if (OMITS_ABSENT_FIELDS.has(pkg)) delete out[field];
    else out[field] = null;
    // A provenance mark on a value that is no longer published would cite nothing.
    if (`${field}_source` in out) out[`${field}_source`] = null;
  }
  // An Arabic address our language pass translated from the Latin one says the same thing: when the Arabic is locality-only, a
  // misspelt Latin source ("Feraoune Centre" for Ferraoun) is too, and goes with it.
  if (out !== record && out.address_ar === null && out.address != null && FROM_LATIN_SOURCES.has(record.address_ar_source))
    out.address = null;
  return out;
}
