// Arabic fields of a post office (private tracker #476).
//
// BaridiMap publishes a Latin street address only. About 740 of its 3,907
// offices have an "address" that is nothing but the office's own name or its
// commune's, and the record already carries that name in Arabic. Those get it
// as `address_ar`; every other office gets null. Nothing is transliterated.
//
// BaridiMap also writes the text "NULL" (or nothing) where an office has no
// Arabic name; that becomes a real null.
//
// It runs as the post office file's `afterReview` pass in writePackageV2, so it
// sees a reviewed `name_ar` or commune correction, on a live pull and on a
// replay alike, and a second pass changes nothing.

import { ARABIC_LETTER } from "./name-script.mjs";
import { withoutEmDash } from "./no-em-dash.mjs";

/** The letters and digits of a Latin label, accents and case folded, every
 *  separator dropped: "TIZI N'BERBER" and "TIZI NBERBER" read the same. */
const latinKey = (value) =>
  String(value ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "");

const arabicOrNull = (value) =>
  typeof value === "string" && ARABIC_LETTER.test(value) ? value : null;

const repeats = (address, label) => {
  const key = latinKey(address);
  return key !== "" && key === latinKey(label);
};

/** The record with `name_ar` cleaned and `address_ar` set right after `address`. */
export function postOfficeArabicFields(row) {
  // Folded the way the writer will fold `name_ar` next, so the copy matches it.
  const nameAr = arabicOrNull(withoutEmDash(row.name_ar));
  const communeAr = arabicOrNull(row.commune_ar);
  const addressAr =
    (repeats(row.address, row.name) && nameAr) ||
    (repeats(row.address, row.commune) && communeAr) ||
    null;
  const out = {};
  for (const [key, value] of Object.entries(row)) {
    if (key === "address_ar") continue;
    out[key] = key === "name_ar" ? nameAr : value;
    if (key === "address") out.address_ar = addressAr;
  }
  return out;
}

/** What validation refuses on one published post office, as messages. */
export function postOfficeArabicProblems(row) {
  const problems = [];
  if (row.name_ar != null && !arabicOrNull(row.name_ar))
    problems.push(`name_ar ${JSON.stringify(row.name_ar)} has no Arabic text`);
  if (!("address_ar" in row)) problems.push("address_ar is missing");
  else if (row.address_ar !== null && row.address_ar !== row.name_ar && row.address_ar !== row.commune_ar)
    problems.push(`address_ar ${JSON.stringify(row.address_ar)} is neither name_ar nor commune_ar`);
  return problems;
}
