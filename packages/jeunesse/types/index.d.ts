// Type definitions for @geoalgeria/jeunesse (schema v2).
// Youth Establishments of Algeria: auberges & maisons de jeunes, camps, and
// sports complexes, from the Ministry of Youth and Sports SIG.

/** The nine youth-Establishment type codes published on the MJS GIS. */
export type TypeCode =
  | "AJ" | "BA" | "CC" | "CJ" | "CLS" | "CSP" | "FJ" | "MJ" | "SPA";

/** Coordinate provenance, coarse-grained. Detail lives in `geo_method`.
 *  `null` when the record has no coordinate at all. */
export type GeoPrecision = "exact" | "approximate" | null;

/** How the coordinate was obtained: every Establishment in this dataset
 *  carries a real point from the MJS GIS. */
export type GeoMethod = "sig_mjs";

/** A youth Establishment, as published by the Ministry of Youth and Sports GIS. */
/** Upstream links: the ids that join an establishment to the source it came from. */
export interface InstitutionRefs {
  /** The Ministry of Youth and Sports SIG's own per-record UUID
   *  (`properties.id` of the `etablissements_de_jeunes` layer). Stable across
   *  pulls and across the ministry's edits, and the key `id` is carried on. */
  mjs: string;
}

export interface Institution {
  /** Stable id, unique within this dataset. Opaque: do not parse. */
  id: string;
  /** Official name, in French. `null` for the records the source leaves blank. */
  name: string | null;
  /** Arabic name, or `null` where none is published. */
  name_ar: string | null;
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
  /** Commune name (French, uppercase as published), or `null` where the SIG leaves
   *  its commune referential unset (21 records as of 2026-10-27). */
  commune: string | null;
  /** Commune name (Arabic): the source's own when it publishes one, otherwise
   *  our Communes' name for `commune_code`. Present whenever `commune_code` is. */
  commune_ar?: string;
  /** Where `commune_ar` comes from (ADR 0007): "publisher" (the source's own),
   *  "derived" (our Communes), "translation" (ours) or a key of `metadata.sources`. */
  commune_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Latitude (WGS84). */
  lat: number;
  /** Longitude (WGS84). */
  lng: number;
  /** `"exact"`, or `"approximate"` where the MJS GIS coordinate is rounded too
   *  coarse, or is shared with another establishment, to be a per-facility point. */
  geo_precision: "exact" | "approximate";
  /** How `lat`/`lng` were obtained. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: always "mjs". */
  source: "mjs";
  /** Upstream links; see {@link InstitutionRefs}. */
  refs: InstitutionRefs;
  /** Establishment type code. */
  type: TypeCode;
  /** Canonical French label for the type (e.g. "Maison de jeunes"). */
  type_label_fr: string;
  /** Canonical Arabic label for the type. */
  type_label_ar: string;
  /** Where `type_label_ar` comes from (ADR 0007): "translation" (our reviewed
   *  translation table, translations/) or "publisher". */
  type_label_ar_source: "publisher" | "derived" | "translation" | (string & {});
  /** English type label: ours from the reviewed translation table
   *  (translations/), unless the source publishes one. */
  type_label_en: string;
  /** Where `type_label_en` comes from (ADR 0007): "translation" (our table),
   *  "publisher" or a key of `metadata.sources`. */
  type_label_en_source: "publisher" | "derived" | "translation" | (string & {});
  /** Daïra name (French, uppercase as published), or `null` where the SIG leaves
   *  its daïra referential unset (3 records as of 2026-10-27). */
  daira: string | null;
  /** Street address as published, or `null`. */
  address: string | null;
  /** Reception/intake capacity, or `null` if not published. */
  capacity: number | null;
  /** Year the Establishment was received/commissioned, or `null`. */
  year: number | null;
  /** `true` if operational, `false` if not, `null` if unknown. */
  operational: boolean | null;
  /** `true`/`false` for PMR (reduced-mobility) accessibility, `null` if unknown. */
  pmr: boolean | null;
  /** Built-up area in m², or `null`. */
  surface_built_m2: number | null;
  /** Land (plot) area in m², or `null`. */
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

/** Dataset metadata (data/metadata.json): canonical fields plus youth-Establishment stats. */
export interface Metadata {
  package: "@geoalgeria/jeunesse";
  schema_version: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
  record_count: number;
  /** Records with coordinates: all of them. */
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
  /** Count by type; codes with no records are absent. */
  by_type: Partial<Record<TypeCode, number>>;
  /** How many records carry an Arabic name. */
  named_ar: number;
}

/** All youth Establishments (~2,334). */
export function institutions(): Institution[];
/** One Establishment by id, or `null` if none matches. */
export function institutionById(id: string | number): Institution | null;
/** Establishments in a wilaya: accepts "16", 16, or "01". */
export function institutionsByWilaya(code: string | number): Institution[];
/** Establishments of a type: accepts a type code (case-insensitive), e.g. "mj". */
export function institutionsByType(code: TypeCode | string): Institution[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  institutions: typeof institutions;
  institutionById: typeof institutionById;
  institutionsByWilaya: typeof institutionsByWilaya;
  institutionsByType: typeof institutionsByType;
  metadata: typeof metadata;
};
export default _default;
