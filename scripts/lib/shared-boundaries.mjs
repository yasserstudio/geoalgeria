// Shared boundaries for the commune and wilaya outlines (private tracker #567).
//
// Each commune outline was simplified on its own, so two neighbours describe their
// common boundary twice, a few tens of metres apart: 9,266 slivers of gap or overlap
// across the country. A wilaya built from those outlines, or simplified on its own,
// then draws a line that wanders off the commune boundaries it should follow.
//
// The fix is topological. mapshaper turns the outlines into one arc network, where a
// boundary between two outlines is a single arc both of them reference:
//   cleanCoverage    closes every gap and overlap, so the communes tile the country
//                    with no sliver and every shared boundary is one arc.
//   dissolveWilayas  unions the communes of each wilaya along those arcs, so a wilaya
//                    boundary is exactly the commune boundaries under it, optionally
//                    simplified as one network so neighbouring wilayas keep sharing it.
//
// mapshaper is pinned exactly in package.json: its output is committed and checked byte
// for byte, so a new version is a deliberate rebuild, not a silent drift.

import mapshaper from "mapshaper";
import polygonClipping from "polygon-clipping";
import { multiArea, polygonsOf, ringArea } from "./commune-boundaries.mjs";

/** Gaps between communes up to this size are slivers and go to a neighbour. */
export const GAP_FILL_AREA = "3km2";

/** Most clean passes before the coverage must have settled. */
const MAX_CLEAN_PASSES = 12;

/**
 * The communes as a clean coverage: no gap up to GAP_FILL_AREA, no overlap, one arc per
 * shared boundary, every coordinate on the 4-decimal grid. Feature order and properties
 * are kept.
 *
 * Rounding the vertices a clean adds can make a ring touch itself, so the clean runs
 * again on the rounded result until a pass changes nothing. That fixed point is what
 * ships: a rebuild from it is byte for byte the same.
 *
 * Where two source outlines overlapped, the clean can leave a commune a detached
 * fragment inside its neighbour, which a dissolve would then turn into a false wilaya
 * exclave. A commune keeps a part other than its largest only when that part lies on
 * one of its own source parts (an island, a detached piece OSM draws); any other part
 * is dropped, and the next pass gives its space to a neighbour.
 */
export async function cleanCoverage(features) {
  const sourceMinor = features.map((f) => minorParts(f.geometry));
  let text = JSON.stringify({ type: "FeatureCollection", features });
  for (let pass = 1; pass <= MAX_CLEAN_PASSES; pass++) {
    const out = await mapshaper.applyCommands(
      `-i in.json snap-interval=0.00001 -clean gap-fill-area=${GAP_FILL_AREA} -o out.json format=geojson precision=0.0001`,
      { "in.json": text },
    );
    const cleaned = JSON.parse(String(out["out.json"]));
    const dropped = dropFragments(cleaned.features, sourceMinor);
    const next = JSON.stringify(cleaned);
    if (!dropped && next === text) return check(cleaned.features, features);
    text = next;
  }
  throw new Error(`the commune coverage did not settle in ${MAX_CLEAN_PASSES} clean passes`);
}

const largestFirst = (parts) => [...parts].sort((a, b) => Math.abs(ringArea(b[0])) - Math.abs(ringArea(a[0])));
const minorParts = (g) => largestFirst(polygonsOf(g)).slice(1);

/** Removes, in place, every non-largest part with less than half its area on the commune's own source parts. */
function dropFragments(cleaned, sourceMinor) {
  let dropped = 0;
  cleaned.forEach((f, i) => {
    if (!f.geometry || f.geometry.type !== "MultiPolygon") return;
    const [main, ...rest] = largestFirst(f.geometry.coordinates);
    const kept = rest.filter((part) => {
      const own = sourceMinor[i].length ? multiArea(polygonClipping.intersection([part], sourceMinor[i])) : 0;
      return own >= multiArea([part]) / 2;
    });
    dropped += rest.length - kept.length;
    f.geometry = kept.length ? { type: "MultiPolygon", coordinates: [main, ...kept] } : { type: "Polygon", coordinates: main };
  });
  return dropped;
}

function check(cleaned, features) {
  if (cleaned.length !== features.length) throw new Error(`clean kept ${cleaned.length} of ${features.length} communes`);
  cleaned.forEach((f, i) => {
    if (f.properties.code_commune !== features[i].properties.code_commune) throw new Error(`clean reordered commune ${i}`);
    if (!f.geometry) throw new Error(`clean emptied commune ${f.properties.code_commune}`);
  });
  return cleaned;
}

/**
 * One feature per wilaya, `{ code }`, ordered by code: the union of its communes along
 * their shared arcs. With `interval` (metres), the wilaya network is then simplified
 * as a whole (Douglas-Peucker, keep-shapes), so two neighbours still share one line.
 * Every vertex out is a vertex of the communes in, so it stays on their grid unless
 * `precision` (degrees) asks for a coarser one.
 */
export async function dissolveWilayas(communes, { interval = null, precision = 0.0001 } = {}) {
  const simplify = interval == null ? "" : ` -simplify dp interval=${interval} keep-shapes`;
  const out = await mapshaper.applyCommands(
    `-i in.json -dissolve wilaya_code${simplify} -rename-fields code=wilaya_code -sort code -o out.json format=geojson precision=${precision}`,
    { "in.json": JSON.stringify({ type: "FeatureCollection", features: communes }) },
  );
  return JSON.parse(String(out["out.json"])).features.map((f) => ({ type: "Feature", properties: { code: f.properties.code }, geometry: f.geometry }));
}
