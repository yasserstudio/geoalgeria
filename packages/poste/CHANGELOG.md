# Changelog

## 3.0.0

### Major Changes

- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- 54228dd: Arabic names for 5G coverage points and ATMs whose name is only a Commune of their wilaya, with at most a trailing number ("Dar El Beida_1" gets "الدار البيضاء 1"). Two new optional fields, `name_ar` and `name_ar_source` (always `derived`, from our Communes), in JSON, CSV and GeoJSON: 2,679 Mobilis, 154 Ooredoo and 59 Djezzy coverage points, and 678 ATMs (also in the `geoalgeria` postal mirror). Other names have no `name_ar` yet; they wait for a reviewed translation table. Ids and every other field are unchanged.
- bac0880: Every post office has its name and address in Arabic, says where that Arabic comes from, and garbled text is repaired (ADR 0007, every field in three languages).
  
  - **New `name_ar_source` and `address_ar_source`** on every post office. `name_ar` is Algérie Poste's own (`"publisher"`, 3,890 offices), or the Arabic commune when the office name only repeats the commune's (`"derived"`, 4 offices that had none). `address_ar` is `name_ar` or `commune_ar` when the address only repeats one of them (`"derived"`, 740 offices). Every other office now has our reviewed translation (`"translation"`): 13 names and 3,167 street addresses, so no post office has a `null` `name_ar` or `address_ar`, and the validator requires both. Streets named after a person use the published Arabic form for national figures (العربي بن مهيدي, عبان رمضان) and our own spelling otherwise.
  - **Garbled text repaired.** 133 addresses where BaridiMap's text was encoded twice ("CitÃ©", "NÂ°") now read as meant ("Cité", "N°"); two that lost a byte are corrected by reviewed decisions. The validator refuses garbled text in a post office name or address, an Arabic value without its source, and a derived value that is not the record's own name.
  
  **Migration.** Additive: no field is removed or renamed, and no id changes. `name_ar` and `address_ar` (and their sources) are never `null` now; their TypeScript types narrow from `string | null` to `string`. The post office CSV gains `name_ar_source` after `name_ar` and `address_ar_source` after `address_ar`, so a reader that indexes columns by position must read them by name. 135 `address` values change text; no name changes.
- 31e330e: One ATM name keeps "ABK" in capitals ("El Emir ABK" instead of "El Emir Abk"), now that ABK is on the shared casing keep-list. Poste replays its committed records, so the value is restored from the source text ("EL EMIR ABK"). Minor rather than patch because a reader that matches these values exactly, case included, sees new strings.
- 4e0b625: Post office and ATM names and addresses are now written in normal case instead of ALL CAPS ("CITE 20 AOUT" becomes "Cite 20 Aout"): 9,751 values change, only in `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms, codes, numbers, commune and wilaya labels and every Arabic field stay exactly as Algérie Poste writes them. The fetcher cases on a live pull and on a `--cache` replay alike, and the review ledger's name and address values are written in the cased form. One exception: "EP" (établissement postal) is written "Ep" in 8 office names, because the shared keep-list cannot hold it while other packages use "EP" for "épouse".
- 02a0344: Ordinals re-cased from the published source: 2 post office values change (2 `address`), in JSON, CSV and GeoJSON ("1ere Plage de Terga" becomes "1re Plage de Terga"). A French ordinal written in capitals now takes its French abbreviation (Académie française, Imprimerie nationale): "1ER" reads "1er", "1ERE" "1re", "4EME" and "4EM" "4e"; only 1 takes "er" or "re", and "1EME" reads "1er". Before a month it is a date, always "1er" with no leading zero ("01 ERE NOVEMBRE" reads "1er Novembre"). It read "1ere" and "4eme" before. Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged. Both addresses keep their Arabic from the translation table.
- d6844fb: "EP" now stays in capitals in 8 mobile post office names, in JSON and CSV, and in GeoJSON for the 6 that have coordinates ("Jijel Ep Itinerant 1" becomes "Jijel EP Itinerant 1"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 288 post office and ATM values change (100 `name`, 188 `address`), in JSON, CSV and GeoJSON ("Alger 1ER Mai" becomes "Alger 1er Mai"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged. The Arabic address table now matches a recased value whose ordinal was joined, so translated addresses such as "Rue 1er Novembre Boudouaou" keep their Arabic.
- 5ee3006: Refreshed from BaridiMap on 12 December 2026. Post offices are unchanged. Each ATM's `status` is now Algérie Poste's live status code at the time of the refresh ("OPEN" for 1,672 of 2,023 ATMs, "CLOSED (COMMS PROBLEM)", "CLOSED (IN SUPERVISOR MODE)", "UNKNOWN" and a few other "CLOSED (...)" codes) instead of the undocumented "1" every ATM carried before; the `AtmStatus` type lists them and stays open to new codes. 22 ATMs have new names from Algérie Poste ("Kouba RP Indoor" is now "CHU Kouba"). Ids and coordinates are unchanged.
- 4998184: **Migration.** ATM `13502` ("Direction Police Judiciaire Chateau Neuf", Ben Aknoun), which stands inside the judicial police directorate, is retired and reserved in `data/retired-ids.json` and in the `geoalgeria` mirror under `data/poste/`. The project publishes no military or police location, so the record leaves both packages in JSON, CSV and GeoJSON, and the generator excludes the operator's id on every refresh. It gets no `migrations` entry, because nothing in the project carries it now. The packages publish **2,022** ATMs beside 3,907 post offices.

### Patch Changes

- 9d663d2: Two post offices in Blida no longer carry each other's Arabic commune name. Algérie Poste publishes `1768` (Djebabra, commune `0929`) with عين الرمانة and `2386` (Ain Romana, commune `0928`) with جبابرة. A reviewed correction now gives each its commune's own Arabic name from the national commune table, جبابرة for `1768` and عين الرمانة for `2386`, and marks `commune_ar_source` as `"derived"`; both records carry `review_status: "corrected"`. Of 3,907 offices these are the only two whose Arabic commune name is another commune of the same wilaya; the other differences are spelling variants and stay as published. Ids, codes and every other field are unchanged, in JSON, CSV and GeoJSON.

## 2.4.0

### Minor Changes

- 1dff23d: Post offices gain `address_ar`, and `name_ar` is now nullable.

  **Migration: `name_ar` on post offices is now nullable.** It was `string`; it is now `string | null`, and 17 of 3,907 offices carry `null`. Those 17 held the text "NULL" or an empty string, which was never an Arabic name. If you do `office.name_ar.trim()` or `office.name_ar.length`, guard it: `office.name_ar?.trim()`, or fall back to `office.name`. TypeScript consumers under `strictNullChecks` will see this at compile time; plain JavaScript will see it at runtime. ATMs are unchanged.

  - **New `address_ar` on every post office.** When an office's `address` only repeats its own name or its commune's (739 of 3,907), `address_ar` is that name's `name_ar` or `commune_ar`, as Algérie Poste publishes it on BaridiMap. Every other office has `null`; no address is transliterated.
  - The `geoalgeria` mirror of the postal data carries the same change.

## 2.3.0

### Minor Changes

- de04d27: Refresh poste from baridimap.poste.dz, retrieved 2026-10-25, remove three military locations and place three ATMs at their post office: 3,907 post offices and 2,023 ATMs.

  **Migration.** Three ids are retired and reserved forever in
  `packages/poste/data/retired-ids.json`. They forward nowhere: the records are
  removed, not merged, so a consumer holding one of these keys finds it gone by
  design.

  | Retired id | File               | Record                                                                                                  |
  | ---------- | ------------------ | ------------------------------------------------------------------------------------------------------- |
  | `2532`     | `postoffices.json` | HOPITAL CENTRAL ANP, inside the Ain Naadja central military hospital                                    |
  | `13519`    | `atms.json`        | ECOLE NAVAL, inside the naval school at Mostaganem                                                      |
  | `13104`    | `atms.json`        | CRF SIDI FREDJ, inside the army's family rest centre (Centre de Repos Familial) at Sidi Fredj, Staoueli |

  The project publishes no military location. The exclusion lives in the build
  (`packages/poste/scripts/fetch.mjs`, `MILITARY_IDS`), keyed on the operator's own
  id, which is the published id too, so every later refresh drops them again. An
  office whose ADDRESS merely names the ANP or the gendarmerie is unaffected, and
  so is `404` ("AHCENE ASKRI"), whose name is a person's.

  `distinct_postal_codes` reads 3,999 from 4,000 because `16105` was carried by
  that one office and by nothing else.

  **The refresh itself.** Previous pull 2026-06-08, and the source has been geo-blocked from outside Algeria since; this one ran over an Algerian connection. The office table came back byte-identical, so every change on the refresh side is on the ATM side: 2,025 ATMs from 2,026.

  **One removal.** `13950` ("LA DG", Dar El Beida) is absent from the live `/atms` response rather than behind a failed link, so it is delisted rather than carried over. It predates the retired-id ledger this release introduces for the package and is not reserved in it.

  **One move.** `1230` ("GUTTARA", Ghardaïa) moved 702 m, to (33.1618011, 4.6927056). Algérie Poste publishes its own pins, so the new point ships `exact` / `baridimap` exactly as the old one did.

  **One wilaya pinned by review.** `10848` ("ZMALET EL EMIR AEK") publishes wilaya 64 and commune 1409. The rebuild would have returned it to 14 with no commune: the shared current-wilaya reconciliation needs an exact current or official ONS commune label, and the operator's "Z'MALET EL EMIR AEK" is not one. Containment still places the point inside 64, whose mother wilaya is the 14 the operator states, so the correction is recorded in `quality/overrides/poste.json` against baridimap and the two Journal officiel reform issues. As with the ledger's other reform corrections, that record now carries `review_status` rather than `source_wilaya_code`, so the derived reconciliation set reads 89 instead of 90.

  **Three ATMs placed at their post office.** BaridiMap lists `1513` ("BARAKI 2"), `1772` ("AHMER EL AIN") and `2335` ("AIN TAYA") with no coordinate. Each one now carries its host post office's own BaridiMap point (offices `748`, `234` and `206`: same postal code, and the same name or, for "BARAKI 2", the office's second machine beside ATM `1512`). They ship `exact` with `geo_method: "baridimap_host_office"`, which says the point is the office building's and not a survey of the machine. An ATM that later gains its own coordinate upstream keeps it. The mapping is `ATM_HOST_OFFICE` in `packages/poste/scripts/fetch.mjs`. ATMs with no coordinate go from 5 to 1 (`15792`, closed, with no office on file for its postal code).

  **Three post offices placed on OpenStreetMap.** BaridiMap lists `2905` (EL BIAR ALI KHODJA), `2458` (KRIM BELKACEM, Tizi Ouzou) and `3062` (CLUB DES PINS) with no coordinate. Each now carries its own OpenStreetMap post office node, read at a recorded version (`OFFICE_OSM_POINT` in `packages/poste/scripts/fetch.mjs`), `exact` / `osm_node`: El Biar on its address, house number, postal code and class; Krim Belkacem on two Votes, the node and BaridiMap's own point for ATM `2139`, 17 m away; Club des Pins on its name. Club des Pins is a suburb of Chéraga and its node lies inside Chéraga's outline, so its commune is corrected from STAOUELI (1645) to CHERAGA (1650) in `quality/overrides/poste.json`. Offices with no coordinate go from 16 to 13; the rest are mobile post units and two port offices with no open source.

  **Offline replay.** `node scripts/fetch.mjs --cache` now re-emits the package from
  the records it already ships, with no network, which is how the removal above was
  applied: BaridiMap is geo-blocked from outside Algeria and this package has no
  raw capture under `sources/`. A replay with nothing excluded reproduces what it
  read byte for byte, and it reuses the committed dates rather than stamping a
  `retrieved` no request was made on.

### Patch Changes

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 2.2.0

### Minor Changes

- e744d65: Three post offices are named after the places their own fields name.

  BaridiMap glued a dash to a word inside the Arabic name instead of separating two
  halves of it, so folding the dash would have published a separator that was never
  there:

  - `2298` read `عين –الزانة`, with the dash inside the commune name itself, and
    now reads `عين الزانة`, which is its own `commune_ar` and its Latin `AIN ZANA`.
  - `3935` read `برج –بو-عريريج - أخروف`, which split the wilaya name in two, and
    now reads `برج بوعريريج - أخروف`: `commune_ar` is `برج بوعريريج` and the Latin
    name `BORDJ BOU ARRERIDJ AKHROUF`, so the farm is the only real separator.
  - `725` read `سوق أهراس –درايعية أحمد-`, where the separator is real and the
    glued dash and the trailing hyphen are not, and now reads
    `سوق أهراس - درايعية أحمد`.

  The source word order is kept in all three, the Latin `name` was always correct
  and is unchanged, and so are ids, coordinates, codes, postal codes and counts.
  The `geoalgeria` postal mirror follows, byte-identical as always.

  Each correction is a reviewed entry in `quality/overrides/poste.json`, so it
  survives the next BaridiMap pull and declines to apply if the upstream name
  moves. That gives `postoffices.json` the four review fields `atms.json` already
  carries, `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`,
  declared optional on `PostOffice` as they are on `Atm`. **`csv/postoffices.csv`
  gains those four columns**, which is why this is a minor rather than a patch: the
  columns are appended, every existing column keeps its position, and no value
  changes. A consumer reading the CSV by header name is unaffected; one reading a
  fixed column count is not.

## 2.1.4

### Patch Changes

- e056b8d: Reform-stale wilaya corrections (yasserstudio/geoalgeria.com#209): records whose source still files them under the wilaya their commune belonged to before the 2026 reform (law 26-06, JO 25; presidential decree 26-206, JO 40) now carry the current wilaya, with the commune the correction was derived from. Each is a reviewed decision in `quality/overrides/poste.json`, so a regeneration reapplies it and stops if the source's own value has moved. No id changes.

## 2.1.3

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

## 2.1.2

### Patch Changes

- 68a06ac: Correct reviewed current-Wilaya assignments for the Annaba airport, Algérie Poste offices and ATMs, and Ministry of Youth and Sports establishments while preserving differing Source codes and keeping the flagship Poste mirror synchronized.

## 2.1.1

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 2.1.0

### Minor Changes

- 64b10a1: Replace duplicated and missing `code_commune` values with the 1,541 unique codes from the official ONS 2021 Code Géographique National. Cascade the corrected foreign keys through every linked dataset, preserve Algérie Poste's differing provider-native values, enforce the SQL and repository-wide FK contracts, retain the 2021 mother-wilaya prefix for communes promoted in later reforms, and document the code contract.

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

- Bundle TypeScript type definitions. `PostOffice`, `Atm`, and `Metadata` interfaces plus typed loaders (`postOffices()`, `atms()`, `metadata()`) now ship with the package and resolve automatically via the `types` export condition. No runtime or data changes.

## 1.0.2

### Patch Changes

- Docs: value-led READMEs, official source citation for the 69-wilaya reform (Law n° 26-06, Journal Officiel n° 25 of 5 April 2026), and fixed post-restructure links/badges. No data changes.

## 1.0.1

### Changed

- Corrected `repository`/`bugs` links to the package's real home,
  `github.com/yasserstudio/geoalgeria` (the data monorepo). No data changes.

## 1.0.0

### Added

- 3,908 post offices sourced from Algérie Poste (baridimap.poste.dz) — real
  postal codes, bilingual (FR/AR) names, coordinates, commune/wilaya linkage
- 2,026 ATMs (DAB) with the same linkage
- Export formats: JSON, CSV, GeoJSON
- npm package with helper accessors
