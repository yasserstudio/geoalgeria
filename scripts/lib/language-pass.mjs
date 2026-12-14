// The language pass (ADR 0007, private tracker #489).
//
// Every reader-facing text field is published in French, Arabic and English. When a
// record is missing a language, the value comes from the first rung that has it:
//   1. publisher: the record's own value, as its source wrote it;
//   2. a named source with a compatible licence (its key in metadata.sources);
//   3. derived: our own data, such as `commune_ar` looked up by `commune_code`;
//   4. translation: written by us, read from the package's reviewed translation
//      table in translations/<package>.json (#491; format in translations/README.md).
// Each field filled this way carries `<field>_source` right after it, so a reader can
// tell what the publisher wrote from what we wrote.
//
// It runs in writePackageV2 for every package, after the review ledger and the
// file's own afterReview pass, so it sees the reviewed commune. Files a package writes
// itself call it from that package's fetch.mjs: pharmacies, and buses shapes.json and
// operators.json. It is stateless per
// record: a value with no `_source` is the publisher's and is never changed, except in
// a language a translation table declares `ours` (our own fetch script wrote it), or
// `ours_if_entry` on a record the table has a checked entry for (#496); a table field
// with `script: "latin"` skips a record whose source text is Arabic or mixed, and one
// with `script: "arabic"` skips a record that has a Latin name we did not write; a
// value we derived is derived again on every pass, so a corrected Communes name
// follows on the next emit and a publisher value arriving in a later fetch replaces
// ours; a translation follows its table's checked entry, and is removed when there is
// none any more. A second pass changes nothing.

import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { canonicalCommunes, padCommuneCode } from "./commune-index.mjs";
import { caseLatin } from "../../packages/schema/index.js";
import { PLACE_NAME_FILES, placeNameArabic } from "./place-name-ar.mjs";
import { ARABIC_LETTER, LATIN_LETTER } from "./name-script.mjs";
import { withoutEmDash } from "./no-em-dash.mjs";

const TRANSLATIONS = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "translations");

/** The `_source` values that are not a named source. */
export const LANGUAGE_SOURCES = ["publisher", "derived", "translation"];

/** The language fields a ticket has enabled, each with the rule that derives it. */
const FIELDS = [
  {
    field: "commune_ar",
    // Where the field goes when the record does not have it yet.
    after: ["commune", "commune_code"],
    applies: (record) => record.commune_code != null && record.commune_code !== "",
    derive: (record, table) => table.get(padCommuneCode(record.commune_code)) ?? null,
  },
  {
    // A name that is only a Commune of the wilaya (#493), in the files where names
    // often are: 5G coverage points and ATMs.
    field: "name_ar",
    after: ["name"],
    applies: (record, file) => PLACE_NAME_FILES.has(file) && !missing(record.name),
    derive: (record) => placeNameArabic(record),
  },
];

/** Our Communes as a table: commune code ("0101") to its Arabic name. */
export function communeTable() {
  return new Map(canonicalCommunes.map((c) => [padCommuneCode(c.code_commune), c.name_ar]));
}

let cachedCommuneTable = null;
const derivedTable = () => (cachedCommuneTable ??= communeTable());

const missing = (value) => value == null || value === "";

/** One field's value and `_source` after the rungs, or null to leave the record as it is. */
function resolve(spec, record, table) {
  const value = record[spec.field];
  const source = record[`${spec.field}_source`];
  const ours = source === "derived" || source === "translation";
  if (!missing(value) && !ours) return { value, source: source ?? "publisher" };
  const derived = spec.derive(record, table);
  if (derived) return { value: derived, source: "derived" };
  // A derived value whose rule no longer holds is removed; a translation stays until
  // a higher rung has the value.
  if (source === "derived") return { remove: true };
  if (!missing(value)) return { value, source };
  return null;
}

/** The record with each enabled language field placed, and its `_source` right after it. */
function place(record, field, value, source, after) {
  const sourceKey = `${field}_source`;
  const anchor = field in record ? field : after.find((key) => key in record);
  const out = {};
  for (const [key, current] of Object.entries(record)) {
    if (key === field || key === sourceKey) {
      if (key === field && anchor === field) {
        out[field] = value;
        out[sourceKey] = source;
      }
      continue;
    }
    out[key] = current;
    if (key === anchor) {
      out[field] = value;
      out[sourceKey] = source;
    }
  }
  if (!(field in out)) {
    out[field] = value;
    out[sourceKey] = source;
  }
  return out;
}

/** The order a field's languages are placed in after its source field. */
const LANGUAGES = ["fr", "ar", "en"];

/** A package's reviewed translation table (translations/<package>.json), or null
 *  when it has none or it is a draft. */
const tables = new Map();
export function translationTable(pkg) {
  if (!tables.has(pkg)) {
    const path = join(TRANSLATIONS, `${pkg}.json`);
    const table = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
    // A draft table is still being written and reviewed: applying it would remove
    // every value it has no checked entry for yet, so it is not applied at all.
    tables.set(pkg, table?.draft === true ? null : table);
  }
  return tables.get(pkg);
}

/**
 * Source text as a table lookup compares it, up to casing: casing names at the source
 * (private tracker #536, #537) never re-keys a table, so an entry written in capitals
 * still matches. The text goes through caseLatin first because casing also writes an
 * ordinal as its French abbreviation ("1 ER" to "1er", "1ERE" to "1re", #586), the
 * one change it makes beyond case.
 */
// A name dash is folded too: the writer translates before foldNameDashes, the
// validator reads the published text, and one entry serves both (#611).
// A field's value as its publisher wrote it: our translation does not count (#611).
export const publisherValue = (record, field) => (record[`${field}_source`] === "translation" ? undefined : record[field]);

export const textMatchKey = (text) => (typeof text === "string" ? caseLatin(withoutEmDash(text)).toLowerCase() : text);

// Checked entries of a table, by field and id, and by field and source text ignoring case.
const indexes = new WeakMap();
function tableIndex(table) {
  let index = indexes.get(table);
  if (!index) {
    index = { byId: new Map(), byText: new Map() };
    for (const entry of table.entries ?? []) {
      if (entry.review !== "checked") continue;
      if (entry.id != null) index.byId.set(`${entry.field}\u0000${entry.id}`, entry);
      else index.byText.set(`${entry.field}\u0000${textMatchKey(entry.text)}`, entry);
    }
    indexes.set(table, index);
  }
  return index;
}

/**
 * The checked entry for one record's field: an entry keyed by the record's id wins
 * while its `text` still equals the record's source text (a changed source makes it
 * outdated), then an entry keyed by the source text itself. Both compare ignoring case.
 */
function entryFor(table, spec, record) {
  const text = sourceText(spec, record);
  const index = tableIndex(table);
  const byId = index.byId.get(`${spec.field}\u0000${record.id}`);
  if (byId && textMatchKey(byId.text) === textMatchKey(text)) return byId;
  return index.byText.get(`${spec.field}\u0000${textMatchKey(text)}`) ?? null;
}

/**
 * Whether one language of a field is ours to write: empty, marked `translation`, or
 * unmarked where the table makes it ours (`ours`, or `ours_if_entry` with a checked entry).
 * A publisher or named-source value is not.
 */
function isOurs(record, field, unmarkedIsOurs) {
  const source = record[`${field}_source`];
  return missing(record[field]) || source === "translation" || (source == null && unmarkedIsOurs);
}

/** The record without `field` and its `_source`, key order otherwise kept. */
function without(record, field) {
  const { [field]: _value, [`${field}_source`]: _source, ...rest } = record;
  return rest;
}

/**
 * The field holding a table field's source text on one record: `source` names one
 * field, or a list read in order, the first set one winning (jeunesse has its Arabic
 * name in `name` on some records and only in `name_ar` on others, #611).
 */
const sourceField = (spec, record) => [spec.source].flat().find((field) => !missing(record[field])) ?? [spec.source].flat()[0];
const sourceText = (spec, record) => record[sourceField(spec, record)];

/**
 * The table's fields that apply to one file: a field naming a `file`, or a list of
 * them, applies to those files only (#492, #610).
 */
const fieldsFor = (table, file) => (table?.fields ?? []).filter((spec) => !spec.file || [spec.file].flat().includes(file));

/**
 * Whether a table field covers one record's source text. A field with
 * `script: "latin"` covers Latin-only text: `name` and `address` mix scripts (most
 * mosques and most pharmacy addresses are already Arabic), and the table
 * translates only the Latin ones (#496). A field with `script: "arabic"` covers an
 * Arabic-only name: Arabic source text with no Latin letter, on a record whose `name`
 * and fill fields hold no Latin value except our own translation (#611).
 */
function covers(spec, record) {
  const text = sourceText(spec, record);
  if (spec.script == null) return true;
  if (spec.script === "latin") return LATIN_LETTER.test(text) && !ARABIC_LETTER.test(text);
  if (spec.script === "arabic") {
    if (!ARABIC_LETTER.test(text) || LATIN_LETTER.test(text)) return false;
    // Arabic-only means no Latin name on the record that we did not write (#611).
    const latin = (field) => record[`${field}_source`] !== "translation" && LATIN_LETTER.test(record[field] ?? "");
    return !latin("name") && !Object.values(spec.fill).some(latin);
  }
  throw new Error(`translation table field ${spec.field}: unknown script ${JSON.stringify(spec.script)}`);
}

/** The record with each table field's missing languages filled from its checked entry. */
function translatedFields(record, table, file) {
  let out = record;
  for (const spec of fieldsFor(table, file)) {
    if (missing(sourceText(spec, out))) continue;
    if (!covers(spec, out)) {
      // Source text the field no longer covers (now Arabic or mixed): our translation of
      // the old text is stale, so it goes; a publisher value stays.
      for (const field of Object.values(spec.fill)) if (out[`${field}_source`] === "translation") out = without(out, field);
      continue;
    }
    const entry = entryFor(table, spec, out);
    let anchor = sourceField(spec, out);
    for (const lang of LANGUAGES) {
      const field = spec.fill[lang];
      if (!field) continue;
      const unmarked = out[`${field}_source`] == null;
      // `ours_if_entry`: an unmarked value is ours only where our fetch misfiled the
      // source text itself (a Wikidata English label copied into name_fr, #496) and the
      // table has a checked entry; a different value, such as OSM's name:fr, is kept.
      const misfiled = textMatchKey(out[field]) === textMatchKey(sourceText(spec, out)) && !missing(entry?.[lang]);
      const unmarkedIsOurs = spec.ours?.includes(lang) || (spec.ours_if_entry?.includes(lang) && misfiled);
      if (isOurs(out, field, unmarkedIsOurs)) {
        const translated = entry?.[lang];
        // No checked entry any more (withdrawn, or the source text changed): ours is
        // removed, so the record fails validation instead of shipping a stale value.
        if (missing(translated)) out = without(out, field);
        else out = place(out, field, translated, "translation", [anchor]);
      } else if (unmarked) out = place(out, field, out[field], "publisher", [anchor]);
      if (field in out) anchor = `${field}_source` in out ? `${field}_source` : field;
    }
  }
  return out;
}

/**
 * One record with every missing language field filled from the first rung that has
 * it: `communes` for the derived Arabic commune, `translations` (the package's table,
 * from translationTable) for the fields it declares for `file`.
 */
export function languageFields(record, communes, translations = null, file = null) {
  let out = record;
  for (const spec of FIELDS) {
    if (!spec.applies(record, file)) continue;
    const resolved = resolve(spec, out, communes);
    if (resolved?.remove) out = without(out, spec.field);
    else if (resolved) out = place(out, spec.field, resolved.value, resolved.source, spec.after);
  }
  return translatedFields(out, translations, file);
}

/**
 * What validation refuses on one published record, as messages: for each enabled
 * field the record needs, and each language of a field its package's translation
 * table declares, a missing language, a missing `_source`, or a `_source` that is not
 * publisher, derived, translation or one of the package's source keys.
 */
export function languageProblems(record, { enabled, sources = [], translations = null, file = null }) {
  const problems = [];
  const check = (field) => {
    const sourceKey = `${field}_source`;
    const source = record[sourceKey];
    if (missing(record[field])) problems.push(`${field} is missing`);
    else if (missing(source)) problems.push(`${sourceKey} is missing`);
    else if (!LANGUAGE_SOURCES.includes(source) && !sources.includes(source))
      problems.push(`${sourceKey} ${JSON.stringify(source)} is not publisher, derived, translation or a declared source`);
  };
  for (const spec of FIELDS) {
    if (!spec.applies(record, file)) continue;
    // A field a ticket has not enabled yet may be absent, but a value it has must say
    // where it came from, and a derived one must be what the rule derives now.
    if (enabled.includes(spec.field) || !missing(record[spec.field])) check(spec.field);
    if (!missing(record[spec.field]) && record[`${spec.field}_source`] === "derived" && record[spec.field] !== spec.derive(record, derivedTable()))
      problems.push(`${spec.field} ${JSON.stringify(record[spec.field])} is marked derived but our data no longer derives it`);
  }
  // Every field the package's translation table declares, wherever its source is set.
  // A value marked translation must be the table's checked entry, so published data a
  // table change has not been re-emitted into fails.
  for (const spec of fieldsFor(translations, file)) {
    if (missing(sourceText(spec, record))) continue;
    if (!covers(spec, record)) {
      for (const field of Object.values(spec.fill))
        if (record[`${field}_source`] === "translation")
          problems.push(`${field} is marked translation but its source text is not covered by translations/${translations.package}.json`);
      continue;
    }
    const entry = entryFor(translations, spec, record);
    for (const lang of LANGUAGES) {
      const field = spec.fill[lang];
      if (!field) continue;
      check(field);
      if (record[`${field}_source`] === "translation" && !missing(record[field]) && record[field] !== entry?.[lang])
        problems.push(`${field} ${JSON.stringify(record[field])} is not the checked translation in translations/${translations.package}.json`);
    }
  }
  return problems;
}
