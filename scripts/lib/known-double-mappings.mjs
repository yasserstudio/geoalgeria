// Double mappings (CONTEXT.md) that no automatic rule can see, merged by hand.
//
// mergeDoubleMappings and the ecoles de-dup only join two elements whose names
// share a key, or that stand on the exact same point. An element with no name at
// all, metres from a named one of the same kind, slips past both, so a package
// shipped the same place twice: once named, once nameless (private tracker #607,
// found while #604 looked for names for nameless records).
//
// Each pair below was checked on OpenStreetMap on 2026-12-19: the dropped element
// carries no tag but its amenity (and healthcare for the pharmacy), the kept one is
// named and stands within metres, and no other place of the kind is nearer. So the
// dropped element holds nothing the kept one lacks and nothing is carried over.
// Owner decision 2026-12-18: drop the nameless element and retire its id.
//
// Keyed on the OSM element, as the id carry-over is, so a later refresh drops the
// element again instead of re-issuing it a public id. `id` is the id the dropped
// element was published under, for the reader and the test; the generator reads
// the committed records, not this field.
//
// Not listed on purpose: ecoles 16-01360 (nameless) beside 16-00159 (Lycée Okba).
// They are the lycée and its annexe, two places; Owner decision 2026-12-18 keeps both.

import { forwardRetiredId } from "./v2-transforms.mjs";

/** @type {Record<string, Array<{dropped: string, kept: string, id: string}>>} */
export const KNOWN_DOUBLE_MAPPINGS = {
  ecoles: [
    // Batna: a bare node 15 m from the outline of Ali Boukhalfa primary school.
    { dropped: "node/3048741949", kept: "way/1274232907", id: "05-00004" },
    // Casbah: a bare building outline 6 m from the CEM Mohamed Bouras node.
    { dropped: "way/1286070219", kept: "node/11929172387", id: "16-00340" },
    // El Oued: a bare node 4 m outside the Lycée Mohamed Rahal outline, 69 m from its centre.
    { dropped: "node/6917385785", kept: "way/993404661", id: "39-00037" },
  ],
  pharmacies: [
    // Biskra: a bare node 9 m from Pharmacie Chikh, on the same boulevard.
    { dropped: "node/3449613517", kept: "node/4520851992", id: "07-00005" },
  ],
};

/**
 * Drop a package's known double mappings from its id-pinned records, retire each
 * dropped record's id and forward it to the record of its kept element.
 *
 * @param {object} options
 * @param {string} options.pkg
 * @param {object[]} options.rows        records with their final `id` and `refs.osm`
 * @param {object[]} options.committed   the committed records, for the ids being retired
 * @param {Set<string>} options.retiredIds  the package ledger's ids, mutated
 * @param {Record<string, object>} options.migrations  the ledger's forwards, mutated
 * @returns {object[]} the rows without the dropped elements
 */
export function retireKnownDoubleMappings({ pkg, rows, committed, retiredIds, migrations }) {
  const pairs = KNOWN_DOUBLE_MAPPINGS[pkg] ?? [];
  if (!pairs.length) return rows;
  const idOf = (list, ref) => list.find((r) => r.refs?.osm === ref)?.id;
  const dropped = new Set(pairs.map((p) => p.dropped));
  // The pairs were checked while the dropped element was nameless. A name gained
  // since may make it a second place, which must not vanish silently.
  for (const r of rows) {
    if (dropped.has(r.refs?.osm) && (r.name || r.name_fr || r.name_ar)) {
      throw new Error(`${pkg}: known double mapping ${r.refs.osm} now has a name; check the pair again`);
    }
  }
  const live = rows.filter((r) => !dropped.has(r.refs?.osm));
  for (const { dropped: gone, kept } of pairs) {
    const now = idOf(live, kept);
    // A kept element that left the source would forward the id nowhere: the pair
    // has to be checked again rather than applied.
    if (!now) throw new Error(`${pkg}: known double mapping ${gone} keeps ${kept}, which is not published`);
    const was = idOf(committed, gone);
    if (!was || was === now) continue;
    retiredIds.add(was);
    forwardRetiredId(
      migrations,
      was,
      now,
      `Merged into ${now}: one place OpenStreetMap held as two elements, a nameless ` +
        `one metres from a named one of the same kind, checked by hand (private tracker ` +
        `#607). Elements ${kept} (kept) and ${gone} (merged away, it carried no name or ` +
        `other detail).`,
      { osm: [kept, gone] },
    );
  }
  return live;
}
