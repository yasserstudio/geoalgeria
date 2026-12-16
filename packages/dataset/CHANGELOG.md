# Changelog

## 3.0.0

### Major Changes

- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- 4e0b625: The postal mirror in `data/poste/` is regenerated from `@geoalgeria/poste`: post office and ATM names and addresses are now written in normal case instead of ALL CAPS ("CITE 20 AOUT" becomes "Cite 20 Aout"), 9,751 values in `name` and `address` only. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Arabic fields, codes and commune labels are unchanged.
- 02a0344: Ordinals re-cased from the published source in the post office mirror: 2 post office values change (2 `address`), in JSON, CSV and GeoJSON ("Cite El Nedjma 07eme Tranche" becomes "Cite El Nedjma 07e Tranche"). A French ordinal written in capitals now takes its French abbreviation (Académie française, Imprimerie nationale): "1ER" reads "1er", "1ERE" "1re", "4EME" and "4EM" "4e"; only 1 takes "er" or "re", and "1EME" reads "1er". Before a month it is a date, always "1er" with no leading zero ("01 ERE NOVEMBRE" reads "1er Novembre"). It read "1ere" and "4eme" before. Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged. Both addresses keep their Arabic from the translation table.
- d6844fb: The bundled post office data follows `@geoalgeria/poste`: "EP" now stays in capitals in 8 mobile post office names ("Jijel Ep Itinerant 1" becomes "Jijel EP Itinerant 1"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 288 post office and ATM values change (100 `name`, 188 `address`), in JSON, CSV and GeoJSON ("Bouira Cite El BADR" becomes "Bouira Cite El Badr"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged. The Arabic address table now matches a recased value whose ordinal was joined, so translated addresses keep their Arabic.
- 54228dd: Arabic names for 5G coverage points and ATMs whose name is only a Commune of their wilaya, with at most a trailing number ("Dar El Beida_1" gets "الدار البيضاء 1"). Two new optional fields, `name_ar` and `name_ar_source` (always `derived`, from our Communes), in JSON, CSV and GeoJSON: 2,679 Mobilis, 154 Ooredoo and 59 Djezzy coverage points, and 678 ATMs (also in the `geoalgeria` postal mirror). Other names have no `name_ar` yet; they wait for a reviewed translation table. Ids and every other field are unchanged.
- bac0880: Every post office has its name and address in Arabic, says where that Arabic comes from, and garbled text is repaired (ADR 0007, every field in three languages).
  
  - **New `name_ar_source` and `address_ar_source`** on every post office. `name_ar` is Algérie Poste's own (`"publisher"`, 3,890 offices), or the Arabic commune when the office name only repeats the commune's (`"derived"`, 4 offices that had none). `address_ar` is `name_ar` or `commune_ar` when the address only repeats one of them (`"derived"`, 740 offices). Every other office now has our reviewed translation (`"translation"`): 13 names and 3,167 street addresses, so no post office has a `null` `name_ar` or `address_ar`, and the validator requires both. Streets named after a person use the published Arabic form for national figures (العربي بن مهيدي, عبان رمضان) and our own spelling otherwise.
  - **Garbled text repaired.** 133 addresses where BaridiMap's text was encoded twice ("CitÃ©", "NÂ°") now read as meant ("Cité", "N°"); two that lost a byte are corrected by reviewed decisions. The validator refuses garbled text in a post office name or address, an Arabic value without its source, and a derived value that is not the record's own name.
  
  **Migration.** Additive: no field is removed or renamed, and no id changes. `name_ar` and `address_ar` (and their sources) are never `null` now; their TypeScript types narrow from `string | null` to `string`. The post office CSV gains `name_ar_source` after `name_ar` and `address_ar_source` after `address_ar`, so a reader that indexes columns by position must read them by name. 135 `address` values change text; no name changes.
- 5ee3006: Refreshed from BaridiMap on 12 December 2026. Post offices are unchanged. Each ATM's `status` is now Algérie Poste's live status code at the time of the refresh ("OPEN" for 1,672 of 2,023 ATMs, "CLOSED (COMMS PROBLEM)", "CLOSED (IN SUPERVISOR MODE)", "UNKNOWN" and a few other "CLOSED (...)" codes) instead of the undocumented "1" every ATM carried before; the `AtmStatus` type lists them and stays open to new codes. 22 ATMs have new names from Algérie Poste ("Kouba RP Indoor" is now "CHU Kouba"). Ids and coordinates are unchanged.
- 4998184: **Migration.** ATM `13502` ("Direction Police Judiciaire Chateau Neuf", Ben Aknoun), which stands inside the judicial police directorate, is retired and reserved in `data/retired-ids.json` and in the `geoalgeria` mirror under `data/poste/`. The project publishes no military or police location, so the record leaves both packages in JSON, CSV and GeoJSON, and the generator excludes the operator's id on every refresh. It gets no `migrations` entry, because nothing in the project carries it now. The packages publish **2,022** ATMs beside 3,907 post offices.

### Patch Changes

- 9d663d2: The postal mirror in `data/poste/` is regenerated from `@geoalgeria/poste`: post offices `1768` (Djebabra) and `2386` (Ain Romana) in Blida now carry their own Arabic commune names, جبابرة and عين الرمانة, instead of each other's as Algérie Poste publishes them. `commune_ar_source` is `"derived"` on both, with `review_status: "corrected"`. Nothing else changes.

## 2.8.0

### Minor Changes

- cfad15b: Wilaya boundaries now follow commune boundaries exactly. Both wilaya files are built from the commune outlines: each wilaya is the union of its own communes, so a wilaya boundary is the commune boundaries on either side of it, and neighbouring wilayas share one line and never overlap.

  - `data/geojson/commune-boundaries.geojson` (and the per-wilaya files in `data/geojson/commune-boundaries/`) is now one cleaned coverage: neighbouring communes share their boundary vertex for vertex, no two communes overlap (the worst pair overlapped by 1.03 km2 before), and no commune gains a detached fragment: a commune has more than one part only where OpenStreetMap draws one.
  - `data/geojson/wilaya-boundaries-detailed.geojson` is the exact union, 69 features, 7 of them `MultiPolygon` for coastal islands. Use it to find which wilaya a point is in.
  - `data/geojson/wilaya-boundaries.geojson` keeps its role as the light file for national maps, now simplified at 800 m as one network with coordinates at 4 decimals (it was the OpenStreetMap `admin_level=4` outline at 3 decimals). It still has 69 features, 68 `Polygon` and 1 `MultiPolygon` for Alger.

  The two earlier hand corrections (El Aricha out of Tlemcen, and the three communes moved to Touggourt and Ghardaïa) are now kept by construction, because commune membership draws the line. Against the old outline, measured as area on the sphere: in the detailed file Alger, the coarsest coast before, loses 11 km2 (1.4%) and every other wilaya moves by under 0.7%; in the display file Boumerdès loses 12 km2 (0.83%), Alger 6 km2 (0.76%), and every other wilaya moves by under 0.5%.

  `@geoalgeria/schema`'s point-in-wilaya check should be given the detailed file. Against it, every one of the 1,541 commune centres lies inside its own wilaya, and every capital lies inside its wilaya in both files. The burned-area totals in `data/fires/burned-area.json` move by one 21 ha cell in 20 wilaya-months along a boundary, where a cell's centre changed sides.

  Source: OpenStreetMap `admin_level=8` relations (ODbL 1.0, © OpenStreetMap contributors), Overpass `timestamp_osm_base` 2026-09-29T13:04:54Z, cleaned and dissolved with mapshaper 0.8.18.

## 2.7.0

### Minor Changes

- b398c46: Add `data/fires/burned-area.json`, read by `require("geoalgeria").burnedArea`: hectares burned per wilaya and month since January 2001, for the 69 wilayas. The burned cells are NASA MODIS MCD64A1 v061 (DOI 10.5067/MODIS/MCD64A1.061), counted inside the detailed wilaya outlines, so the file is ODbL 1.0. Cells that NASA MCD12Q1 land cover calls snow, barren or water are left out. National totals from 2002 to 2024 are within 1% of the GWIS country totals (EU JRC GWIS, CC BY 4.0, used as a check).
- 1dff23d: Post offices gain `address_ar`, and `name_ar` is now nullable.

  **Migration: `name_ar` on post offices is now nullable.** It was `string`; it is now `string | null`, and 17 of 3,907 offices carry `null`. Those 17 held the text "NULL" or an empty string, which was never an Arabic name. If you do `office.name_ar.trim()` or `office.name_ar.length`, guard it: `office.name_ar?.trim()`, or fall back to `office.name`. TypeScript consumers under `strictNullChecks` will see this at compile time; plain JavaScript will see it at runtime. ATMs are unchanged.

  - **New `address_ar` on every post office.** When an office's `address` only repeats its own name or its commune's (739 of 3,907), `address_ar` is that name's `name_ar` or `commune_ar`, as Algérie Poste publishes it on BaridiMap. Every other office has `null`; no address is transliterated.
  - The `geoalgeria` mirror of the postal data carries the same change.

### Patch Changes

- 292974c: In Salah (wilaya 53, its daira and its capital commune 5301) is now spelled إن صالح in Arabic, as decree 21-198 and the Civil Protection write it. The old spelling عين صالح stays in `data/name-history.json`, so a search for it still finds the record.

## 2.6.0

### Minor Changes

- 45dfe31: Dairas: `name_ar` is now set on 548 of 551 rows, up from 494: the 13 circonscriptions administratives of Algiers read from décret présidentiel 26-112, 31 more dairas from the Arabic table of décret exécutif 91-306, and 10 more from their seat commune's Arabic name (`seat_commune`). Two new `name_ar_source` values, `decree_26_112_ar` and `decree_91_306_ar`: code that lists every value of that field needs the two new ones.

## 2.5.0

### Minor Changes

- 726e0ba: Add `data/geojson/commune-boundaries.geojson`: a Polygon or MultiPolygon for all 1,541 communes, each carrying the same properties as `communes.geojson` plus `code_commune`, the commune's own code and the join key. Outlines come from the OpenStreetMap `admin_level=8` relations the repo already caches (pulled 2026-09-29, matched by `osm_relation_id`). Three communes with no cached outline (Souk Oufella 630, Collo 2110, Dhayet Bendhahoua 4703) take a geoBoundaries ADM3 polygon that passed five matching clauses, and Bir Touta (1634) takes the 27.6 km2 gap its neighbours leave in Algiers, which an independent geoBoundaries polygon matches at 0.996 shape overlap. No commune record or point changed. Contributed by [@dasezo](https://github.com/dasezo) in [#349](https://github.com/yasserstudio/geoalgeria/pull/349).

  Also add `data/geojson/wilaya-boundaries-detailed.geojson`: the 69 wilaya outlines dissolved from those commune outlines, so a wilaya border follows the communes at the same detail. The simplified `wilaya-boundaries.geojson` is unchanged.

  Also publish the same commune outlines cut by wilaya in `data/geojson/commune-boundaries/`, one file per wilaya code from `1.geojson` to `69.geojson`, so a map of one wilaya loads only that wilaya (Algiers: `commune-boundaries/16.geojson`). Each file holds the national file's features for that wilaya, unchanged, and is generated from it in the same build.

- fa42ee7: Add three fields to every row of `data/dairas.json`: `audit`, how far the daira's commune list is checked against the Journal officiel, and `name_ar` with `name_ar_source`. 210 dairas are `decree_table`, read from a whole-wilaya table of decree 26-253 (2026) or 21-198 (2021); 275 are `agrees_1991`, agreeing with decree 91-306 (1991) as amended by 92-66 where it applies, with later amendments not exhaustively searched; 66 are not graded (`status` null): the 13 Algiers dairas, reorganized by texts of 1997 to 2000 that this audit has not read, 43 that disagree with the 1991 table with no amending text found, and 10 that match it only weakly. Each graded daira cites the decree, article, page and the joradp.dz PDF. `name_ar` is set on 494 dairas, from the decree's Arabic table or the seat commune's Arabic name, and null on the other 57. No daira, commune or membership changed. The `Daira` type gains the same fields.
- 8ce345c: Add three fields to every row of `data/dairas.json`: `communes`, the member commune codes in ascending order (the same membership as each commune's `daira`); `seat_commune_code`, the member commune the daira is named after, set on 550 of 551 (null on Beni Maouche, whose one member is Beni-Mallikeche); and `kind`, `circonscription` for the 13 circonscriptions administratives of Algiers and `daira` for the other 538. No daira, commune or membership changed. The `Daira` type gains the same fields.
- 0d5b87c: Add `search(query, { limit, types })`: ranked Wilayas, Dairas and Communes for what a person typed. Names fold through `@geoalgeria/normalize`, now a dependency, so Arabic harakat, alef and hamza variants, taa marbuta and Latin accents or case no longer stop a match. Each result is `{ type, code, name_fr, name_ar, wilaya_code, match }`, where `match` is the Match class: `exact`, `prefix` (the query is a prefix of the name, at a word boundary) or `loose` (a match only once the Loose key folds the pairs a speaker may spell either way, taa marbuta with haa and alef maqsura with yaa). Results come exact first, then prefix, then loose; a Wilaya before a Daira before a Commune of the same class; then in name order. A Former name from `nameHistory` still finds its record, flagged `matched: "former"` when no current name matched as well. `limit` defaults to 10, `types` takes any of `"wilaya"`, `"daira"` and `"commune"`, and an empty query returns `[]`. A Daira's `name_ar` is `null` until Daira rows carry Arabic names.

  `search` loads the `@geoalgeria/normalize` ES module the first time it runs, so in plain Node it needs Node 20.19+ or 22.12+; bundlers handle it on any version. The new dependency declares Node 18+, so yarn v1 on Node 16 or older refuses to install this release; npm only warns. Nothing else in the package changed, and `findCommune` returns what it returned before.

- cd0f978: Add `wilaya_code_58` and `wilaya_code_48` to all 1,541 communes. They give the wilaya each commune was in on the 58-wilaya map (Law 19-12 to Law 26-06) and on the 48-wilaya map (Law 84-09 as it stood just before Law 19-12, with the 24 communes Ordonnance 97-14 moved into Algiers in 1997). Statistics published on an older map now join the current records directly. A commune of wilayas 1 to 48 that no reform moved keeps its code on all three maps. The fields appear in `communes_w*.json`, `algeria.json`, `geojson/communes.geojson`, the commune outlines, `csv/communes.csv` and the `communes` table of `sql/full.sql`. In the CSV and SQL they are two trailing columns, so every existing column keeps its position. `ecommerce/` does not carry them.

  Also add `data/wilaya-lineage.json`, read by `require("geoalgeria").wilayaLineage`. It has one row per current wilaya, giving its two earlier codes and the article of each text that sets them: Law 84-09, Ordonnance 97-14, Law 19-12, décret 21-117, Law 26-06 and décret 26-206. It also lists the 1997 transfers to Algiers and one recorded exception. Law 19-12 lists El Borma (3021) under Touggourt (55), but the ONS code keeps it in Ouargla (30), and the dataset keeps it in 30 on every map. The TypeScript types cover the new fields and the `WilayaLineage` shape.

### Patch Changes

- 16da915: The READMEs in English, French and Arabic show `search()`, the old wilaya codes and a daira's `audit` in the usage block. The post office and ATM counts in the READMEs and the package description now read 3,907 and 2,023, the counts the package ships, instead of 3,908 and 2,026. The Arabic README writes April as أفريل. No data changed.

## 2.4.1

### Patch Changes

- 1404464: Repair the Arabic name of two wilaya seat communes, which disagreed with their own wilaya.

  Commune 3401 Bordj Bou Arreridj carried `برج بوعريرج` while wilaya 34, the same place in `data/wilayas.json`, carries `برج بوعريريج`; commune 3301 Illizi carried `إيليزي` while wilaya 33 carries `إليزي`. `wilayas.json` is the decree-sourced table every package joins wilaya names on, so the seat commune is what moves. Applied through `scripts/lib/commune-name-ar-repairs.mjs` to all eleven carriers, 2 values each, no other field and no count touched. The eleventh is `data/wilaya-capitals.metadata.json`, which quotes its Capital commune's Arabic name beside the decree that fixed it and was absent from the carrier list, so the repair had not reached it; `test/commune-name-ar-discovery.test.mjs` now walks `packages/dataset/data` and joins every commune Arabic name it finds back to the registry, so the next unlisted carrier is found rather than reviewed for.

  Found by `@geoalgeria/telecom`, which now publishes the registry's Arabic commune name for every 5G record that resolves to a canonical commune: 22 records were publishing `برج بوعريرج` and 3 `إيليزي`.

  Worth recording because it cuts the other way: the ONS Code Geographique National 2021 capture this repository holds carries the unrepaired spelling for both (`برج بوعريرج`, and `ايليزى` for Illizi). These two repairs are therefore a deliberate correction of that table's orthography on the authority of `wilayas.json`, not a transcription fix. What is not defensible is the two sides of the repository naming the same place differently, which is what this closes; reversing the direction means repairing `wilayas.json` instead.

  Seven other packages carry one of the two spellings, and none of them is a copy of this table. In `banques`, `culture`, `mosquees`, `protection-civile` and `sante` it sits inside a facility's own `name`, `name_ar` or address, and in `formation-professionnelle` inside the source's own commune label: they take those strings from their own source, and this repair does not rewrite them. `poste` is the only one of the seven with a `commune_ar` field, and it already publishes both repaired spellings. One of them does read this table, though: `formation-professionnelle` places an establishment the portal left without a coordinate on the commune its own Arabic label names, joined on this table's Arabic names, and the portal still writes Illizi `إيليزي`. Rebuilt after this repair, record `01463` (Illizi Training Company) lost its commune point and the package dropped from 1,961 to 1,960 geocoded. Its generator now resolves a spelling the flagship shipped before a repair to the repaired commune, from the same shared repair table and only inside the repair's own wilaya, so the rebuild is byte-identical and `test/formation-repaired-spellings.test.mjs` holds every repair in the table to it.

## 2.4.0

### Minor Changes

- efd2b84: Commune postal codes now match in every format, and 135 communes gain one.

  The CSV, GeoJSON and SQL exports, and the three e-commerce files, had kept the codes they shipped before the 2026-08-07 repair of the main tables, so 187 communes read a different postal code depending on which file you installed. All eight carriers now say what `data/algeria.json` says, and a test fails on any disagreement.

  135 communes that carried no code at all now have one, and nothing that already had a code changed. Algérie Poste's capture was reconciled with the current 69 wilayas after that repair, which is what lets those communes' offices be found: 108 of the 135 are communes of the reform wilayas 59 to 69, and 27 are not. Larbaa (Batna) is the one commune left with no citable code, so postal coverage is 1,540 of 1,541.

  A postal code is the code of the commune's principal Algérie Poste office, so its two-digit prefix is that office's wilaya at the time the code was issued and does not necessarily equal `wilaya_code`: Aflou is `03001` in wilaya 59. That holds for 108 of the 1,540 coded communes, all of them in wilayas 59 to 69. It is now documented in `types/index.d.ts` and the READMEs, beside the same caveat on `code_commune`, so a consumer does not validate a code against the wrong wilaya.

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

### Patch Changes

- ec83e55: GeoAlgeria now works in a bundled app: an ESM import resolves, and Next.js with Turbopack serves the data.

  `import geo from "geoalgeria"` failed before this release, and so did the fallback. Two separate faults, both reproduced on Next.js 16.4 with Turbopack. The `exports` map offered a `require` path and nothing else, so the ESM import ended in `Module not found: Can't resolve 'geoalgeria'`, even with the package listed in `serverExternalPackages`. And the data was read at runtime from a path built out of `__dirname`, which a bundler rewrites, so `require("geoalgeria")` built fine and then every request died with `ENOENT /ROOT/node_modules/geoalgeria/data/algeria.json`.

  The exports map now answers an ESM import as well as a `require`, and every JSON file is reached by a static `require("./data/<file>.json")` that a bundler can follow. `require("geoalgeria")` keeps working exactly as before, the getters stay lazy, and every value is unchanged: 69 wilayas, 551 dairas, 1,541 communes, 3,908 post offices, 2,026 ATMs. In TypeScript the default import needs `esModuleInterop` (or `allowSyntheticDefaultImports`), because the package is CommonJS; `import geo = require("geoalgeria")` needs neither.

  One thing to know when you bundle: a bundler inlines the JSON it can see, all ten files, the post office and ATM mirrors included. An app that needs one slice can keep its bundle small by taking that file on its own, for example `import communes from "geoalgeria/data/ecommerce/communes.json"` (in plain Node that import needs `with { type: "json" }`).

- 1581b81: Each of the 21 wilayas created in 2019 and 2026 now publishes its chef-lieu commune's postal code instead of a synthetic one.

  Wilayas 1 to 48 have always published their chef-lieu's code: wilaya 1 reads Adrar's `01000`, wilaya 3 reads Laghouat's `03000`. Wilayas 49 to 69 published `NN000` built from the wilaya's own number instead, and no Algérie Poste office holds any of those 21 values. Each wilaya's own chef-lieu said otherwise in the same install: wilaya 59 Aflou read `59000` while commune 319 Aflou read `03001`, the code of a real office.

  The rule is now the same for all 69: a wilaya's `postal_code` is its chef-lieu commune's. Wilaya 49 reads `49001` (Timimoun), wilaya 59 reads `03001` (Aflou), wilaya 69 reads `32003` (El Abiodh Sidi Cheikh). Every derived code was checked against Algérie Poste's own office register, by its code and wilaya, so each one is held by a real office of that chef-lieu.

  The two-digit prefix is the issuing office's wilaya, which is why 11 of the 69 no longer start with their own number: a commune promoted into wilayas 59 to 69 kept the postal numbering of its pre-reform wilaya, exactly as 108 commune codes already do. A consumer reading a wilaya's `postal_code` as a prefix of its communes' codes was reading something the postal service never guaranteed; a consumer joining `capital_commune_code` to the commune table already saw this value.

  Corrected in all five carriers at once, so JSON, CSV, GeoJSON and SQL agree: `data/algeria.json`, `data/csv/wilayas.csv`, `data/geojson/wilayas.geojson`, `algeria.geojson` and the wilaya rows of `data/sql/full.sql`. No field, record or count changes: still 69 wilayas, 551 dairas and 1,541 communes.

## 2.3.0

### Minor Changes

- b96aea6: Every commune and wilaya now links to its own OpenStreetMap relation and to Wikidata.

  **Two new fields.** `osm_relation_id` is the id of the OpenStreetMap administrative relation that is this record upstream, `admin_level=8` for a commune and `admin_level=4` for a wilaya; `wikidata` is the Q item that relation is tagged with. They exist so a consumer can fetch a boundary, a population or an article for a GeoAlgeria record instead of matching it by name, which is the join this dataset tells everyone else not to make.

  ```js
  const dz = require("geoalgeria");
  const [commune] = dz.findCommune("Tamanrasset");
  // → { …, code_commune: 1101, osm_relation_id: 4175374, wikidata: "Q205792" }
  // https://www.openstreetmap.org/relation/4175374  https://www.wikidata.org/wiki/Q205792
  ```

  **Coverage.** 1,540 of the 1,541 communes carry a relation and 1,538 carry a Wikidata item; all 69 wilayas carry both. One commune carries neither: Dhayet Bendhahoua (4703), where no relation carrying `ref:ONS` 4703 is a commune, the only one being the Dayet Ben Dahoua daira (relation `6823963`, `admin_level=6`), a different place that covers more than this commune. One commune carries a relation with no item tag, Ain-Defla (4401). One more, Tefreg (3424), carries a relation whose item was refused: see below. Null means the source has none or that what it has was proved to be a different place; nothing is filled in by inference.

  **A second, documented tier for three communes.** Souk Oufella (630), Bir Touta (1634) and Collo (2110) are linked from a capture of their own. The 2026-09-29 Overpass query asks for `boundary=administrative` **and** `admin_level=8`, so a commune relation tagged any other way is invisible to it however correct its code is, and these three are exactly that: relation `4069543` carries no `boundary` tag, `540555` carries neither a `boundary` nor an `admin_level` tag, and `6407308` is `admin_level=11`. All three carry the commune's own `ref:ONS` code, which is what they are linked on, and all three are fetched by id into `research/_osm-links/relations.json` (`node scripts/osm-links-relations.mjs --fetch`) so the link is reproducible and the tag defect is on the record. The sidecar lists them under `second_tier` with that defect; the mis-tagging is an OpenStreetMap cleanup owed upstream, and a relation that becomes standard-tagged fails the generator rather than staying pinned.

  **Nothing is matched by name.** The ids are harvested from the Overpass capture the commune-centre audit of 2026-09-29 already fetched, `timestamp_osm_base` **2026-09-29T12:54:47Z**, through the linkage that audit wrote to `research/_commune-centres/osm-seat-reference.json`: 1,477 communes joined on the relation's `ref:ONS` tag, 54 on a pre-2019-reform ONS code resolved inside the mother wilaya's carved-out communes, and 6 on reviewed per-relation pins. Five of those pins are spelling gaps, where the relation carries the documented pre-reform ONS code and this dataset spells the name differently. The sixth, Ain-Defla (4401), is the one record in the dataset whose relation carries no ONS code at all: it is claimed on the relation's name together with being the single wilaya 44 relation still unclaimed once every other w44 commune had joined on its own code, and with its `admin_centre` node inside wilaya 44, so it is name plus elimination rather than a code match. Wilayas join on the relation's `ref`. A wilaya links to its own province relation, never to its capital commune's, even though the two share a point.

  **Carriers.** The JSON records: `data/algeria.json` at both of its levels, `data/communes_w*.json` and `data/wilayas.json`. The CSV, GeoJSON, SQL and e-commerce mirrors do not carry the two ids in this release; `data/README.md` says so per file. TypeScript gains them on `Commune`, `Wilaya` and `WilayaDetailed`.

  **Provenance** is a new file, `data/osm-links.metadata.json`: both captures and their Overpass `timestamp_osm_base`, the tiers, the join rule, the coverage counts, the second tier with each relation's tag defect and the two records with a null, regenerated by `node scripts/add-osm-links.mjs --write` and held by `--check`.

  The dataset validator now requires both fields on every commune and wilaya, checks their shape (a positive integer relation id, `Q` followed by digits) and fails if one relation id or one Wikidata item appears on two records: one relation is one place, so a repeat is an upstream or linkage defect to report rather than a join that answers twice. `test/osm-wikidata-links.test.mjs` adds the same checks, asserts every published value is the one the audit's linkage carries, that the audit decided each linkage on an ONS code or a reviewed pin and never on a name alone, and that `data/algeria.json` has not drifted from the flagship records.

  **A second source, not just self-agreement.** Holding the records against the harvest the generator itself reads proves nobody hand-edited them and nothing more: a wrong relation in the harvest would make both sides agree. So `research/_osm-links/wikidata-link-reference.json` is a committed snapshot of Wikidata's own `P402` (OpenStreetMap relation id) and `P31` (instance of) for all 1,607 published items, read from the Wikidata SPARQL endpoint (`node scripts/osm-links-wikidata.mjs --fetch`, CC0), and `test/osm-wikidata-second-source.test.mjs` asserts that where Wikidata states a relation id it is the one published here (636 of the items do), that no `P402` points at a relation published on a different record, and that every item is a commune of Algeria or a province of Algeria. Wikidata independently confirms two of the three second-tier links. Every disagreement is listed by code or Q-id with its reason rather than skipped: three communes (1347, 2240, 3818) where OpenStreetMap holds a duplicate relation and Wikidata names the one without an ONS code, and four items Wikidata does not type as the administrative unit itself.

  **One item refused.** That `P31` check is the only one here that can see a relation tagged with the item of a different place, and on Tefreg (3424) it did: the relation names `Q3517130`, which Wikidata types as a village inside Tafreg commune, while the commune's own item is `Q7674990`. The Owner decided on 2026-10-02 to publish `null` and keep the relation. The exclusion lives in the generator, keyed on the commune code and on that exact item, so it fails loudly the day the OpenStreetMap tag changes and is removed rather than left suppressing a new value; `data/osm-links.metadata.json` records it under `wikidata_excluded` with both items and the reason. `wikidata` is the relation's own tag in every other record: an exclusion refuses a value, it never resolves one.

  **Licence.** Both values are read out of OpenStreetMap, so they are ODbL 1.0, © OpenStreetMap contributors, a fourth carve-out in the package `LICENSE` and `NOTICE` alongside the boundary polygons, the OSM-derived commune centres and the wilaya capital points. The Wikidata items are OpenStreetMap tag values, not the result of a query against Wikidata.

  Refs yasserstudio/geoalgeria.com#181.

- 5ec9237: Every wilaya now carries its capital (chef-lieu) as a commune code.

  **New field.** `capital_commune_code` is the `code_commune` of the wilaya's capital, so it joins the commune record: the capital's names, postal code and coordinates are read from there instead of being duplicated on the wilaya. It is required on all 69 wilayas and is present in all five carriers, `data/algeria.json`, `data/wilayas.json`, `data/wilayas.csv`, `data/csv/wilayas.csv` and `data/sql/full.sql` (a new `capital_commune_code INTEGER` column on the `wilayas` table). TypeScript gains it on `Wilaya` and `WilayaDetailed`.

  ```js
  const dz = require("geoalgeria");
  const alger = dz.getWilaya(16);
  dz.communes.find((c) => c.code_commune === alger.capital_commune_code);
  // → { name_fr: "Alger Centre", name_ar: "الجزائر الوسطى", postal_code: "16000", … }
  ```

  **Sourced, never derived from the name.** The values come from the decrees that fix the names and chefs-lieux of the wilayas: décret n° 84-79 of 3 April 1984 (_JO_ n° 14, pp. 295-296) for wilayas 1 to 48, décret présidentiel n° 21-117 of 22 March 2021 (_JO_ n° 22, pp. 7-8) for 49 to 58, and décret présidentiel n° 26-206 of 25 May 2026 (_JO_ n° 40 of 3 June 2026, p. 5) for 59 to 69. Deriving a capital from the wilaya's own name resolves 65 of 69 and gets 4 wrong: wilaya 16 has no commune called "Alger" (its capital is `1601`, Alger Centre), and wilayas 53, 54 and 57 spell their capital commune `Ain Salah`, `Ain Guezzam` and `El-M'ghaier`. A commune promoted into wilayas 59 to 69 keeps its 2021 mother-wilaya ONS prefix, so a capital code need not start with its wilaya code: wilaya 59 (Aflou) reads `319`.

  **Every wilaya point is now its capital commune's centre.** That is the other half of this field and it ships as its own changeset, `wilaya-capital-points`: `latitude`/`longitude` on a wilaya is read from the commune `capital_commune_code` names, so 66 of the 69 points move, wilaya 16's by 5.5 km and wilaya 52's by 8.8 km.

  **Provenance per wilaya** is a new file, `data/wilaya-capitals.metadata.json`: one row per wilaya with the capital commune, the chef-lieu spelling the decree prints, the source key, and the article, item and page it is on, plus the three decrees and the OpenStreetMap cross-check they were checked against. It records the wilaya 16 disagreement above and how it was resolved.

  The dataset validator now requires the field, checks that every capital is a commune of that same wilaya and that no two wilayas share one. `test/wilaya-capital-commune.test.mjs` adds the same checks across the five carriers, asserts that every wilaya point equals its capital commune's centre and sits inside that commune's own OpenStreetMap outline, with no exemptions, and asserts that the sidecar and the data agree. The meaning is written down in the JSDoc, the field table in `data/README.md`, the three package READMEs and a **Capital** entry in the repository's `CONTEXT.md` glossary.

  Refs yasserstudio/geoalgeria.com#228.

- 46a5ed9: Wilaya telephone area codes: say why the 2026 cohort has none

  `phone_code` is `null` for all eleven wilayas Law 26-06 created (59 to 69), and
  the new `data/phone-code-provenance.json` now carries the answer rather than
  leaving the gap bare. Per official text it records the title, the URL, the
  document's own date, the retrieval date, the article read and what was found
  there: ARPCE allocates numbering resources under the ten-digit plan national de
  numérotation of 22 February 2008, whose geographic digits identify a numbering
  zone rather than a wilaya, and has published no allocation for these eleven; Law
  n° 26-06, decree 26-206 and decree 26-253 are silent on numbering; Algérie Télécom
  has announced no new code. The code carried by the wilaya a new one was split from
  is never copied in.

  Read it as `require("geoalgeria").phoneCodeProvenance`, typed
  `PhoneCodeProvenance`. A code enters the ledger only by citing a declared official
  text and the article it was read at, on the gazette's, the regulator's or the
  operator's own domain, and a value equal to the one its origin wilaya carries has
  to declare that coincidence rather than pass silently. A test keeps the ledger in
  step with `algeria.json`, `csv/wilayas.csv`, `geojson/wilayas.geojson` and
  `sql/full.sql`, so an allocation published later lands in all five at once. The
  `phone_code` values themselves are unchanged, and the field was already typed
  `string | null`.

### Patch Changes

- e056b8d: The generated `data/poste/` mirror picks up the two Algérie Poste ATM wilaya corrections of yasserstudio/geoalgeria.com#209, so the umbrella ships the same labels as `@geoalgeria/poste`.
- f5b24d9: Align the per-file licence descriptor of `data/geojson/communes.geojson` with the package terms. It still carried the SPDX expression `MIT AND ODbL-1.0`, the manifest value from before the package moved to `SEE LICENSE IN LICENSE`, which reads as the ODbL over all 1,541 commune centres while the file's own note says no such claim is made over 1,218 of them. `data/geojson/communes.metadata.json` now states the terms the `LICENSE` grants, verbatim, and records why a per-row split carries no SPDX expression. The other carve-out, `data/geojson/wilaya-boundaries.geojson`, is wholly ODbL and keeps its `ODbL-1.0` expression. No data, count or grant changed.

  `data/osm-links.metadata.json` now states its terms, `ODbL-1.0`, with the note saying why that part alone is wholly ODbL, and `data/wilaya-capitals.metadata.json` notes why its `MIT` is the compilation's terms; both descriptors arrived in this release and are now covered by the same rule.

- 6704378: Five wilaya capital commune centres corrected from OpenStreetMap, Biskra to Beni-Abbes.

  Each of these five communes is a wilaya **chef-lieu**, and each sat 3 to 6 km from the seat of the town it is the capital of:

  | Code | Commune     | Wilaya | was                   | now                    | moved   | decided by                               |
  | ---- | ----------- | ------ | --------------------- | ---------------------- | ------- | ---------------------------------------- |
  | 701  | Biskra      | 7      | `5.751048, 34.8`      | `5.729074, 34.850882`  | 6,003 m | OSM `admin_centre` node                  |
  | 717  | El Kantara  | 61     | `5.666831, 35.192365` | `5.709284, 35.223115`  | 5,154 m | OSM `admin_centre` node                  |
  | 2501 | Constantine | 25     | `6.642433, 36.365`    | `6.608428, 36.364164`  | 3,046 m | OSM `admin_centre` node                  |
  | 3201 | El Bayadh   | 32     | `1.020278, 33.721667` | `1.018245, 33.684319`  | 4,157 m | OSM `admin_centre` node                  |
  | 5201 | Beni-Abbes  | 52     | `-2.17, 30.08`        | `-2.169031, 30.131743` | 5,754 m | OSM `admin_centre` node, owner-confirmed |

  **Every published value is the open one.** All five are the commune's own OpenStreetMap `admin_centre` node, so all five are **ODbL 1.0, (c) OpenStreetMap contributors** and all five count toward the carve-out. Beni-Abbes was raised by the project owner off a proprietary map, and under the rule set the same day that reading may only **confirm** an open source, within 500 m, with the open coordinate shipping. Its reading agrees with the node to 268 m, so the node is what is published and the reading sits in the row as `owner_confirmation`, never as the value. Every row states its source in `decided_by`, and `test/osm-derived-centre-count.test.mjs` reads that field rather than counting ledger rows, so a row that ever ships a non-open value drops out of the carve-out instead of being counted by default.

  **Neither guard this package already has could see them.** All five stored centres were _inside_ their own commune the whole time, so containment, which is the standing guard since 2.1.2, is blind to them: that is the class issue #167 found by hand in Bethioua. And a seat delta on its own is not a defect, by the decision taken with that guard: the 2026-09-29 audit measured a median disagreement with the `admin_centre` node of 402 m over all 1,537 compared rows, before its own corrections, and a delta says two hand-placed claims about one town disagree, not which one is wrong. **132 non-capital centres are still more than 3 km from their seat and none of them changes here.**

  **What makes a capital decidable is that two further claims exist about the same town, and neither is where the correction comes from.** The wilaya's own published point comes from its OpenStreetMap `admin_level=4` relation, a different object from the commune's `admin_level=8` `admin_centre` node. And the `geo_precision: exact` records other packages place inside this commune's own OpenStreetMap outline, selected by point-in-polygon rather than by the commune they name, are hundreds of independently surveyed buildings: pharmacies, schools, mosques, post offices, bank branches. Both put the town at the node:

  | Commune            | wilaya point to old / new | exact-record median to old / new (n) |
  | ------------------ | ------------------------- | ------------------------------------ |
  | Biskra (701)       | 5,799 / 371 m             | 5,903 / 348 m (264)                  |
  | El Kantara (717)   | 4,789 / 731 m             | 5,137 / 211 m (40)                   |
  | Constantine (2501) | 4,150 / 1,746 m           | 2,493 / 1,535 m (529)                |
  | El Bayadh (3201)   | 4,602 / 487 m             | 4,791 / 730 m (164)                  |
  | Beni-Abbes (5201)  | 6,735 / 8,786 m (fails)   | 5,628 / 139 m (40)                   |

  Over all 69 capitals that two-claim criterion selects exactly four, and **Beni-Abbes is not one of them**: its wilaya-point leg argues the wrong way, because the wilaya 52 point is 6,735 m from the repudiated centre and 8,786 m from the corrected one. That point is itself about 8.8 km from its capital's town centre, which belongs to #228 and is reported, not changed here.

  **So Beni-Abbes was raised by the owner and evidenced by two sources its value does not come from.** The exact-record median of 40 buildings over 16 files is **139 m** from the published node against 5,628 m from the repudiated centre, and the owner's own independent reading is **268 m** from it against 5,690 m. 268 m is inside the 500 m at which two hands stop reading the same place, so the reading and the node are one claim about one town centre; and because it is 5,690 m from the value being repudiated, it corroborates the move rather than merely labelling it. The node ([1573488063](https://www.openstreetmap.org/node/1573488063)) was re-read live on 2026-10-01 and is stored in the row, so every check re-runs offline.

  Every row carries its source in `research/_commune-centres/corrections-2026-10-01.json`: its `decided_by`, the OSM relation id, the `admin_centre` node id and that node's own coordinate, the relation's `ref:ONS` and `wikidata`, the Overpass `timestamp_osm_base` (2026-09-29T12:54:47Z), and every independent measurement taken against both the repudiated and the corrected value. All five `admin_centre` nodes were **re-read from the OpenStreetMap node API on 2026-10-01** before anything was written, so each published number was confirmed against the live node and not only against a committed capture. Values are rounded to 6 decimals, the package's resolution, and all five representations change together (`communes_w*.json`, `algeria.json`, `geojson/communes.geojson`, `csv/communes.csv`, `sql/full.sql`).

  **The licence carve-out grows with them.** 56 + 189 + 5 from an `admin_centre` node, plus the 6 relation centroids of 2.1.0, is **256 OpenStreetMap-derived commune centres**, so `LICENSE`, `NOTICE`, `dataset-metadata.json`, `data/geojson/communes.metadata.json`, `data/geojson/wilaya-boundaries.metadata.json`, `llms.txt`, `data/README.md`, `index.json` and the READMEs in all three locales now say 256, and 1,285 for the centres that carry no recorded source and over which no ODbL claim is made. `test/osm-derived-centre-count.test.mjs` derives that number from the three ledgers and the shipped data rather than trusting the prose.

  The new guard is `test/capital-centre-near-seat.test.mjs`, which fetches nothing. For each of the five it holds all seven carriers to the ledger value, tests the value against the commune outline, and asserts every claim that applies to that row **in both directions**: the corrected centre inside an absolute 2 km ceiling and the repudiated one outside it. A test that only checked the new value would have passed on the old one for three of the four. Which claims apply is read from the row itself, so Beni-Abbes is held to the facility median and to the 500 m confirmation ceiling, and its failing wilaya-point leg is asserted as a failure the ledger has to admit rather than quietly left out. The ledger-shape test refuses any row whose published value is not its own `admin_centre` node, which is how the confirmation rule is enforced rather than remembered. The file also replays the selection over all 69 capitals and requires that it picks exactly the four node-decided rows and excludes Beni-Abbes.

  Refs yasserstudio/geoalgeria.com#236.

- a1dd3c2: 23 commune `name_ar` spellings are repaired: 22 lose a justification kashida, and Souk El Tenine gets its definite article back.

  **The kashida is typography, not orthography.** U+0640 ARABIC TATWEEL stretches a joined letter so a line can be justified; a reader never sees it as a letter, and every GeoAlgeria search key folds it away. 22 commune names carried it anyway, 21 in Tizi Ouzou (15) and Drean in El Tarf (36), and a name that carries it renders as broken type wherever the raw value is printed rather than typeset: the 2026-08-13 search-snippet audit is what found them. `أيت عقـواشة` is now `أيت عقواشة`, `بنــــي زمنزار` is `بني زمنزار`, and the other twenty read the same way.

  **Souk El Tenine (608, Béjaïa) spelled `سوق لإثنين`**, which drops the alef of the definite article and moves the hamza onto the lam. It is not the Arabic for Monday and it is not what this repository says anywhere else: commune 1557 in Tizi Ouzou carries the same French name and has always spelled it `سوق الاثنين`, which 608 now does too. This package is its own witness here, so the repair needs no external text.

  **Where they come from.** The Web app has carried all 23 in its own copy of this table since that audit, which is a fork with no sync path, and the ROADMAP has listed them as an upstream item ever since. They live here now, so the next regeneration cannot resurrect the old spellings.

  Every carrier of a commune `name_ar` moves together. Nine files change: `data/communes_w1_w23.json` (22 rows), `data/communes_w24_w48.json` (1), `data/algeria.json`, `data/geojson/communes.geojson`, `data/csv/communes.csv`, `data/sql/full.sql`, `data/ecommerce/communes.json`, `data/ecommerce/communes.csv` and `data/ecommerce/communes.sql` (23 each). `data/communes_w49_w69.json` is checked and holds none of the 23, because wilayas 59 to 69 are not among the three affected. `scripts/fix-commune-name-ar.mjs` applies them from `scripts/lib/commune-name-ar-repairs.mjs` and refuses any stored value that is neither the recorded `from` nor the `to`, so a carrier that has drifted elsewhere fails rather than being overwritten; `--check` is the rerunnable guard. `test/commune-name-ar.test.mjs` reads every carrier through one shared reader, runs that `--check` itself, and holds two floors: every repaired name reads its repaired spelling, and no commune `name_ar` in any carrier carries a tatweel at all.

  No id, coordinate, postal code, daira, French name or record count changes, and no folded search key moves, because the fold already removed the kashida.

  Refs yasserstudio/geoalgeria.com#239.

- c3b5637: 68 commune centres move onto their town, decided by independent votes rather than by hand.

  The coordinate review engine (`scripts/review/`) weighed the 136 commune centres that sit more than 3 km from their OpenStreetMap `admin_centre` seat, or have no seat to compare against. It wrote a value only where the open sources agree: at least three of them within 2 km of one answer, or two with the median of the `geo_precision: exact` records inside the commune's own outline among them, nothing backing a different answer, and the value inside that outline. 68 centres met that standard, every one of them on the seat; 1 was confirmed at the point it already publishes; 67 are listed for review and keep the coordinates they had. Nothing is nulled and no field is added.

  Rules and the reasoning: `docs/adr/0001-coordinate-review-by-independent-votes.md`. Every row, with its Candidates and the Votes that decided it, is in `research/_commune-centres/corrections-2026-10-01b.json`; the 67 undecided are in `research/_commune-centres/review-queue-2026-10-01.json`. The moves run from 3.1 km to 22.9 km, and a move over 25 km is never made by the engine on its own, however many sources back it: three of the 67 are there for exactly that reason.

  A source our own value was copied from cannot vouch for it, and that rule is the difference between this batch and a hand-run script. 212 published centres are within a metre of their commune's Wikidata coordinate, and 19 of those Wikidata coordinates are within a metre of their commune's own OpenStreetMap seat node, so agreement under 50 m is one value reaching two files rather than two independent claims agreeing. Over this run the rule silences a Vote on 24 of the 67 communes it left undecided.

  **Licence.** The ODbL carve-out goes from 256 to 323 commune centre coordinates: 318 taken from a commune's own `admin_centre` node and 5 from a relation centroid. `LICENSE`, `NOTICE`, `dataset-metadata.json`, the three READMEs, `llms.txt`, `data/README.md` and both GeoJSON metadata files state the new split, and `test/osm-derived-centre-count.test.mjs` derives it from the correction ledgers rather than from a list anyone has to remember to extend. El Euch (3427) leaves the relation-centroid group, which is why that number is 5: version 2.1.0 put it on its relation's centroid, and this batch moved it 9.7 km onto its own node.

  No commune link, no `wilaya_code`, no `code_commune` and no `postal_code` changes. The 69 wilaya capital points are unchanged, because no wilaya capital commune is among the 68.

  Refs yasserstudio/geoalgeria.com#243.

- c84693f: `data/wilayas.csv` said wilaya 33 has 3 dairas; it has 4. Every daira and commune count is now derived from the records instead of typed.

  **The defect.** A count like `dairas_count` is a summary of rows that live somewhere else: `data/dairas.json` for dairas, the three commune splits for communes. Nothing derived them. They were typed into each carrier and patched by hand afterwards, so the carriers could disagree, and they did: `data/wilayas.csv` read `dairas_count` 3 for **wilaya 33 Illizi** while `data/wilayas.json` read 4. A consumer reading the CSV got a different Algeria from one reading the JSON, and across the releases that restated the daira lists the two files were out for as many as 20 wilayas at once.

  **4 is right.** Illizi holds four daira records, Illizi, Debdeb, In Amenas and Bordj Omar Driss, one per commune, and the commune table names each of them. Decree n° 26-253 of 15 July 2026 leaves wilaya 33 under decree n° 91-306 of 24 August 1991 `(sans changement)`, so nothing in the 2026 reform reduced it; the 2019 reform moved only Djanet and Bordj El Haouas, which sit in wilaya 56 as its single Djanet daira. The four seats are corroborated independently of this dataset by the wilaya-33 daira rosters of `@geoalgeria/sports`, which names all four, and `@geoalgeria/jeunesse`. The CSV's 3 was the only figure that disagreed with any of them.

  **One source of truth.** `scripts/sync-division-counts.mjs` counts the records and writes every count: the per-wilaya `dairas_count` and `communes_count` in `data/wilayas.json` and `data/wilayas.csv`, `metadata.total_dairas` and `metadata.total_communes`, and the `data/sql/full.sql` header. `--check` exits non-zero when a carrier drifts. `test/division-counts.test.mjs` counts the records itself, rather than importing that script, and fails when any carrier's per-wilaya count differs from them, when any stated total in the data or the docs differs, or when the script still has something to write.

  **The one figure still held by hand**, because the records cannot produce it: the ten wilayas the 2026 reform took territory from state what they held _before_ it in `communes_count`/`dairas_count` and what they hold _now_ in `post_reform_communes`/`post_reform_dairas`. Only the second pair is derived. Which ten they are is itself derived from the cohort's own `mother_wilaya_code`, so a later reform cannot leave the rule behind.

  No other carrier of the wilaya table states a daira count: `data/csv/wilayas.csv`, `data/geojson/wilayas.geojson`, `data/algeria.json`, the `wilayas` table of `data/sql/full.sql` and the `ecommerce/` and `delivery/` shapes carry none. The stated totals were already 551 everywhere and are unchanged.

- 78141fe: A wilaya's coordinates are the centre of its capital commune, so 66 of the 69 wilaya points move.

  **One point per capital, not two.** A wilaya used to publish a point of its own, an OpenStreetMap `admin_level=4` relation `admin_centre`, while the commune the decrees name as its chef-lieu published another. Two values for one town centre is one too many: a consumer asking where the seat of a wilaya is got a different answer from the wilaya row and from the commune row. `latitude`/`longitude` on a wilaya is now the capital commune's own coordinate, digit for digit, which is the Owner's rule of 2026-10-01 (ADR 0001 in the repository).

  **What moves.** 66 of the 69, in all five files that carry a wilaya point: `data/algeria.json`, `data/csv/wilayas.csv`, `data/sql/full.sql`, `data/geojson/wilayas.geojson` and `algeria.geojson`. 52 of the moves are under 1 km. The 14 at or over 1 km:

  | Wilaya            | Capital               | Moves  |
  | ----------------- | --------------------- | ------ |
  | 52 Béni Abbès     | Beni-Abbes (5201)     | 8.8 km |
  | 16 Alger          | Alger Centre (1601)   | 5.5 km |
  | 33 Illizi         | Illizi (3301)         | 2.4 km |
  | 40 Khenchela      | Khenchela (4001)      | 2.3 km |
  | 24 Guelma         | Guelma (2401)         | 2.1 km |
  | 15 Tizi Ouzou     | Tizi-Ouzou (1501)     | 1.8 km |
  | 25 Constantine    | Constantine (2501)    | 1.7 km |
  | 1 Adrar           | Adrar (101)           | 1.6 km |
  | 18 Jijel          | Jijel (1801)          | 1.5 km |
  | 66 Messaad        | Messaad (1717)        | 1.4 km |
  | 22 Sidi Bel Abbès | Sidi Bel-Abbes (2201) | 1.4 km |
  | 31 Oran           | Oran (3101)           | 1.3 km |
  | 27 Mostaganem     | Mostaganem (2701)     | 1.1 km |
  | 21 Skikda         | Skikda (2101)         | 1.0 km |

  Wilaya 55 (Touggourt) is the smallest move that matters most: its old point was 843 m away and **outside** its own capital commune, in Nezla.

  **No commune, boundary or id changed**, and nothing in the repository derives from a wilaya point: the `wilaya_centroid` records in `@geoalgeria/agriculture` and `@geoalgeria/industrie-pharmaceutique` sit on commune centres and polygon centroids. A consumer that pinned a wilaya pair, or that draws wilaya markers, sees them land on the chef-lieu town centre.

  **Licence.** A wilaya point now carries whatever terms its capital commune's centre carries, so 6 of the 69 are OpenStreetMap-derived and **ODbL 1.0, © OpenStreetMap contributors**: wilayas 7 (Biskra), 16 (Alger Centre), 25 (Constantine), 32 (El Bayadh), 52 (Beni-Abbes) and 61 (El Kantara). `LICENSE`, `NOTICE`, `dataset-metadata.json`, `llms.txt` and `data/README.md` state that, and `test/osm-derived-centre-count.test.mjs` derives the 6 and the other 63 from the correction ledgers and the data, so the prose cannot drift from it. `NOTICE` previously claimed none of the 69 was OpenStreetMap-derived.

  Applied by `scripts/fix-wilaya-capital-points.mjs --write`, which has a `--check` mode; `test/wilaya-capital-commune.test.mjs` asserts the equality per carrier and point-in-polygon containment in the capital commune's own OpenStreetMap outline, replacing a nearest-centre check that passed on wilaya 52's 8.8 km error.

  Refs yasserstudio/geoalgeria.com#228.

## 2.2.0

### Minor Changes

- f6a2a0e: The daira lists of 21 wilayas now come from the decree that fixes them, not from press readings: 551 dairas, 142 of them official.

  **The text.** Executive decree n° 26-253 of 15 July 2026, published in the _Journal Officiel_ n° 52 of 21 July 2026 (French edition, decree on pages 9 to 10, annex on 10 to 16), modifies and supplements decree n° 91-306 of 24 August 1991 fixing the list of communes each chef de daïra administers. It is the first post-reform text that states daira membership. Its annex tabulates **wilayas 3, 5, 7, 12, 13, 14, 17, 26, 28, 32 and 59 to 69** and names **142 dairas** and their 404 communes; nine `(sans changement ...)` notes leave the other 48 wilayas under their 91-306 list. The notes and the tables cover wilayas 1 to 69 exactly, which the extraction asserts rather than assumes.

  **So the total is composed, and stays this dataset's own.** 142 dairas are the decree's, for the 21 wilayas it tabulates. The remaining **409** are the 91-306 lists as this package already holds them, for the 48 wilayas the decree leaves alone. **551** is the sum, and no published post-reform text states a national total, so the docs go on calling 551 the dataset's count and never an official figure. The claim that 564 is "the official" number is gone from the three package READMEs; it was this table's own pre-1.1.2 row count.

  **What the decree changed, wilaya by wilaya.** Ten of the annexed wilayas already agreed with it row for row (3, 5, 7, 13, 14, 17, 28, 61, 63, 69), which is the strongest confirmation the daira table has had. The rest:

  - **59 Aflou**: `Hadj Mechri` is dropped and `Oued Morra` seats a daira. Sebgag and Sidi Bouzid join Aflou, Hadj Mechri and Taouiala join Brida, El Beïdha joins Gueltat Sidi Saad, Oued Morra and Oued M'Zi form the new daira. Still 5.
  - **60 Barika**: `Tilatou` is dropped and `Azil Abdelkader` is reseated on `Djezzar`, keeping both its communes and taking the commune Djezzar from Seggana: Djezzar, Abdelkader Azil and Ouled Ammar under it, Tilatou under Seggana. 4 to **3**, which `data/wilayas.csv` already said.
  - **62 Bir El Ater**: El Ogla El Melha moves to Bir El Ater, Ferkane to Negrine. Still 2.
  - **64 Ksar Chellala**: `Zmalet El Emir Abdelkader` is dropped and `Rechaiga` is reseated on `Hamadia`, keeping Hamadia and Rechaiga and taking Bougara; the annex leaves the commune Zmalet El Emir Abdelkader under Ksar Chellala, where this dataset already held it. 3 to **2**.
  - **65 Aïn Ouessara**: `Bouira Lahdab` is reseated on `Had Sahary`, keeping Had Sahary and Bouira Lahdab and taking Aïn Fekka from Sidi Ladjel. Benhar moves to Birine, El Khemis to Sidi Ladjel. Still 4, and the wilaya's own nested list in `wilayas.json` already read this way.
  - **66 Messaad**: `Amourah`, `Sed Rahal` and `Selmana` are dropped and `Faïdh El Botma` seats a daira with Faïdh El Botma, Oum Laadham and Amourah; Sed Rahal, Selmana, Guettara and Deldoul all sit under Messaad. 4 to **2**, which `data/wilayas.csv` and the nested list already said.
  - **67 Ksar El Boukhari**: `Boghar` is reseated on `Ouled Antar`, the same three communes under another of them; the daira `Chellalet El Adhaoura` is renamed `Chelalet El Adhaoura`. Still 6.
  - **12 Tébessa and 68 Bou Saâda**: seat spellings only, `El Ma Labiodh` to `El Ma Labiod` and `Aïn El Melh` to `Aïn El Meleh`, each the name law 26-06 gives the seat commune. Counts unchanged. **26 Médéa and 32 El Bayadh** agree on membership and differ only in printing `El Azizia` and `Bougtoub`, the spellings law 26-06 replaced with Al Azizia and Bougtob, so nothing changes there either.

  40 commune records change daira in every carrier that repeats the linkage: the three split files, `algeria.json`, `csv/communes.csv`, `geojson/communes.geojson`, `sql/full.sql` and all three `ecommerce/` shapes.

  **Ids do not move, and a reseat is not a retirement.** A seat the decree keeps keeps its id, including through the three renames above, so a consumer holding `118` still holds El Ma Labiod. Four dairas carry on under another of their own communes as seat, and those keep their ids too: **525** is now Djezzar, **537** Hamadia, **541** Had Sahary and **549** Ouled Antar. An id belongs to the body of communes a daira administers, not to the commune it is named after, so retiring one of these and minting a new number for the same communes would be a renumbering, which this dataset never does.

  Which seats those are is not a judgement call in the plan. `scripts/lib/decree-26-253.mjs` records the 91-306 membership of every daira the annex unseats and derives the rule: **an annex daira inherits the id of the one unseated daira of its wilaya that supplies a majority of its communes**; a grouping no unseated daira is the majority of is genuinely new, and an unseated daira nothing inherits is retired. `scripts/fix-dairas-26-253.mjs` refuses to run on a plan that mints or retires where the rule says an id travels, and the tests pin all four cases.

  So **two** seats are new and take fresh ids 565 and 566 rather than filling a gap: `Oued Morra` in 59, whose two communes both come from Aflou, and `Faïdh El Botma` in 66, which takes one commune from each of three dropped dairas. **Six** dairas are dropped for good and reserved in a new `data/retired-ids.json` with the reason for each (524, 528, 538, 543, 545, 546), alongside the nine ids retired before it existed, and `pnpm validate` refuses to let any of them become live again. The table is left in the order it already had; the two new rows join their own wilaya's run.

  **What is not applied.** The decree fixes daira membership, not the commune register, so eighteen printed commune names that differ from ours are recorded and left alone: fifteen differ only by accents, and three beyond them are carried as an explicit alias table. Those three (`Béni Yaagoub` for our Ben Yaagoub, `El Azizia` for Al Azizia, `Bougtoub` for Bougtob) are spellings **law 26-06 of 4 April 2026 already replaced**, each with its article and item in `scripts/lib/jo-2026-corrections.mjs`, so the later decree reprinting them is not a reason to undo that. A daira therefore takes its seat commune's name as this dataset spells it, unless the row we hold folds onto that name, in which case our spelling stands: the annex drops accents in a seat cell its own commune column keeps.

  The annex as printed is in `research/_dairas/decree-26-253.json`, with the extraction and the ruled-cell reading it needs in `research/_dairas/`. The PDF is not committed and joradp.dz declines automated fetches, so it is recorded as an owner-supplied artifact with its size and SHA-256. `test/dairas-decree-26-253.test.mjs` pins every annexed wilaya's daira list, seat by seat and commune by commune, to that extract.

  Refs yasserstudio/geoalgeria.com#211.

- ca001f1: `created` now reads 2026 for wilayas 59 to 69, the year they became official.

  **Migration.** `created` is the year a wilaya became official, that is the year the law creating it took effect. The 11 wilayas of Law n° 26-06 (_Journal Officiel_ n° 25 of 5 April 2026) shipped as `"2025"`, the year the reform was **announced** (2025-11-16), while every README, the JO citation and the app's own pages said April 2026. They now read `"2026"`. A consumer that compares the field to a literal must update it: `w.created === "2025"` becomes `w.created === "2026"`, and a numeric read of `wilayas.json` moves from `2025` to `2026`. The TypeScript union is now `"original" | "2019" | "2026"`, so the old literal stops type-checking instead of silently missing the 11 newest wilayas. Wilayas 1 to 48 (`"original"`, `1984` in `wilayas.json`) and 49 to 58 (`"2019"`) are unchanged: Law 19-12 took effect in 2019, so that cohort already followed this meaning.

  All five carriers move together: `data/algeria.json`, `data/wilayas.json`, `data/wilayas.csv`, `data/csv/wilayas.csv` and `data/sql/full.sql`. `wilayas.json` also corrects `metadata.reforms[].year` for that reform from 2025 to 2026, so a reform's year again matches the `created` of the wilayas it added; its `announced: "2025-11-16"` keeps the 2025 fact where it belongs.

  **The meaning is now written down**, because the value is only correct relative to it: the JSDoc on `Wilaya.created`, `WilayaDetailed.created` and `Reform.year`, the field table in `data/README.md`, and a **Creation year** entry in the repository's `CONTEXT.md` glossary. `llms.txt` and `dataset-metadata.json` stop calling it the "2025 territorial reform", which is where that drift came from, and the validator's accepted set replaces 2025 with 2026. A new guard, `test/wilaya-created-year.test.mjs`, pins the cohort by code range in all five carriers, asserts that no carrier still holds a 2025, and asserts that the documented meaning is present in the types, the schema doc and the glossary.

  Refs yasserstudio/geoalgeria.com#198.

### Patch Changes

- 924b092: 189 more commune centres corrected from OpenStreetMap, and the standing guard becomes containment.

  2.1.1 corrected 56 centres, and said in the same breath what it could not see: a sweep against the 69 wilaya polygons can only find a centre that leaves its own wilaya, and 68 was all it could nominate. So every one of the **1,541** centres was compared with the `admin_centre` (chef-lieu) node of its own OpenStreetMap `admin_level=8` relation, and then tested against that relation's unsimplified boundary. 1,537 matched a relation; the four that do not exist in OpenStreetMap at all are Souk Oufella (630), Bir Touta (1634), Collo (2110) and Dhayet Bendhahoua (4703).

  **215 stored centres were outside their own commune**, which no rule here could have found: the wilaya outlines are simplified to a 3.4 km median vertex gap and a wilaya is enormous, so a centre can be tens of kilometres from its own town, in the wrong commune, and still sit comfortably inside the right wilaya.

  **189 of them move.** A centre is decided wrong when that relation's `admin_centre` node is inside the commune, inside the declared wilaya and is this commune's seat, and the stored point is either outside the commune's own boundary or the seat mangled. The largest are Sidi Slimane (3221) 108.7 km, Akabli (119) 107.9 km, Rahia (426) 64.4 km, Inghar (5302) 60.8 km and Fenoughil (115) 59.3 km. Wilaya 1 (Adrar) is a recognisable class on its own: Ouled Ahmed Timmi, Tamest and Fenoughil held a **positive** longitude where the chef-lieu is west of Greenwich, and Tit held Timekten's longitude to four decimals. Others keep their latitude exactly and lose only the longitude, or the reverse, which is the bad name-based join this project has diagnosed before.

  **Two of the audit's own rules were too narrow, and a review widened them.** The first was strict key equality on the seat node's name, which excluded twelve rows whose evidence the repository already held: the relation and its `admin_centre` node carry the **same `wikidata` item**, which is OpenStreetMap stating outright that the node is that commune's seat (Hanif/Ahnif, Illilten/Souk El Had, Inghar/In Ghar and nine more), and Rahia differs from "El Rahia" by the definite article alone. The second was containment itself, which cannot see a **dropped minus** inside a commune large enough to hold both values: Fenoughil shipped `[0.3, 27.602777]` for a seat at `[-0.30211, 27.606097]`, 59.3 km away and inside its own commune either way. Both rules are now `scripts/lib/seat-evidence.mjs` with unit tests, the mangled-ordinate one runs as a standing guard over all five representations with no exceptions list, and over all 1,537 rows it finds exactly two values mangled.

  Every row carries its own source in `research/_commune-centres/corrections-2026-09-29.json`: the OSM relation id, the `admin_centre` node id, the relation's `ref:ONS`, the Overpass `timestamp_osm_base` (2026-09-29T12:54:47Z), how the node was shown to be this commune's seat, and the containment verdicts that decided it. New values are the node coordinate rounded to 6 decimals, the package's existing resolution, and all five representations change together (`communes_w*.json`, `algeria.json`, `geojson/communes.geojson`, `csv/communes.csv`, `sql/full.sql`).

  **The licence carve-out grows with them.** 56 + 189 + the 6 relation centroids of 2.1.0 is **251 OpenStreetMap-derived commune centres**, so `LICENSE`, `NOTICE`, `dataset-metadata.json`, `data/geojson/communes.metadata.json`, `data/geojson/wilaya-boundaries.metadata.json`, `data/README.md`, `llms.txt` and the READMEs in all three locales now say 251, and 1,290 for the centres that carry no recorded source and over which no ODbL claim is made. The package declares `SEE LICENSE IN LICENSE`, because its data is under three sets of terms that no SPDX expression states.

  **The standing guard changed rule, not just threshold.** The 1 km seat-distance guard that shipped with 2.1.1 needed 496 pinned exceptions, because it was not measuring an error: our centre and the OSM node are two hand-placed claims about one town and the median disagreement is 402 m. It is replaced by containment: **every commune centre must lie inside its own commune**, in all five representations, with 27 documented exceptions (each a centre still outside its commune on incomplete evidence, with the evidence test it fails) and 4 communes that have no usable OpenStreetMap geometry to be inside of. The commune outlines are a committed, reduced file rather than a live query, and the reduction is proved: the build refuses to write unless all 1,541 verdicts match the verdict from the unsimplified geometry. The distance to the seat survives as a report, `research/_commune-centres/seat-distance-2026-09-29.md`, whose bands after this batch are 668 over 300 m, 307 over 1 km and a 218 m median.

  Refs yasserstudio/geoalgeria.com#170.

- 91ff643: Correct the licence terms: the mirrored postal data under `data/poste/` is not MIT. LICENSE and NOTICE now state MIT for the code and the compilation, ODbL 1.0 ((c) OpenStreetMap contributors) for the 69 wilaya boundary polygons and the 251 OpenStreetMap-derived commune centre coordinates, and Algérie Poste's own terms (Data © Algérie Poste; redistributed for reference) for `data/poste/`. Three sets of terms have no SPDX expression, so the manifest declares `SEE LICENSE IN LICENSE` and `dataset-metadata.json` carries prose `conditionsOfAccess` instead of a licence URL. `dateModified` refreshed.
- 8450994: Wilaya 55 was drawn 48% short: three communes' territory moves to the wilaya each one declares, and wilaya 55's phantom sixth daira goes.

  The 2026-09-27 commune-centre sweep reported three communes whose stored centre was outside its own wilaya polygon and whose OpenStreetMap chef-lieu node was outside it too, which is the pattern that accuses the outline rather than the point. It was the outline. **El Alia (5513) and El-Hadjira (5507) are communes of Touggourt (55)** and 9,049 km2 of them was drawn as Ouargla (30), 51 to 53 km from where wilaya 55 stopped; **Mansoura (4713) is a commune of Ghardaïa (47)** and 4,783 km2 of it was drawn as El Meniaa (58).

  **OpenStreetMap is the stale source here, and re-pulling reproduces the defect.** Touggourt was carved out of Ouargla and El Meniaa out of Ghardaïa by law 19-12 in 2019; OpenStreetMap has the new `admin_level=4` relations and never shrank the parents, exactly as it never shrank Tlemcen when El Aricha left it in 2026 (the correction of 2.0.5). The commune relations still read the pre-2019 numbering: El Alia is tagged `ref:ONS=3020` and El-Hadjira `3014`, both Ouargla codes. Membership is not an OpenStreetMap question. Law 26-06 (JORA n° 25, 5 April 2026) re-states the commune list of the ten wilayas the 2019 reform created, presidential decree 26-206 (JORA n° 40, 3 June 2026) fixes their names and chef-lieux, the ONS _code géographique 2021_ reads wilaya 55 for 5513 and 5507 and 47 for 4713, and so does every commune table this package ships. So the polygons follow the communes.

  **Areas, against the published figures.** Touggourt 9,775 to **18,831 km2** (published 17,428), Ouargla 144,496 to **135,440** (145,805), Ghardaïa 21,218 to **26,008** (24,395), El Meniaa 63,353 to **58,563**. Each pair's total is unchanged to within 0.05 km2 (154,271.096 to 154,271.130 for 30 and 55, 84,571.067 to 84,571.018 for 47 and 58), the union of all 69 is unchanged to the same, no third wilaya gains or loses anything, and every one of the 2,346 pairs of the 69 now measures under 0.01 km2 of overlap, GEOS agreeing at zero. The moved parts are the communes' own OpenStreetMap `admin_level=8` outlines (ODbL 1.0, © OpenStreetMap contributors, Overpass `timestamp_osm_base` 2026-09-29T13:04:54Z), recorded with the 34 member outlines of the four wilayas in `research/_wilaya-boundaries/commune-outlines-2026-09-29.json` and simplified to 550 m before the transfer so the redrawn features keep the file's own vertex spacing (median 3.4 km, p25 2.1 km, p75 5.7 km; 7,759 vertices to 7,797). Two zero-width spikes that predate this correction, in wilayas 18 and 31, were removed in the same pass because they read as ring self-intersections; a spike encloses no area, so no border moves. Apart from those, every other feature is byte-identical.

  **The rule that would have caught it now guards it.** Each of the four polygons is checked against the union of its own member communes' outlines and has to agree within 2%: wilaya 55 was 9,775 km2 against 18,843 km2 of member communes, a shortfall no coordinate check could see, and the three pinned exceptions in the commune-centre guard are gone rather than re-pinned.

  **El Alia's daira, the linkage half of the same report.** It was filed under a daira named `Ouargla` inside wilaya 55, which is the name of the wilaya 55 was carved out of and of no daira it has, and 5513 was the only commune holding it. It belongs to **El Hadjira**, whose seat commune is El-Hadjira (5507). Three readings agree: the daira's own commune list, the wilaya-55 rosters in `@geoalgeria/jeunesse` and `@geoalgeria/sports` (which between them file every wilaya-55 record under Touggourt, Temacine, Megarine, El Hadjira or Taibet and never under an `Ouargla` one), and `data/wilayas.csv`, which already said `dairas_count` 5 for wilaya 55 while `data/wilayas.json` said 6.

  **So the phantom row goes, taking the daira table from 556 rows to 555.** It is removed rather than left holding zero communes, its id (512) is not reused and the rows after it do not move, wilaya 55 reads 5 dairas in both `wilayas.json` and `wilayas.csv`, and the two now agree row for row, with no per-wilaya disagreement. The decree pass shipping in this same release then reads wilayas 3, 5, 7, 12, 13, 14, 17, 26, 28, 32 and 59 to 69 from executive decree n° 26-253 and lands the table on **551** rows, which is the number `package.json`, `dataset-metadata.json`, `llms.txt`, `data/README.md`, `wilayas.json` `metadata.total_dairas`, the `sql/full.sql` header and the READMEs in all three locales state. A test now requires every stated total to equal the number of daira records, so no carrier can drift from it again. That total is stated as the dataset's own count, never as an official one: no post-2026 daira total has been published, and the 564 the README used to call official included 9 phantom dairas produced by 13 duplicate commune records, which is what v1.1.2 recorded.

  Refs yasserstudio/geoalgeria.com#171.

## 2.1.1

### Patch Changes

- 48c080d: Alger Centre was in the sea and Bethioua inside the Arzew LNG complex: 56 commune centres corrected from OpenStreetMap.

  Two reported defects turned out to be one class. **Alger Centre (16)** shipped at `[3.0909, 36.76846]`, in the water east of the port of Algiers, about 3 km from the Grande Poste; **Bethioua (31)** shipped at `[-0.2596, 35.805837]`, inside the Arzew industrial complex, 0.75 km east of the town. Both are real Algerian coordinates inside the national bounding box, which is why no range or bbox check ever saw them.

  Sweeping **all 1,541 commune centres** against the 69 wilaya polygons this package already ships found **68 outside their own wilaya**, from 10 m to 188 km. The wilaya outlines are display-grade and simplified to a 3.4 km median vertex gap, so they cannot tell a bad point from a simplification artefact on their own. Each of the 68 was therefore decided against a second, unsimplified source: its own OpenStreetMap `admin_level=8` commune relation, fetched with full geometry. A stored point outside the commune's own OSM boundary, whose `admin_centre` node is inside that boundary and inside the declared wilaya, is a coordinate error.

  That split **55 errors from 13 artefacts**, and Bethioua is the 56th correction, admitted on its own evidence: its stored latitude is byte-identical to the `admin_centre` node and only the longitude is displaced.

  **56 commune centres move**, by 0.75 km to 217 km. The largest are Ksabi (52) 217 km, Tousnina (14) 121 km, Oultem (68) 88 km, Hannacha (26) 86 km, Boudria Beniyadjis (18) 74 km, Ain Diss (04) 72 km, Bir Dheheb (12) 69 km and El Harrach (16) 51 km. Five more were independently reported as offshore and are all in this set: Rais Hamidou (16), which was 15 km out in the bay, Melbou (06), Tichy (06), El Ancor (31) and Alger Centre itself. Every row carries its own source in `research/_commune-centres/corrections-2026-09-27.json`: the OSM relation id, the `admin_centre` node id, the relation's `ref:ONS` and the Overpass `timestamp_osm_base` of the pull, so any single value can be re-checked without re-running the sweep. New values are the node coordinate rounded to 6 decimals, the package's existing resolution.

  This matters past the table. `attachCommune()` and the same inlined pattern across seven sector packages stamp `commune` and `commune_code` onto OpenStreetMap features by **nearest commune centroid**, so a centre 25 km from its town is an attractor that claims facilities near a place it does not belong to. The same class of row produced 30 of this project's known mislinks before they were repaired.

  All five representations change together, `communes_w*.json`, `algeria.json`, `geojson/communes.geojson`, `csv/communes.csv` and `sql/full.sql`, and a new guard keeps the class out: no commune centre may sit more than **500 m** outside its own wilaya polygon, in any of those five files, with the three reviewed exceptions pinned by name and measured distance. 500 m is the loosest line that still fails an Alger Centre and the tightest that does not fail a legitimately coastal commune.

  **The licence carve-out now covers commune centres, not just boundaries.** These values come from OpenStreetMap, so the package's ODbL 1.0 carve-out is extended to cover them: `license` becomes `MIT AND ODbL-1.0`, and `LICENSE`, a new `NOTICE`, the READMEs in all three locales and `data/geojson/communes.metadata.json` state that the 69 wilaya boundary polygons and **62 commune centre coordinates** are ODbL 1.0, (c) OpenStreetMap contributors, while the compilation of wilayas, dairas, communes, names, postal codes and administrative codes stays MIT. 62, not 56: the 6 centres replaced in 2.1.0 came from the same `admin_level=8` relations, as relation centroids. Only 6, because 2.1.0 repaired one commune of each placeholder pair: Si Mahdjoub (2644) and El Achir (3407) still carry the pre-2.1.0 placeholder byte for byte and were never OpenStreetMap-sourced. The carve-out follows the values rather than a file, so it covers them in all five representations. The other 1,479 commune centres and the 69 wilaya capitals carry no recorded source, are not OpenStreetMap-derived, and no ODbL claim is made over them. Reusing either carved-out part means attributing OpenStreetMap contributors and keeping derived databases under a compatible licence.

  The 13 hits that were not point errors are listed in `research/_commune-centres/review-2026-09-27.json` rather than silently tolerated. Three of them say something about the boundaries instead: El Alia and El-Hadjira, both declared in Touggourt (55), sit 53 km and 51 km outside the wilaya 55 polygon with their chef-lieu nodes outside it too, and Mansoura (47) sits 5 km outside wilaya 47. Coordinates are unchanged for all 13.

  Commune centres that are wrong while staying inside the right commune, Bethioua's own class, are not addressed by the sweep and need a separate audit against every commune's `admin_centre` node.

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

## 2.1.0

### Minor Changes

- 5fc1b8e: Correct 2 wilaya and 178 commune names against the Official Journal, repair six placeholder coordinates, and publish the former spellings so search still finds them.

  Reported by [@djamel2288](https://github.com/djamel2288) in issue #221, then audited in full against both editions of the law rather than only the lines the report named.

  **Names.** Wilaya 65 is `Aïn Ouessara`, not `Aïn Oussera`: presidential decree 26-206 (JORA n° 40 of 3 June 2026, art. 1, item 65, p. 5) reads "Wilaya de Aïn Ouessara avec chef-lieu la ville de Aïn Ouessara". Wilaya 28 is `M'Sila`, not `M'sila`. Law 26-06 (JORA n° 25 of 5 April 2026) re-states the commune list of ten existing wilayas and creates eleven more, so all 404 commune names it prints were compared with the dataset in French (F2026025.pdf) and in the authoritative Arabic edition (A2026025.pdf): 143 French and 63 Arabic readings differed and now follow the law, among them `Lemcene` to `Lemsane`, `El Haoudane` to `Deux Bassins`, `Tletat Ed Douair` to `Eddouair`, `Mezerana` to `Mezghenna` and `Azil Abedelkader` to `Abdelkader Azil`. Eight Arabic readings are deliberately not taken: the Arabic edition writes a final yaa as alef maqsura and omits hamzas inconsistently, so those forms are typesetting rather than spelling, and they are listed with their reason in `scripts/lib/jo-2026-corrections.mjs`.

  **Former names stay searchable.** The new `data/name-history.json` carries all 210 replaced spellings with the text that replaced each one, including two published variants of the Aïn Ouessara name (`Aïn Oussara`, `Ain Oussera`), `findCommune()` matches them, and the repo's own commune joins resolve them, so an address stored before a correction still lands on the right record. No commune code, daira id, e-commerce id or SQL row id moved.

  **Coordinates.** Six communes shared one of two placeholder points: `Belarbi` (22) and `Makhda` (29) both sat at 35.15, 0.15; `El Hamdania` and `El Haoudane` (26), `Ouled Bouachra` and `Si Mahdjoub` (26), and `El Achir` and `El Euch` (34) each shared one neighbour's point. Every replacement is the centroid of the OpenStreetMap admin_level=8 relation whose `ref` tag is that commune's own ONS code (© OpenStreetMap contributors, ODbL 1.0). No other commune coordinate duplicates another.

  **Daira.** `Deux Bassins` (2653) moves from daira `Ouzera` to `Tablat`: its point lies inside the OpenStreetMap boundary of Daïra Tablat (relation 4461829). Ouzera now lists 4 communes and Tablat 4.

  **Atlas labels.** `algeria.geojson` and the three delivery-zone tables labelled wilayas 59 to 69 alphabetically against numeric codes, so ten wilayas carried another wilaya's name over the right point; a dozen older labels had also lost their accents. Every label is now rebuilt from the wilaya's own row.

## 2.0.2

### Patch Changes

- 68a06ac: Correct reviewed current-Wilaya assignments for the Annaba airport, Algérie Poste offices and ATMs, and Ministry of Youth and Sports establishments while preserving differing Source codes and keeping the flagship Poste mirror synchronized.

## 2.0.1

### Patch Changes

- 76dfd0d: Confirm the MIT licence field against the new licence-terms validator rule.
- 8014c6e: Add `@geoalgeria/normalize` to the family at 1.0.0, the package that owns search-key generation.

  - **`@geoalgeria/normalize`** ships `conservativeKey`, the strict fold every GeoAlgeria index must reproduce byte for byte: Arabic presentation forms back to base letters, alef variants and hamza on waw or yaa to the plain letter, tatweel and the Arabic combining marks removed, Latin accents folded from precomposed and decomposed spellings alike, Arabic-Indic and Eastern Arabic-Indic digits to ASCII, apostrophe and hyphen variants and punctuation as word separators, whitespace collapsed and case folded to lower. Taa marbuta and alef maqsura stay as written; those belong to the loose tier.
  - It also ships `looseKey`, the Conservative key plus exactly two equivalences (alef maqsura with yaa, taa marbuta with haa) so a looser match can be ranked below an exact one; `tokenize`, the word split both keys are joined from and the index must agree with; and `searchKeys`, which returns both keys, the tokens and `looseDiffers` from one pass, the call the Content release generator makes.
  - `rules` is the reviewed table, frozen and public: every fold with its stable Rule id (`ar.taa-marbuta-haa`, `latn.extended-a`), its class, its script, the exact codepoint sequences it maps from and to, the sentence it asserts about the script, and a review record naming who reviewed it and when. The two declined rules are in it with the fold they decline: the Arabic definite article is never stripped, and no Latin transliteration of an Arabic name is generated. The rationales are listed in all three READMEs so a reader of the language can argue with one.
  - `explain(text)` returns the keys plus `applied`, the Rule ids that fired for that input in the order they ran, so a loose match can say what made it loose and a ranking can place it below an exact one. It is the key path with the record switched on, not a second implementation.
  - The data repository's `pnpm validate` gates the table: a Rule cannot enter without a review record and a corpus case proving it, a case cannot claim a Rule that is not in the table, an id names one Rule, and the table order must match the committed reviewed order.
  - `NORMALIZE_VERSION` is the semver major the Content manifest records for the release it was built with, and the Golden corpus ships as an importable fixture at `@geoalgeria/normalize/fixtures`, 64 cases covering every Rule, so every consumer proves the same keys from the same inputs. The subpath is in the `exports` map and in the `files` array, so it resolves from an installed tarball and not only from a checkout, and a package test holds the map, the array and the files on disk together.
  - The same subpath ships `matchCases`, 17 cases carrying the class a query and a name produce: `exact`, `prefix`, `loose` or `none`, decided from the keys and their tokens alone. `prefix` is a word-boundary rule, written out in the type declaration and in all three READMEs: every query word but the last equals the name's word at the same position and the last query word is a prefix of the name's word there, so a query may stop part way through the word it is still typing and only there. No classifier is exported; a consumer writes those fifteen lines and proves them against the fixture, which is what keeps the four-way decision the same in every product. Ranking stays private in the products' shared core.
  - A pull request that touches the key path, `packages/normalize/src/**`, `packages/normalize/fixtures/corpus.js` or `packages/normalize/index.js`, must carry a changeset declaring `"@geoalgeria/normalize": major`, or CI fails it. Keys are baked into every published catalog and an installed catalog is never migrated record by record, so a key change rebuilds and re-downloads every catalog on every device. The check is path-based and deliberately blunt: a documentation-only edit to one of those files still needs the major, and `CONTRIBUTING.md` records that as the accepted cost. Until the package's first version is on npm the guard also passes on a 404 from the registry, because there is no published catalog to invalidate; that path closes by itself at the first release. A 404 is the only answer that opens it: a registry that could not be reached fails the check closed, because a timeout is not a statement that the package does not exist.
  - The key path owns its codepoint tables and has no runtime dependencies, so a Node or Hermes upgrade cannot change a published catalog's keys. Code only, plain MIT, no dataset metadata.

## 2.0.0

### Major Changes

- 64b10a1: Replace duplicated and missing `code_commune` values with the 1,541 unique codes from the official ONS 2021 Code Géographique National. Cascade the corrected foreign keys through every linked dataset, preserve Algérie Poste's differing provider-native values, enforce the SQL and repository-wide FK contracts, retain the 2021 mother-wilaya prefix for communes promoted in later reforms, and document the code contract.

### Patch Changes

- 64b10a1: Move Tabelbala and its daïra from Béchar to Béni Abbès across all administrative carriers while preserving public ids, and update linked cultural, rail, and mosque records to the corrected current wilaya.

## 1.3.0

### Minor Changes

- 8a67b74: Commune postal codes are now office-derived: each commune's code comes from its own Algérie Poste offices (baridimap), fixing 187 rows that carried positional or colliding values (Akbou 06001, Bab Ezzouar 16024, Reggane 01004; zero duplicate codes remain). Communes with no resolvable office now carry no code rather than a fabricated one.

## 1.2.0

### Minor Changes

- 9a309c6: The commune table is complete: 1,528 to 1,541, Algeria's official count. The 13 that were missing are the name-twin communes of the reform wilayas (10, 15, 23, 25, 31, 46, 51, 55, 64, 66, 68), each sharing a name with a commune elsewhere in the country, which is how they were lost. Every one is Wikidata-sourced and coordinate-verified, and lands field-identical to the rows the site already serves, so package and app agree. Dairas: 555 to 556, with Zmalet El Emir Abdelkader (wilaya 64) added and 13 `commune_count` values recomputed. Five of the new rows carry `postal_code: null` and five carry `code_commune: null`, where no citable value exists; both fields were already typed nullable, so nothing about the contract changes. Sources and per-record confidence: `research/_communes-reconcile/`.

## 1.1.4

### Patch Changes

- 33507ee: Add four sibling packages to the family, each shipping at 1.0.0:

  - **`@geoalgeria/industrie-pharmaceutique`** — 171 approved pharmaceutical manufacturers (120 medicine/PP + 48 device/DM + 3 mixte) from the Ministry of Pharmaceutical Industry fabrication register, geocoded to commune/wilaya centroid.
  - **`@geoalgeria/pharmacies`** — 3,790 pharmacies (officines) across 67 wilayas from OpenStreetMap (ODbL), geocoded.
  - **`@geoalgeria/ooredoo`** — 572 Ooredoo stores (EO/CSO/ESO) with real coordinates from the operator locator API; completes the telecom retail trio with mobilis + djezzy.
  - **`@geoalgeria/pharma`** — umbrella re-exporting industrie-pharmaceutique + pharmacies in one install.

  The first two plus the umbrella form a new Pharma sector.

## 1.1.3

### Patch Changes

- 78854df: Refresh the package list — all 22 datasets

  - Docs-only patch: the README package tables (EN/FR/AR) now list the full monorepo — adds `@geoalgeria/culture`, `/agriculture`, `/ecoles` and the transport sector (`/gares-routieres`, `/ferroviaire`, `/buses`, `/transport`), which shipped after 1.1.2.
  - No data change: the 69 wilayas / 555 daïras / 1,528 communes and all coordinates, codes and postal data are unchanged.

## 1.1.2

### Patch Changes

- c511d83: Fix commune data integrity and strict-`nodenext` TypeScript resolution.

  - Data: removed 13 duplicate commune records that were each listed under two wilayas — a commune's real entry plus a copy mislabeled under an unrelated wilaya (e.g. Oran's "Aïn El Türk" also appearing under Bouira) — along with the 9 phantom dairas they created. Communes 1,541 → 1,528, dairas 564 → 555. Eight further `code_commune` collisions involving genuinely distinct communes remain and are flagged for an authoritative ONS-sourced reconciliation.
  - Types: `types/index.d.ts` now compiles under strict `nodenext`. The public types live in a `declare namespace algeriaGeodata` that merges with the value, resolving the `export =` / TS2309 conflict; reach them as `geo.Wilaya` (e.g. `import geo = require("geoalgeria")`).
  - Packaging: the `.` `exports` entry is now types-first.

## 1.1.1

### Patch Changes

- Docs: value-led READMEs, official source citation for the 69-wilaya reform (Law n° 26-06, Journal Officiel n° 25 of 5 April 2026), and fixed post-restructure links/badges. No data changes.

## [1.1.0] - 2026-06-08

### Changed

- Replaced synthetic commune postal codes with **real Algérie Poste codes** for
  ~1,440 communes (sourced from baridimap.poste.dz). Previously only ~88 matched
  reality; every commune now maps to a real Algérie Poste office code.
- Normalized wilaya 65 to **"Aïn Oussera"** (wilaya, daira, and commune) to match
  Algérie Poste and common usage.

### Added

- `data/poste/` — **3,908 post offices** and **2,026 ATMs** (real postal codes,
  bilingual names, coordinates, commune/wilaya linkage) from Algérie Poste, in
  JSON, CSV, and GeoJSON.
- `postOffices`, `atms`, and `getPostOfficesByCommune()` JS API, with `PostOffice`
  and `Atm` TypeScript types.

## [1.0.0] - 2025-05-05

### Added

- 69 wilayas (original 48 + 2019 reform wilayas 49–58 + 2025 reform wilayas 59–69)
- 1,541 communes with bilingual names (FR/AR), postal codes, daira assignments
- 1,541 commune coordinates (98.7% coverage)
- 564 dairas as first-class entities
- Multiple export formats: JSON, CSV, GeoJSON, SQL
- E-commerce optimized flat dataset
- TypeScript type definitions
- npm package with helper functions
- Validation script + GitHub Actions CI
- Contributing guide with issue/PR templates
