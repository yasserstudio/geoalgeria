# Changelog

## 3.0.0

### Major Changes

- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- 9ee86f9: Employment-agency names and addresses are now written in normal case instead of ALL CAPS ("ALEM REGGANE" becomes "ALEM Reggane"): 365 values change (324 `name`, 41 `address`), across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as ALEM and AWEM, codes, numbers, manager names and the served `communes` list stay exactly as ANEM writes them; ids are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 13 agency values change (11 `name`, 2 `address`), in JSON, CSV and GeoJSON ("ALEM Hassi R'mel" becomes "ALEM Hassi R'Mel"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.

### Patch Changes

- f18dc1a: Clearer data terms.
  
  - `sante` and `tourisme` are now licensed under the ODbL 1.0 as a whole (`MIT AND ODbL-1.0`), because both are derivative databases of OpenStreetMap. The Ministry of Health registry and the ASAL thermal springs inside them stay factual public listings: credit the ministry or ASAL as the source.
  - The ministry and agency registers (`agriculture`, `aviation`, `emploi`, `enseignement-superieur`, `formation-professionnelle`, `industrie-pharmaceutique`, `jeunesse`, `sports`) no longer say their records are "© the ministry, redistributed for reference". They are factual public listings: GeoAlgeria claims no rights over the facts, reuse them with credit to the source and to GeoAlgeria. The source states no open licence, so none is granted.
  - No data changed.

## 2.0.5

### Patch Changes

- 69e01da: **Two ALEM offices now exact.** `alem.json` record `15-01` moves from ANEM's two-decimal point (36.71, 4.05) to OpenStreetMap node 3771080748, "ANEM (agence nationale de l'emploi)", and ships `exact` / `osm_node`. Three sources agree within 15 m: that node, ANEM's own point for AWEM Tizi Ouzou, which publishes the same address (01 boulevard Haddadou Med Arezki), and the Owner's reading of 29 October, which confirms the open point (ADR 0001, rule 6). The correction is recorded in `quality/overrides/emploi.json`.

  `09-01` ALEM Blida moves from ANEM's two-decimal point (36.48, 2.84) to the building OpenStreetMap tags as "ANEM" (office=employment_agency) on Rue Yousfi Abdelkader, the record's own street (way 1174133619), and ships `exact` / `osm_way`. Two Votes: that building and the Owner's reading of 29 October, 4 m away. AWEM Blida, at Cité des 402 logts, is a different office and stays approximate.

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 2.0.4

### Patch Changes

- e056b8d: Reform-stale wilaya corrections (yasserstudio/geoalgeria.com#209): records whose source still files them under the wilaya their commune belonged to before the 2026 reform (law 26-06, JO 25; presidential decree 26-206, JO 40) now carry the current wilaya, with the commune the correction was derived from. Each is a reviewed decision in `quality/overrides/emploi.json`, so a regeneration reapplies it and stops if the source's own value has moved. No id changes.

## 2.0.3

### Patch Changes

- 4deabd3: Replace em dashes in source names and citations with plain separators.

  - Every source `name` reads `Operator: descriptor`, where it used to carry a
    U+2014 em dash, in `data/metadata.json` and in the `dataset-metadata.json`
    descriptor built from it.
  - The schema.org/DCAT `citation` entries join a source name and its licence with
    a comma: `OpenStreetMap: schools & kindergartens in Algeria, ODbL 1.0 (© OpenStreetMap contributors)`.
  - Coverage notes, package `description`s, the `types/index.d.ts` documentation and
    the `index.js` headers carry a colon, comma or semicolon in place of the dash.

  No count, coordinate, licence or date changes. Consumers that match a source name
  or a citation string literally need to update the separator; anything keyed on
  `sources[].key` is unaffected. `pnpm validate` now fails on an em dash in
  published metadata, so it cannot come back through a generator.

## 2.0.2

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 2.0.1

### Patch Changes

- 586c0cc: Refresh the public OSM, ANEM, and mobile-operator sources through 2026-08-31,
  including updated records, opening hours, labels, and canonical Mobilis wilaya
  assignments.

## 2.0.0

### Major Changes

- e84384a: Data v2 — one canonical record contract across every sector package (breaking schema overhaul).

  Every sector package now shares a single record shape defined by the new `@geoalgeria/schema` dependency, replacing the hand-written, drifted `types/index.d.ts` per package. Read [`packages/schema/MIGRATING.md`](https://github.com/yasserstudio/geoalgeria/blob/main/packages/schema/MIGRATING.md) before adopting `2.0.0`.

  - **Breaking record shape**: `wilaya_code` is a zero-padded **string** (`"16"`, not `16`); commune linkage is `commune_code` (string ONS code) + `commune`; coordinates are `lat`/`lng`; external ids collapse into `refs: { osm, wikidata, … }`; `id` is an opaque string unique within its file (no more global `{sector}:{WW}-{seq}` form). Every record ships in **JSON, CSV and GeoJSON**.
  - **Breaking `geo_precision`**: strictly `exact | approximate | null`, **null if and only if** the record has no coordinate; the old method vocabulary moved to a new `geo_method` field under the same null-iff rule. `exact` now requires ≥3 decimals and a point unique within its file — 409 records that could not carry that claim were downgraded to `approximate`.
  - **Honest metadata**: real per-source `retrieved` dates; licence URLs only where the source is genuinely open, `conditionsOfAccess` prose otherwise. A root `index.json` catalog and a `schema.org/Dataset` descriptor ship alongside the data.
  - **Data fixes**: the capital-coordinate 9-cycle swap repaired; 30+11 mislinked records relinked; emploi communes recovered; 972 previously-dropped tourisme values restored.

  Not part of this release: the core `geoalgeria` dataset and `@geoalgeria/telecom` predate this contract and stay on their current v1 versions until migrated.

## 1.1.0

### Minor Changes

- Bundle TypeScript type definitions. `Awem`, `Alem`, and `Metadata` interfaces plus typed loaders (`awem()`, `alem()`, `agencies()`, `metadata()`) now ship with the package and resolve automatically via the `types` export condition. No runtime or data changes.

## 1.0.0

### Added

- 58 AWEM (wilaya employment agencies) and 273 ALEM (local employment agencies)
  sourced from ANEM (anem.dz) — address, phone, fax, email, manager, communes
  served, and coordinates
- Stable synthesized `id` (`{wilaya_code}-{seq}`) and `wilaya_code` linkage to
  the GeoAlgeria divisions
- Export formats: JSON, CSV, GeoJSON
- npm package with helper accessors (`awem`, `alem`, `agencies`, `metadata`)
