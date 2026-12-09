#!/usr/bin/env node
// Build both wilaya outline files from the commune outlines (private tracker #567):
//
//   wilaya-boundaries-detailed.geojson  each wilaya is the dissolve of its own communes in
//                                       commune-boundaries.geojson. Every boundary is
//                                       exactly the commune boundaries under it.
//   wilaya-boundaries.geojson           the same dissolve, simplified as one network
//                                       (Douglas-Peucker, DISPLAY_INTERVAL_M) for small
//                                       scales. Two neighbours still share one line, and
//                                       every vertex is a vertex of the detailed file.
//
// WHY. The display file used to be OpenStreetMap's admin_level=4 relations, simplified
// on their own and hand-corrected twice where OSM never shrank a parent wilaya after a
// reform. Drawn over the communes, its line wandered off their boundaries. Membership now
// decides the line: a wilaya is the communes the records place in it (wilaya_code), so
// both corrections hold by construction and the two layers cannot disagree.
//
// USAGE
//   node scripts/build-wilaya-boundaries.mjs --write | --check

import { readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { WILAYA_BOUNDARIES_DETAILED_PATH } from "./lib/build-utils.mjs";
import { bboxOf, orient, polygonsOf, round } from "./lib/commune-boundaries.mjs";
import { dissolveWilayas } from "./lib/shared-boundaries.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const GEOJSON = join(ROOT, "packages", "dataset", "data", "geojson");
const COMMUNES = join(GEOJSON, "commune-boundaries.geojson");
/** Simplification of the display file, in metres: under two pixels at zoom 7 on 512-px tiles, where a map can switch to the detailed file. */
export const DISPLAY_INTERVAL_M = 800;

const read = (p) => JSON.parse(readFileSync(p, "utf-8"));

const toGeometry = (geometry) => {
  const polys = polygonsOf(geometry).map(orient);
  return polys.length === 1 ? { type: "Polygon", coordinates: polys[0] } : { type: "MultiPolygon", coordinates: polys };
};

/** Great-circle length of a segment in metres. */
const metres = ([x1, y1], [x2, y2]) => {
  const r = Math.PI / 180;
  const a = Math.sin(((y2 - y1) * r) / 2) ** 2 + Math.cos(y1 * r) * Math.cos(y2 * r) * Math.sin(((x2 - x1) * r) / 2) ** 2;
  return 2 * 6371008.8 * Math.asin(Math.sqrt(a));
};

function stats(features) {
  const all = features.flatMap((f) => polygonsOf(f.geometry));
  const types = {};
  for (const f of features) types[f.geometry.type] = (types[f.geometry.type] ?? 0) + 1;
  const spacing = all.flatMap((p) => p.flatMap((ring) => ring.slice(1).map((v, i) => metres(ring[i], v)))).sort((a, b) => a - b);
  const at = (q) => Math.round(spacing[Math.min(spacing.length - 1, Math.floor(q * spacing.length))]);
  return {
    bbox: bboxOf(all).map((v) => round(v, 3)),
    types,
    vertices: all.reduce((n, p) => n + p.reduce((m, r) => m + r.length, 0), 0),
    rings: all.reduce((n, p) => n + p.length, 0),
    spacing: { p25: at(0.25), median: at(0.5), p75: at(0.75), p90: at(0.9), max: Math.round(spacing.at(-1)) },
  };
}

export async function build() {
  const communes = read(COMMUNES).features;
  const shape = (features) => features.map((f) => ({ type: "Feature", properties: f.properties, geometry: toGeometry(f.geometry) }));
  const detailed = shape(await dissolveWilayas(communes));
  const display = shape(await dissolveWilayas(communes, { interval: DISPLAY_INTERVAL_M }));
  return { detailed: { features: detailed, ...stats(detailed) }, display: { features: display, ...stats(display) } };
}

const OSM_COMMUNES = {
  key: "osm-communes",
  name: "OpenStreetMap: commune boundaries (relation, boundary=administrative, admin_level=8) in Algeria, full geometry",
  url: "https://www.openstreetmap.org",
  license: "ODbL 1.0 (© OpenStreetMap contributors)",
  retrieved: "2026-09-29",
  timestamp_osm_base: "2026-09-29T13:04:54Z",
  evidence_type: "crowdsourced",
  note: "Reached through data/geojson/commune-boundaries.geojson, which this file is dissolved from.",
};

const MEMBERSHIP_NOTE =
  "Derived, not drawn: a wilaya's outline is the union of the outlines of the communes the records place in it (wilaya_code), so the line follows commune membership, including the 2019 and 2026 reforms and the three communes moved to Touggourt and Ghardaia. Built by scripts/build-wilaya-boundaries.mjs with mapshaper -dissolve along the shared boundaries of the commune coverage (private tracker #567).";

const LICENCE_NOTE =
  "Licence: ODbL-1.0 is recorded, while the package itself declares SEE LICENSE IN LICENSE for its mixed terms, because the outlines are OpenStreetMap-derived; the package LICENSE and NOTICE list this file as an ODbL 1.0 part, (c) OpenStreetMap contributors. The three communes drawn from geoBoundaries ADM3 and the one derived gap (see commune-boundaries.metadata.json) are included in the unions.";

/** The fields both files share, in the order both sidecars print them. */
function commonMetadata(file, b, detailed) {
  const n = b.features.length;
  return {
    file,
    title_en: `Algeria: ${detailed ? "detailed " : ""}wilaya outlines (${n})`,
    title_fr: `Algérie: contours ${detailed ? "détaillés " : ""}des wilayas (${n})`,
    title_ar: `الجزائر: حدود الولايات${detailed ? " المفصلة" : ""} (${n})`,
    feature_count: n,
    geometry_types: b.types,
    properties: { code: "wilaya code as an integer 1-69 (join key to wilayas.json)" },
    bbox: b.bbox,
    license: "ODbL-1.0",
    sources: [OSM_COMMUNES],
  };
}

function detailedMetadata(b) {
  return {
    ...commonMetadata(basename(WILAYA_BOUNDARIES_DETAILED_PATH), b, true),
    simplification: {
      method:
        "None of its own. Each wilaya is the dissolve of its communes' outlines in commune-boundaries.geojson (4 decimals, one clean coverage), so every vertex is a commune vertex. Exterior rings counter-clockwise.",
      coordinate_precision_dp: 4,
      vertices: b.vertices,
      rings: b.rings,
    },
    provenance_notes: [
      MEMBERSHIP_NOTE,
      "Every boundary between two wilayas is the commune boundaries under it, vertex for vertex, so a map can draw this file over the commune outlines without the two lines parting. wilaya-boundaries.geojson is the same dissolve simplified for small scales.",
      LICENCE_NOTE,
    ],
  };
}

function displayMetadata(b) {
  return {
    ...commonMetadata("wilaya-boundaries.geojson", b, false),
    simplification: {
      method: `The wilaya network dissolved from the commune outlines, then simplified as one network with mapshaper -simplify dp interval=${DISPLAY_INTERVAL_M} keep-shapes (exact version pinned in package.json): neighbouring wilayas keep sharing one line, and every vertex is a vertex of wilaya-boundaries-detailed.geojson. Exterior rings counter-clockwise.`,
      interval_m: DISPLAY_INTERVAL_M,
      coordinate_precision_dp: 4,
      vertices: b.vertices,
      rings: b.rings,
      vertex_spacing_m: b.spacing,
    },
    provenance_notes: [
      MEMBERSHIP_NOTE,
      `Display grade: the line departs from wilaya-boundaries-detailed.geojson by at most about ${DISPLAY_INTERVAL_M} m: on 512-px tiles at Algerian latitudes, under a pixel up to zoom 6 and under two pixels at zoom 7. A map shown from zoom 7, one that shows the commune outlines, or a test of a point near a boundary should use the detailed file.`,
      "REBUILT 2026-12-06 (private tracker #567). Until then this file was OpenStreetMap's admin_level=4 relations (extracted in the app repo on 2026-06-21, commit f107d6a, mapshaper dp 2%, 3 decimals), corrected by hand twice where OSM never shrank a parent wilaya after a reform: El Aricha (63) subtracted from Tlemcen (13) on 2026-08-09 by scripts/fix-wilaya-overlap.mjs, reported by Karim OA (konfo.net) from the Sismoo mobile app; and on 2026-09-29 by scripts/fix-wilaya-membership.mjs, El Alia (5513) and El-Hadjira (5507) moved from Ouargla (30) to Touggourt (55) and Mansoura (4713) from El Meniaa (58) to Ghardaia (47) (private tracker #171). Simplified on its own, that outline wandered off the commune boundaries it should follow. Dissolving the communes keeps both corrections by construction, because membership decides the line; both scripts were retired. The last OSM-based version is frozen in research/_wilaya-boundaries/osm-admin4-display-2026-09-29.geojson, which Rules B and E of scripts/build-commune-boundaries.mjs were measured against.",
      "Superseded predecessor: before f107d6a the same file was built from GADM 4.1; app-repo scripts/prepare-boundaries.mjs still builds that version and must never be re-run.",
      "Data licence is ODbL-1.0 while the compilation the geoalgeria npm package ships is MIT. The package also mirrors data/poste under Algérie Poste's own terms, so its data is under three sets of terms and no SPDX expression states them: the package declares SEE LICENSE IN LICENSE and its descriptor carries prose conditionsOfAccess rather than a licence URL. This file is one of the two ODbL carve-outs; the other is the 323 OpenStreetMap-derived commune centre coordinates.",
    ],
  };
}

const collection = (features) => `${JSON.stringify({ type: "FeatureCollection", features })}\n`;
const json = (v) => `${JSON.stringify(v, null, 2)}\n`;

/** Output path -> contents, for both files and their sidecars. */
export const serialise = (b) =>
  new Map([
    [WILAYA_BOUNDARIES_DETAILED_PATH, collection(b.detailed.features)],
    [join(GEOJSON, "wilaya-boundaries-detailed.metadata.json"), json(detailedMetadata(b.detailed))],
    [join(GEOJSON, "wilaya-boundaries.geojson"), collection(b.display.features)],
    [join(GEOJSON, "wilaya-boundaries.metadata.json"), json(displayMetadata(b.display))],
  ]);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = serialise(await build());
  if (process.argv.includes("--write")) {
    for (const [path, body] of out) writeFileSync(path, body);
    console.log(`wrote ${[...out.keys()].join(", ")}`);
  } else if (process.argv.includes("--check")) {
    const stale = [...out].filter(([path, body]) => readFileSync(path, "utf-8") !== body).map(([path]) => path);
    if (stale.length) {
      console.error(`stale, run with --write: ${stale.join(", ")}`);
      process.exit(1);
    }
    console.log("wilaya boundaries are current");
  } else {
    console.error("usage: --write | --check");
    process.exit(2);
  }
}
