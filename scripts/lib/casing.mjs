// The shipped Latin names and addresses the casing rule covers (private tracker
// #536), what the casing guard reports in them, and the per-package review a
// casing PR carries (#537).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { caseLatin, caseLatinChanges } from "../../packages/schema/index.js";
import { repairMojibake } from "./mojibake.mjs";

const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const PACKAGES = join(REPO_ROOT, "packages");
const PACKAGE_NAMES = new Set(readdirSync(PACKAGES).filter((pkg) => statSync(join(PACKAGES, pkg)).isDirectory()));

/**
 * The fields the casing rule owns (Owner, 5 Dec): Latin names and addresses only.
 * Commune and daira labels, people's names, statuses, codes, URLs and every Arabic
 * field stay as the source wrote them.
 */
export const CASING_FIELDS = Object.freeze(["name", "name_fr", "address", "adresse_fr"]);

/**
 * Acronyms a package keeps in capitals on top of LATIN_CASE_KEEP: words that are an
 * acronym there and a word elsewhere, so they cannot join the shared list (EP is a
 * primary school in ecoles, a post office in poste, "épouse" in mobilis and pharmacies; EM a
 * middle school; ITE a teacher training institute, in ecoles and sports). The writer and the guard both
 * read this table; add a package here, never a patch in a builder.
 */
export const PACKAGE_CASE_KEEP = Object.freeze({
  ecoles: Object.freeze(["EM", "EP", "HSE", "IAGN", "ITE", "LEC"]),
  "enseignement-superieur": Object.freeze(["EP"]),
  poste: Object.freeze(["EP"]),
  sports: Object.freeze(["ITE"]),
});

/**
 * The package acronyms a shipped value keeps: its package's, or for a dataset copy
 * (packages/dataset/data/poste/...) the package it copies.
 * @param {{ pkg: string, file?: string }} value
 */
export function packageCaseKeep({ pkg, file }) {
  const copied = pkg === "dataset" ? /^packages\/dataset\/data\/([^/]+)\//.exec(file ?? "")?.[1] : undefined;
  return PACKAGE_CASE_KEEP[copied ?? pkg];
}

/**
 * A copy of the record with its CASING_FIELDS cased by caseLatin (idempotent), with
 * `pkg`'s own acronyms (PACKAGE_CASE_KEEP) kept.
 * writePackageV2 runs it on every row it emits; a builder calls it itself only
 * where it emits outside that writer, or reads a name before it.
 */
export function caseRecord(record, pkg) {
  // A mistyped package would silently drop its acronyms.
  if (!PACKAGE_NAMES.has(pkg)) throw new Error(`caseRecord: unknown package "${pkg}"`);
  const keep = PACKAGE_CASE_KEEP[pkg];
  const out = { ...record };
  // Garbled UTF-8 is repaired first (#524): casing "NÂ°" gives "Nâ°", which no longer
  // decodes, so a live fetch would publish what a replay of repaired rows never sees.
  for (const field of CASING_FIELDS)
    if (typeof out[field] === "string") out[field] = caseLatin(repairMojibake(out[field]), keep);
  return out;
}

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
  const names = packages ?? [...PACKAGE_NAMES];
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
    for (const { from, to } of caseLatinChanges(value, packageCaseKeep({ pkg, file }))) out.push({ pkg, file, field, id, word: from, cased: to });
  }
  return out;
}

/** One guard finding as the line its failure prints. */
export const describeViolation = ({ pkg, file, field, id, word, cased }) =>
  `${pkg}: ${file} ${id} ${field}: "${word}" is ALL CAPS (cased: "${cased}"); case it at the source with caseLatin, or add a real acronym to LATIN_CASE_KEEP (PACKAGE_CASE_KEEP if it is a word elsewhere)`;

/** How many Latin letters a word has, for the 2 to 4 letter acronym-candidate flag. */
const latinLetterCount = (word) => (word.match(/\p{Script=Latin}/gu) ?? []).length;

/**
 * The review a casing PR carries for one package: how many values change, every
 * distinct changed word with its count, and the lowered 2 to 4 letter words, the
 * acronym candidates the Owner checks (Owner, 9 Dec). A particle the rule writes in
 * lower case ("DE" to "de") is not a candidate.
 * @param {{ pkg?: string, file?: string, value: string }[]} values
 */
export function casingReview(values) {
  const words = new Map();
  let changed = 0;
  for (const { pkg, file, value } of values) {
    const changes = caseLatinChanges(value, pkg && packageCaseKeep({ pkg, file }));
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
  const flagged = rows.filter(({ from, to }) => {
    const n = latinLetterCount(from);
    return n >= 2 && n <= 4 && to !== to.toLowerCase();
  });
  return { values: values.length, changed, words: rows, flagged };
}
