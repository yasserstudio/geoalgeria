// The language pass (ADR 0007, private tracker #489).
//
// Every reader-facing text field is published in French, Arabic and English. When a
// record is missing a language, the value comes from the first rung that has it:
//   1. publisher: the record's own value, as its source wrote it;
//   2. a named source with a compatible licence (its key in metadata.sources);
//   3. derived: our own data, such as `commune_ar` looked up by `commune_code`;
//   4. translation: written by us (later tickets).
// Each field filled this way carries `<field>_source` right after it, so a reader can
// tell what the publisher wrote from what we wrote.
//
// It runs in writePackageV2 for every package, after the review ledger and the
// file's own afterReview pass, so it sees the reviewed commune. pharmacies has its
// own writer and calls it from packages/pharmacies/scripts/fetch.mjs. It is stateless per
// record: a value with no `_source` is the publisher's and is never changed; a value
// we derived is derived again on every pass, so a corrected Communes name follows on
// the next emit and a publisher value arriving in a later fetch replaces ours. A
// second pass changes nothing.

import { canonicalCommunes, padCommuneCode } from "./commune-index.mjs";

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
];

/** Our Communes as a table: commune code ("0101") to its Arabic name. */
export function communeTable() {
  return new Map(canonicalCommunes.map((c) => [padCommuneCode(c.code_commune), c.name_ar]));
}

const missing = (value) => value == null || value === "";

/** One field's value and `_source` after the rungs, or null to leave the record as it is. */
function resolve(spec, record, table) {
  const value = record[spec.field];
  const source = record[`${spec.field}_source`];
  const ours = source === "derived" || source === "translation";
  if (!missing(value) && !ours) return { value, source: source ?? "publisher" };
  const derived = spec.derive(record, table);
  if (derived) return { value: derived, source: "derived" };
  // A translation stays until a higher rung has the value.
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

/** One record with every missing language field filled from the first rung that has it. */
export function languageFields(record, table) {
  let out = record;
  for (const spec of FIELDS) {
    if (!spec.applies(record)) continue;
    const resolved = resolve(spec, out, table);
    if (resolved) out = place(out, spec.field, resolved.value, resolved.source, spec.after);
  }
  return out;
}

/**
 * What validation refuses on one published record, as messages: for each enabled
 * field the record needs, a missing language, a missing `_source`, or a `_source`
 * that is not publisher, derived, translation or one of the package's source keys.
 */
export function languageProblems(record, { enabled, sources = [] }) {
  const problems = [];
  for (const spec of FIELDS) {
    if (!enabled.includes(spec.field) || !spec.applies(record)) continue;
    const sourceKey = `${spec.field}_source`;
    const source = record[sourceKey];
    if (missing(record[spec.field])) problems.push(`${spec.field} is missing`);
    else if (missing(source)) problems.push(`${sourceKey} is missing`);
    else if (!LANGUAGE_SOURCES.includes(source) && !sources.includes(source))
      problems.push(`${sourceKey} ${JSON.stringify(source)} is not publisher, derived, translation or a declared source`);
  }
  return problems;
}
