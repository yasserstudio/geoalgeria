// Arabic fields of a post office (private tracker #476, #492).
//
// BaridiMap publishes a Latin street address only. About 740 of its 3,907
// offices have an "address" that is nothing but the office's own name or its
// commune's, and the record already carries that name in Arabic. Those get it
// as `address_ar`, marked `derived` (ADR 0007). An office with no Arabic name
// whose name only repeats its commune's gets the Arabic commune the same way.
// Every other Arabic field stays null here; the language pass fills it from the
// package's reviewed translation table and marks it `translation`.
//
// BaridiMap also writes the text "NULL" (or nothing) where an office has no
// Arabic name; that becomes a real null. Garbled text ("CitÃ©") in the name or
// the address is repaired first, so every comparison reads the real text.
//
// It runs as the post office file's `afterReview` pass in writePackageV2, so it
// sees a reviewed `name_ar` or commune correction, on a live pull and on a
// replay alike, and a second pass changes nothing.

import { ARABIC_LETTER } from "./name-script.mjs";
import { withoutEmDash } from "./no-em-dash.mjs";
import { isGarbled, repairMojibake } from "./mojibake.mjs";
import { LANGUAGE_SOURCES } from "./language-pass.mjs";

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

// Values we wrote on an earlier pass; only the publisher's are kept as they are.
const OURS = new Set(LANGUAGE_SOURCES.filter((s) => s !== "publisher"));

/** The record with its text repaired, `name_ar` cleaned and both Arabic fields marked. */
export function postOfficeArabicFields(row) {
  const name = repairMojibake(row.name);
  const address = repairMojibake(row.address);
  // Folded the way the writer will fold `name_ar` next, so the copy matches it.
  const publisherName = OURS.has(row.name_ar_source) ? null : arabicOrNull(withoutEmDash(row.name_ar));
  const communeAr = arabicOrNull(row.commune_ar);
  const derivedName = !publisherName && repeats(name, row.commune) ? communeAr : null;
  const nameAr = publisherName ?? derivedName;
  const nameSource = publisherName ? "publisher" : derivedName ? "derived" : null;
  const addressAr = (repeats(address, name) && nameAr) || (repeats(address, row.commune) && communeAr) || null;
  const out = {};
  for (const [key, value] of Object.entries(row)) {
    if (key === "name_ar_source" || key === "address_ar" || key === "address_ar_source") continue;
    out[key] = key === "name" ? name : key === "address" ? address : key === "name_ar" ? nameAr : value;
    if (key === "name_ar") out.name_ar_source = nameSource;
    if (key === "address") {
      out.address_ar = addressAr;
      out.address_ar_source = addressAr ? "derived" : null;
    }
  }
  return out;
}

/** What validation refuses on one published post office, as messages. */
export function postOfficeArabicProblems(row) {
  const problems = [];
  for (const key of ["name", "address"])
    if (isGarbled(row[key])) problems.push(`${key} ${JSON.stringify(row[key])} is garbled text; repair it or correct it in quality/overrides/poste.json`);
  const sourced = (field, allowed) => {
    const value = row[field];
    const source = row[`${field}_source`];
    if (value == null) {
      if (source != null) problems.push(`${field}_source ${JSON.stringify(source)} is set on a null ${field}`);
      return null;
    }
    if (!allowed.includes(source))
      problems.push(`${field}_source ${JSON.stringify(source ?? null)} is not one of ${allowed.join(", ")}`);
    return source;
  };
  // Three languages (#492): every office shows its name and address in Arabic,
  // published, derived or from the reviewed table.
  for (const key of ["name", "address"])
    if (row[key] && row[`${key}_ar`] == null && `${key}_ar` in row)
      problems.push(`${key}_ar is null; every office needs an Arabic ${key} (translations/poste.json)`);
  for (const field of ["name_ar", "address_ar"])
    if (row[field] != null && !arabicOrNull(row[field]))
      problems.push(`${field} ${JSON.stringify(row[field])} has no Arabic text`);
  if (sourced("name_ar", LANGUAGE_SOURCES) === "derived" && row.name_ar !== row.commune_ar)
    problems.push(`name_ar ${JSON.stringify(row.name_ar)} is marked derived but is not commune_ar`);
  if (!("address_ar" in row)) problems.push("address_ar is missing");
  else if (sourced("address_ar", ["derived", "translation"]) === "derived" && row.address_ar !== row.name_ar && row.address_ar !== row.commune_ar)
    problems.push(`address_ar ${JSON.stringify(row.address_ar)} is neither name_ar nor commune_ar`);
  // An address that only repeats the name reads the same as the name in Arabic too
  // (#476), whichever rung filled them.
  else if (row.address_ar_source === "translation" && row.name_ar && repeats(row.address, row.name) && row.address_ar !== row.name_ar)
    problems.push(`address_ar ${JSON.stringify(row.address_ar)} repeats the name but is not name_ar ${JSON.stringify(row.name_ar)}`);
  return problems;
}
