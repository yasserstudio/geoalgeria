// Type definitions for @geoalgeria/sante (schema v2).
// Public health establishments of Algeria: the Ministry of Health (MoH)
// registry, geocoded via OpenStreetMap (ODbL) and Wikidata (CC0).
// Records follow the canonical GeoRecord contract from @geoalgeria/schema
// (zero-padded string wilaya_code, string ONS commune_code, geo_precision/
// geo_method/source/refs) plus the health-specific fields below.

/** Establishment category. */
export type HealthType = "eph" | "epsp" | "ehs" | "chu" | "clinique" | "hopital";

/** Ownership sector. The MoH registry is public; private clinics carry "private". */
export type HealthSector = "public" | "private";

/** Coordinate provenance, coarse-grained. Detail lives in `geo_method`.
 *  `null` when the establishment has no coordinate at all. */
export type GeoPrecision = "exact" | "approximate" | null;

/** How the coordinate was obtained. `owner_verified` is a building point a
 *  maintainer read off the map and recorded in the guarded evidence ledger
 *  (quality/overrides/sante.json), which outranks anything the generator derives.
 *  `null` on an ungeocoded record: no method produced a point, so none can be
 *  named. */
export type GeoMethod =
  | "osm_point"
  | "wikidata_point"
  | "commune_centroid"
  | "owner_verified"
  | null;

/** A human-reviewed correction applied through the guarded evidence ledger. */
export type ReviewStatus = "corrected";

/** External identifiers keyed by source system. */
export interface Refs {
  /** MoH post id on sante.gov.dz: this record's primary post, the French one
   *  where the registry publishes both. Absent on a site record (`site_of`),
   *  which the registry does not list on its own. */
  msp?: string;
  /** The MoH's other-language post for the SAME establishment, when it
   *  publishes one. The registry lists each establishment twice, once in French
   *  and once in Arabic, under two post ids; a bilingual record stands for both,
   *  and either id resolves to it. */
  msp_twin?: string;
  /** The MoH's REPEAT post for the same establishment: a second entry in a
   *  language the record already has, made under the same name. The record
   *  stands for it too, so that id resolves to the record as well. */
  msp_repeat?: string;
  /** OSM element id (e.g. "way/432370657") when an OSM facility matched. */
  osm?: string;
  /** Wikidata QID when a Wikidata facility matched. */
  wikidata?: string;
}

/** A public health establishment. */
export interface HealthEstablishment {
  /** Stable id, `{wilaya_code}-{type}-{seq}` (e.g. "22-eph-01"). Unique within this dataset. */
  id: string;
  /** Best available display name (French preferred, else Arabic). */
  name: string;
  /** French name, or null. */
  name_fr: string | null;
  /** Arabic name, or null. */
  name_ar: string | null;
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
  /** Commune (ONS) code as a 4-digit string, best-effort. Null when unresolved. */
  commune_code: string | null;
  /** Commune name (French), best-effort from the establishment locality. Null when unresolved. */
  commune: string | null;
  /** Commune name (Arabic): the source's own when it publishes one, otherwise
   *  our Communes' name for `commune_code`. Present whenever `commune_code` is. */
  commune_ar?: string;
  /** Where `commune_ar` comes from (ADR 0007): "publisher" (the source's own),
   *  "derived" (our Communes), "translation" (ours) or a key of `metadata.sources`. */
  commune_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Latitude, or null when the establishment could not be geocoded. */
  lat: number | null;
  /** Longitude, or null. Both coordinates are set, or both are null. */
  lng: number | null;
  /** "exact" for an OSM/Wikidata point, "approximate" for a commune centroid,
   *  `null` when `lat`/`lng` are null: a record with no point asserts no precision. */
  geo_precision: GeoPrecision;
  /** How `lat`/`lng` were obtained; null when there are none. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: "msp" (the MoH registry) for an
   *  establishment, "osm" for a site record (`site_of`), which OpenStreetMap
   *  places and names. The geocoding sources are named per record in
   *  {@link HealthEstablishment.refs}. */
  source: "msp" | "osm";
  /** External identifiers: the MoH post id on every establishment, plus OSM/Wikidata where matched. */
  refs: Refs;
  /** Establishment category. */
  type: HealthType;
  /** Canonical French label for the type. */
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
  /** Ownership sector ("public" for the MoH registry). */
  sector: HealthSector;
  /** URL slug of the source post (French post preferred). Absent on a site record. */
  slug?: string;
  /** Present only on a site record: the id of the establishment this record is
   *  one physical site of (e.g. "06-chu-01"). The establishment's own record
   *  places one of its sites; each further site is a record with this field.
   *  To count establishments, skip records that carry it. */
  site_of?: string;
  /** Present only when a reviewed correction was applied to this record. */
  review_status?: ReviewStatus;
  /** ISO date of the reviewed correction. */
  reviewed_at?: string;
  /** Who recorded the reviewed correction. */
  reviewed_by?: string;
  /** Public evidence URLs the correction was checked against. */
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

/** Dataset metadata (data/metadata.json): canonical fields plus health stats. */
export interface Metadata {
  package: "@geoalgeria/sante";
  schema_version: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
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
  sources: SourceRef[];
  license: string;
  /** ISO date (YYYY-MM-DD) the dataset was regenerated. */
  updated: string;
  /** Count by type; categories with no records are absent. */
  by_type: Partial<Record<HealthType, number>>;
  /** Count by sector; the MoH registry is public-only today. */
  by_sector: Partial<Record<HealthSector, number>>;
  /** Count by `geo_method`; ungeocoded records are absent (they have no method). */
  by_geo_method: Partial<Record<Exclude<GeoMethod, null>, number>>;
  bilingual: number;
  /** Site records (`site_of`): `record_count` minus this is the establishment count. */
  sites: number;
  linkage_note: string;
}

/** All public health establishments. */
export function sante(): HealthEstablishment[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  sante: typeof sante;
  metadata: typeof metadata;
};
export default _default;
