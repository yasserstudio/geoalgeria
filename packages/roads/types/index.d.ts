// Type definitions for @geoalgeria/roads (schema v2).
// Algeria's 8 numbered Motorways: the numbering, names and lengths of the
// Arrêté of 29 March 2022 (JORADP n° 36), with OpenStreetMap (ODbL) geometry
// cut to each classified section.

/** A-number fixed by the Arrêté of 29 March 2022. */
export type MotorwayRef = "A1" | "A2" | "A3" | "A20" | "A60" | "A62" | "A100" | "A102";

/** Where a translated field comes from (ADR 0007). The Arrêté is French only,
 *  so every Arabic and English value here is "translation" (ours). */
export type LabelSource = "publisher" | "derived" | "translation" | (string & {});

/** One citation on a Motorway. The Arrêté comes first, OpenStreetMap last. */
export interface MotorwaySource {
  key: string;
  title: string;
  /** Null where the text has no stable public URL (Décret exécutif 20-390). */
  url: string | null;
}

/** GeoJSON MultiLineString, `[lng, lat]` in WGS84, one line per OSM way. */
export interface MultiLineString {
  type: "MultiLineString";
  coordinates: [number, number][][];
}

/** A numbered Motorway (autoroute, الطريق السيار) as one line record. */
export interface Motorway {
  /** Stable id: the A-number in lower case ("a2"). */
  id: string;
  /** A-number, upper case ("A2"). */
  ref: MotorwayRef;
  /** Name as the Arrêté writes it (French). */
  name: string;
  /** Arabic name: ours, translated from the Arrêté. */
  name_ar: string;
  name_ar_source: LabelSource;
  /** English name: ours, translated from the Arrêté. */
  name_en: string;
  name_en_source: LabelSource;
  /** Where the classified section starts, as the Arrêté writes it (French). */
  start: string;
  start_ar: string;
  start_ar_source: LabelSource;
  start_en: string;
  start_en_source: LabelSource;
  /** Where the classified section ends, as the Arrêté writes it (French). */
  end: string;
  end_ar: string;
  end_ar_source: LabelSource;
  end_en: string;
  end_en_source: LabelSource;
  /** Length in km as the Arrêté gives it. */
  length_km: number;
  /** Length in km of the shipped geometry (haversine; a one-way pair counts once). */
  measured_km: number;
  /** Current wilaya codes ("01".."69") the geometry crosses, or that the Arrêté names, sorted. */
  wilaya_codes: string[];
  /** OpenStreetMap way ids that make up the geometry. */
  osm_ways: number[];
  /** Other refs OSM tags on these ways (e.g. a shared "A1;A2"); empty when none. */
  osm_ref_mismatch: string[];
  sources: MotorwaySource[];
  geometry: MultiLineString;
}

/**
 * A National road (route nationale, الطريق الوطني) as one line record: every OSM
 * way that carries its number, simplified to 50 m. Shipped when its number is
 * confirmed or created by a décret (scripts/national-roads-2026.json).
 */
export interface NationalRoad {
  /** Stable id: "rn-" and the number in lower case ("rn-5a"). */
  id: string;
  /** Road number as signed ("RN 5A"). */
  ref: string;
  /** The number alone, upper case, no leading zero ("5A"). */
  number: string;
  /** French name ("Route nationale 5A"). */
  name: string;
  /** Arabic name, ours ("الطريق الوطني رقم 5 أ"). */
  name_ar: string;
  name_ar_source: LabelSource;
  /** English name, ours ("National Road 5A"). */
  name_en: string;
  name_en_source: LabelSource;
  /** Length in km of the OSM ways, before simplification (a one-way pair counts once). */
  measured_km: number;
  /** Current wilaya codes ("01".."69") the road crosses, sorted. */
  wilaya_codes: string[];
  /** Key of the décret that created the number, or null for the older network. */
  classified_by: string | null;
  /** OpenStreetMap way ids that make up the geometry. */
  osm_ways: number[];
  sources: MotorwaySource[];
  geometry: MultiLineString;
}

/** One finished stretch of a Road under construction. */
export interface FinishedSection {
  km: number;
  /** ISO date it opened, or the date of the report when the opening date is not published. */
  as_of: string;
  /** Key of the citation in the record's `sources`. */
  source: string;
}

/**
 * A Road under construction (route en travaux, طريق قيد الإنجاز): a motorway-class
 * road OpenStreetMap draws as under construction and an official source confirms.
 * Never counted with the Motorways or National roads. Do not add its `length_km` to
 * theirs: Béjaïa's 100 km include the 52 km of Motorway A20.
 */
export interface RoadWork {
  /** Stable id ("djen-djen-el-eulma"). */
  id: string;
  /** French name. */
  name: string;
  name_ar: string;
  name_ar_source: LabelSource;
  name_en: string;
  name_en_source: LabelSource;
  /** Length in km of the whole road, finished stretches included, as the official source gives it. */
  length_km: number;
  /** Finished stretches; they do not overlap. Empty when none is known. */
  finished_sections: FinishedSection[];
  /** Official progress of the works in percent, or null when none is published. */
  progress_pct: number | null;
  /** ISO date of `progress_pct`; null when it is null. */
  progress_date: string | null;
  /** What the latest dated source says, never a forecast. */
  works_status: "in_progress" | "stopped";
  works_status_date: string;
  /** Length in km of the shipped line: the part OSM draws as under construction (a one-way pair counts once). */
  drawn_km: number;
  /** Current wilaya codes ("01".."69") the drawn line crosses, sorted. */
  wilaya_codes: string[];
  /** OpenStreetMap way ids that make up the geometry. */
  osm_ways: number[];
  sources: MotorwaySource[];
  geometry: MultiLineString;
}

/** One provenance entry in `metadata.sources[]`. */
export interface SourceRef {
  key: string;
  name: string;
  url?: string;
  license: string;
  retrieved?: string;
  evidence_type?: "official" | "crowdsourced" | "derived";
}

/** Dataset metadata (data/metadata.json). */
export interface Metadata {
  package: "@geoalgeria/roads";
  schema_version: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
  record_count: number;
  /** Motorways with geometry: all of them. */
  geocoded_count: number;
  geocoded_pct: number;
  /** Lines, not points: both counts are 0. */
  precision: { exact: number; approximate: number };
  estimated_universe: number | null;
  coverage_pct: number | null;
  coverage_note: string;
  wilayas_covered: number;
  /** `[minLng, minLat, maxLng, maxLat]`. */
  bbox: [number, number, number, number];
  sources: SourceRef[];
  license: string;
  /** ISO date (YYYY-MM-DD) the dataset was regenerated. */
  updated: string;
  /** Number of Motorways. */
  motorways: number;
  /** Timestamp of the OpenStreetMap data the geometry was cut from. */
  osm_base: string;
  /** Number of National roads. */
  national_roads: number;
  /** Timestamp of the OpenStreetMap data the National roads come from. */
  national_roads_osm_base: string;
  /** ISO date (YYYY-MM-DD) the National roads were captured. */
  national_roads_retrieved: string;
  /** Number of Roads under construction. */
  road_works: number;
  /** Timestamp of the OpenStreetMap data the Roads under construction come from. */
  road_works_osm_base: string;
  /** ISO date (YYYY-MM-DD) their facts were last checked. */
  road_works_retrieved: string;
}

/** All 8 Motorways, with geometry. */
export function motorways(): Motorway[];
/** One Motorway by A-number, any case ("a2" or "A2"), or null. */
export function motorwayByRef(ref: MotorwayRef | string): Motorway | null;
/** Every National road shipped, with simplified geometry. */
export function nationalRoads(): NationalRoad[];
/** One National road by number, any form ("RN 5A", "rn5a", "5A"), or null. */
export function nationalRoadByRef(ref: string): NationalRoad | null;
/** Every Road under construction, with its dated facts. */
export function roadWorks(): RoadWork[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  motorways: typeof motorways;
  motorwayByRef: typeof motorwayByRef;
  nationalRoads: typeof nationalRoads;
  nationalRoadByRef: typeof nationalRoadByRef;
  roadWorks: typeof roadWorks;
  metadata: typeof metadata;
};
export default _default;
