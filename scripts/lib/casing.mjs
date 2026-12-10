// The shipped Latin names and addresses the casing rule covers (private tracker
// #536), what the casing guard reports in them, and the per-package review a
// casing PR carries (#537).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { caseLatin, caseLatinChanges } from "../../packages/schema/index.js";
import { LATIN_WORD, capitalize } from "../../packages/schema/src/case.js";

const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const PACKAGES = join(REPO_ROOT, "packages");

/**
 * The fields the casing rule owns (Owner, 5 Dec): Latin names and addresses only.
 * Commune and daira labels, people's names, statuses, codes, URLs and every Arabic
 * field stay as the source wrote them.
 */
export const CASING_FIELDS = Object.freeze(["name", "name_fr", "address", "adresse_fr"]);

/** Case a record's CASING_FIELDS in place with caseLatin (idempotent) and return it. */
export function caseRecord(record) {
  for (const field of CASING_FIELDS) if (typeof record[field] === "string") record[field] = caseLatin(record[field]);
  return record;
}

/**
 * Packages whose builders case their names and addresses: the casing guard covers
 * them, and the review takes no evidence from them. Each casing ticket (#538-#545)
 * adds its package; #546 deletes this list so the guard covers every package.
 */
export const CASED_PACKAGES = Object.freeze(["agriculture", "aviation", "banques", "buses", "cliniques", "culture", "djezzy", "ecoles", "emploi", "enseignement-superieur", "ferroviaire", "formation-professionnelle", "gares-routieres", "industrie-pharmaceutique", "jeunesse", "livraison", "mobilis", "mosquees", "ooredoo", "pharmacies", "poste", "protection-civile", "sports", "telecom", "tourisme"]);

/** Files under a package's data/ that hold no records: metadata, retirements, bundles. */
const notRecords = (file) =>
  file === "metadata.json" || file.endsWith(".metadata.json") || file === "retired-ids.json";

function jsonFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      if (entry !== "geojson") out.push(...jsonFiles(path));
    } else if (entry.endsWith(".json") && !notRecords(entry)) out.push(path);
  }
  return out;
}

/**
 * A record's identity for a finding: its `id`, else the code it is keyed by, else its
 * place under the nearest keyed record ("00012.campuses[0]") or in the file ("[3]").
 */
const RECORD_KEYS = ["id", "code", "iata", "icao"];
const recordId = (record, at) => {
  const key = RECORD_KEYS.find((k) => typeof record[k] === "string" || typeof record[k] === "number");
  return key ? String(record[key]) : at;
};

/**
 * Every in-scope value in one parsed data file, nested record arrays included
 * (`campuses[]` inside an institution). A record is any object in an array that carries
 * an in-scope field; `sources` arrays describe provenance, not records.
 */
function* fileValues(node, path = "", owner = null) {
  if (Array.isArray(node)) {
    for (const [i, item] of node.entries()) yield* fileValues(item, `${path}[${i}]`, owner);
    return;
  }
  if (!node || typeof node !== "object") return;
  let here = owner;
  if (path.endsWith("]")) {
    // Paths restart at each keyed record, so a nested id reads "00012.campuses[0]".
    const id = recordId(node, owner ? `${owner.id}${path.slice(owner.path.length)}` : path);
    here = { id, path };
    for (const field of CASING_FIELDS) {
      const value = node[field];
      if (typeof value === "string" && value !== "") yield { field, id, value };
    }
  }
  for (const [key, child] of Object.entries(node)) {
    if (key !== "sources" && typeof child === "object") yield* fileValues(child, path ? `${path}.${key}` : key, here);
  }
}

/**
 * Every in-scope value a package ships, as `{ pkg, file, field, id, value }`: each
 * name and address of a record in a data file's record arrays, nested ones included.
 * `id` is the record's id or key code; `file` is relative to the repository root.
 * @param {string[]} [packages] package directory names; all of them when omitted
 */
export function shippedCasingValues(packages) {
  const names = packages ?? readdirSync(PACKAGES).filter((pkg) => statSync(join(PACKAGES, pkg)).isDirectory());
  const out = [];
  for (const pkg of names) {
    let files;
    try {
      files = jsonFiles(join(PACKAGES, pkg, "data"));
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    for (const path of files.sort()) {
      const file = relative(REPO_ROOT, path);
      for (const value of fileValues(JSON.parse(readFileSync(path, "utf8")))) out.push({ pkg, file, ...value });
    }
  }
  return out;
}

/**
 * The guard's findings: one per word the casing rule would still change, which is an
 * ALL CAPS Latin word outside the keep-list. Each names package, file, field, record
 * id and word.
 */
export function casingViolations(values) {
  const out = [];
  for (const { pkg, file, field, id, value } of values) {
    for (const { from, to } of caseLatinChanges(value)) out.push({ pkg, file, field, id, word: from, cased: to });
  }
  return out;
}

/** One guard finding as the line its failure prints. */
export const describeViolation = ({ pkg, file, field, id, word, cased }) =>
  `${pkg}: ${file} ${id} ${field}: "${word}" is ALL CAPS (cased: "${cased}"); case it at the source with caseLatin, or add a real acronym to LATIN_CASE_KEEP`;

/** How many Latin letters a word has, for the 2 to 4 letter acronym-candidate flag. */
const latinLetterCount = (word) => (word.match(/\p{Script=Latin}/gu) ?? []).length;

/**
 * Words the data already writes cased by hand ("Rue", "Sidi", "Ben"): each Title-case
 * Latin word found in the values of at least two packages. A package in `migrated` is
 * cased by the rule itself, so it is no evidence: a wrongly lowered acronym there
 * ("Lpa") must not hide the same acronym in the next review.
 * @param {{ pkg: string, value: string }[]} values
 * @param {readonly string[]} [migrated]
 * @returns {Set<string>}
 */
export function knownWords(values, migrated = CASED_PACKAGES) {
  const skip = new Set(migrated);
  const seenIn = new Map();
  for (const { pkg, value } of values) {
    if (skip.has(pkg)) continue;
    for (const [word] of value.matchAll(LATIN_WORD)) {
      for (const part of word.split("-")) {
        if (part.length < 2 || part !== capitalize(part) || part === part.toLocaleUpperCase("fr")) continue;
        if (!seenIn.has(part)) seenIn.set(part, new Set());
        seenIn.get(part).add(pkg);
      }
    }
  }
  return new Set([...seenIn].filter(([, pkgs]) => pkgs.size >= 2).map(([part]) => part));
}

/**
 * The review a casing PR carries for one package: how many values change, every
 * distinct changed word with its count, and the lowered 2 to 4 letter words, the
 * acronym candidates the Owner checks (Owner, 9 Dec). A particle the rule writes in
 * lower case ("DE" to "de") is not a candidate. A lowered word whose cased form is
 * in `known` (see knownWords) is listed apart as `vouched`, so the candidates the
 * Owner reads are the words nothing in the data vouches for.
 * @param {{ value: string }[]} values
 * @param {Set<string>} [known]
 */
export function casingReview(values, known = new Set()) {
  const words = new Map();
  let changed = 0;
  for (const { value } of values) {
    const changes = caseLatinChanges(value);
    if (changes.length === 0) continue;
    changed += 1;
    for (const { from, to } of changes) {
      const key = `${from}\u0000${to}`;
      words.set(key, (words.get(key) ?? 0) + 1);
    }
  }
  const rows = [...words]
    .map(([key, count]) => {
      const [from, to] = key.split("\u0000");
      return { from, to, count };
    })
    .sort((a, b) => b.count - a.count || a.from.localeCompare(b.from));
  const lowered = rows.filter(({ from, to }) => {
    const n = latinLetterCount(from);
    return n >= 2 && n <= 4 && to !== to.toLowerCase();
  });
  const flagged = lowered.filter(({ to }) => !known.has(to));
  return { values: values.length, changed, words: rows, flagged, vouched: lowered.filter(({ to }) => known.has(to)) };
}
