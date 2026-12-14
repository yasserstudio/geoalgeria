#!/usr/bin/env node
/** Match unplaced or approximate bank branches to OpenStreetMap bank objects.
 * Review candidates only: nothing here edits the package. A match needs the same
 * bank (OSM brand/operator/name/website), the same wilaya, a locality named in the
 * branch's official name or address that contains the OSM point, and uniqueness on
 * both sides (one OSM object of that bank in that commune, one branch of that bank
 * naming that commune). Output: osm/matches.json.
 * Run with: node research/banques/match-osm.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { containingCommuneCode, haversine, loadCommunes } from "../../scripts/lib/build-utils.mjs";

import { bankOf, NAME_KEYS } from "./bank-tags.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
// Candidate snapshot folder: osm (default) or overture. Both snapshots share one
// shape; an Overture record keeps its GERS id in `osm_id` as "overture/<id>".
const SRC = process.argv[2] === "overture" ? "overture" : "osm";
const branches = JSON.parse(readFileSync(join(ROOT, "packages/banques/data/branches.json"), "utf8"));
const snapshot = JSON.parse(readFileSync(join(HERE, SRC, "candidates.json"), "utf8")).records;


const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const normAr = (s) => String(s || "").normalize("NFKC")
  .replace(/[ً-ٰـ]/g, "")
  .replace(/[إأآا]/g, "ا").replace(/[ىئ]/g, "ي").replace(/ؤ/g, "و").replace(/ة/g, "ه")
  .replace(/[^ء-ي]+/g, " ").trim();
const padC = (c) => (c == null ? null : String(c).padStart(4, "0"));

// Held by review: the rules pass but the record contradicts itself.
const HELD = {
  "bdl-233": "named Zighoud Youcef (spelled Zighout) while its address says Skikda",
  "sga-chlef": "already carries a reviewed OSM point; the Overture place lies 8 m from it",
};
const communes = loadCommunes();
const byCode = new Map(communes.map((c) => [padC(c.code_commune), c]));
// A commune name is "named" by a text when it occurs as a whole-word phrase.
// Very short or generic names would match street names; skip names under 4 letters.
function names(text, c) {
  const t = ` ${norm(text)} `, ta = ` ${normAr(text)} `;
  const fr = norm(c.name_fr).replace(/^(el|al) /, "");
  const variants = new Set([norm(c.name_fr), fr, fr.replace(/ /g, "")]);
  for (const v of variants) if (v.length >= 4 && t.includes(` ${v} `)) return true;
  const ar = normAr(c.name_ar);
  return ar.length >= 3 && ta.includes(` ${ar} `);
}

// Snapshot objects (OSM or Overture) with bank, wilaya and commune.
// Regional directorates and other non-branch offices are not branch evidence.
const OFFICE = /direction|\bdga\b|\bdr\b|si[eè]ge|head office|مديرية|المديرية|المقر/i;
const objs = snapshot.map((o) => ({ ...o, bank: bankOf(o.tags || {}), commune: padC(containingCommuneCode(o.lat, o.lng)) }))
  .filter((o) => o.bank && o.commune && !OFFICE.test(NAME_KEYS.map((k) => o.tags[k] || "").join(" ")));
const inWilaya = (wl) => communes.filter((c) => String(c.wilaya_code).padStart(2, "0") === wl);

// Points the package already publishes exactly: an OSM object within 150 m of one
// of the same bank is taken.
const placed = branches.filter((r) => r.geo_precision === "exact" && r.lat != null);
const taken = (o) => placed.some((r) => r.bank_id === o.bank && haversine(r.lat, r.lng, o.lat, o.lng) < 150);

const targets = branches.filter((r) => r.geo_precision !== "exact");
const text = (r) => `${r.name} ${r.address || ""}`;

// For each bank+commune: OSM objects, and branches (any precision) that name it or sit in it.
const out = { generated_at: new Date().toISOString(), matched: [], ambiguous: [], none: 0 };
for (const r of targets) {
  if (HELD[r.id]) { out.none++; continue; }
  const wl = String(r.wilaya_code).padStart(2, "0");
  const pool = objs.filter((o) => o.bank === r.bank_id && String(byCode.get(o.commune).wilaya_code).padStart(2, "0") === wl && !taken(o));
  const named = [...new Set(pool.map((o) => o.commune))].filter((c) => names(text(r), byCode.get(c)));
  if (!named.length) { out.none++; continue; }
  // The branch's own name, when it names a commune, must name the matched one
  // ("Zighout Youcef" with a Skikda address is not a Skikda branch).
  const ownName = inWilaya(wl).filter((c) => names(r.name, c)).map((c) => padC(c.code_commune));
  if (ownName.length && !named.some((c) => ownName.includes(c))) { out.none++; continue; }
  const cands = pool.filter((o) => named.includes(o.commune));
  const rivals = branches.filter((b) => b.bank_id === r.bank_id && b.id !== r.id && named.some((c) =>
    (b.geo_precision === "exact" && padC(containingCommuneCode(b.lat, b.lng)) === c) || names(text(b), byCode.get(c))));
  const row = {
    id: r.id, bank: r.bank_id, name: r.name, address: r.address, wilaya_code: r.wilaya_code,
    current: r.lat == null ? null : { lat: r.lat, lng: r.lng, precision: r.geo_precision },
    communes: named.map((c) => `${c} ${byCode.get(c).name_fr}`),
    candidates: cands.map((o) => ({ osm_id: o.osm_id, lat: o.lat, lng: o.lng, precision: o.precision, name: o.tags.name, branch: o.tags.branch || o.tags["name:fr"] || null,
      moved_m: r.lat == null ? null : Math.round(haversine(r.lat, r.lng, o.lat, o.lng)) })),
    rivals: rivals.map((b) => b.id),
  };
  // A match must improve the record: an exact point, or a first point at all.
  const gain = cands.length === 1 && (cands[0].precision === "exact" || r.lat == null);
  if (cands.length === 1 && named.length === 1 && rivals.length === 0 && gain) out.matched.push(row);
  else if (cands.length === 1 && named.length === 1 && rivals.length === 0) out.none++;
  else out.ambiguous.push(row);
}
// One OSM object may not serve two branches.
const seen = new Map();
for (const m of out.matched) seen.set(m.candidates[0].osm_id, (seen.get(m.candidates[0].osm_id) || 0) + 1);
const dup = out.matched.filter((m) => seen.get(m.candidates[0].osm_id) > 1);
out.matched = out.matched.filter((m) => seen.get(m.candidates[0].osm_id) === 1);
out.ambiguous.push(...dup);

writeFileSync(join(HERE, SRC, "matches.json"), JSON.stringify(out, null, 1) + "\n");
const by = (a) => Object.entries(a.reduce((m, x) => ((m[x.bank] = (m[x.bank] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
console.log(`targets ${targets.length}: matched ${out.matched.length}, ambiguous ${out.ambiguous.length}, no named commune ${out.none}`);
console.log("matched by bank", JSON.stringify(by(out.matched)));
console.log("exact (node) matches", out.matched.filter((m) => m.candidates[0].precision === "exact").length);
