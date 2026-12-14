// Type definitions for @geoalgeria/banques (schema v2).
// Licensed banks, financial institutions and their branches in Algeria:
// the Banque d'Algérie agréé roster, plus each institution's own branch
// locator where one is published.

export type InstitutionType = "bank" | "financial_institution";
export type Ownership = "public" | "private_foreign" | "private_domestic";

/** Coordinate provenance, coarse-grained. Detail lives in `geo_method`.
 *  `null` when the record carries no coordinate at all. */
export type GeoPrecision = "exact" | "approximate" | null;

/** How a coordinate was obtained. Only branches ever carry a point: the
 *  registry entries (banks/institutions) are never geocoded. `commune_centroid`
 *  is the honest fallback for a branch whose locator published only a
 *  degrees-and-minutes placeholder and which no open source can place: the
 *  record carries its commune's centre and is always `approximate`.
 *  `overture_place` is a reviewed Overture Maps place (CDLA-Permissive-2.0). */
export type GeoMethod =
  | "bank_locator"
  | "osm_node"
  | "osm_way"
  | "overture_place"
  | "commune_centroid"
  | null;

/** A licensed bank or financial institution: a registry entry (head office
 *  only, not a geocoded premises). */
export interface Institution {
  /** Stable lowercase id, equal to the lowercased acronym (e.g. "bna"). */
  id: string;
  /** Canonical display name: same value as `name_fr`. */
  name: string;
  /** Official French legal name. */
  name_fr: string;
  /** Official Arabic name, or null when the institution publishes none. */
  name_ar: string | null;
  /** Head-office wilaya code, zero-padded 2-digit string. Every institution
   *  in this registry is headquartered in Algiers ("16") today. */
  wilaya_code: string;
  /** Always null: the register states a head-office city, not a commune. */
  commune_code: null;
  /** Always null: see `commune_code`. */
  commune: null;
  /** Always null: registry entries are institutions, not geocoded premises. */
  lat: null;
  /** Always null: see `lat`. */
  lng: null;
  /** Always null: the record carries no point, so it asserts no precision. */
  geo_precision: null;
  /** Always null: no geocoding method produced a point. */
  geo_method: null;
  /** Provenance key into `metadata.sources[]`: always "boa" (Banque d'Algérie). */
  source: "boa";
  /** Common acronym (e.g. "BNA", "CPA"). */
  acronym: string;
  /** 3-digit Algerian RIB "code banque" (zero-padded, e.g. "001"); null for
   *  non-deposit institutions. */
  bank_code: string | null;
  type: InstitutionType;
  ownership: Ownership;
  /** Country of the controlling owner (e.g. "Algeria", "France", "Bahrain"). */
  ownership_country: string;
  /** Controlling parent/group (e.g. "Bank ABC (Arab Banking Corporation)",
   *  "État algérien"); null for consortium-owned entities with no single parent. */
  parent_company: string | null;
  /** Head-office SWIFT/BIC (11 chars), or null when not applicable. */
  swift_bic: string | null;
  website: string | null;
  hq_address: string | null;
  hq_city: string;
  year_established: number | null;
}

/** A bank (deposit-taking, agréé by the Banque d'Algérie). */
export type Bank = Institution & { type: "bank" };

/** A bank branch/agency location, from the bank's official locator. */
export interface Branch {
  /** Stable id, "{bank_id}-{n}" (e.g. "abc-1"). */
  id: string;
  /** Branch name (e.g. "Head Office"). */
  name: string;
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
  /** Provider wilaya code retained when reconciled to a current code. */
  source_wilaya_code?: string;
  /** 4-digit ONS commune code; null on the branches no locator or review has
   *  pinned to a commune, which is most of them (bank locators publish none). */
  commune_code: string | null;
  /** Commune name (French), paired with `commune_code`; null together with it. */
  commune: string | null;
  /** Commune name (Arabic): the source's own when it publishes one, otherwise
   *  our Communes' name for `commune_code`. Present whenever `commune_code` is. */
  commune_ar?: string;
  /** Where `commune_ar` comes from (ADR 0007): "publisher" (the source's own),
   *  "derived" (our Communes), "translation" (ours) or a key of `metadata.sources`. */
  commune_ar_source?: "publisher" | "derived" | "translation" | (string & {});
  /** Null when the source gave no usable (in-Algeria) coordinates. */
  lat: number | null;
  lng: number | null;
  /** "exact" when the locator published a point, null when it did not; an
   *  address-only branch carries null coordinates and asserts no precision. */
  geo_precision: GeoPrecision;
  /** Coordinate method: an official locator point or a reviewed OSM match;
   *  null on an address-only branch. */
  geo_method: GeoMethod;
  /** Provenance key into `metadata.sources[]`: always "bank_locator". */
  source: "bank_locator";
  /** Owning bank's id (links to Bank.id / Institution.id, e.g. "abc"). */
  bank_id: string;
  address: string | null;
  phone: string | null;
  /** Present when a versioned evidence review corrected this record. */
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

/** Dataset metadata (data/metadata.json). */
export interface Metadata {
  package: "@geoalgeria/banques";
  schema_version: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
  /** Banks + financial institutions + branches. */
  record_count: number;
  /** Branches with coordinates. */
  geocoded_count: number;
  geocoded_pct: number;
  precision: { exact: number; approximate: number };
  estimated_universe: number | null;
  coverage_pct: number | null;
  coverage_note: string;
  wilayas_covered: number;
  /** `[minLng, minLat, maxLng, maxLat]`. */
  bbox: [number, number, number, number] | null;
  /** Per-file record counts (banks.json, institutions.json, branches.json). */
  entities: EntityRef[];
  sources: SourceRef[];
  license: string;
  /** ISO date (YYYY-MM-DD) the dataset was regenerated. */
  updated: string;
  banks: number;
  institutions: number;
  branches: number;
  branches_geocoded: number;
  banks_with_branches: number;
}

/** All licensed banks. */
export function banks(): Bank[];
/** All non-bank financial institutions (leasing companies, etc.). */
export function institutions(): Institution[];
/** Banks and institutions combined (banks first). */
export function all(): Institution[];
/** All bank branch/agency locations. */
export function branches(): Branch[];
/** A single institution by id or acronym (case-insensitive), or null. */
export function byId(key: string): Institution | null;
/** Branches for one bank, by its id or acronym (case-insensitive). */
export function branchesByBank(bankId: string): Branch[];
/** Dataset metadata. */
export function metadata(): Metadata;

declare const _default: {
  banks: typeof banks;
  institutions: typeof institutions;
  all: typeof all;
  branches: typeof branches;
  byId: typeof byId;
  branchesByBank: typeof branchesByBank;
  metadata: typeof metadata;
};
export default _default;
