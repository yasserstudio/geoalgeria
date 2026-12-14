// Type definitions for @geoalgeria/poste (schema v2).
// Post offices and ATMs (GAB) of Algérie Poste, sourced from baridimap.poste.dz.
// Records follow the canonical GeoRecord contract (zero-padded string
// wilaya_code, string ONS commune_code, geo_precision/geo_method/source) plus
// the postal-specific fields below.

/** Coordinate provenance, coarse-grained. Detail lives in `geo_method`.
 *  `null` when the record has no coordinate at all. */
export type GeoPrecision = "exact" | "approximate" | null;

/** How the coordinate was obtained. `null` on an ungeocoded record: no method
 *  produced a point, so none can be named. "baridimap_host_office" is an ATM
 *  BaridiMap lists with no point, placed at its host post office's BaridiMap
 *  point. "osm_node" is an office BaridiMap lists with no point, placed on its
 *  own OpenStreetMap post office node. */
export type GeoMethod = "baridimap" | "baridimap_host_office" | "osm_node" | null;

/** Office class/category as published by Algérie Poste. */
export type OfficeClass = "CE" | "GA" | "HC" | "R1" | "R2" | "R3" | "R4";

/** ATM operational status as published by Algérie Poste. `"1"` is an
 *  undocumented source value carried through verbatim rather than guessed at. */
export type AtmStatus =
  | "OPEN"
  | "CLOSED (OFFLINE)"
  | "CLOSED (COMMS PROBLEM)"
  | "CLOSED (IN SUPERVISOR MODE)"
  | "CLOSED (BY ATNDNT)"
  | "CLOSED (FATAL HARDWARE ERROR)"
  | "CLOSED (IN SOFTWARE DISTRIBUTION)"
  | "UNKNOWN"
  | "1"
  | (string & {});

/** A post office (bureau de poste). */
export interface PostOffice {
  /** Stable id, unique within this file. Opaque: do not parse. */
  id: string;
  /** Office name (French / transliterated). */
  name: string;
  /** Office name in Arabic: Algérie Poste's own (`publisher`), the Arabic
   *  commune when the name only repeats the commune's (`derived`), or our reviewed
   *  translation (`translation`). Every office has one (#492). */
  name_ar: string;
  /** Where `name_ar` comes from (ADR 0007). */
  name_ar_source: "publisher" | "derived" | "translation";
  /** Wilaya code, zero-padded 2-digit string ("01".."69"). */
  wilaya_code: string;
  /** Algérie Poste's pre-reform wilaya code when the commune now belongs to a
   *  wilaya created in 2026. Omitted when it matches `wilaya_code`. */
  source_wilaya_code?: string;
  /** Commune (ONS) code as a 4-digit string. */
  commune_code: string;
  /** Algérie Poste's provider-native commune code when it differs from the
   *  normalized ONS join. Omitted when both values agree. */
  source_commune_code?: string;
  /** Commune name (French). */
  commune: string;
  /** Commune name in Arabic. */
  commune_ar: string;
  /** Where `commune_ar` comes from (ADR 0007): "publisher" (the source's own),
   *  "derived" (our Communes), "translation" (ours) or a key of `metadata.sources`. */
  commune_ar_source: "publisher" | "derived" | "translation" | (string & {});
  /** Latitude, or null when the office is not geocoded. */
  lat: number | null;
  /** Longitude, or null. Both coordinates are set, or both are null. */
  lng: number | null;
  /** `"exact"` for a Baridimap point, `null` when `lat`/`lng` are null:
   *  a record with no point asserts no precision. */
  geo_precision: GeoPrecision;
  /** How `lat`/`lng` were obtained; null when there are none. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: always "baridimap". */
  source: "baridimap";
  /** Office class/category. */
  class: OfficeClass;
  /** 5-digit postal code. */
  postal_code: string;
  /** Previous postal code, or null when the office was never renumbered. */
  postal_code_old: string | null;
  /** Street address; `null` when the source gives only the office's own commune (#605). */
  address: string | null;
  /** Arabic for `address`: `name_ar` or `commune_ar` when the address only
   *  repeats the office's name or its commune's (`derived`), else our reviewed
   *  translation (`translation`). `null`, with `address`, when the address
   *  names only the office's own commune (#605). */
  address_ar: string | null;
  /** Where `address_ar` comes from (ADR 0007); `null` when it is. */
  address_ar_source: "derived" | "translation" | null;
  /** Present when a versioned evidence review corrected this record
   *  (quality/overrides/). */
  review_status?: "corrected";
  reviewed_at?: string;
  reviewed_by?: string;
  review_evidence?: string[];
}

/** An ATM (GAB, distributeur automatique). */
export interface Atm {
  /** Stable id, unique within this file. Opaque: do not parse. */
  id: string;
  /** ATM name/label. */
  name: string;
  /** Arabic name, only where the name is a Commune of this wilaya (with at most a
   *  trailing number): that Commune's Arabic name, marked derived (#493). Absent otherwise. */
  name_ar?: string;
  /** Where `name_ar` comes from: "derived" (our Communes). */
  name_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Wilaya code, zero-padded 2-digit string ("01".."69"). */
  wilaya_code: string;
  /** Provider wilaya code when it differs from the reconciled current code. */
  source_wilaya_code?: string;
  /** Commune (ONS) code when the name, mother wilaya, and point agree. */
  commune_code: string | null;
  /** Commune name (French). */
  commune: string;
  /** Commune name in Arabic. */
  commune_ar: string;
  /** Where `commune_ar` comes from (ADR 0007): "publisher" (the source's own),
   *  "derived" (our Communes), "translation" (ours) or a key of `metadata.sources`. */
  commune_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Latitude, or null when the ATM is not geocoded. */
  lat: number | null;
  /** Longitude, or null. Both coordinates are set, or both are null. */
  lng: number | null;
  /** `"exact"` for a Baridimap point, `null` when `lat`/`lng` are null. */
  geo_precision: GeoPrecision;
  /** How `lat`/`lng` were obtained; null when there are none. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: always "baridimap". */
  source: "baridimap";
  /** Operational status. */
  status: AtmStatus;
  /** 5-digit postal code of the hosting office. */
  postal_code: string;
  /** Previous postal code, or null when never renumbered. */
  postal_code_old: string | null;
  /** Street address. Currently null for every ATM (the source omits it); typed
   *  as `string | null` so a future populated value is not a breaking change. */
  address: string | null;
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

/** One data file described in `metadata.entities[]`. */
export interface EntityRef {
  file: string;
  count: number;
}

/** Dataset metadata (data/metadata.json): canonical fields plus postal stats. */
export interface Metadata {
  package: "@geoalgeria/poste";
  schema_version: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
  /** Post offices + ATMs. */
  record_count: number;
  /** Records with coordinates. */
  geocoded_count: number;
  geocoded_pct: number;
  /** Count by `geo_precision` among geocoded records; ungeocoded records carry none. */
  precision: { exact: number; approximate: number };
  estimated_universe: number | null;
  coverage_pct: number | null;
  coverage_note: string;
  wilayas_covered: number;
  /** `[minLng, minLat, maxLng, maxLat]`, or null when nothing is geocoded. */
  bbox: [number, number, number, number] | null;
  /** Per-file record counts (postoffices.json, atms.json). */
  entities: EntityRef[];
  sources: SourceRef[];
  license: string;
  /** ISO date (YYYY-MM-DD) the dataset was regenerated. */
  updated: string;
  distinct_postal_codes: number;
}

/** All post offices. */
export function postOffices(): PostOffice[];
/** All ATMs. */
export function atms(): Atm[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  postOffices: typeof postOffices;
  atms: typeof atms;
  metadata: typeof metadata;
};
export default _default;
