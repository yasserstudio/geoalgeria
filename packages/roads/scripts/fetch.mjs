#!/usr/bin/env node
// @geoalgeria/roads: the 8 Motorways of the Arrêté of 29 March 2022 as lines (#658).
//
// Facts (A-number, name, start, end, length, wilayas) come from the committed
// transcription of the Arrêté's annex, scripts/arrete-2022.json, never fetched
// live. Geometry comes from OpenStreetMap: every highway=motorway way in Algeria,
// plus the military areas a way must stay out of, captured once into
// sources/roads/osm-motorways.json through the source store.
//
// How ways are selected (checked on the 19 Dec 2026 pull): OSM already tags the
// motorways with the 2022 numbers, so a way belongs to a Motorway when its `ref`
// (a `;` list) names that A-number. A way whose ref names an A-number the Arrêté
// does not have (A61, Première Rocade Sud) is left out and reported. When a
// future pull shows a ref that disagrees with the Arrêté on an Arrêté path, the
// rule must change to a path match; the length check below is what notices.
//
// The geometry covers the classified section only. A1, A20, A60 and A62 run past the
// Arrêté's end point; CLIPS cuts each at that end point, and the ways beyond it
// go to the report, never into `geometry`.
//
// Usage:
//   node scripts/fetch.mjs                     pull OSM, capture, build
//   node scripts/fetch.mjs --cache             rebuild from the committed capture
//   node scripts/fetch.mjs --from-json <file>  capture a saved Overpass response
//                                              (QUERY below, run by hand), then build

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { toCSV, haversine, round6 } from "../../schema/index.js";
import { writeCapture, readCapture, captureMeta } from "../../../scripts/lib/source-store.mjs";
import { containingWilayaCode } from "../../../scripts/lib/build-utils.mjs";
import { languageFields, translationTable } from "../../../scripts/lib/language-pass.mjs";
import { readRetiredIds, writeRetiredIds } from "../../../scripts/lib/v2-transforms.mjs";
import { militaryRings, vertexInMilitary } from "./military.mjs";
import { packageDate } from "./package-date.mjs";

const PKG_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(PKG_DIR, "data");
const ARRETE = JSON.parse(readFileSync(join(PKG_DIR, "scripts", "arrete-2022.json"), "utf-8"));
const LINEAGE = JSON.parse(readFileSync(join(PKG_DIR, "..", "dataset", "data", "wilaya-lineage.json"), "utf-8")).wilayas.map((l) => ({
  code: String(l.code).padStart(2, "0"),
  wilaya_code_58: l.wilaya_code_58 == null ? null : String(l.wilaya_code_58).padStart(2, "0"),
}));
const OVERPASS = "https://overpass-api.de/api/interpreter";
const QUERY = `[out:json][timeout:180];
area["ISO3166-1"="DZ"][admin_level=2]->.dz;
way["highway"="motorway"](area.dz);
out tags geom;
(way["landuse"="military"](area.dz);relation["landuse"="military"](area.dz););
out geom;`;

// Measured length may differ from the Arrêté's by this much before the build fails
// (spec #658; an initial value the Owner may adjust after the first measurement).
export const TOLERANCE = 0.1;
// A wilaya counts as crossed from this much carriageway in it, so a line that
// grazes a boundary for a few metres does not add a wilaya.
const MIN_WILAYA_KM = 0.5;

// Where the Arrêté's section ends on a road that now runs further. A way is kept
// when its midpoint lies on the `keep` side of the line through `cut` that is
// perpendicular to cut -> keep. Points found on the 19 Dec 2026 pull:
//   A20 ends at its junction with RN 74 near Seddouk (RN 74 way 561909132 starts
//   there); OSM's A20 runs on north-east to Amizour.
//   A60 ends at the RN 90 A interchange at Oued El Kheir (links 851701319 and
//   851701307); OSM's A60 runs on east to El Hamadna.
//   A1 ends at its RN 40 junction at Boughezoul; OSM also tags A1 on two ways
//   (907570445, 1573900778) of the Autoroute Transsaharienne (RN 1) south of it.
//   A62 ends at El Karma; OSM also tags A62 on two ways (29251090, 29251092)
//   8.7 km further north, towards Oran.
const CLIPS = {
  A1: { cut: [2.8, 35.66], keep: [2.757, 35.76] },
  A20: { cut: [4.6535, 36.568], keep: [4.234, 36.278] },
  A60: { cut: [0.428, 35.9296], keep: [0.12, 35.93] },
  A62: { cut: [-0.585, 35.615], keep: [-0.47, 35.56] },
};

const OSM_CITATION = { key: "osm", title: "OpenStreetMap contributors (geometry, ODbL 1.0)", url: "https://www.openstreetmap.org/copyright" };
const TAGS = ["highway", "ref", "int_ref", "name", "name:fr", "name:ar", "name:en", "oneway", "access", "landuse"];

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

/**
 * Join an area's outer ways into closed rings by shared end nodes: OSM splits a
 * multipolygon's outline across many ways, and a point-in-ring test on one open
 * piece only sees the sliver between it and its chord. `open` counts the chains
 * that never close (a member missing from the pull); they are left out.
 */
export function closeRings(pieces) {
  const key = (p) => `${p[0]},${p[1]}`;
  const left = pieces.filter((p) => p.length >= 2).map((p) => [...p]);
  const rings = [];
  let open = 0;
  while (left.length) {
    let ring = left.shift();
    while (key(ring[0]) !== key(ring.at(-1))) {
      const end = key(ring.at(-1));
      const i = left.findIndex((p) => key(p[0]) === end || key(p.at(-1)) === end);
      if (i < 0) break;
      const [next] = left.splice(i, 1);
      ring = ring.concat((key(next[0]) === end ? next : next.reverse()).slice(1));
    }
    if (ring.length >= 4 && key(ring[0]) === key(ring.at(-1))) rings.push(ring);
    else open++;
  }
  return { rings, open };
}

/** The trimmed projection the build reads: way ids, the tags it uses, coordinates. */
export function project(overpass) {
  const pick = (tags = {}) => Object.fromEntries(TAGS.filter((k) => k in tags).map((k) => [k, tags[k]]));
  const coords = (g = []) => g.map((p) => [Math.round(p.lon * 1e7) / 1e7, Math.round(p.lat * 1e7) / 1e7]);
  const motorways = [];
  const military = [];
  const bare = [];
  for (const e of overpass.elements ?? []) {
    if (e.tags?.highway === "motorway" && e.type === "way") motorways.push({ id: e.id, tags: pick(e.tags), coords: coords(e.geometry) });
    else if (e.tags?.landuse === "military") {
      // A pull without `out geom` keeps the areas but not their outlines, and the exclusion then passes every way.
      const pieces = e.type === "way" ? [e.geometry] : (e.members ?? []).filter((m) => m.type === "way" && m.role !== "inner").map((m) => m.geometry);
      if (!pieces.length || pieces.some((g) => !g?.length)) bare.push(`${e.type}/${e.id}`);
      else {
        const { rings, open } = closeRings(pieces.map(coords));
        military.push({ type: e.type, id: e.id, rings, ...(open ? { open_pieces: open } : {}) });
      }
    }
  }
  if (bare.length) throw new Error(`Military areas without geometry (query lost \`out geom\`?): ${bare.slice(0, 5).join(", ")}${bare.length > 5 ? ` and ${bare.length - 5} more` : ""}`);
  motorways.sort((a, b) => a.id - b.id);
  military.sort((a, b) => (a.type === b.type ? a.id - b.id : a.type < b.type ? -1 : 1));
  return { osm_base: overpass.osm3s?.timestamp_osm_base ?? null, motorways, military };
}

const refsOf = (way) => String(way.tags.ref ?? "").split(";").map((r) => r.trim().replace(/\s+/g, "")).filter(Boolean);
const midpoint = (coords) => coords[Math.floor(coords.length / 2)];
const isOneway = (way) => way.tags.oneway === "yes" || way.tags.oneway === "-1" || way.tags.oneway === "1";

/** Length of a polyline in km. */
export function lineKm(coords) {
  let m = 0;
  for (let i = 1; i < coords.length; i++) m += haversine(coords[i - 1][1], coords[i - 1][0], coords[i][1], coords[i][0]);
  return m / 1000;
}

/** Road length of a set of ways: a one-way carriageway is half of a dual road. */
export function measuredKm(ways) {
  return ways.reduce((km, w) => km + lineKm(w.coords) / (isOneway(w) ? 2 : 1), 0);
}

/** Is the way's midpoint on the kept side of a clip? */
export function keptByClip(way, clip) {
  const [mx, my] = midpoint(way.coords);
  const [cx, cy] = clip.cut;
  const [kx, ky] = clip.keep;
  return (mx - cx) * (kx - cx) + (my - cy) * (ky - cy) > 0;
}

/** Current wilaya codes a motorway's ways run through, by carriageway length. */
function wilayasCrossed(ways) {
  const km = new Map();
  const outside = [];
  for (const w of ways)
    for (let i = 1; i < w.coords.length; i++) {
      const [ax, ay] = w.coords[i - 1];
      const [bx, by] = w.coords[i];
      const code = containingWilayaCode((ay + by) / 2, (ax + bx) / 2);
      const d = haversine(ay, ax, by, bx) / 1000 / (isOneway(w) ? 2 : 1);
      if (code == null) outside.push(w.id);
      else km.set(code, (km.get(code) ?? 0) + d);
    }
  const codes = [...km].filter(([, d]) => d >= MIN_WILAYA_KM).map(([c]) => c).sort();
  return { codes, outside: [...new Set(outside)] };
}

/** Select, clip and check the ways of every Motorway. Throws on a gap. */
export function build(capture, arrete = ARRETE) {
  // Any vertex inside a military outline excludes the way: a midpoint test would keep
  // a way that crosses an outline with its middle outside. See military.mjs.
  const rings = militaryRings(capture.military);
  const inMilitary = (way) => vertexInMilitary(way.coords, rings);
  const arreteRefs = new Set(arrete.motorways.map((m) => m.ref));
  const report = { osm_base: capture.osm_base, excluded_military: [], open_military: capture.military.filter((m) => m.open_pieces).map((m) => ({ id: `${m.type}/${m.id}`, open: m.open_pieces, rings: m.rings.length })), clipped: [], listed_not_crossed: [], not_in_arrete: {}, outside_algeria: [] };

  const usable = [];
  for (const way of capture.motorways) {
    const military = way.tags.access === "military" ? "access=military" : inMilitary(way);
    if (military) report.excluded_military.push({ way: way.id, ref: way.tags.ref ?? null, reason: military });
    else usable.push(way);
  }
  for (const way of usable)
    for (const ref of refsOf(way))
      if (/^A\d+$/.test(ref) && !arreteRefs.has(ref)) {
        const r = (report.not_in_arrete[ref] ??= { ways: 0, km: 0, name: way.tags.name ?? null });
        r.ways++;
        r.km += lineKm(way.coords) / (isOneway(way) ? 2 : 1);
      }
  for (const r of Object.values(report.not_in_arrete)) r.km = Math.round(r.km * 10) / 10;

  const failures = [];
  const motorways = arrete.motorways.map((a) => {
    let ways = usable.filter((w) => refsOf(w).includes(a.ref));
    const clip = CLIPS[a.ref];
    if (clip) {
      const beyond = ways.filter((w) => !keptByClip(w, clip));
      ways = ways.filter((w) => keptByClip(w, clip));
      report.clipped.push({ ref: a.ref, ways: beyond.map((w) => w.id), km: Math.round(measuredKm(beyond) * 10) / 10, m: Math.round(measuredKm(beyond) * 1000) });
    }
    const measured = Math.round(measuredKm(ways) * 10) / 10;
    if (!ways.length || Math.abs(measured - a.length_km) / a.length_km > TOLERANCE)
      failures.push(`${a.ref}: measured ${measured} km against the Arrêté's ${a.length_km} km (±${TOLERANCE * 100}%)`);
    const { codes: crossed, outside } = wilayasCrossed(ways);
    if (outside.length) report.outside_algeria.push({ ref: a.ref, ways: outside });
    // The Arrêté's list is the fact; geometry splits a wilaya the 2026 reform (law 26-06)
    // divided (Médéa 26 -> 26 + 67). An Arrêté wilaya the OSM line never reaches
    // MIN_WILAYA_KM into keeps its own code and is reported.
    const codes = [...crossed];
    for (const w of a.wilayas) {
      const descendants = LINEAGE.filter((l) => l.wilaya_code_58 === w.code).map((l) => l.code);
      if (!crossed.some((c) => descendants.includes(c))) {
        codes.push(w.code);
        report.listed_not_crossed.push({ ref: a.ref, wilaya: w.code, name: w.name });
      }
    }
    codes.sort();
    const mismatch = [...new Set(ways.flatMap(refsOf).filter((r) => r !== a.ref))].sort();
    return { a, ways, measured, codes, mismatch };
  });
  if (failures.length) throw new Error(`completeness check failed:\n  ${failures.join("\n  ")}`);

  const translations = translationTable("roads");
  const records = motorways.map(({ a, ways, measured, codes, mismatch }) => {
    const base = {
      id: a.ref.toLowerCase(),
      ref: a.ref,
      name: a.name,
      start: a.start,
      end: a.end,
      length_km: a.length_km,
      measured_km: measured,
      wilaya_codes: codes,
      osm_ways: ways.map((w) => w.id),
      osm_ref_mismatch: mismatch,
      sources: [...ARRETE.citations, OSM_CITATION],
      geometry: { type: "MultiLineString", coordinates: ways.map((w) => w.coords.map(([x, y]) => [round6(x), round6(y)])) },
    };
    return languageFields(base, null, translations, "motorways.json");
  });
  return { records, report };
}

const CSV_COLUMNS = ["id", "ref", "name", "name_ar", "name_en", "length_km", "measured_km", "start", "start_ar", "start_en", "end", "end_ar", "end_en", "wilaya_codes", "osm_way_count"];

/** Bounding box of every line of every record (a loop: the RN network has too many points to spread). */
export function bboxOf(records) {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const r of records)
    for (const line of r.geometry.coordinates)
      for (const [x, y] of line) (b[0] = Math.min(b[0], x)), (b[1] = Math.min(b[1], y)), (b[2] = Math.max(b[2], x)), (b[3] = Math.max(b[3], y));
  return b.map(round6);
}

/** The package's other file, for the shared bbox and wilaya count, or [] before it exists. */
export const readData = (file) => (existsSync(join(DATA, file)) ? JSON.parse(readFileSync(join(DATA, file), "utf-8")) : []);

/** Metadata fields that describe the whole package (Motorways and National roads together). */
export function packageExtent(motorways, nationalRoads) {
  const all = [...motorways, ...nationalRoads];
  return { wilayas_covered: new Set(all.flatMap((r) => r.wilaya_codes)).size, bbox: bboxOf(all) };
}

function emit({ records, report }, retrieved) {
  mkdirSync(join(DATA, "csv"), { recursive: true });
  mkdirSync(join(DATA, "geojson"), { recursive: true });
  writeFileSync(join(DATA, "motorways.json"), JSON.stringify(records, null, 2) + "\n");
  const csvRows = records.map((r) => ({ ...r, wilaya_codes: r.wilaya_codes.join(";"), osm_way_count: r.osm_ways.length }));
  writeFileSync(join(DATA, "csv", "motorways.csv"), toCSV(csvRows, CSV_COLUMNS));
  const features = records.map(({ geometry, ...properties }) => ({ type: "Feature", id: properties.id, properties, geometry }));
  writeFileSync(join(DATA, "geojson", "motorways.geojson"), JSON.stringify({ type: "FeatureCollection", features }) + "\n");

  const metadata = {
    package: "@geoalgeria/roads",
    schema_version: "2.0.0",
    title_fr: "Autoroutes et routes nationales d'Algérie",
    title_ar: "الطرق السيارة والطرق الوطنية في الجزائر",
    title_en: "Algeria motorways and National roads",
    record_count: records.length,
    geocoded_count: records.length,
    geocoded_pct: 100,
    precision: { exact: 0, approximate: 0 },
    estimated_universe: ARRETE.motorways.length,
    coverage_pct: Math.round((records.length / ARRETE.motorways.length) * 1000) / 10,
    coverage_note: "Every motorway numbered by the Arrêté of 29 March 2022 (JORADP n° 36). Lines, not points: each record is one Motorway with a MultiLineString geometry from OpenStreetMap, cut to the Arrêté's classified section. Roads without an A-number (Hauts-Plateaux, Chiffa - Berrouaghia, rocades, pénétrantes P 1 to P 23) are not Motorways here. The package also ships the National roads (national-roads.json, counted in national_roads, not in record_count) whose number a décret or our checked list confirms, drawn from OpenStreetMap and simplified to 50 m, and the main Roads under construction (road-works.json, counted in road_works, in neither total).",
    ...packageExtent(records, readData("national-roads.json")),
    sources: [
      { key: "joradp-2022-036", name: "Arrêté du 29 mars 2022 (JORADP n° 36), numérotation des autoroutes", url: "http://www.joradp.dz/FTP/jo-francais/2022/F2022036.pdf", license: "Official journal text, factual (credit)", evidence_type: "official", retrieved: "2026-12-18" },
      { key: "ada", name: "Algérienne des Autoroutes (ADA)", url: "https://ada.dz", license: "Factual public listing (ADA), credited", evidence_type: "official", retrieved: "2026-12-18" },
      { key: "osm", name: "OpenStreetMap", url: "https://www.openstreetmap.org/copyright", license: "ODbL-1.0", evidence_type: "crowdsourced", retrieved },
    ],
    license: "ODbL-1.0 (geometry, © OpenStreetMap contributors); numbering facts from the Arrêté of 29 March 2022 (JORADP n° 36) and Algérienne des Autoroutes (ADA), National road numbers from the décrets exécutifs in sources (JORADP), facts on roads under construction from ADA and the Ministry of Public Works, some as reported by the press, all credited",
    updated: retrieved,
    motorways: records.length,
    osm_base: report.osm_base,
  };
  // scripts/fetch-national.mjs and scripts/fetch-works.mjs own their fields and sources: keep them.
  const path = join(DATA, "metadata.json");
  const previous = existsSync(path) ? JSON.parse(readFileSync(path, "utf-8")) : {};
  for (const [k, v] of Object.entries(previous)) if (k.startsWith("national_roads") || k.startsWith("road_works")) metadata[k] = v;
  const decreeKeys = new Set(JSON.parse(readFileSync(join(PKG_DIR, "scripts", "national-roads-2026.json"), "utf-8")).decrees.map((d) => d.key));
  for (const s of previous.sources ?? []) if (decreeKeys.has(s.key) || s.key.startsWith("road-works-")) metadata.sources.push(s);
  metadata.updated = packageDate(metadata);
  writeFileSync(path, JSON.stringify(metadata, null, 2) + "\n");
  // A-numbers are fixed by the Arrêté, so nothing is retired yet; the shared
  // ledger keeps any id a later Arrêté drops, and ships no file while empty.
  writeRetiredIds(DATA, readRetiredIds(DATA));
  writeFileSync(join(PKG_DIR, "OSM-REPORT.md"), reportMarkdown(records, report));
}

function reportMarkdown(records, report) {
  const lines = [
    "# OpenStreetMap report",
    "",
    `Generated by \`scripts/fetch.mjs\` from the OSM pull of ${report.osm_base}. For the Owner: OSM edits are decided and written by hand, never by this script.`,
    "",
    "## Measured length",
    "",
    "| Motorway | Arrêté km | Measured km | OSM ways | Other refs on its ways |",
    "| --- | ---: | ---: | ---: | --- |",
    ...records.map((r) => `| ${r.ref} | ${r.length_km} | ${r.measured_km} | ${r.osm_ways.length} | ${r.osm_ref_mismatch.join(", ") || "none"} |`),
    "",
    "## Cut at the Arrêté's end point",
    "",
    ...report.clipped.map((c) => `- ${c.ref}: ${c.ways.length} ways, ${c.m < 100 ? `${c.m} m` : `${c.km} km`} beyond the classified section, left out: ${c.ways.join(", ")}`),
    "",
    "## A-numbers in OSM that the Arrêté does not have",
    "",
    ...(Object.keys(report.not_in_arrete).length
      ? Object.entries(report.not_in_arrete).map(([ref, r]) => `- ${ref} (${r.name ?? "no name"}): ${r.ways} ways, ${r.km} km`)
      : ["None."]),
    "",
    "## Excluded as military",
    "",
    // Counted, never named or located (project rule: no military site anywhere).
    `${report.excluded_military.length} ${report.excluded_military.length === 1 ? "way" : "ways"} with a point inside a military area, left out.`,
    "",
    "## Military outlines that do not close",
    "",
    "Pieces left out of the exclusion because their outline has a gap in OSM.",
    "",
    report.open_military.length ? `${report.open_military.length} outlines, ${report.open_military.reduce((n, m) => n + m.open, 0)} open pieces in all.` : "None.",
    "",
    "## Wilayas the Arrêté lists that the OSM line does not cross",
    "",
    `Kept in \`wilaya_codes\` from the Arrêté; under ${MIN_WILAYA_KM} km of OSM carriageway inside the outline.`,
    "",
    ...(report.listed_not_crossed.length ? report.listed_not_crossed.map((l) => `- ${l.ref}: ${l.wilaya} ${l.name}`) : ["None."]),
    "",
    "## Ways outside every wilaya outline",
    "",
    ...(report.outside_algeria.length ? report.outside_algeria.map((o) => `- ${o.ref}: ${o.ways.join(", ")}`) : ["None."]),
    "",
  ];
  return lines.join("\n");
}

async function pull() {
  const res = await fetch(OVERPASS, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json", "User-Agent": "geoalgeria-data-fetch/1.0" },
    body: new URLSearchParams({ data: QUERY }),
  });
  if (!res.ok) throw new Error(`Overpass ${res.status}: rerun later, or run QUERY by hand and pass --from-json`);
  return res.json();
}

async function main() {
  let capture;
  if (flag("--cache")) capture = readCapture("roads", "osm-motorways");
  else {
    const file = option("--from-json");
    const raw = file ? JSON.parse(readFileSync(file, "utf-8")) : await pull();
    capture = project(raw);
    writeCapture("roads", "osm-motorways", capture, {
      url: OVERPASS,
      records: capture.motorways.length,
      note: "Trimmed projection: every highway=motorway way in Algeria (id, the tags the build reads, coordinates to 7 decimals) and the landuse=military areas a way must stay out of. Query: QUERY in packages/roads/scripts/fetch.mjs.",
    });
  }
  const retrieved = captureMeta("roads", "osm-motorways").retrieved;
  const built = build(capture);
  emit(built, retrieved);
  for (const r of built.records) console.log(`  ${r.ref.padEnd(5)} ${String(r.measured_km).padStart(6)} km of ${r.length_km}, ${r.osm_ways.length} ways, wilayas ${r.wilaya_codes.join(" ")}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
