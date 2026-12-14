// Type definitions for @geoalgeria/sports (schema v2).
// Sports facilities of Algeria (stadiums, gyms, fields, pools) from the
// Ministry of Youth and Sports SIG. Records follow the canonical GeoRecord
// contract (zero-padded string wilaya_code, geo_precision/geo_method/source)
// plus the fields below.

/** Facility type code, as published by the Ministry of Youth and Sports SIG. */
export type TypeCode =
  | "AJF" | "AJL" | "BL" | "BN" | "BNA" | "CDT" | "CE" | "CFR" | "CRP"
  | "CT" | "CXS" | "EJT" | "EPS" | "GS" | "P25" | "P50" | "PA" | "PCA" | "PP"
  | "SA" | "SF" | "SOMS" | "SS" | "STOMS" | "TF" | "TR" | "TSP" | "UHR";

/** Upstream links: the ids that join a facility to the source it came from. */
export interface FacilityRefs {
  /** The Ministry of Youth and Sports SIG's own per-record UUID
   *  (`properties.id` of the `infrastructures_sportives` layer). Stable across
   *  pulls and across the ministry's edits, and the key `id` is carried on. */
  mjs: string;
}

/** Coordinate provenance, coarse-grained. Detail lives in `geo_method`.
 *  `null` means there is no coordinate at all: not observed in this dataset
 *  (every facility is geocoded), but part of the shared contract vocabulary. */
export type GeoPrecision = "exact" | "approximate" | null;

/** How the coordinate was obtained. Always `"sig_mjs"`: every point comes
 *  from the Ministry of Youth and Sports SIG. */
export type GeoMethod = "sig_mjs";

/** A sports facility. */
export interface Facility {
  /** Stable id, zero-padded 5-digit string (e.g. "00001"). Unique within this file,
   *  carried from release to release on `refs.mjs`, never reused: an id that
   *  left the package is listed in `data/retired-ids.json`. */
  id: string;
  /** Facility name, or null when unnamed in the source. */
  name: string | null;
  /** Name in French: ours, translated from the Arabic-only `name` (#611).
   *  Present only on records that carry such a translation. */
  name_fr?: string;
  /** Where `name_fr` comes from (ADR 0007): "translation" here (ours, from
   *  translations/<package>.json, #611). Present with a translated `name_fr`. */
  name_fr_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Name in English: ours, translated from the Arabic-only name (#611).
   *  Present only on records that carry such a translation. */
  name_en?: string;
  /** Where `name_en` comes from (ADR 0007): "translation" (ours, #611). */
  name_en_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Wilaya code, zero-padded 2-digit string ("01".."69"). */
  wilaya_code: string;
  /** Ministry wilaya code when it differs from the reconciled current wilaya. */
  source_wilaya_code?: string;
  /** Commune (ONS) code of the one commune the SIG's commune name names in its
   *  wilaya, where the point does not contradict it; otherwise null. */
  commune_code: string | null;
  /** Commune name, as published by the SIG (not necessarily canonical casing). */
  commune: string;
  /** Commune name (Arabic): the source's own when it publishes one, otherwise
   *  our Communes' name for `commune_code`. Present whenever `commune_code` is. */
  commune_ar?: string;
  /** Where `commune_ar` comes from (ADR 0007): "publisher" (the source's own),
   *  "derived" (our Communes), "translation" (ours) or a key of `metadata.sources`. */
  commune_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Latitude: every facility in this dataset is geocoded. */
  lat: number;
  /** Longitude: every facility in this dataset is geocoded. */
  lng: number;
  /** `"exact"`, or `"approximate"` where the SIG coordinate is rounded too coarse,
   *  or is shared with another facility, to be a per-facility point. */
  geo_precision: "exact" | "approximate";
  /** Always `"sig_mjs"`. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: always "mjs". */
  source: "mjs";
  /** Upstream links; every facility carries its SIG UUID. */
  refs: FacilityRefs;
  /** Facility type code. */
  type: TypeCode;
  /** French label for the type. */
  type_label_fr: string;
  /** Arabic type label: ours from the reviewed translation table
   *  (translations/), unless the source publishes one. */
  type_label_ar: string;
  /** Where `type_label_ar` comes from (ADR 0007): "translation" (our table),
   *  "publisher" or a key of `metadata.sources`. */
  type_label_ar_source: "publisher" | "derived" | "translation" | (string & {});
  /** English type label: ours from the reviewed translation table
   *  (translations/), unless the source publishes one. */
  type_label_en: string;
  /** Where `type_label_en` comes from (ADR 0007): "translation" (our table),
   *  "publisher" or a key of `metadata.sources`. */
  type_label_en_source: "publisher" | "derived" | "translation" | (string & {});
  /** Daira (as published by the SIG). */
  daira: string;
  /** Street address, or null. */
  address: string | null;
  /** Capacity (spectators/users), or null when unknown. */
  capacity: number | null;
  /** Year built/commissioned, or null when unknown. */
  year: number | null;
  /** Operational status, or null when unknown. */
  operational: boolean | null;
  /** Accessible to persons with reduced mobility, or null when unknown. */
  pmr: boolean | null;
  /** Built (covered) surface in m², or null when unknown. */
  surface_built_m2: number | null;
  /** Total land surface in m², or null when unknown. */
  surface_land_m2: number | null;
  /** Present when a versioned evidence review corrected this record
   *  (quality/overrides/). */
  review_status?: "corrected";
  reviewed_at?: string;
  reviewed_by?: string;
  review_evidence?: string[];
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

/** Dataset metadata (data/metadata.json): canonical fields plus facility stats. */
export interface Metadata {
  package: "@geoalgeria/sports";
  schema_version: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
  record_count: number;
  /** Records with coordinates: every facility. */
  geocoded_count: number;
  geocoded_pct: number;
  /** Count by `geo_precision`. */
  precision: { exact: number; approximate: number };
  estimated_universe: number | null;
  coverage_pct: number | null;
  coverage_note: string;
  wilayas_covered: number;
  /** `[minLng, minLat, maxLng, maxLat]`, or null when nothing is geocoded. */
  bbox: [number, number, number, number] | null;
  sources: SourceRef[];
  license: string;
  /** ISO date (YYYY-MM-DD) the dataset was regenerated. */
  updated: string;
  /** Count by `type`; codes with no records are absent. */
  by_type: Partial<Record<TypeCode, number>>;
  /** Records with a non-null name. */
  named: number;
}

/** All sports facilities. */
export function facilities(): Facility[];
/** A single facility by id (numeric or zero-padded string), or null. */
export function facilityById(id: number | string): Facility | null;
/** Facilities in a wilaya: accepts `16` or `"16"`. */
export function facilitiesByWilaya(code: string | number): Facility[];
/** Facilities of a given type code (e.g. "TSP"). */
export function facilitiesByType(code: string): Facility[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  facilities: typeof facilities;
  facilityById: typeof facilityById;
  facilitiesByWilaya: typeof facilitiesByWilaya;
  facilitiesByType: typeof facilitiesByType;
  metadata: typeof metadata;
};
export default _default;
