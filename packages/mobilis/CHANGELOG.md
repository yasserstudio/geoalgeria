# Changelog

## 3.0.0

### Major Changes

- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- 465d224: Points of sale, sports facilities and youth institutions now carry a `commune_code`, and so an Arabic commune name (`commune_ar`, `commune_ar_source: "derived"`), wherever the source's commune label names exactly one commune in the record's wilaya. The label is matched on the commune's current, former (JORA) or official 2021 ONS name, allowing a small spelling difference only when one commune is that close. For sports and jeunesse the point must also be inside that commune's outline, so a label and point that disagree are left alone.
  
  12,144 of 12,180 points of sale, 5,054 of 5,234 sports facilities and 2,235 of 2,334 youth institutions now have a `commune_code` (before: none, 284 and 143). The other 36, 180 and 99 keep `commune_code: null` and are listed with a reason in `quality/commune-by-name-review.json`; nothing is guessed.
  
  **Migration.** No field is removed or renamed, and no id changes. 503 points of sale whose commune is now in one of wilayas 59 to 69 move `wilaya_code` to that wilaya and keep the Mobilis value in a new `source_wilaya_code` field, as the other packages already do; one sports facility (`02802`, El Aouinet) moves from 26 to 67 the same way. A reader filtering points of sale by a pre-2026 wilaya should also read `source_wilaya_code`. The `Pdv` type declares `source_wilaya_code`, `commune_ar` and `commune_ar_source`, and `pdv.csv` gains those columns, so a reader that indexes columns by position must read them by name.
- a09e721: Two point-of-sale values now keep "ADL" (the housing programme) in capitals ("Cite 40 Logts ADL" instead of "Cite 40 Logts Adl"), now that it is on the shared casing keep-list. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings.
- ef51ae6: One point-of-sale name now keeps "CIM" in capitals ("PDV Ouarti CIM A2" instead of "PDV Ouarti Cim A2"), now that CIM is on the shared casing keep-list. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings.
- 6b29dc3: Mobilis agency and point-of-sale names and addresses are now written in normal case instead of ALL CAPS ("CITE 200 LOGTS LPA" becomes "Cite 200 Logts LPA"): 24,326 values change, only in `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Acronyms, codes, numbers and every Arabic field stay exactly as Mobilis writes them. The fetcher gains a `--cache` mode that rebuilds from the committed `sources/mobilis` captures, and it now joins Mobilis's spelling of In Salah (عين صالح) to wilaya 53.
- 02a0344: Ordinals re-cased from the published source: 53 point of sale values change (1 `name`, 52 `address`), in JSON and CSV ("Cite 500 Logts N55 1ere Tranche" becomes "Cite 500 Logts N55 1re Tranche"). A French ordinal written in capitals now takes its French abbreviation (Académie française, Imprimerie nationale): "1ER" reads "1er", "1ERE" "1re", "4EME" and "4EM" "4e"; only 1 takes "er" or "re", and "1EME" reads "1er". Before a month it is a date, always "1er" with no leading zero ("01 ERE NOVEMBRE" reads "1er Novembre"). It read "1ere" and "4eme" before. Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 31e330e: Ten point-of-sale values now keep "POS" (plan d'occupation des sols) and the "ABK" shop-name acronym in capitals ("Hai Yasmine POS 52" instead of "Hai Yasmine Pos 52"), now that both are on the shared casing keep-list. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings.
- 51a59c8: Casing rule fixes re-cased from the published source: 367 agency and point of sale values change (6 `name`, 361 `address`), in JSON, CSV and GeoJSON ("103 Hay El BADR Zone 05 Chlef" becomes "103 Hay El Badr Zone 05 Chlef"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 2d42978: Four point-of-sale addresses now keep "UV" (unité de voisinage) in capitals ("Cite UV 21" instead of "Cite Uv 21"), now that UV is on the shared casing keep-list. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings.

### Patch Changes

- 8168ccd: README: points of sale stay a commune-level directory; note why geocoding does not place them (en/fr/ar).

## 2.1.3

### Patch Changes

- 05a1ffb: Re-pull the Mobilis store locator, retrieved 2026-10-25: 164 agencies + 12,180 points of sale, identical.

  Source: Mobilis (mobilis.dz) store locator, all 69 wilayas walked for both categories. Previous pull 2026-08-31; the locator had been unreachable from outside Algeria since, and this one ran over an Algerian connection.

  **The directory came back byte-identical.** `data/agences.json` and `data/pdv.json`, and their CSV and GeoJSON mirrors, are the same bytes that shipped on 2026-08-31: 164 agencies and 12,180 approved points of sale, nothing added, nothing removed, no name changed in either script, no coordinate moved, no `geo_precision`, `geo_method`, wilaya or commune changed, and no id changed hands.

  The only field that moves is `retrieved` in `data/metadata.json`, and that is what the pull is worth: the directory is confirmed current as of 2026-10-25 rather than merely unrefuted since August.

  Worth reading as a property of the source rather than of the network: two months of a commercial retail estate with not one opening, closure, move or rename says the locator is a static export republished unchanged, so a later pull that is also identical is not independent confirmation. The 12,180 points of sale still carry no coordinates at source, so commune-level density remains the ceiling for them and nothing was geocoded from an address to pretend otherwise.

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 2.1.2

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

## 2.1.1

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 2.1.0

### Minor Changes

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

- Bundle TypeScript type definitions. `Agence`, `Pdv`, and `Metadata` interfaces plus typed loaders (`agences()`, `pdv()`, `all()`, `metadata()`) now ship with the package and resolve automatically via the `types` export condition. No runtime or data changes.

## 1.0.0

### Added

- The Mobilis sales network — 165 geocoded agencies + 12,180 approved points of sale across Algeria.
- 165 commercial agencies (_Agence Mobilis_): bilingual FR/AR name and address, with coordinates, in JSON, CSV, and GeoJSON.
- 12,180 approved points of sale (_points de vente agréés_): FR name, address, and commune, in JSON and CSV (the source carries no coordinates).
- Stable synthesized `id` (`{wilaya_code}-{seq}`); the Mobilis source id is kept as `code`; `wilaya_code` links to the GeoAlgeria divisions.
- JS API: `agences()`, `pdv()`, `all()`, `metadata()`.
- Source: Mobilis — ATM Mobilis (mobilis.dz/mapagence).
