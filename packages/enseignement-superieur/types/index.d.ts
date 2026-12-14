// Type definitions for @geoalgeria/enseignement-superieur (schema v2).
// Algeria's higher-education network (universities, grandes écoles, ENS,
// centres universitaires) from the Ministry of Higher Education and
// Scientific Research (MESRS).

/** The institution categories in the MESRS higher-education network. */
export type InstitutionType = "universite" | "grande_ecole" | "ens" | "centre_universitaire";

/** Whether the institution is a public establishment or a licensed private one. */
export type Sector = "public" | "private";

/** Coordinate provenance, coarse-grained. Detail lives in `geo_method`.
 *  `null` when the record has no coordinate at all. */
export type GeoPrecision = "exact" | "approximate" | null;

/** How a record's coordinates were placed: `campus` = a real campus point;
 *  `commune` = the centroid of its commune; `wilaya` = the centroid of its
 *  wilaya (the fallback for private/other-ministry institutions, which MESRS
 *  publishes without an address). */
export type GeoMethod = "campus" | "commune" | "wilaya";

/** Ministries other than MESRS that pedagogically supervise a subset of institutions. */
export type SupervisoryMinistry =
  | "Ministère de la Culture et des Arts"
  | "Ministère de la Défense nationale"
  | "Ministère de la Jeunesse"
  | "Ministère de la Poste et des Télécommunications"
  | "Ministère de la Santé"
  | "Ministère du Travail, de l'Emploi et de la Sécurité sociale";

/** A higher-education institution, as published by the MESRS. */
export interface Institution {
  /** Stable id, assigned by this package (the MESRS source publishes none). Opaque: do not parse. */
  id: string;
  /** Official French name. Null for private/other-ministry institutions, which
   *  MESRS lists in Arabic only: read `name_ar` for those. */
  name: string | null;
  /** Official Arabic name. Present for every private/other-ministry institution
   *  and backfilled for most of the public network; null otherwise. */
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
  /** Commune (ONS) code. Currently null for every institution (the MESRS source
   *  gives no commune code); typed as `string | null` so a future populated
   *  value is not a breaking change. */
  commune_code: string | null;
  /** Commune name (French), best-effort. Null when the record is placed at a
   *  wilaya centroid (`geo_precision === "approximate"` with `geo_method === "wilaya"`). */
  commune: string | null;
  /** Latitude (WGS84). */
  lat: number;
  /** Longitude (WGS84). */
  lng: number;
  /** "exact" for a real campus point, "approximate" for a commune/wilaya centroid. */
  geo_precision: GeoPrecision;
  /** How `lat`/`lng` were placed: see {@link GeoMethod}. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: which of the ministry's two
   *  publications the record's identity came from. "mesrs" is the
   *  university-network listing, "bac-2026" the BAC 2026 placement file, and the
   *  composite "mesrs+bac-2026" a record the listing supplies and the placement
   *  file renames. */
  source: "mesrs" | "bac-2026" | "mesrs+bac-2026";
  /** Institution category. */
  type: InstitutionType;
  /** Canonical French label for the type (e.g. "Université", "École normale supérieure"). */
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
  /** Public establishment or licensed private institution. */
  sector: Sector;
  /** For institutions under another ministry (Défense, Santé, Culture, …) that
   *  MESRS supervises pedagogically; null for the MESRS network itself. */
  supervisory_ministry: SupervisoryMinistry | null;
  /** The institution's official website, as listed by the ministry, or null. */
  website: string | null;
  /** The institution's further campuses, beside the main point in `lat`/`lng`.
   *  Absent (not empty) on an institution with one campus. The record stays one
   *  record: a campus has no `id` of its own and is identified by `refs.osm`. */
  campuses?: Campus[];
}

/** How a campus point was confirmed: a second Vote on the OpenStreetMap object
 *  (docs/adr/0001). Only its kind, date and distance ship, never the point read. */
export interface CampusConfirmation {
  /** `owner_confirmation`: the project owner's reading off a map;
   *  `wikidata_confirmation`: the Wikidata item's coordinate (P625). */
  kind: "owner_confirmation" | "wikidata_confirmation";
  /** The Wikidata item (e.g. "Q123"), on a `wikidata_confirmation` only. */
  item?: string;
  /** ISO date (YYYY-MM-DD) the confirmation was read. */
  read_at: string;
  /** Distance in metres between the confirming reading and the campus point. */
  metres: number;
}

/** A further campus of an institution, on its own OpenStreetMap object. */
export interface Campus {
  /** French name of the campus, or null. */
  name: string | null;
  /** Arabic name of the campus, or null. At least one of the two names is set. */
  name_ar: string | null;
  /** Latitude (WGS84), the OpenStreetMap object's point. */
  lat: number;
  /** Longitude (WGS84). */
  lng: number;
  /** Always "exact": a campus is listed only on its own OSM object plus a second Vote. */
  geo_precision: "exact";
  /** Always "campus". */
  geo_method: "campus";
  /** Commune name (French) the point lies in. Always in the institution's own wilaya. */
  commune: string;
  /** External identifiers. `osm` is the OpenStreetMap object, e.g. "way/156235549". */
  refs: { osm: string };
  /** The second Votes behind the point; at least one. */
  confirmations: CampusConfirmation[];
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

/** Dataset metadata (data/metadata.json): canonical fields plus institution stats. */
export interface Metadata {
  package: "@geoalgeria/enseignement-superieur";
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
  /** Count by type. */
  by_type: Partial<Record<InstitutionType, number>>;
  /** Count by sector. */
  by_sector: Partial<Record<Sector, number>>;
  /** Count by `geo_method`. */
  by_geo_method: Partial<Record<GeoMethod, number>>;
}

/** Every higher-education institution. */
export function institutions(): Institution[];
/** One institution by id, or `null` if none matches. Accepts the id as a
 *  number or string (compared both ways since `Institution.id` is an
 *  opaque zero-padded string, e.g. "00001"). */
export function institutionById(id: number | string): Institution | null;
/** Institutions in a wilaya: accepts `"16"`, `16`, or `"01"`. */
export function institutionsByWilaya(code: string | number): Institution[];
/** Institutions of a category: accepts a type (case-insensitive), e.g. `"universite"`. */
export function institutionsByType(type: string): Institution[];
/** Institutions in a sector: `"public"` or `"private"` (case-insensitive). */
export function institutionsBySector(sector: string): Institution[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  institutions: typeof institutions;
  institutionById: typeof institutionById;
  institutionsByWilaya: typeof institutionsByWilaya;
  institutionsByType: typeof institutionsByType;
  institutionsBySector: typeof institutionsBySector;
  metadata: typeof metadata;
};
export default _default;
