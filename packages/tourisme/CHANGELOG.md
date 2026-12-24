# @geoalgeria/tourisme

## 2.3.0

### Minor Changes

- 886cdfc: **Migration.** Seventeen records leave the package and their ids are retired for good. They are never reused and have no forward, because the places were removed rather than merged: `attraction-172`, `attraction-386`, `attraction-478`, `attraction-827`, `attraction-928`, `attraction-1174`, `attraction-1177`, `attraction-1188`, `historic-391`, `historic-744`, `lodging-422`, `lodging-1057`, `lodging-1058`, `lodging-1059`, `lodging-1064`, `lodging-1368` and `lodging-1598`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it resolves to nothing by design.
  
  **Seventeen points whose name names no place are no longer published.** Each OpenStreetMap element was checked on the OSM API. The names were keyboard noise or fragments ("Hffvh", "Ne", "So", "Car m", "M RET", "Cette 1850 HMD", "Dr."), notes to self ("Rdv p1" to "Rdv p3", "beaux-parents"), a museum named after its own e-mail address ("venec"), and names that read as something other than the tag: a control post tagged as a viewpoint ("P_Contrôle"), a tax office and a slaughterhouse tagged as lodging ("Les impos", "Battoir") and a company tagged as a castle ("EPW-EREPEV"). One reads as a former anti-aircraft regiment ("ex 410 raa"). `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element, and a data test fails if one of these names comes back with a refresh. The statue "Le Conjadeur" in Jijel, a bronze fisherman from 1888, was checked too and stays.
  
  Counts: 4,241 records, down from 4,258. Attractions 1,192 from 1,200, historic sites 1,176 from 1,178, lodging 1,564 from 1,571. Every record is still geocoded.

### Patch Changes

- 9a1e480: Hostels, guest houses, motels, chalets, apartments and an alpine hut now carry the phone and website their OpenStreetMap entry gives. Until now only hotels kept them. 48 lodging records gain a phone and 6 a website, read again from the OpenStreetMap API on 19 December 2026. Two guest houses list an email address as their website, so that value is left out.
- 8b061e8: `lodging-574` now gives its website as `http://www.abc-hotel.net`. It was published without `http://`, so an app that used it as a link opened a broken address.

## 2.2.0

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- f18dc1a: Clearer data terms.
  
  - `sante` and `tourisme` are now licensed under the ODbL 1.0 as a whole (`MIT AND ODbL-1.0`), because both are derivative databases of OpenStreetMap. The Ministry of Health registry and the ASAL thermal springs inside them stay factual public listings: credit the ministry or ASAL as the source.
  - The ministry and agency registers (`agriculture`, `aviation`, `emploi`, `enseignement-superieur`, `formation-professionnelle`, `industrie-pharmaceutique`, `jeunesse`, `sports`) no longer say their records are "© the ministry, redistributed for reference". They are factual public listings: GeoAlgeria claims no rights over the facts, reuse them with credit to the source and to GeoAlgeria. The source states no open licence, so none is granted.
  - No data changed.
- 9f53fbc: Words written in ALL CAPS in place names and addresses are now in normal case ("FORAGE DAR OUAD" becomes "Forage Dar Ouad"): 423 values change across attractions, historic sites, lodging, parks and thermal springs (379 `name`, 40 `name_fr`, 4 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as APC, CPIE or SNVI, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 7 place values change (7 `name`), in JSON, CSV and GeoJSON ("Azib N'cheikh" becomes "Azib N'Cheikh"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- e11f0bc: **Migration.** `attraction-1032` ("CLF 3°RM"), a facility of the 3rd Military Region in Béchar that OpenStreetMap tags as a theme park, is retired and reserved in `data/retired-ids.json`, which grows to 89 reserved ids before the Mers el-Kébir fort brings it to 90. The project publishes no military location, so it leaves the package in JSON, CSV and GeoJSON, and its OpenStreetMap element is excluded by id in the build. It gets no `migrations` entry. The CIEES launch pads (`historic-737`, `historic-738`), launch pads of a French test range used from 1952 to 1967, stay as colonial-era heritage. The package publishes **4,259** sites (1,571 lodging, 1,200 attractions); the Mers el-Kébir retirement in the same release brings it to 4,258.
- 45720ab: **Migration.** `historic-376` (قلعة المرسى الكبير, Oran), the Mers el-Kébir fort inside the naval base in service, is retired and reserved in `data/retired-ids.json`, which grows to 90 reserved ids. The project publishes no military location, so it leaves the package in JSON, CSV and GeoJSON, and its OpenStreetMap element is excluded by id in the build. It gets no `migrations` entry. The package publishes **4,258** sites: 1,571 lodging, 1,200 attractions and 1,178 historic sites.
- e265794: **Migration.** Eight records leave the package and their ids are retired for good, never reused and with no forward, because the places were removed rather than merged: `attraction-48`, `attraction-72`, `attraction-152`, `attraction-475`, `attraction-509`, `attraction-510`, `attraction-511` and `lodging-994`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it is gone and resolves to nothing by design.
  
  **Placeholders are no longer published as names.** All eight are OpenStreetMap points with no other tag to name them from: three palm plots in Ouargla numbered "2-10" to "2-12" and described only as "palms", a hotel in Mostaganem named "2015", and four housing estates tagged as artworks or attractions: "435 logts" and "Cité 96 logts" in Algiers, "Cite 800 log chahmi" in Annaba, and a "logement lpp -chantier-" building site in Ouargla. `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element.
  
  **The Dahredj cave gets its name.** `attraction-847`, in Guelma, was named by its bare Wikidata item, "Q138820394", because the item has no English, French or Arabic label. It is now "Dahredj", from the item's only label, and carries the review fields that point to Wikidata and Wikipedia.
  
  The memorial named "1954-1962" (`historic-667`) is kept: the years of the War of Independence are its name. A data test now fails if a Wikidata item id, a housing estate tagged as an artwork or attraction, or a name made only of digits and dashes (memorials aside) comes back with a refresh.
  
  Counts: 4,291 records, down from 4,299. Attractions 1,217 from 1,224, lodging 1,585 from 1,586. Wilaya coverage is unchanged at 69 and every record is still geocoded.
- 4998184: **Migration.** Nine police places are retired and reserved in `data/retired-ids.json`, which grows to 88 reserved ids. On the lodging layer: `lodging-137` ("CRF Police Nationale"), `lodging-775` (نزل الشرطة), `lodging-859` ("Hôtel de la Mutuelle Générale de Police"), `lodging-893` ("Cité police", police housing), `lodging-1163` ("Hôtel de police Denoun"), `lodging-1197` (فندق ومحطة الشرطة), `lodging-1237` ("Centre de repos de la DGSN Boumerdès") and `lodging-1328` (مرقد الشرطة). On the attractions layer: `attraction-124` ("Bmpj", a judicial police brigade). The project publishes no military or police location, so they leave the package in JSON, CSV and GeoJSON, and their OpenStreetMap elements are excluded by id in the build. None gets a `migrations` entry. After this step the package publishes 4,260 sites (1,571 lodging, 1,201 attractions); a military retirement in the same release brings it to 4,259.
- 75d75b0: **Migration.** Twenty-two more records leave the package and their ids are retired for good, never reused and with no forward, because the places were removed rather than merged: `attraction-99` to `attraction-101`, `attraction-128` to `attraction-134`, `attraction-164` to `attraction-167`, `attraction-563`, `lodging-471`, `lodging-472`, `lodging-473`, `lodging-490`, `lodging-492`, `lodging-1107` and `historic-715`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it is gone and resolves to nothing by design.
  
  **Short label codes are no longer published as names.** All twenty-two are OpenStreetMap points named only by a block, plot or survey label, with no other tag to name them from: three artworks in Algiers named by a housing block ("ilot 661", "Îlot 661", "Îlot 616"), seven artworks "A1" to "B2" in Annaba, five points "CS1" to "Cs8" in Illizi, apartments "D1" to "D3", a chalet "F29" and a guest house "A13" in Algiers, a chalet "C5" in Oran and a monument "HR001" in Laghouat. Eight of them had already been deleted or stripped of their tags on OpenStreetMap. `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element.
  
  Lodging named after its housing estate ("Cité 617 logements", "Cité 200 logements") is kept: a rental may carry its estate's name. The islets named "3 Ilots" in Tipaza keep their name too. A data test now fails if a name made of one to three letters run straight into digits, or a bare "îlot" or "bloc" with a number, comes back with a refresh.
  
  Counts: 4,269 records, down from 4,291. Attractions 1,202 from 1,217, lodging 1,579 from 1,585, historic sites 1,179 from 1,180. Wilaya coverage is unchanged at 69 and every record is still geocoded.
- e227c2e: **Migration.** Twenty-two records leave the package and their ids are retired for good, never reused and with no forward, because the places were removed rather than merged: `attraction-39`, `attraction-40`, `attraction-41`, `attraction-42`, `attraction-43`, `attraction-44`, `attraction-45`, `attraction-46`, `attraction-47`, `attraction-49`, `attraction-50`, `attraction-51`, `attraction-52`, `attraction-53`, `attraction-54`, `attraction-55`, `attraction-56`, `attraction-57`, `attraction-58`, `attraction-170`, `attraction-171` and `lodging-465`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it is gone and resolves to nothing by design.
  
  **Points with no real name are no longer published.** All 22 are OpenStreetMap points, 20 in Algiers and 2 in Boumerdès, 21 tagged as artworks and one as an apartment, whose only name was an inventory code ("112PA123456,87,IN,INV", "118PA611425") or a bare number ("213406", "3"). No other tag named the place, so there was nothing to name them from. `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element, and a data test now fails if a register code, or an artwork named only by a number, comes back with a refresh.
  
  Counts: 4,299 records, down from 4,321. Attractions 1,224 from 1,245, lodging 1,586 from 1,587. Wilaya coverage is unchanged at 69 and every record is still geocoded.

### Patch Changes

- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.

## 2.1.0

### Minor Changes

- 47b15f3: **Migration.** Twenty-two records leave the package and their ids are retired for good, never reused and with no forward, because the places were removed rather than merged: `attraction-136`, `attraction-1193`, `attraction-1212`, `historic-251`, `historic-267`, `historic-385`, `historic-396`, `lodging-48`, `lodging-251`, `lodging-286`, `lodging-532`, `lodging-605`, `lodging-721`, `lodging-973`, `lodging-1028`, `lodging-1097`, `lodging-1113`, `lodging-1154`, `lodging-1155`, `lodging-1236`, `lodging-1544` and `lodging-1561`. The reserved set ships as `data/retired-ids.json`, which this package did not have before. If you hold one of these ids, it is gone and resolves to nothing by design.

  **Military places are out of scope for GeoAlgeria.** Owner decision of 2026-10-29: the project publishes no military location, so the military and gendarmerie facilities OpenStreetMap had mapped as tourism points are no longer published.

  Fifteen were on the lodging layer: eleven military hotels (Laghouat, Bechar, Blida, Alger, Djelfa, Constantine, Ouargla, Oran twice, Djanet and Barika), the national army rest centre in Boumerdes, the Cercle National de l'Armée in Alger, the military housing block in Mascara and the military residential quarter in Oran. Four were on the historic layer, none of them historic: military housing in Chelghoum Laid tagged as a castle, the Naval Forces Command in Alger tagged as an area, the Oued Athmania gendarmerie brigade tagged as a building, and a named army base in Tindouf tagged as a castle. Three more were gendarmerie nationale units the attractions layer had picked up, one as an artwork (Annaba) and two as viewpoints (El Oued, Touggourt).

  Records that only mention a military place are kept, and colonial-era military heritage is kept as heritage: `historic-4` (the former French army camp), `historic-707` (Bastion 18), `historic-252` (Caserne Bab Lakouas), `historic-818` (the old barracks) and `historic-1015` with `historic-1016` (two French colonial watchtowers) all stay, as do the other forts and city walls. `attraction-906` stays as well, because the Army Museum is a museum. So does `lodging-1528`, since a "base de vie" is a worker camp and not a military base.

  Counts: 4,326 records, down from 4,348. Lodging 1,587 from 1,602, attractions 1,245 from 1,248, historic sites 1,180 from 1,184. Wilaya coverage is unchanged at 69 and every record is still geocoded.

  **The exclusion lives in a build, so a refresh cannot undo it.** This package never had a fetcher, which is why hand-edited data files would have been the only way to remove a record. `packages/tourisme/scripts/build.mjs` is new: it re-emits the whole package offline from its committed records through the shared writer, applies `quality/overrides/tourisme.json` as every other package's build does, and holds the exclusion keyed on the OpenStreetMap element rather than on the published id, so a future pull that re-mints ids still keeps these places out.

- 895faea: **Migration.** Five park records leave the package because each one duplicated a national park the package already ships from OpenStreetMap. Their ids are retired for good and forward to the record that carries the park, in the `migrations` map of `packages/tourisme/data/retired-ids.json`: `park-25` to `park-2` (Belezma), `park-26` to `park-7` (Gouraya), `park-27` to `park-3` (Chréa), `park-29` to `park-6` (Djurdjura) and `park-31` to `park-1` (El Kala). If you hold one of the old ids, follow `merged_into`.

  **Why.** Each park came in twice: once as its OpenStreetMap boundary, with a measured point, and once as its Wikidata item, with a degree-minute point 0.7 to 7.7 km from the boundary's centre. Owner decision of 2026-10-29: the Wikidata copy merges into the OpenStreetMap record. The merge lives in `packages/tourisme/scripts/build.mjs` (`MERGED_WIKIDATA`), keyed on the Wikidata item, so a rebuild keeps it. Each OpenStreetMap record now also carries the Wikidata item in `refs.wikidata`.

  **One cave now exact.** `attraction-842` (grotte du Macchabée, Tizi Ouzou) moves 199 m, from the degree-minute Wikidata point (36.5, 4.3333333) to the cave entrance OpenStreetMap maps as node 3832451091 (36.4990808, 4.3314177), and ships `exact` / `osm`. Two independent sources place it there (ADR 0001): that node and the Wikidata item Q23805261. The correction is recorded in `quality/overrides/tourisme.json` with both sources as its evidence, and the record carries `review_status: "corrected"`.

  **Two thermal springs now exact.** `thermal-spring-61` (Hammam Beni Salah) and `thermal-spring-64` (Hammam Zatout), both El Tarf, leave ASAL's two-decimal points for the OpenStreetMap node named after each spring (nodes 1291639449 and 5579190621), 118 m and 468 m away; one open source each, recorded in `quality/overrides/tourisme.json`.

  Counts: 4,321 records, down from 4,326; parks 27 from 32. Precision: 4,286 exact, 35 approximate.

### Patch Changes

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 2.0.4

### Patch Changes

- f70ce29: Ten sites stop claiming `exact` on a coordinate the number itself disproves.

  A **rounded placeholder** is a coordinate a source rounded instead of measuring. One kind is easy to spot (35, 8 locates a degree square), and the other hides inside it: degrees and whole arcminutes with the seconds dropped, which survives a decimal-digit count because minutes divided by 60 leave a long tail. 36.6166667, 6.8833333 is 36°37'N 6°53'E, a cell about 1.5 km across, and it cannot be a per-site point.

  Ten tourisme sites carried such a value as `geo_precision: "exact"`: the caves `attraction-846` and `attraction-848`, the sites `historic-91`, `historic-144`, `historic-487`, `historic-746` and `historic-837`, and the national parks `park-25`, `park-29` and `park-31`. All ten now read `"approximate"`. The three parks are areas in any case, so a single point for them was never a facility point.

  Not one coordinate moves, and no record, field or id changes: `geo_precision` goes from 4,315 `exact` / 33 `approximate` to 4,305 / 43 over the same 4,348 geocoded sites. The claim is what was wrong, and the honest claim is the correction.

  The writer now applies this rule to every package on every emit, beside the shared-point rule it already applied, so a point on the whole-arcminute grid cannot be published as `exact` again.

## 2.0.3

### Patch Changes

- e056b8d: Reform-stale wilaya corrections (yasserstudio/geoalgeria.com#209): records whose source still files them under the wilaya their commune belonged to before the 2026 reform (law 26-06, JO 25; presidential decree 26-206, JO 40) now carry the current wilaya, with the commune the correction was derived from. Each is a reviewed decision in `quality/overrides/tourisme.json`, so a regeneration reapplies it and stops if the source's own value has moved. No id changes.

## 2.0.2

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

## 2.0.1

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 2.0.0

### Major Changes

- e84384a: Data v2 — one canonical record contract across every sector package (breaking schema overhaul).

  Every sector package now shares a single record shape defined by the new `@geoalgeria/schema` dependency, replacing the hand-written, drifted `types/index.d.ts` per package. Read [`packages/schema/MIGRATING.md`](https://github.com/yasserstudio/geoalgeria/blob/main/packages/schema/MIGRATING.md) before adopting `2.0.0`.

  - **Breaking record shape**: `wilaya_code` is a zero-padded **string** (`"16"`, not `16`); commune linkage is `commune_code` (string ONS code) + `commune`; coordinates are `lat`/`lng`; external ids collapse into `refs: { osm, wikidata, … }`; `id` is an opaque string unique within its file (no more global `{sector}:{WW}-{seq}` form). Every record ships in **JSON, CSV and GeoJSON**.
  - **Breaking `geo_precision`**: strictly `exact | approximate | null`, **null if and only if** the record has no coordinate; the old method vocabulary moved to a new `geo_method` field under the same null-iff rule. `exact` now requires ≥3 decimals and a point unique within its file — 409 records that could not carry that claim were downgraded to `approximate`.
  - **Honest metadata**: real per-source `retrieved` dates; licence URLs only where the source is genuinely open, `conditionsOfAccess` prose otherwise. A root `index.json` catalog and a `schema.org/Dataset` descriptor ship alongside the data.
  - **Data fixes**: the capital-coordinate 9-cycle swap repaired; 30+11 mislinked records relinked; emploi communes recovered; 972 previously-dropped tourisme values restored.

  Not part of this release: the core `geoalgeria` dataset and `@geoalgeria/telecom` predate this contract and stay on their current v1 versions until migrated.
