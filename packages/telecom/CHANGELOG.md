# Changelog

## 3.2.0

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- 54228dd: Arabic names for 5G coverage points and ATMs whose name is only a Commune of their wilaya, with at most a trailing number ("Dar El Beida_1" gets "الدار البيضاء 1"). Two new optional fields, `name_ar` and `name_ar_source` (always `derived`, from our Communes), in JSON, CSV and GeoJSON: 2,679 Mobilis, 154 Ooredoo and 59 Djezzy coverage points, and 678 ATMs (also in the `geoalgeria` postal mirror). Other names have no `name_ar` yet; they wait for a reviewed translation table. Ids and every other field are unchanged.
- 5c62f4a: 5G coverage site names and addresses are now written in normal case instead of ALL CAPS ("AIN BENIAN" becomes "Ain Benian"): 4,020 values change (3,285 `name`, 735 `address`) across the three operator files, in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as AADL and ZI, codes, numbers, the operators' `commune` labels and all Arabic fields stay exactly as published; ids are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 8 Coverage point values change (8 `name`), in JSON, CSV and GeoJSON ("Hai El BADR" becomes "Hai El Badr"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 4998184: **Migration.** Djezzy site `djezzy-978cf32ab9` ("Groupement gendarmerie nationale", El Khroub), whose point locates a gendarmerie command, is retired and reserved in `data/retired-ids.json`. The project publishes no military or police location, so the record leaves the package in JSON, CSV and GeoJSON, and the generator excludes the site id on every pull, logging each exclusion as `military` or `police`. A site whose label only names a neighbourhood ("Cite Police Sahraoui_1") stays. It gets no `migrations` entry. The package publishes **4,092** 5G records, 999 of them Djezzy.

### Patch Changes

- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.
- 6dd8355: Nine Djezzy 5G site names no longer show garbled characters. djezzy5g.dz publishes them double-encoded ("CitÃ© Mimouni" for "Cité Mimouni", "NÂ°02" for "N°02"); the generator now decodes them, and the validator refuses any published string that still holds garbled text. Eight decode exactly: `djezzy-330d059d1c` "El Kalaa Supérieur", `djezzy-40dc1fafe5` "Université 20 Aout 1955_Skikda", `djezzy-577d505fdd` "Cité Mimouni  Bordj El Kiffan", `djezzy-5a131f35f7` "Cite Universitaire N°02", `djezzy-6dde442f3f` "Hôtel Holiday Inn", `djezzy-8532f71e59` "Cité EPLF Beb Ezzouar", `djezzy-9d88d13c44` "Zone de Depôt" and `djezzy-ce1326cc10` "Micro_Hechemi_Bvn°3". The ninth, `djezzy-286cf94803`, lost a byte upstream and is corrected by review to "Cité Houaoura" (Sidi Moussa, Alger). Ids, points and every other field are unchanged, in JSON, CSV and GeoJSON.

## 3.1.1

### Patch Changes

- 292974c: In Salah (wilaya 53, its daira and its capital commune 5301) is now spelled إن صالح in Arabic, as decree 21-198 and the Civil Protection write it. The old spelling عين صالح stays in `data/name-history.json`, so a search for it still finds the record.

## 3.1.0

### Minor Changes

- 5980f9a: **Migration.** `djezzy-e5a11f8ee5` is retired and reserved in `data/retired-ids.json`, this package's first ledger. A project decision of 2026-10-29 keeps every military location out of GeoAlgeria, and that Djezzy site's own label pinpointed one, so the record leaves the package and its id is excluded in the generator before anything is published, which keeps it out of every later pull whatever the operator renames it to. It gets no `migrations` entry, because nothing in the project carries that point now. The published set is 4,093 records, Djezzy 1,000; the raw Djezzy capture stays at 1,001 rows, because the exclusion lives in the build and not in the evidence.

  Refresh 5G coverage from the three operator maps, retrieved 2026-10-27: 3,598 records to 4,094, 4,093 published after the retirement above.

  Sources: Djezzy `djezzy5g.dz/map.html`, Mobilis `mobilis.dz/map/5g/data`, Ooredoo `ooredoo.dz` `/o/c/communes`. Previous pull 2026-09-08. mobilis.dz drops TCP from outside Algeria and the fetcher is all or nothing, so this pass ran over an Algerian connection the Owner supplied.

  **Djezzy and Ooredoo did not change at all.** Both were re-pulled live and both payloads hash to exactly what was captured on 2026-09-08: `sources/telecom/manifest.json` keeps `9164e51a…` for Djezzy, 325,872 bytes and 1,001 rows, and `480b7625…` for Ooredoo, 166,332 bytes and 176 rows. Only their retrieval dates move. The whole diff is Mobilis.

  **Mobilis: 496 sites added, nothing lost.** The raw capture goes 2,428 to 2,927 rows and the published set 2,421 to 2,917, after the same two filters as the previous pull: 7 out-of-Algeria points dropped and 3 exact duplicate rows skipped. Zero records removed, zero coordinates moved, zero renamed, zero changes of `geo_precision`, `geo_method`, wilaya or commune. That is a real property rather than an artefact of the id scheme: an id is `mobilis-{coordinate-hash}`, so a site that moved even slightly would appear as one removal plus one addition. Mobilis republished its 2,421 existing points byte for byte and appended. The additions are spread over 52 wilayas, counted on the published records: Boumerdes 49, Oran 42, Constantine 37, Chlef 25, Alger 24, Blida 22, Mila 17, Bejaia 17, Djelfa 16, Setif 13, Tizi Ouzou 13 and Tlemcen 12 lead it, so this is a national build-out and not one city. All 496 arrive `exact` / `operator_map`, and `exact` rises from 3,395 to 3,885, by 490 rather than 496, because six of the new rows have their coordinates withheld by the review below. `approximate` stands still at 185.

  **`commune_ar` is now the official Arabic commune name, not the operator's spelling of it.** 109 records present in both pulls changed one field only, the operator's Arabic commune label, and the operator's new labels were worse than its old ones: scored against the Arabic commune names in `packages/dataset`, which is the national registry rather than an opinion, 83 of the 109 matched the registry before and only 53 after. The regressions were mechanical, a definite article prepended to a name that already carried one (`الميلية` to `ال الميلية`, `الكريمية` to `ال الكريمية`, `العريشة` to `ال العريشة`), a word duplicated (`فلفلة` to `فلفلة فلفلة`), or a different commune entirely (`بئر الويدان` to `بئر العرش`, the registry's name for commune 1908 in wilaya 19 and nothing in Skikda).

  Mirroring that column meant shipping that, so the generator no longer mirrors it. Wherever a record resolves to a canonical commune, `commune_ar` is that commune's registry name; where nothing resolves, the operator's own label publishes unchanged. Resolution is the commune code when the record carries one, then an exact current or former commune label inside the declared wilaya, then two operator spellings telecom pins by hand with their evidence, `FIL FILA` for commune 2130 Filfila and `BIR EL OUIDEN` for 2129 Bin El Ouiden, neither of which differs from a registry label by punctuation alone. The pass runs after the review ledger, so a record whose wilaya a reviewed correction settled is resolved against the corrected wilaya: that is what moves `TAKHMARET` to `تخمارت` once the row sits in wilaya 14. Containment is deliberately not a resolution path: of the 89 records whose point falls inside exactly one commune outline, 69 name something other than that commune, usually a neighbourhood inside it (`BAINS ROMAINS` inside Hammamet, `HAMMA ANASSERS` inside Mohamed Belouzdad), and relabelling those would change what a record says rather than how it spells it.

  An Arabic-only match gets one more check: that column is the one the operators rewrite, so where the French label does not resolve and the Arabic one does, the record's own point has to not refute the commune it resolved to. 237 records take that path and 236 are corroborated. The one refusal is `mobilis-022a883976`, which calls itself DELY BRAHIM and carries دالي ابراهيم, the registry name of commune 1623 Dely Ibrahim, while its point sits inside 1652 El Achour: it falls back to the operator's own label, so it publishes دالي إبراهيم where the three corroborated DELY BRAHIM rows publish دالي ابراهيم.

  **3,013 of the 4,093 records take the registry name, 56 keep the operator's label and 1,024 have no Arabic label to publish**, Djezzy publishing no commune at all and 24 Ooredoo communes resolving to nothing. Against the published 3.0.2 data this moves `commune_ar` on 310 of the 3,598 records both versions carry: 158 Mobilis rows trade one spelling for another, and 152 Ooredoo rows that shipped `null` now carry a registry name. The Dely Brahim refusal above is not one of them: it published دالي إبراهيم in 3.0.2 and publishes it still, because falling back to the operator's label is what that row already did. No other field changed on any record present in both pulls, and no id moved: an id hashes the coordinates and the French commune, never the Arabic one.

  The rule also found two typos in the commune registry itself, repaired in `packages/dataset` through `scripts/lib/commune-name-ar-repairs.mjs`: commune 3401 Bordj Bou Arreridj carried برج بوعريرج against the برج بوعريريج its own wilaya carries in `wilayas.json`, and 3301 Illizi carried إيليزي against that table's إليزي. 22 and 3 of these 5G records were publishing the unrepaired spellings.

  **Wilaya 62, Bir El Ater, appears for the first time, as a reconciliation and not a new region.** `wilayas_covered` goes 66 to 67. Its three records are Mobilis rows published under `source_wilaya_code` 12, Tebessa, the pre-2026 mother wilaya, whose commune is Bir El Ater, 1202. The existing reconciler moved them on an exact commune match plus polygon containment, and `source_wilaya_code` preserves what the operator said. Mobilis has not started publishing the 2026 wilayas; the repo does the translation. That reconciled set grows from 31 records to 40.

  **Eleven of the 496 new sites declared a wilaya their own coordinate contradicted, and all eleven are triaged with evidence rather than blessed.** `research/_wilaya-containment/record-exceptions.json` is unchanged at 302: not one row was added to the residual. The decisions are in `quality/overrides/telecom.json`, each with the operator capture and the Journal officiel it rests on, and each published record carries its review receipt.

  Five are a stale wilaya label over a point and a commune that agree, so the wilaya is corrected and the coordinates are kept. Three GOLEA sites move from 47 Ghardaia to 58 El Meniaa: GOLEA is the pre-2019 name of El Meniaa, canonical commune 5801, the operator's own Arabic label for the rows is المنيعة, and the same capture files eleven rows under wilaya 58 for the same oasis (nine EL MENIA, one EL MENIAA, one HASSI GARA), and the nearest to each of these three pins is an EL MENIA row 598 to 758 m away. One Chelalet El Adhaoura site moves from 26 Medea to 67 Ksar El Boukhari, where the 2026 reform put commune 2618; the reconciler missed it on spelling alone, operator `chellalat el adhaoura` against canonical `chelalet el adhaoura`, which is why three other 26 to 67 rows in this capture reconciled and this one did not. One Boudouaou site moves from 16 Alger to 35 Boumerdes, a plain operator error and no reform: commune 3502 has been in Boumerdes since 1984, the same capture publishes eight other BOUDOUAOU rows under 35, the nearest 999 m away (upstream id 32182), and this row alone says Alger.

  Six are the opposite case, a point the operator's own commune and wilaya both contradict, so the coverage record is kept and the coordinates are withheld, as for the 18 reviewed Djezzy rows. The six RAS EL MA rows are one consecutive block of upstream ids, 34092 to 34097, all carrying longitude exactly -1.289 while their latitudes vary, and the same capture's four other RAS EL MA rows carry six-figure longitudes between -0.838 and -0.777. -1.289 is a frozen column in the feed, about 41 km west of commune 2223, which is why those points landed in 63 El Aricha. `geocoded_count` is therefore 4,069 of 4,093, 99.4%, and the accuracy review's `missing_coordinate` candidates for telecom go 18 to 24 with every other geometric verdict unchanged record for record.

### Patch Changes

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 3.0.2

### Patch Changes

- e056b8d: Reform-stale wilaya correction (yasserstudio/geoalgeria.com#209): one Mobilis 5G point at Tin Zaouatine was published under Tamanrasset, the wilaya its commune belonged to before the 2019 reform (law 19-12, JO 78), while its coordinate is 122 km inside In Guezzam. It now carries wilaya 54, as a reviewed decision in `quality/overrides/telecom.json`. No id changes.

## 3.0.1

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

## 3.0.0

### Major Changes

- a8864c8: Withhold 18 Djezzy coordinates whose published points contradict their operator-assigned wilayas and site labels. The coverage records and review evidence remain available, while `lat`, `lng`, `geo_precision`, and `geo_method` are now nullable so consumers cannot display known false locations.

### Patch Changes

- 5e0577b: Correct the wilaya linkage of two Mobilis 5G points: Takhemaret to Tiaret (14) and Taoura to Souk Ahras (41). Preserve operator coordinates and stable IDs; retain source evidence and guard corrections against changed upstream records.

## 2.2.0

### Minor Changes

- fb222be: Refresh operator-published 5G coverage to the 2026-09-08 snapshots: Mobilis grows from 1,919 to 2,421 valid points, while Djezzy remains at 1,001 and Ooredoo at 176. The combined dataset now contains 3,598 points.

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 2.1.0

### Minor Changes

- fcef34c: 5G coverage refreshed from the operators' maps (2026-08-02 capture): 2,798 to **3,096** points. Mobilis grew 1,621 to **1,919** after a bulk re-survey on their side (1,273 sites kept, 646 added, 348 removed or moved; ids are content-deterministic, so a moved coordinate counts as remove + add). First Mobilis 5G points in **Beni Abbes** and **In Guezzam**; largest gains in Tlemcen (+29), Constantine (+23) and Tiaret (+17). Djezzy (1,001) and Ooredoo (176) are unchanged, re-verified against their maps the same day.

  Feed hygiene: the new Mobilis export ships 77 exact duplicate rows (same coordinates + commune) and 4 out-of-Algeria points; the fetcher now drops duplicates explicitly and logs both counts separately. Per-source `retrieved` dates in `metadata.json` now track each fetch run instead of the frozen 2026-06-13 cutover date.

  No API or shape changes: record contract, file layout and loaders are exactly as in 2.0.0.

## 2.0.0

### Major Changes

- d88deab: Data v2: telecom adopts the canonical contract, closing out the last v1 holdout. This supersedes the "not part of this release" note in the sibling packages' 2.0.0 changelogs; see `packages/schema/MIGRATING.md` for the contract.

  **Breaking layout.** `data/coverage/5g/{sites,djezzy,mobilis,ooredoo}.json` becomes `data/5g-{djezzy,mobilis,ooredoo}.json`, each with its own CSV and GeoJSON mirror. The `sites.json` union file is gone: it was a pure concatenation of the three operator files; use `coverage()` or concatenate the per-operator files (ids are operator-prefixed, collision-free).

  **Breaking record shape.** `source` is now a short key into `metadata.sources[]` (was the operator map URL). Records gain `geo_precision`/`geo_method`: Ooredoo's commune-level points are `approximate` (`operator_commune_point`), and a handful of coarse or coincident Djezzy points are demoted to `approximate`; the rest are `exact` (`operator_map`).

  **Breaking metadata.** `data/metadata.json` is the canonical v2 shape: `schema_version`, `sources[]` with per-source licence, retrieval date and pinned official evidence, `record_count`/`entities[]`/`precision`/`bbox`, and `by_operator`/`by_technology` stats replacing the old `coverage["5G"]` block. `updated` keeps the honest 2026-06-13 operator-map snapshot date.

  JS API signatures are unchanged: `coverage(technology?)`, `coverageByOperator(operator, technology?)`, `technologies()`, `metadata()`.

## [Unreleased]

### Changed

- **5G coverage refreshed from the operators' maps** — 1,681 → **2,798** points across **58** wilayas (was 56). Mobilis grew 504 → 1,621 with the ongoing 5G rollout; Djezzy (1,001) and Ooredoo (176, commune-level) unchanged. Data only; not yet republished to npm. _(PR #104)_

### Fixed

- **Djezzy fetcher** — `fetchDjezzy` now drives a real browser (`agent-browser`) and reads the page's already-decrypted `wilayas`, because node `fetch` to djezzy5g.dz is blocked at the network layer (same pattern as the Ooredoo fetcher). Produces byte-identical output (1,001) to the previous XOR-decode path, so no key/version maintenance in the fetcher. _(PR #104)_

## 1.0.0

### Added

- Algeria mobile-network coverage — 1,681 5G coverage points across 56 wilayas, from the operators' own coverage maps.
- Djezzy (1,001) and Mobilis (504) at cell-site level; Ooredoo (176) at covered-commune level. Coordinates, wilaya/commune linkage, in JSON, CSV, and GeoJSON.
- Deterministic `id` (`{operator}-{coordinate-hash}`), stable across re-fetches; `wilaya_code` links to the GeoAlgeria divisions.
- Coverage is namespaced by technology (`coverage/5g/`) so future generations are additive.
- Bundled TypeScript types. JS API: `coverage()`, `coverageByOperator()`, `technologies()`, `metadata()`.
- Sources: Djezzy (djezzy5g.dz), Mobilis (mobilis.dz/map/5g), Ooredoo (ooredoo.dz).
