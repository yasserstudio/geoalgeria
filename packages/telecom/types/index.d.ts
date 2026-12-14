// Type definitions for @geoalgeria/telecom (schema v2).
// Mobile-network coverage in Algeria, from each operator's published coverage
// map. Records follow the canonical GeoRecord contract from @geoalgeria/schema
// (zero-padded string wilaya_code, geo_precision/geo_method/source) plus the
// coverage-specific fields below. The declarations are inlined rather than
// imported: @geoalgeria/schema is a build-time contract enforced by CI and is
// never published, so a published .d.ts that imported it would not resolve for
// consumers.

/** Network technology. Extends additively as new generations are added. */
export type Technology = "5G";

/** Operator slug. Extends as operators are added. */
export type Operator = "djezzy" | "mobilis" | "ooredoo";

/** Coordinate provenance, coarse-grained. Detail lives in `geo_method`.
 *  Djezzy and Mobilis publish cell-site points (`exact`, save a handful of
 *  coarse or coincident points demoted to `approximate`); Ooredoo publishes
 *  covered communes, so its points are `approximate` by construction. */
export type GeoPrecision = "exact" | "approximate" | null;

/** How the point was obtained. */
export type GeoMethod = "operator_map" | "operator_commune_point" | null;

/** A single coverage record, as claimed by the operator (presence, not
 *  measured RF coverage). A reviewed source conflict may have no coordinate. */
export interface CoverageSite {
  /** Deterministic id (operator + fixed-precision coordinates + label);
   *  operator-prefixed, unique across the whole technology. */
  id: string;
  /** Site label (locality/commune), or null when the source gives none. */
  name: string | null;
  /** Arabic name, only where the name is a Commune of this wilaya (with at most a
   *  trailing number): that Commune's Arabic name, marked derived (#493). Absent otherwise. */
  name_ar?: string;
  /** Where `name_ar` comes from: "derived" (our Communes). */
  name_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Zero-padded wilaya code ("01".."69"); joins to geoalgeria. */
  wilaya_code: string;
  /** Original operator wilaya when it differs from the current wilaya. */
  source_wilaya_code?: string;
  /** ONS commune code when a guarded current-wilaya reconciliation succeeds. */
  commune_code: string | null;
  /** Commune name (French), or null. */
  commune: string | null;
  /** Commune name (Arabic), or null. */
  commune_ar: string | null;
  /** Where `commune_ar` comes from (ADR 0007): "publisher" (the source's own),
   *  "derived" (our Communes), "translation" (ours) or a key of `metadata.sources`. */
  commune_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Latitude (WGS84). */
  lat: number | null;
  /** Longitude (WGS84). */
  lng: number | null;
  /** Coordinate provenance. */
  geo_precision: GeoPrecision;
  /** How the point was obtained. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: the operator slug. */
  source: Operator;
  /** Operator that published this site. */
  operator: Operator;
  /** Network technology (currently always "5G"). */
  technology: Technology;
  /** Street address, or null when the source gives none. */
  address: string | null;
  /** Present only when an evidence-backed correction was applied. */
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

/** One per-file entry in `metadata.entities[]`. */
export interface EntityRef {
  file: string;
  count: number;
}

/** Dataset metadata (data/metadata.json): canonical fields plus coverage stats. */
export interface Metadata {
  package: "@geoalgeria/telecom";
  schema_version: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
  record_count: number;
  /** Records with publishable coordinates. */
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
  /** The per-operator data files and their record counts. */
  entities: EntityRef[];
  sources: SourceRef[];
  license: string;
  /** ISO date (YYYY-MM-DD) of the operator-map snapshot. */
  updated: string;
  /** Technologies present in this release (e.g. ["5G"]). */
  technologies: Technology[];
  /** Site count by technology. */
  by_technology: Record<string, number>;
  /** Site count by operator. */
  by_operator: Record<string, number>;
}

/** All coverage sites for a technology (default "5G"), all operators. */
export function coverage(technology?: Technology): CoverageSite[];
/** Coverage sites for a single operator. */
export function coverageByOperator(operator: Operator, technology?: Technology): CoverageSite[];
/** Technologies present in this release. */
export function technologies(): Technology[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  coverage: typeof coverage;
  coverageByOperator: typeof coverageByOperator;
  technologies: typeof technologies;
  metadata: typeof metadata;
};
export default _default;
