// The commune-by-name join (private tracker #490). Three packages publish a commune
// label and no commune code: mobilis pdv.json (no coordinates at all), sports and
// jeunesse (SIG points). Without a code the language pass (ADR 0007) cannot give
// them an Arabic commune. This finds the one Commune the label names, or says why
// it did not.
//
// The label is the evidence; a coordinate, where there is one, is only a check.
// Rungs, first hit wins:
//   1. the label is the Commune's current or former name in the record's wilaya
//      (scripts/lib/commune-index.mjs), or its ONS 2021 name;
//   2. else the label is within an edit tolerance of exactly one name (current, ONS
//      2021 or former) of a Commune in the wilaya: 1 edit under 8 letters, 2 from
//      8, on the folded name with spaces and punctuation dropped. The same rule
//      protection-civile-commune.mjs uses, tightened for short names, where two
//      edits turn one real name into another;
//   3. else the record goes to review with a reason. Nothing is guessed.
// A record with a coordinate also has to sit inside the named Commune's outline
// (or, for a Commune with no outline, not inside another wilaya): the rule
// test/record-in-declared-wilaya.test.mjs holds every record to. Otherwise it goes
// to review, since label and point disagree and we cannot tell which is wrong. No
// distance tolerance: a point just over the boundary is a record that guard would
// list as a defect, and the label alone cannot settle it.
//
// "The record's wilaya" is the published one, which for pdv is still the 58-wilaya
// map: its pool is that wilaya plus the 2026 wilayas carved from it (Decree 26-206).
// A match in one of those moves the record there and keeps the published wilaya in
// `source_wilaya_code`, as reconcileCurrentWilayaByCommune does.

import { readFileSync } from "node:fs";
import {
  canonicalCommunes,
  canonicalCommuneForCurrentLabel,
  canonicalCommuneForOfficialFrenchLabel,
  latinNameKey,
  nameHistory,
  padCommuneCode,
} from "./commune-index.mjs";
import { NAME_EDIT_TOLERANCE, editDistanceAtMost } from "./protection-civile-commune.mjs";
import { readCapture } from "./source-store.mjs";
import { communeResolver, haversine } from "./build-utils.mjs";

const wcode = (code) => String(Number(code)).padStart(2, "0");
const compact = (label) => latinNameKey(label).replace(/[^a-z0-9]/g, "");
const tolerance = (key) => (key.length < 8 ? 1 : NAME_EDIT_TOLERANCE);

let pools;
// wilaya (as published) -> [{ commune, keys }], built once.
function poolFor(wilaya) {
  if (!pools) {
    pools = new Map();
    const ons = new Map(
      readCapture("dataset", "ons-code-geo-2021").map((o) => [padCommuneCode(o.code_commune), o.name_fr]),
    );
    const former = new Map(nameHistory.communes.map((e) => [padCommuneCode(e.code_commune), e.former_names_fr]));
    for (const c of canonicalCommunes) {
      const code = padCommuneCode(c.code_commune);
      const keys = [...new Set([c.name_fr, ons.get(code), ...(former.get(code) ?? [])].filter(Boolean).map(compact))];
      const entry = { commune: c, keys };
      for (const w of new Set([Number(c.wilaya_code), Number(c.wilaya_code_58)])) {
        if (!pools.has(w)) pools.set(w, []);
        pools.get(w).push(entry);
      }
    }
  }
  return pools.get(Number(wilaya)) ?? [];
}

function byLabel(wilaya, label) {
  const exact =
    canonicalCommuneForCurrentLabel(wilaya, label) ?? canonicalCommuneForOfficialFrenchLabel(wilaya, label);
  if (exact) return { commune: exact };
  const key = compact(label);
  if (!key) return { review: "no commune name within the spelling tolerance in the wilaya" };
  const max = tolerance(key);
  let best = [];
  let bestD = max + 1;
  for (const entry of poolFor(wilaya)) {
    for (const k of entry.keys) {
      const d = editDistanceAtMost(key, k, Math.min(max, bestD));
      if (d == null) continue;
      if (d < bestD) [bestD, best] = [d, [entry.commune]];
      else if (d === bestD && !best.includes(entry.commune)) best.push(entry.commune);
    }
  }
  if (best.length === 1) return { commune: best[0] };
  if (best.length > 1) return { review: `more than one commune is this near: ${best.map((c) => c.name_fr).join(", ")}` };
  return { review: "no commune name within the spelling tolerance in the wilaya" };
}

function pointDisagrees(row, commune) {
  const { lat, lng } = row;
  if (lat == null || lng == null) return null;
  const resolver = communeResolver();
  const inside = resolver.insideOwnOutline(lat, lng, padCommuneCode(commune.code_commune));
  if (inside === true) return null;
  if (inside === null) {
    const wilaya = resolver.containingWilayaCode(lat, lng);
    if (wilaya == null || wilaya === wcode(commune.wilaya_code)) return null;
    return `the point is in wilaya ${wilaya}, not in ${commune.name_fr}'s`;
  }
  const km = haversine(lat, lng, commune.latitude, commune.longitude) / 1000;
  const there = resolver.containingCommunes(lat, lng)[0];
  return (
    `the point is outside ${commune.name_fr}, ${km.toFixed(0)} km from its centre` +
    (there ? `, in ${there.name_fr}` : "")
  );
}

/** The Commune a record's label names, as the fields to set, or `{ review }`. */
export function communeByName(row) {
  if (!row.commune || !String(row.commune).trim()) return { review: "no commune label" };
  const { commune, review } = byLabel(row.wilaya_code, row.commune);
  if (review) return { review };
  const disagreement = pointDisagrees(row, commune);
  if (disagreement) return { review: disagreement };
  const wilaya = wcode(commune.wilaya_code);
  return {
    commune_code: padCommuneCode(commune.code_commune),
    wilaya_code: wilaya,
    ...(wilaya !== wcode(row.wilaya_code) ? { source_wilaya_code: wcode(row.source_wilaya_code ?? row.wilaya_code) } : {}),
  };
}

/** A writePackageV2 afterReview pass: fills a missing commune_code, never replaces
 *  one (a reviewed ledger code or a coordinate join wins), and returns the row
 *  itself when there is nothing to fill, so a second pass is a no-op. */
export function withCommuneByName(row) {
  if (row.commune_code) return row;
  const got = communeByName(row);
  if (got.review) return row;
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    if (k === "source_wilaya_code" && got.source_wilaya_code) continue;
    out[k] = k in got ? got[k] : v;
    if (k === "wilaya_code" && got.source_wilaya_code) out.source_wilaya_code = got.source_wilaya_code;
  }
  return out;
}
