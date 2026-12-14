// Build the reviewed urban/suburban bus release entirely from tracked Sources.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { MIGRATIONS, writePackageV2 } from "../../../scripts/lib/v2-transforms.mjs";
import { readCapture } from "../../../scripts/lib/source-store.mjs";
import { caseRecord } from "../../../scripts/lib/casing.mjs";
import { languageFields, translationTable } from "../../../scripts/lib/language-pass.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..", "..");
const DATA = join(HERE, "..", "data");
const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const write = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + "\n");
const osm = readCapture("buses", "osm-urban-selected");
const officialTiaret = readCapture("buses", "etus-tiaret-lines");
const officialEtusto = readCapture("buses", "etusto-lines");
const officialBejaia = readCapture("buses", "etus-bejaia-lines");
const officialMsila = readCapture("buses", "etus-msila-lines");
const officialSidiBelAbbes = readCapture("buses", "etus-sidi-bel-abbes-lines");
const officialSetif = readCapture("buses", "etus-setif-lines");
const officialAinDefla = readCapture("buses", "etus-ain-defla-lines");
const officialAnnaba = readCapture("buses", "etus-annaba-lines");
const officialTlemcen = readCapture("buses", "etus-tlemcen-lines");
const officialOran = readCapture("buses", "eto-oran-lines");
const officialOeb = readCapture("buses", "etus-oeb-lines");
const officialEtusc = readCapture("buses", "etus-c-constantine-lines");
const officialSkikda = readCapture("buses", "etus-skikda-lines");
const officialLaghouat = readCapture("buses", "etul-laghouat-lines");
const etusa = read(join(ROOT, "research", "buses", "etusa-lines-clean.json"));
// ADR 0005: each OSM Direction ships the geometric verdict of the committed QA
// report (research/buses/qa/report.json), so the build stays offline.
const qaVerdict = new Map(read(join(ROOT, "research", "buses", "qa", "report.json")).directions
  .map((direction) => [direction.direction_id, direction.status]));
const shapeSourceByKey = new Map(osm.line_shapes.map((shape) => [`${shape.operator_id}|${shape.ref}`, shape]));
const officialLineByKey = new Map([
  ...officialTiaret.map((line) => [`etus-tiaret|${line.ref}`, { ...line, source: "etus-tiaret", source_url: "https://www.etus-tiaret.dz/ar/lines" }]),
  ...officialEtusto.map((line) => [`etusto|${line.ref}`, { ...line, source: "etusto", source_url: "http://etusto.dz/espv.html" }]),
]);
const operatorLabels = {
  etusa: { operator: "ETUSA", network: "Alger" },
  "etus-tiaret": { operator: "ETUS Tiaret", network: "Tiaret" },
  etusto: { operator: "ETUSTO", network: "Tizi Ouzou" },
  "etus-mostaganem": { operator: "ETUS Mostaganem", network: "Mostaganem" },
  "etus-setif": { operator: "ETUS Setif", network: "Setif" },
  etuad: { operator: "ETUS Aïn Defla", network: "Aïn Defla" },
};
const coordinateDecimals = (value) => {
  const text = String(value);
  return text.includes(".") ? text.length - text.indexOf(".") - 1 : 0;
};
const lineId = (operatorId, ref) => `${operatorId}-${ref}`;
const shapeId = (operatorId, ref) => `shape-${lineId(operatorId, ref)}`;
const oebTerminiFr = {
  "01": ["Nouvelle cité des logements sociaux", "Cité El Kmine"],
  "02": ["Station urbaine", "Cité des logements AADL"],
  "03": ["Station urbaine", "Gare routière"],
  "04": ["Station urbaine", "Maison de jeunes"],
  "05": ["Station urbaine", "Cité Mohamed Lakhdar (Bir Terch)"],
};
const laghouatRouteNamesFr = {
  "02": "Cité El Mousalaha",
  "04": "El Wahat Ech Chamalia",
  "05": "El Wiam",
  "07": "Boukhenfous",
};

const etuscTerminiFr = {
  "L02": ["Boulesouf", "Kaddour Boumedous"], "L04": ["Station Zammouche", "Sidi Mabrouk"],
  "L05": ["Cité Arfa", "Kaddour Boumedous"], "L08": ["Centre-ville", "Aéroport Zouaghi"],
  "L14": ["Djebel El Ouahch", "Boulesouf"], "L15": ["Station Zammouche", "Nouvelle ville"],
  "L16": ["Station Massinissa Mausolée", "Zammouche"], "L19": ["Station Kadri Brahim", "Chaab Ersib"],
  "L21": ["Station Kadri Brahim", "Unité de voisinage 21"], "L22": ["Gare des voyageurs", "Gendarmerie nationale"],
  "L23": ["Station Zammouche", "Aïn Nahas"], "L24": ["Station Zammouche", "El Ratba"],
  "L25": ["Station Zammouche", "Kaf Salah"], "L26": ["Station Zammouche", "Aïn Abid"],
  "L27": ["Station Zammouche", "Tiddis"], "L28": ["Station Zammouche", "Aïn Smara"],
  "L29": ["Station Aïn Smara", "Nouvelle ville"], "L31": ["Station Zammouche", "El Meridj"],
  "L32": ["Station Zammouche", "Didouche Mourad"], "L33": ["Station Zammouche", "Beni Hamidane"],
  "L34": ["Station Zammouche", "Hamma Bouziane"], "L35": ["Station Zammouche", "Ibn Badis"],
  "L36": ["Aïn Nahas", "Nouvelle ville"], "L37": ["Gare des voyageurs", "Ibn Ziad"],
  "L38": ["Gare des voyageurs", "Massoud Boudjeriou"],
};

// ساحة الشهداء is the city-centre square all six ETUS Skikda Lines start from.
// OpenStreetMap names it Place des Martyrs (way 168946052, name:fr, osm_base
// 2026-09-27); no French name was found for any other terminus the page
// publishes, so those ship Arabic only rather than transliterated.
const skikdaTerminus1Fr = "Place des Martyrs";

const lines = etusa.lines.map((line) => {
  const shape = shapeSourceByKey.get(`etusa|${line.line}`);
  return {
    id: lineId("etusa", line.line), operator_id: "etusa", operator: "ETUSA", network: "Alger",
    line: line.line, terminus1: line.terminus1 || null, terminus2: line.terminus2 || null,
    stops: line.stops ?? null, communes_served: line.communes_served || [],
    stations_served: line.stations_served || [], wilaya_code: "16",
    source: shape ? "wikipedia+osm" : "wikipedia",
    source_refs: shape ? ["wikipedia", "osm"] : ["wikipedia"], source_url: etusa.source,
    shape_id: shape ? shapeId("etusa", line.line) : null,
    osm_relation_ids: shape?.relation_ids ?? [],
  };
});

// ETUSA Lines the retained registry never listed. That registry is one
// crowdsourced list of Lines 1-99, so the whole 6xx/7xx suburban network and
// several city Lines are absent from it while OSM carries them with an
// evidenced operator match. Their identity is OSM's, and `source` says so:
// terminus text stays null rather than borrowing the relation's from/to, which
// names a direction's endpoints and not the Line's published termini.
const publishedEtusaRefs = new Set(etusa.lines.map((line) => line.line));
for (const shape of osm.line_shapes.filter(
  (item) => item.operator_id === "etusa" && !publishedEtusaRefs.has(item.ref),
)) {
  lines.push({
    id: lineId("etusa", shape.ref), name: shape.name, operator_id: "etusa",
    operator: "ETUSA", network: "Alger", line: shape.ref,
    terminus1: null, terminus2: null, stops: null,
    communes_served: [], stations_served: [], wilaya_code: "16",
    source: "osm", source_refs: ["osm"],
    source_url: `https://www.openstreetmap.org/relation/${shape.relation_ids[0]}`,
    shape_id: shapeId("etusa", shape.ref), osm_relation_ids: shape.relation_ids,
  });
}

for (const official of officialBejaia) {
  lines.push({
    id: lineId("etus-bejaia", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-bejaia", operator: "ETUS Béjaïa", network: "Béjaïa",
    line: official.ref, terminus1: official.terminus1, terminus2: official.terminus2,
    stops: official.stop_count_kind === "total" ? official.stop_count : null,
    major_stops: official.stop_count_kind === "major" ? official.stop_count : null,
    service_hours: official.service_hours,
    communes_served: [], stations_served: [], wilaya_code: "06",
    source: "etus-bejaia", source_refs: ["etus-bejaia"], source_url: official.page_url,
    shape_id: null, osm_relation_ids: [],
  });
}

for (const official of officialMsila) {
  lines.push({
    id: lineId("etus-msila", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-msila", operator: "ETUS M'Sila", network: "M'Sila",
    line: official.ref, terminus1: official.terminus1, terminus2: official.terminus2,
    stops: official.stop_count, major_stops: null, service_hours: [],
    route_diagram_url: official.diagram_receipts[0].url,
    communes_served: [], stations_served: [], wilaya_code: "28",
    source: "etus-msila", source_refs: ["etus-msila"], source_url: official.page_url,
    shape_id: null, osm_relation_ids: [],
  });
}

for (const official of officialSidiBelAbbes.lines) {
  lines.push({
    id: lineId("etus-sidi-bel-abbes", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-sidi-bel-abbes", operator: "ETUS Sidi Bel Abbès", network: "Sidi Bel Abbès",
    line: official.ref, terminus1: official.terminus1, terminus2: official.terminus2,
    stops: null, major_stops: null, service_hours: [],
    departure_schedules: official.departure_schedules,
    route_diagram_url: official.route_diagram_url,
    communes_served: [], stations_served: [], wilaya_code: "22",
    source: "etus-sidi-bel-abbes", source_refs: ["etus-sidi-bel-abbes"],
    source_url: officialSidiBelAbbes.evidence.timetable_url,
    shape_id: null, osm_relation_ids: [],
  });
}

for (const official of officialSetif.lines) {
  const shape = shapeSourceByKey.get(`etus-setif|${official.ref}`);
  lines.push({
    id: lineId("etus-setif", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-setif", operator: "ETUS Setif", network: "Setif",
    line: official.ref,
    terminus1: official.terminus1_fr, terminus1_fr: official.terminus1_fr, terminus1_ar: official.terminus1_ar,
    terminus2: official.terminus2_fr, terminus2_fr: official.terminus2_fr, terminus2_ar: official.terminus2_ar,
    stops: null, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "19",
    source: "etus-setif", source_refs: shape ? ["etus-setif", "osm"] : ["etus-setif"],
    source_url: "https://www.facebook.com/111330534776381/",
    shape_id: shape ? shapeId("etus-setif", official.ref) : null,
    osm_relation_ids: shape?.relation_ids ?? [],
  });
}

// ETUS Aïn Defla: identities from the Operator's own artwork and program, one
// city per Line (Aïn Defla, Khemis Miliana, El Attaf); shape only where a
// reviewed OSM relation was matched to the official identity (AD-2).
for (const official of officialAinDefla.lines) {
  const shape = shapeSourceByKey.get(`etuad|${official.ref}`);
  lines.push({
    id: lineId("etuad", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etuad", operator: "ETUS Aïn Defla", network: official.network,
    line: official.ref,
    terminus1: official.terminus1_fr ?? null, terminus1_fr: official.terminus1_fr, terminus1_ar: official.terminus1_ar,
    terminus2: official.terminus2_fr ?? null, terminus2_fr: official.terminus2_fr, terminus2_ar: official.terminus2_ar,
    stops: null, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "44",
    source: "etus-ain-defla", source_refs: shape ? ["etus-ain-defla", "osm"] : ["etus-ain-defla"],
    source_url: "https://www.facebook.com/ETUS44/",
    shape_id: shape ? shapeId("etuad", official.ref) : null,
    osm_relation_ids: shape?.relation_ids ?? [],
  });
}

// ETUS Annaba: the six Lines the Operator numbers in its 2026 service program.
// Directory-only: wilaya 23's OSM relations carry no identity to match.
for (const official of officialAnnaba.lines) {
  lines.push({
    id: lineId("etus-annaba", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-annaba", operator: "ETUS Annaba", network: "Annaba",
    line: official.ref,
    terminus1: official.terminus1_fr, terminus1_fr: official.terminus1_fr, terminus1_ar: official.terminus1_ar,
    terminus2: official.terminus2_fr, terminus2_fr: official.terminus2_fr, terminus2_ar: official.terminus2_ar,
    stops: null, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "23",
    source: "etus-annaba", source_refs: ["etus-annaba"],
    source_url: officialAnnaba.evidence.announcement_url,
    shape_id: null, osm_relation_ids: [],
  });
}

// ETUS Tlemcen: the ten Lines of its 2026 service program. Directory-only: the
// wilaya 13 OSM routes are a private corridor pair and university shuttles.
for (const official of officialTlemcen.lines) {
  lines.push({
    id: lineId("etus-tlemcen", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-tlemcen", operator: "ETUS Tlemcen", network: "Tlemcen",
    line: official.ref,
    terminus1: official.terminus1_fr, terminus1_fr: official.terminus1_fr, terminus1_ar: official.terminus1_ar,
    terminus2: official.terminus2_fr, terminus2_fr: official.terminus2_fr, terminus2_ar: official.terminus2_ar,
    stops: null, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "13",
    source: "etus-tlemcen", source_refs: ["etus-tlemcen"],
    source_url: officialTlemcen.evidence.announcement_url,
    shape_id: null, osm_relation_ids: [],
  });
}

// ETO Oran: the one route ETO numbers among the six it published as drawings.
// Directory-only; the five destination-named services live in the evidence.
for (const official of officialOran.lines) {
  lines.push({
    id: lineId("etus-oran", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-oran", operator: "ETO", network: "Oran",
    line: official.ref,
    terminus1: official.terminus1_fr, terminus1_fr: official.terminus1_fr, terminus1_ar: official.terminus1_ar,
    terminus2: official.terminus2_fr, terminus2_fr: official.terminus2_fr, terminus2_ar: official.terminus2_ar,
    stops: null, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "31",
    source: "eto-oran", source_refs: ["eto-oran"],
    source_url: officialOran.evidence.announcement_url,
    shape_id: null, osm_relation_ids: [],
  });
}

// ETUS Oum El Bouaghi: five numbered Lines from supplied Operator diagrams.
// Directory-only: the diagrams' basemap drawings are validation evidence, not
// reusable geometry. Major-Station lists and distances stay in the Source
// capture until the public schema can represent them without inventing stops.
for (const official of officialOeb.lines) {
  const [terminus1Fr, terminus2Fr] = oebTerminiFr[official.ref];
  lines.push({
    id: lineId("etus-oeb", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-oeb", operator: "ETUS Oum El Bouaghi", network: "Oum El Bouaghi",
    line: official.ref,
    terminus1: terminus1Fr, terminus1_fr: terminus1Fr, terminus1_ar: official.terminus1_ar,
    terminus2: terminus2Fr, terminus2_fr: terminus2Fr, terminus2_ar: official.terminus2_ar,
    stops: null, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "04",
    source: "etus-oeb", source_refs: ["etus-oeb"],
    source_url: officialOeb.evidence.line_source_url,
    shape_id: null, osm_relation_ids: [],
  });
}

// ETUS-C Constantine: twenty-five numbered Lines transcribed from two
// Operator graphics supplied by the project owner. Directory-only: the
// schematic is evidence and does not provide reusable stop/shape geometry.
for (const official of officialEtusc.lines) {
  const [terminus1Fr, terminus2Fr] = etuscTerminiFr[official.ref] ?? [official.terminus1_ar, official.terminus2_ar];
  lines.push({
    id: lineId("etus-c-constantine", official.ref), name: `Ligne ${official.ref}`,
    operator_id: "etus-c-constantine", operator: "ETUS-C Constantine", network: "Constantine",
    line: official.ref, route_color: official.route_color,
    terminus1: terminus1Fr, terminus1_fr: terminus1Fr, terminus1_ar: official.terminus1_ar,
    terminus2: terminus2Fr, terminus2_fr: terminus2Fr, terminus2_ar: official.terminus2_ar,
    stops: null, major_stops: null, service_hours: [], communes_served: [], stations_served: [], wilaya_code: "25",
    source: "etus-c-constantine", source_refs: ["etus-c-constantine"], source_url: null,
    shape_id: null, osm_relation_ids: [],
  });
}

// ETUS Skikda: the six numbered Lines of the Operator's own website, every one
// starting at ساحة الشهداء. Directory-only: the page publishes ordered stop
// names but no coordinates, so `stops` carries the published sequence length
// while the names themselves stay in the Source capture. Its 06:00 to 19:00
// window is network-wide, not a per-Line first and last departure, so no Line
// claims service hours.
for (const official of officialSkikda.lines) {
  lines.push({
    id: lineId("etus-skikda", official.ref),
    name: `Ligne ${official.ref}`, name_fr: `Ligne ${official.ref}`, name_ar: `الخط رقم ${official.ref}`,
    operator_id: "etus-skikda", operator: "ETUS Skikda", network: "Skikda",
    line: official.ref,
    terminus1: skikdaTerminus1Fr, terminus1_fr: skikdaTerminus1Fr, terminus1_ar: official.terminus1_ar,
    terminus2: official.terminus2_ar, terminus2_ar: official.terminus2_ar,
    stops: official.stop_count, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "21",
    source: "etus-skikda", source_refs: ["etus-skikda"],
    source_url: officialSkikda.evidence.line_source_url,
    shape_id: null, osm_relation_ids: [],
  });
}

// ETUL Laghouat: repeated public route refs from two dated operating programs.
// The tables' 01-06 values are duty assignments, not Lines, and their vehicle
// and timetable fields are date-specific. No stable endpoint pair or reusable
// geometry is asserted from the artwork.
for (const official of officialLaghouat.lines) {
  const routeNameFr = laghouatRouteNamesFr[official.ref];
  lines.push({
    id: lineId("etusl-laghouat", official.ref),
    name: `Ligne ${official.ref}: ${routeNameFr}`,
    name_fr: `Ligne ${official.ref}: ${routeNameFr}`,
    name_ar: `الخط رقم ${official.ref}: ${official.route_name_ar}`,
    operator_id: "etusl-laghouat", operator: "ETUL Laghouat", network: "Laghouat",
    line: official.ref,
    terminus1: null, terminus2: null,
    stops: null, major_stops: null, service_hours: [],
    communes_served: [], stations_served: [], wilaya_code: "03",
    source: "etul-laghouat", source_refs: ["etul-laghouat"],
    source_url: officialLaghouat.evidence.line_source_url,
    shape_id: null, osm_relation_ids: [],
  });
}

for (const official of officialEtusto) {
  const shape = shapeSourceByKey.get(`etusto|${official.ref}`);
  lines.push({
    id: lineId("etusto", official.ref), name: shape?.name ?? `Ligne ${official.ref}`,
    operator_id: "etusto", operator: "ETUSTO", network: "Tizi Ouzou",
    line: official.ref, terminus1: official.terminus1, terminus2: official.terminus2, stops: null,
    communes_served: [], stations_served: [], wilaya_code: "15",
    source: "etusto", source_refs: shape ? ["etusto", "osm"] : ["etusto"],
    source_url: "http://etusto.dz/espv.html",
    shape_id: shape ? shapeId("etusto", official.ref) : null,
    osm_relation_ids: shape?.relation_ids ?? [],
  });
}

for (const shape of osm.line_shapes.filter((item) => !["etusa", "etusto", "etus-setif", "etuad"].includes(item.operator_id))) {
  const labels = operatorLabels[shape.operator_id];
  const official = officialLineByKey.get(`${shape.operator_id}|${shape.ref}`);
  lines.push({
    id: lineId(shape.operator_id, shape.ref), name: shape.name,
    operator_id: shape.operator_id, operator: labels.operator, network: labels.network,
    line: shape.ref, terminus1: official?.terminus1 ?? null, terminus2: official?.terminus2 ?? null, stops: null,
    communes_served: [], stations_served: [], wilaya_code: shape.wilaya_code,
    source: official?.source ?? "osm", source_refs: official ? [official.source, "osm"] : ["osm"],
    source_url: official?.source_url ?? `https://www.openstreetmap.org/relation/${shape.relation_ids[0]}`,
    shape_id: shapeId(shape.operator_id, shape.ref), osm_relation_ids: shape.relation_ids,
  });
}

// Last confirmed (CONTEXT.md, Owner 2026-11-19): the date of the Line's official
// Operator source, which is the document's own full date when it carries one
// (Setif's announcement, Laghouat's newest program) and otherwise the day it was
// read or supplied. A month- or season-only date ("Eid 2026") does not count.
// Wikipedia and OpenStreetMap are not official, so their Lines ship null and an
// OSM refresh never sets or moves the date.
const documentDate = (capture) => capture.evidence.announcement_date
  ?? capture.evidence.programs?.map((program) => program.document_date).sort().at(-1)
  ?? capture.evidence.supplied_at.slice(0, 10);
// One shape per Source: Line ref -> date. A per-Line receipt gives each ref its
// own read date; a dated document gives every ref the same date.
const readDateByRef = (records, receipt) => {
  const byRef = new Map(records.map((record) => [record.ref, record[receipt].retrieved_at.slice(0, 10)]));
  return (ref) => byRef.get(ref) ?? null;
};
const sameDate = (capture) => {
  const date = documentDate(capture);
  return () => date;
};
const officialDate = {
  "etus-tiaret": readDateByRef(officialTiaret, "source_receipt"),
  etusto: readDateByRef(officialEtusto, "source_receipt"),
  "etus-bejaia": readDateByRef(officialBejaia, "page_receipt"),
  "etus-msila": readDateByRef(officialMsila, "page_receipt"),
  "etus-sidi-bel-abbes": sameDate(officialSidiBelAbbes),
  "etus-setif": sameDate(officialSetif),
  "etus-ain-defla": sameDate(officialAinDefla),
  "etus-annaba": sameDate(officialAnnaba),
  "etus-tlemcen": sameDate(officialTlemcen),
  "eto-oran": sameDate(officialOran),
  "etus-oeb": sameDate(officialOeb),
  "etus-c-constantine": sameDate(officialEtusc),
  "etus-skikda": sameDate(officialSkikda),
  "etul-laghouat": sameDate(officialLaghouat),
};
// The metadata's evidence_type is the one list of official Sources.
const officialSources = new Set(MIGRATIONS.buses.meta.sources
  .filter((source) => source.evidence_type === "official").map((source) => source.key));
for (const line of lines) {
  line.last_confirmed = officialDate[line.source]?.(line.line) ?? null;
  if ((line.last_confirmed === null) === officialSources.has(line.source)) {
    throw new Error(`buses: ${line.id} (source ${line.source}) has no official date rule`);
  }
}

const stationSourceById = new Map(osm.stations.map((station) => [station.id, station]));
const directions = [];
const memberships = [];
const linesByStation = new Map();
const operatorsByStation = new Map();

for (const shape of osm.line_shapes) {
  const currentLineId = lineId(shape.operator_id, shape.ref);
  const currentLine = lines.find((line) => line.id === currentLineId);
  for (const relation of shape.relations) {
    const directionId = `osm-relation-${relation.id}`;
    // A relation new to this build has no verdict yet: it ships unvalidated, and
    // the validator and buses-qa-shipped test fail until run-qa.mjs is re-run.
    const sequenceStatus = qaVerdict.get(directionId) ?? "osm_member_order_unvalidated";
    if (!qaVerdict.has(directionId)) console.warn(`buses: no QA verdict for ${directionId}; re-run research/buses/qa/run-qa.mjs`);
    directions.push({
      id: directionId, line_id: currentLineId, shape_id: shapeId(shape.operator_id, shape.ref),
      osm_relation_id: relation.id,
      from: relation.tags?.from ?? null,
      to: relation.tags?.to ?? null,
      via: relation.tags?.via ?? null,
      public_transport_version: relation.tags?.["public_transport:version"] === "2" ? 2 : null,
      sequence_status: sequenceStatus,
      source: shape.operator_id === "etus-setif" ? "etus-setif+osm" : shape.operator_id === "etuad" ? "etus-ain-defla+osm" : "osm",
      source_refs: shape.operator_id === "etus-setif" ? ["etus-setif", "osm"] : shape.operator_id === "etuad" ? ["etus-ain-defla", "osm"] : ["osm"],
    });
    let sourceSequence = 0;
    relation.members.forEach((member, osmMemberIndex) => {
      const sourceStationId = `${member.type}/${member.ref}`;
      if (!stationSourceById.has(sourceStationId)) return;
      sourceSequence += 1;
      const stationId = `osm-${member.type}-${member.ref}`;
      memberships.push({
        id: `${directionId}-member-${osmMemberIndex}`, direction_id: directionId,
        line_id: currentLineId, station_id: stationId, osm_relation_id: relation.id,
        osm_member_index: osmMemberIndex, source_sequence: sourceSequence,
        role: member.role || null, sequence_status: sequenceStatus, source: "osm",
      });
      if (!linesByStation.has(stationId)) linesByStation.set(stationId, new Set());
      if (!operatorsByStation.has(stationId)) operatorsByStation.set(stationId, new Set());
      linesByStation.get(stationId).add(currentLineId);
      operatorsByStation.get(stationId).add(shape.operator_id);
    });
  }
}

// OSM nodes whose own position the capture's six-decimal rounding turned into a
// short number (36.7599996 -> 36.76), which the decimals test below reads as a
// rounded placeholder. Each value is the node's stored position, read from the
// OpenStreetMap API (api.openstreetmap.org/api/0.6/node/<id>) at the version
// named, so the record keeps its own node and gains no other source. A key whose
// capture point no longer rounds from it means the node moved: re-read it.
const NODE_FULL_POSITION = {
  5380774823: { lat: 36.7599996, lng: 3.0569475, version: 5, read_at: "2026-10-29" }, // 1er Mai
  5387204314: { lat: 36.7329998, lng: 3.1047857, version: 2, read_at: "2026-10-29" }, // PARNET
  5400974163: { lat: 36.789114, lng: 3.0559999, version: 5, read_at: "2026-10-29" }, // Oukba
  9031893754: { lat: 35.3613829, lng: 1.3119995, version: 7, read_at: "2026-10-29" }, // Tiaret, unnamed stop
};
const fullPositionHit = new Set();
const fullPosition = (station) => {
  const fix = station.osm_type === "node" ? NODE_FULL_POSITION[station.osm_id] : undefined;
  if (!fix) return station;
  const round6 = (value) => Math.round(value * 1e6) / 1e6;
  if (round6(fix.lat) !== station.lat || round6(fix.lng) !== station.lng) {
    throw new Error(`buses: NODE_FULL_POSITION ${station.osm_id} no longer matches the capture; re-read the node`);
  }
  fullPositionHit.add(String(station.osm_id));
  return { ...station, lat: fix.lat, lng: fix.lng };
};

const stations = osm.stations.map((source) => {
  const station = fullPosition(source);
  const id = `osm-${station.osm_type}-${station.osm_id}`;
  const derivedWilaya = station.wilaya_code == null;
  const operatorIds = [...(operatorsByStation.get(id) ?? [])].sort();
  if (derivedWilaya && (operatorIds.length !== 1 || operatorIds[0] !== "etusa")) {
    throw new Error(`Cannot derive Wilaya 16 from ETUSA scope for ${id}`);
  }
  return {
    id, name: station.name, name_fr: station.name_fr, name_ar: station.name_ar,
    wilaya_code: derivedWilaya ? "16" : station.wilaya_code,
    commune_code: null, commune: null, lat: station.lat, lng: station.lng,
    // A stop mapped as a way (a platform or shelter footprint) has no node
    // position: Overpass hands back the way's centre. That is a derived point,
    // so it is approximate however many decimals it carries, and it must not
    // claim the osm_node method.
    geo_precision: station.osm_type === "way"
      ? "approximate"
      : Math.min(coordinateDecimals(station.lat), coordinateDecimals(station.lng)) >= 4 ? "exact" : "approximate",
    geo_method: station.osm_type === "way" ? "osm_way_center" : "osm_node", source: "osm",
    osm_type: station.osm_type, osm_id: station.osm_id,
    refs: { osm: `${station.osm_type}/${station.osm_id}` }, operator_ids: operatorIds,
    line_ids: [...(linesByStation.get(id) ?? [])].sort(),
    wilaya_method: derivedWilaya ? "operator_scope" : "point_in_wilaya",
    roles: station.roles, highway: station.highway, public_transport: station.public_transport,
  };
});
const fullPositionMissed = Object.keys(NODE_FULL_POSITION).filter((key) => !fullPositionHit.has(key));
if (fullPositionMissed.length) throw new Error(`buses: NODE_FULL_POSITION ${fullPositionMissed.join(", ")} matched no captured node`);

// CASING. Line and Station names are cased by writePackageV2 (#536, #546). Shapes
// are written outside it, so each is cased here as it copies its Line's name; ids
// are built from refs and OSM ids, never a name. Acronyms in LATIN_CASE_KEEP (ETUSA,
// ETUS, ETO ...), line codes ("AD-1") and every Arabic value stay as published.
// LANGUAGES. For the same reason the buses translation table is applied here: a
// Latin name or terminus gets its checked Arabic entry, a published Arabic value is
// marked publisher (#609). Shapes carry no commune, so no commune table is needed.

const busTranslations = translationTable("buses");
const shapes = osm.line_shapes.map((shape) => {
  const labels = operatorLabels[shape.operator_id];
  const line = lines.find((item) => item.id === lineId(shape.operator_id, shape.ref));
  const cased = caseRecord({
    id: shapeId(shape.operator_id, shape.ref), line_id: line.id,
    operator_id: shape.operator_id, operator: labels.operator, network: labels.network,
    line: shape.ref, name: line.name ?? shape.name ?? null, wilaya_code: shape.wilaya_code,
    terminus1: line.terminus1, terminus1_fr: line.terminus1_fr, terminus1_ar: line.terminus1_ar,
    terminus2: line.terminus2, terminus2_fr: line.terminus2_fr, terminus2_ar: line.terminus2_ar,
    last_confirmed: line.last_confirmed, source: "osm",
    osm_relation_ids: shape.relation_ids, geometry: shape.geometry,
  }, "buses");
  return languageFields(cased, null, busTranslations, "shapes.json");
});

const counts = { lines: lines.length, shapes: shapes.length, directions: directions.length, stations: stations.length, memberships: memberships.length };
if (JSON.stringify(counts) !== JSON.stringify({ lines: 184, shapes: 76, directions: 128, stations: 1599, memberships: 2682 })) {
  throw new Error(`Bus release count drift: ${JSON.stringify(counts)}`);
}
if (stations.filter((station) => station.wilaya_method === "operator_scope").length !== 12) {
  throw new Error("Expected exactly 12 ETUSA Station Wilaya derivations");
}

const cfg = MIGRATIONS.buses;
const { metadata } = writePackageV2({
  pkg: "buses", dir: DATA,
  files: [
    { file: "lines.json", geojson: false, rows: lines.map(cfg.map),
      sortRows: (a, b) => Number(a.wilaya_code) - Number(b.wilaya_code)
        || String(a.name_fr ?? a.id).localeCompare(String(b.name_fr ?? b.id), "fr", { numeric: true }) },
    { file: "stations.json", rows: stations },
  ],
  meta: cfg.meta, updated: "2026-11-19", retrieved: "2026-11-19",
  stats: { shapes: shapes.length, directions: directions.length, stations: stations.length, station_memberships: memberships.length },
});
write(join(DATA, "metadata.json"), {
  ...metadata,
  shapes: shapes.length,
  directions: directions.length,
  stations: stations.length,
  station_memberships: memberships.length,
});

mkdirSync(join(DATA, "geojson"), { recursive: true });
const operatorRows = osm.operators.map((operator) => ({
  id: operator.id, name: operatorLabels[operator.id].operator,
  name_fr: operator.name_fr, name_ar: operator.name_ar,
  wilaya_codes: operator.wilaya_codes, scope: operator.scope,
  line_count: lines.filter((line) => line.operator_id === operator.id).length,
  shape_count: shapes.filter((shape) => shape.operator_id === operator.id).length,
  source_refs: operator.id === "etusa" ? ["wikipedia", "osm"]
    : operator.id === "etus-tiaret" ? ["etus-tiaret", "osm"]
      : operator.id === "etusto" ? ["etusto", "osm"]
        : operator.id === "etus-setif" ? ["etus-setif", "osm"]
          : operator.id === "etuad" ? ["etus-ain-defla", "osm"] : ["osm"],
}));
operatorRows.push({
  id: "etus-annaba", name: "ETUS Annaba",
  name_fr: "Entreprise de transport urbain et suburbain d'Annaba", name_ar: "المؤسسة العمومية للنقل الحضري وشبه الحضري عنابة",
  wilaya_codes: ["23"], scope: "urban_suburban",
  line_count: officialAnnaba.lines.length, shape_count: 0, source_refs: ["etus-annaba"],
});
operatorRows.push({
  id: "etus-tlemcen", name: "ETUS Tlemcen",
  name_fr: "Entreprise de transport urbain et suburbain de Tlemcen", name_ar: "المؤسسة العمومية للنقل الحضري وشبه الحضري تلمسان",
  wilaya_codes: ["13"], scope: "urban_suburban",
  line_count: officialTlemcen.lines.length, shape_count: 0, source_refs: ["etus-tlemcen"],
});
operatorRows.push({
  id: "etus-oran", name: "ETO",
  name_fr: "Entreprise de transport d'Oran", name_ar: null,
  wilaya_codes: ["31"], scope: "urban_suburban",
  line_count: officialOran.lines.length, shape_count: 0, source_refs: ["eto-oran"],
});
operatorRows.push({
  id: "etus-bejaia", name: "ETUS Béjaïa",
  name_fr: "Entreprise de Transport Urbain et Suburbain de Béjaïa", name_ar: null,
  wilaya_codes: ["06"], scope: "urban_suburban",
  line_count: officialBejaia.length, shape_count: 0, source_refs: ["etus-bejaia"],
});
operatorRows.push({
  id: "etus-msila", name: "ETUS M'Sila",
  name_fr: "Entreprise de Transport Urbain et Suburbain de M'Sila", name_ar: "المؤسسة العمومية للنقل الحضري وشبه الحضري بالمسيلة",
  wilaya_codes: ["28"], scope: "urban_suburban",
  line_count: officialMsila.length, shape_count: 0, source_refs: ["etus-msila"],
});
operatorRows.push({
  id: "etus-sidi-bel-abbes", name: "ETUS Sidi Bel Abbès",
  name_fr: "Entreprise de Transport Urbain et Suburbain de Sidi Bel Abbès",
  name_ar: "المؤسسة العمومية للنقل الحضري وشبه الحضري سيدي بلعباس",
  wilaya_codes: ["22"], scope: "urban_suburban",
  line_count: officialSidiBelAbbes.lines.length, shape_count: 0,
  source_refs: ["etus-sidi-bel-abbes"],
});
operatorRows.push({
  id: "etus-oeb", name: "ETUS Oum El Bouaghi",
  name_fr: "Entreprise publique de transport urbain et suburbain d'Oum El Bouaghi",
  name_ar: officialOeb.evidence.operator_name_ar,
  wilaya_codes: ["04"], scope: "urban_suburban",
  line_count: officialOeb.lines.length, shape_count: 0, source_refs: ["etus-oeb"],
});
operatorRows.push({
  id: "etus-c-constantine", name: "ETUS-C Constantine",
  name_fr: "Entreprise publique de transport urbain et suburbain de Constantine",
  name_ar: officialEtusc.evidence.operator_name_ar,
  wilaya_codes: ["25"], scope: "urban_suburban", line_count: officialEtusc.lines.length, shape_count: 0,
  source_refs: ["etus-c-constantine"],
});
operatorRows.push({
  id: "etus-skikda", name: "ETUS Skikda",
  name_fr: "Entreprise publique de transport urbain et suburbain de Skikda",
  name_ar: officialSkikda.evidence.operator_name_ar,
  wilaya_codes: ["21"], scope: "urban_suburban", line_count: officialSkikda.lines.length, shape_count: 0,
  source_refs: ["etus-skikda"],
});
operatorRows.push({
  id: "etusl-laghouat", name: "ETUL Laghouat",
  name_fr: "Entreprise publique de transport urbain et suburbain de Laghouat",
  name_ar: officialLaghouat.evidence.operator_name_ar,
  wilaya_codes: ["03"], scope: "urban_suburban",
  line_count: officialLaghouat.lines.length, shape_count: 0, source_refs: ["etul-laghouat"],
});
// Where a reader can confirm a Line with the Operator itself. Only pages whose
// title was verified in review; a missing page is null, never guessed.
const operatorContacts = {
  etusa: { website_url: "https://www.etusa.dz/", facebook_url: null },
  "etus-tiaret": { website_url: "https://www.etus-tiaret.dz/", facebook_url: null },
  etusto: { website_url: "http://etusto.dz/", facebook_url: "https://www.facebook.com/etusto15" },
  "etus-setif": { website_url: null, facebook_url: "https://www.facebook.com/111330534776381/" },
  "etus-mostaganem": { website_url: null, facebook_url: "https://www.facebook.com/100048728689041/" },
  "etus-bejaia": { website_url: "https://etusbejaia.dz/", facebook_url: "https://www.facebook.com/etusbejaia.bejaia.5" },
  "etus-msila": { website_url: "https://etus-msila.dz/", facebook_url: null },
  "etus-sidi-bel-abbes": { website_url: "https://etus22.dz/", facebook_url: "https://www.facebook.com/etus22" },
  etuad: { website_url: null, facebook_url: "https://www.facebook.com/ETUS44/" },
  "etus-annaba": { website_url: null, facebook_url: "https://www.facebook.com/100063517660926/" },
  "etus-tlemcen": { website_url: "https://www.etus-tlemcen.dz/", facebook_url: "https://www.facebook.com/etustlemcen13/" },
  "etus-oran": { website_url: null, facebook_url: "https://www.facebook.com/p/ETO-100093054514209/" },
  "etus-oeb": { website_url: null, facebook_url: null },
  "etus-c-constantine": { website_url: null, facebook_url: null },
  "etus-skikda": { website_url: "https://etus-skikda.dz/", facebook_url: "https://www.facebook.com/RussicadaBus" },
  "etusl-laghouat": { website_url: null, facebook_url: "https://www.facebook.com/ETUSL/" },
};
for (const row of operatorRows) Object.assign(row, operatorContacts[row.id] ?? { website_url: null, facebook_url: null });
// The buses translation table reaches operators.json here too, as it does shapes.json:
// a published Arabic name is marked publisher, a missing one gets the checked entry
// for the Operator's French name (the table's operator_name field, #610).
const operatorsOut = operatorRows
  .map((row) => languageFields(row, null, busTranslations, "operators.json"))
  .sort((a, b) => a.id.localeCompare(b.id));
write(join(DATA, "operators.json"), operatorsOut);
write(join(DATA, "directions.json"), directions.sort((a, b) => a.osm_relation_id - b.osm_relation_id));
write(join(DATA, "station-memberships.json"), memberships.sort((a, b) => a.osm_relation_id - b.osm_relation_id || a.osm_member_index - b.osm_member_index));
write(join(DATA, "shapes.json"), shapes);
write(join(DATA, "geojson", "shapes.geojson"), {
  type: "FeatureCollection",
  features: shapes.map(({ geometry, ...properties }) => ({ type: "Feature", id: properties.id, geometry, properties })),
});

// Report the counts actually written; a hardcoded summary here silently kept
// printing the previous release's numbers through a real change.
const n = (value) => value.toLocaleString("en-US");
console.log(
  `buses: ${n(counts.lines)} lines, ${n(counts.shapes)} shapes, ${n(counts.directions)} directions, ` +
    `${n(counts.stations)} stations, ${n(counts.memberships)} ordered memberships → v3`,
);
