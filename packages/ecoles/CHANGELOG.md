# @geoalgeria/ecoles

## 2.5.0

### Minor Changes

- 3c57443: **Migration:** four ids are retired and will never be reused. Each one now points to the record that replaces it in `data/retired-ids.json` (`migrations.<id>.merged_into`). If you stored one of these ids, switch to its new id:
  
  | Package | Retired id | Use instead | Place |
  |---|---|---|---|
  | ecoles | 05-00004 | 05-00127 | Batna, 15 m apart |
  | ecoles | 16-00340 | 16-00025 | Casbah, Algiers, 6 m apart |
  | ecoles | 39-00037 | 39-00280 | El Oued, 4 m from the school's outline |
  | pharmacies | 07-00005 | 07-00031 | Biskra, 9 m apart |
  
  OpenStreetMap held each of these places twice: once as a named school or pharmacy, and once as a nameless point a few metres away with no other detail. We checked each pair on the map by hand and kept the named record. ecoles now has 11,844 schools (was 11,847) and pharmacies 3,807 (was 3,808).

## 2.4.0

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- 9f53fbc: Words written in ALL CAPS in school names and addresses are now in normal case ("CEM BENTOUNSI" becomes "CEM Bentounsi"): 552 values change (222 `name`, 279 `name_fr`, 51 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as CEM, CFPA or INSFP, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged. One exception, as in poste: "EP" (école primaire) is written "Ep" in one school's `name` and `name_fr`, because the shared keep-list cannot hold it while other packages use "EP" for "épouse".
- d6844fb: School acronyms that are a word in other packages now stay in capitals here: EP (école primaire), EM (école moyenne) and ITE. 6 values change (2 `name`, 4 `name_fr`) in 4 schools, in JSON, CSV and GeoJSON ("Ep Ben Si Khaled Md Ouali" becomes "EP Ben Si Khaled Md Ouali"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 1 school value change (1 `address`), in JSON, CSV and GeoJSON ("Ben-S'rour 12815" becomes "Ben-S'Rour 12815"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 9f36b7e: 561 records named in Arabic only now carry our reviewed French and English names in `name_fr` and `name_en`, marked `"translation"` in the new `name_fr_source` and `name_en_source` fields (ADR 0007). The types declare the new optional fields. The CSV gains `name_fr_source`, `name_en`, `name_en_source`, so CSV readers should read columns by name, not position. An unmarked name stays the source's own. Ids, Arabic names and points are unchanged.
- 4998184: **Migration.** `16-00206` ("Maternelle DGSN", El Achour, a police nursery) and `30-00088` (الوحدة 6 لحفظ النظام, a police public-order unit in Ouargla that OpenStreetMap tags as a school) are retired and reserved in `data/retired-ids.json`, which grows to 18 reserved ids. The project publishes no military or police location, so both records leave the package in JSON, CSV and GeoJSON, and their OpenStreetMap elements `node/5641635842` and `way/386949621` are excluded by id in the generator, which logs each exclusion as `military` or `police`. Neither gets a `migrations` entry, because nothing in the project carries them now. The package publishes **11,847** schools, 8,202 named.
- 615d16d: 32 records that shipped without a name now carry the one OpenStreetMap mappers have added since our pull: 26 schools, 3 clinics, 1 pharmacy, 1 mosque and the Ben-Zireg railway station. Each is a reviewed ledger entry with its OpenStreetMap link in `review_evidence`. A Latin name fills `name` and `name_fr`, an Arabic one `name` and `name_ar`, and an English-worded name such as "Benzoui school" fills `name` only. Six schools whose new name states the cycle (CEM, lycée, école primaire) move from `autre` to that cycle, with its labels, and acronyms in the new names (IAGN, LEC, HSE) keep their capitals. Generic labels ("secondary school", "pharmacy", "Business school") and Kabyle or Tifinagh words that only say "primary school" stay out, so those records keep `null`. Schools, clinics, mosques and railway stations now type the four optional review fields (`review_status`, `reviewed_at`, `reviewed_by`, `review_evidence`) that pharmacies already had, and their CSVs gain those columns. Ids and points are unchanged.
- fab3d8b: 2,015 records that had no address now carry a road address: the nearest named OpenStreetMap street within 25 m of their exact point, with their commune, such as "Rue Didouche Mourad, Alger Centre" (1,160 pharmacies, 556 schools, 299 clinics). Each is marked with the new optional field `address_source: "derived_osm_road"`, because it is our inference from the map and not an address the operator or a mapper gave; it is typed and gains a CSV column. Only residential to primary streets count, never a trunk road, motorway or pedestrian way; placeholder names such as "Rue H" are refused, lower-case names are put in normal case, and an address from OpenStreetMap `addr:*` tags is never replaced. Ids, names and points are unchanged.
- 298688e: Every type label now ships in French, Arabic and English (ADR 0007). Each label gains an English field (`type_label_en`, and `cycle_label_en`, `kind_label_en` in ecoles, `nature_label_en` in industrie-pharmaceutique) and a `_source` after each language we wrote. The value is `"translation"`: our own, from a reviewed table in `translations/` that keeps one wording for every record with the same label. sports and enseignement-superieur gain `type_label_ar`, which they did not have. formation-professionnelle, whose type label MFEP publishes in Arabic, gains `type_label_fr` and `type_label_en`; its Arabic `type_label` stays as published.
  
  The Arabic labels agriculture, cliniques, culture, ecoles, industrie-pharmaceutique, jeunesse, ooredoo and sante already had were written by our own fetch scripts, not by the source, so they are now marked `"translation"`. Three of them change wording: the shadda is dropped from محدّد (ecoles) and مصنّع (industrie-pharmaceutique), and jeunesse's Salle polyvalente becomes قاعة متعددة الاستعمالات (multi-purpose), no longer قاعة متعددة الرياضات (multi-sports). The validator now refuses a labelled record with a missing language or `_source`, or with a translation that is not the table's reviewed one.
  
  26,146 records gain English labels: ecoles 11,849, sports 5,234, jeunesse 2,334, formation-professionnelle 1,963, cliniques 1,914, culture 1,083, sante 659, ooredoo 572, agriculture 196, industrie-pharmaceutique 171, enseignement-superieur 171.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain the new columns right after the label they translate, so a reader that indexes columns by position must read them by name. The types declare each new field; `_source` is `"publisher" | "derived" | "translation" | string`.

### Patch Changes

- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.
- 653d74f: 14,522 schools, mosques, clinics and pharmacies whose point is the centre of their own OpenStreetMap outline change `geo_precision` from `"approximate"` to `"exact"` (ADR 0008), in JSON, CSV and GeoJSON: 8,999 schools, 4,391 mosques, 829 clinics and 303 pharmacies. `lat`, `lng`, `geo_method` and ids are unchanged, so `geo_method` (`osm_centroid`, `osm_way`, `osm_relation`) still tells an outline from a surveyed node. 141 points stay `"approximate"`: they lie more than 20 m outside their outline or their outline could not be measured (`research/_outline-precision/off-outline.json`), as do rounded placeholders.
- f976c63: 105 records that shipped without a name, and whose sources leave them unnamed, now carry the name of the matching place in Overture Maps places (release 2026-11-18.0, CDLA-Permissive-2.0): 68 pharmacies, 28 schools, 3 clinics, 3 sports facilities and 3 mosques. A name lands only when exactly one Overture place of the same kind lies within 50 m, no other record of the package is nearer to it, its confidence is at least 0.4, and the name states the kind of place with a proper part that is more than the record's own commune. Generic names ("Pharmacie", "Stade Communal"), names of another kind of place (driving schools, gyms, dental surgeries) and private schools stay out. A match whose record sits next to a same-named record is left out as a likely duplicate. Location suffixes, stray casing and punctuation are trimmed ("Pharmacie Farsi Zéralda Alger" becomes "Pharmacie Farsi"), Arabic hamza spelling is standardised (ابراهيم becomes إبراهيم), and every other part of the name, pharmacist initials included, is kept. Each is a reviewed ledger entry with the Overture id in its evidence. 17 schools whose name states the cycle move from `autre` to that cycle. The LICENSE and README files credit Overture Maps. Ids and points are unchanged.

## 2.3.0

### Minor Changes

- 769cb4f: Remove military establishments: 9 records leave the package, their ids retired.

  **Migration.** Nine ids are retired and reserved forever in
  `packages/ecoles/data/retired-ids.json`. They forward nowhere: the records are
  removed, not merged, so a consumer holding one of these keys finds it gone by
  design.

  | Retired id | Record                                                         |
  | ---------- | -------------------------------------------------------------- |
  | `05-00282` | École des Cadets - Aberkane Mohammed (Batna)                   |
  | `06-00248` | École des cadets de la nation (Béjaïa)                         |
  | `08-00046` | مدرسة النحية العسكرية الثالثة (Béchar)                         |
  | `09-00144` | École des Cadets de la nation (Blida)                          |
  | `11-00007` | École des cadets (Tamanrasset)                                 |
  | `11-00010` | École des Cadets de la Nation (Tamanrasset)                    |
  | `14-00230` | École des cadets de la Nation du Chahid Ammar Mohamed (Tiaret) |
  | `16-00043` | Crèche militaire (Alger)                                       |
  | `19-00426` | École des cadets de la nation (Sétif)                          |

  The project publishes no military location. The exclusion lives in the build
  (`packages/ecoles/scripts/fetch.mjs`, `MILITARY_OSM_REFS`), keyed on the OSM
  element exactly as the id carry-over is, so a later refresh drops these elements
  again instead of handing them a fresh public id.

  A school that only **mentions** a military place in its address, or carries a
  person's name that reads like one, is not affected and stays published:
  `04-00141` (address "مشتى العسكرية", Oum El Bouaghi) and `16-00667`
  (École Askri Ahcène, Alger) are both kept.

  Counts: 11,849 records (from 11,858), 8,204 named (from 8,213), 3,776 primaire,
  267 préscolaire, 11,671 regular, 2,620 with an address. Coverage still reads
  39.9% of the ministry's 29,702, and all 69 wilayas remain covered.

### Patch Changes

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 2.2.4

### Patch Changes

- 1604781: No published school or bank name carries an em dash any more.

  Three records had one as a separator, four name strings between them: CNEP's
  bank name in both `name` and `name_fr` (`Caisse Nationale d'Épargne et de
Prévoyance - CNEP-Banque`) and two OpenStreetMap school names in Ouamri
  (`École primaire - Khaldi Mohammed`, `École primaire - Chouakri Ali`). Each now
  reads with a spaced hyphen, which keeps the source's separation of the name
  without keeping the character. Nothing else about any name changed, no claim is
  made about a house separator, and the en dash is out of scope. Ids,
  coordinates, codes and counts are unchanged; `name_ar` was never affected.

  The bank registry is hand-curated, so it is corrected in `banks.json`. The
  school names came straight from the OpenStreetMap tag, so `packages/ecoles`
  now folds the separator as it reads a raw name, and the em-dash gate covers
  every published `name` field rather than metadata alone, so neither can return.

## 2.2.3

### Patch Changes

- 924b092: Rebuild 14 sector packages on the 189 corrected commune centres, and join the commune by containment in its OpenStreetMap outline instead of by distance: 46 coordinates moved, 8,036 commune links re-derived, 697 wilaya moves, and not one published id changed.

  `geoalgeria` corrects 189 commune centres in this same release. Every package here derives from those values, so none of it was right until it was rebuilt against them. Three separate things were wrong.

  **46 coordinates were a repudiated commune centre.** These records have no point of their own: they borrow their commune's centre and say so in `geo_method`. The copy does not follow the original. Moved: `@geoalgeria/sante` 19, `@geoalgeria/formation-professionnelle` 15, `@geoalgeria/industrie-pharmaceutique` 8, `@geoalgeria/enseignement-superieur` 2 and `@geoalgeria/agriculture` 2. Precision is unchanged and still honest: these are commune-level placements, and they now name the commune's current centre.

  **The join itself was wrong, not just its inputs, and it took two passes to fix.** `commune`, `commune_code` and `wilaya_code` were stamped by **unrestricted nearest commune centroid**, which makes every commune centre an attractor for everything around it, so moving 189 centres pushed 58 published records into a wilaya whose polygon does not contain them at all: mosque `31-0390`, at `[-0.414678, 35.547628]`, is inside OpenStreetMap's commune 3111 Oued Tlelat in wilaya 31 and read Zahana in wilaya 29.

  The first replacement pinned the candidate communes to the wilaya whose **shipped polygon** contains the point. That is wrong wherever a shipped polygon is, and the shipped wilaya 55 polygon was about 50 km short of the decree boundary (`yasserstudio/geoalgeria.com#171`, which rebuilds it in this same release): it moved 79 records out of El-Hadjira (5507) and El Alia (5513) into N'goussa (3003) in wilaya 30. Mosque `55-0051` at `[5.513943, 32.615544]` is inside OpenStreetMap's El-Hadjira relation 6542937 and read N'goussa, 56.1 km from the centre it was given; pharmacy `55-00012`, whose address says الحجيرة, and library `55-library-02`, whose name ends "El Alia", went the same way.

  The rule is now `scripts/lib/commune-resolver.mjs`, the commune outline decides first and globally, and the wilaya comes from the commune registry rather than from a polygon this repository already knows is wrong:

  1. a coordinate with fewer than three decimals is too coarse to re-join, so the published commune stands (`kept_low_precision`, 42 records). The patrimoine portal's whole-degree placeholders are why `19-bcp-08` at `[6, 36]` stays in wilaya 19 instead of being re-attributed to wilaya 43.
  2. a commune OpenStreetMap ships no relation for cannot be contradicted by geometry, so the published commune stands (`kept_no_outline`, 186 records): Souk Oufella (630), Bir Touta (1634), Collo (2110) and Dhayet Bendhahoua (4703), whose territory is still inside the commune they were split out of, so containment says the neighbour and containment is wrong. School `16-01308` is 1.85 km from Bir Touta's centre and 6.14 km from Douira's.
  3. any commune whose OpenStreetMap `admin_level=8` outline contains the point wins outright (`commune_outline`, 40,623 records), with an overlap resolved in favour of the commune the record already named.
  4. only where no outline holds the point does distance decide, among the communes of the wilaya whose shipped polygon does, plus any outline-less commune within 10 km (`wilaya_nearest`, 34 records).
  5. a point no wilaya polygon holds keeps its published commune (`kept_outside_wilaya_polygons`, 1 record). The national fallback that used to run there while reporting `published_wilaya_nearest` is deleted.

  A record moves commune only where containment supports the move or the point has demonstrably left its old commune's outline.

  **8,036 `commune` links moved and 697 `wilaya_code` with them**, and this time every package that relabels is named. Per package, links and wilaya moves: mosquees 4,931 and 624, ecoles 1,931 and 28, pharmacies 500 and 11, cliniques 295 and 1, ferroviaire 189 and 18, culture 123 and 10, ooredoo 51 and 3, djezzy 12 and 0, gares-routieres 4 and 0. `@geoalgeria/formation-professionnelle` relabels no commune but moves 2 wilayas, and it is the one package the rebuilt wilaya 55 and 47 polygons change: CFPA El Mansoura (`01818`, commune المنصورة) reads 47 instead of 58 and CFPA El Hadjira (`01905`, commune الحجيرة) reads 55 instead of 30. Neither carries a `commune_code`, so the clause that decides them is the wilaya-polygon fallback, which is exactly the clause #171 corrects. Across those nine packages, records inside the OpenStreetMap outline of the commune they name go from **80.2% to 99.9%** (40,654 of the 40,695 rows whose commune has an outline); per package: djezzy and gares-routieres 100%, cliniques, ecoles and mosquees 99.9%, culture, ooredoo and pharmacies 99.8%, ferroviaire 99.7%. The 41 still outside are the rows clauses 1, 2 and 5 keep plus a handful inside the reduced outline's own error at a commune seam, and each is listed in `research/_wilaya-containment/record-exceptions.json`. `test/record-in-declared-wilaya.test.mjs` now holds every published record to its commune outline first and to the wilaya polygon only where there is no outline to ask; it finds 360 violations, all 360 pre-existing and **0 created by this release**. It was 396 before #171 rebuilt the wilaya 55 and 47 polygons from their member communes: 36 rows in packages this release does not touch stop being violations, 28 of them declaring wilaya 55 and 8 declaring wilaya 47, and not one row was added. Several records agree with their own source address where the nearest centre never did: Djezzy's "Barika-centre, Barika, Batna" and SOGRAL's "Commune El Hadjeb Biskra".

  Two warning counts fall, both measured per tree rather than quoted. `scripts/validate-packages.mjs` warns when a point is outside the display-grade polygon of the wilaya it declares, which `quality/accuracy-review` counts as `outside_declared_wilaya`: **1,159 on `main`, 572 before #171, 447 here**. Its neighbour `inside_adjacent_wilaya` reads **960, 373, 248**. 127 of the 572 were wilaya 55 and 47 rows this repository drew in the wrong wilaya, and #171 ends every one of them without creating a new warning. Of the 447 left, 118 are inside the OpenStreetMap outline of the commune they name, so it is the shipped polygon that is wrong about them and not the record, and every one of those is a display-grade seam on a border #171 does not redraw.

  **No published id was retired, renumbered or minted.** Ids are public join keys, so a coordinate correction is not the release that churns them, and it was verified per package before and after with a fresh recomputed diff: 196, 1,913, 1,083, 128, 11,858, 177, 692, 1,932, 74, 171, 20,759, 572, 3,807 and 695, each the same set in the same order. Three packages would have churned and did not. `@geoalgeria/sante` replays, but its MSP capture re-pairs FR/AR posts once corrected commune names land and retires published ids, so its coordinates moved through `scripts/sync-commune-centroid-dependents.mjs` instead, as in the previous batch. `@geoalgeria/ooredoo` and `@geoalgeria/ferroviaire` had no carry-over at all: their ids are `{wilaya}-{seq}` assigned from the commune join, so the stores and stations that changed wilaya re-sequenced 43 and 18 published ids and retired `20-004`, `31-034` and eighteen station ids on the first replay. Both generators now pin each record back to the id it shipped under, keyed on the operator's own store id and on the station's Wikidata or OSM id; it is the pattern nine other packages here already used. A record that re-joins therefore keeps its id, which is why a mosque id can read `26-0114` while its `wilaya_code` reads `10`.

  **Record counts, names, types, contacts and hours are untouched in every package**, checked field by field against `main`: only `lat`/`lng`, `commune`, `commune_code` and `wilaya_code` changed, plus the `metadata.json` fields derived from them. Ten of the fourteen were rebuilt by re-running their own generator against its committed capture, offline (`sante` before `cliniques`, which reads sante's data to exclude the hospital tier); the four that cannot replay offline were patched by `scripts/sync-commune-centroid-dependents.mjs`, which reproduces the same reads of the flagship and nothing else.

  `@geoalgeria/protection-civile` and `@geoalgeria/buses` are not in this release: neither has a stale borrowed centre and neither moved a commune link.

  This release depends on the wilaya-membership correction in the same batch (`yasserstudio/geoalgeria.com#171`), which rebuilds the wilaya 30/55 and 47/58 polygons from their own member communes. Every generator here was replayed on top of it, so the fallback clause that reads those polygons answers from the corrected geometry.

  Refs yasserstudio/geoalgeria.com#170.

## 2.2.2

### Patch Changes

- 0df7cb4: Rebuild 13 sector packages on the corrected commune centres: 45 coordinates moved, 1,178 commune links re-derived.

  `geoalgeria` corrects 56 commune centres in this same release, by 0.75 km to 217 km. Every package here derives from those values, so none of it was right until they were rebuilt against them. Two separate things were stale.

  **45 coordinates were a repudiated commune centre.** These records have no point of their own: they borrow their commune's centre and say so in `geo_method`. The copy does not follow the original. `@geoalgeria/sante`'s _EPH El Harrach (Hassan Badi)_ shipped at the old El Harrach value, 51.5 km from the hospital and inside wilaya 35; the 23 Algiers institutions of `@geoalgeria/agriculture` sat on the Alger Centre point that was in the sea. Moved: sante 7, agriculture 23, formation-professionnelle 10 (including the CFPAs of Melbou, Mazagran, Marsa Ben M'Hidi and Chelghoum Laid), enseignement-superieur 3 (ENP, ENSA and EPAU, all at El Harrach) and industrie-pharmaceutique 2 (SAIDAL El Harrach, BIO OSTEO). Precision is unchanged and still honest: these are commune-level placements, they now name the commune's current centre.

  **1,178 `commune_code` links moved, and 270 `wilaya_code` with them.** `commune` and `commune_code` are stamped by nearest commune centroid, so a centre that moves 25 km stops being the nearest for everything around where it was and starts being it around where it is. Re-derived: mosquees 720, ecoles 266, pharmacies 105, cliniques 39, culture 29, ooredoo 13, djezzy 3 and protection-civile 3. Wilaya moved for 254 mosques, 10 cultural places and 6 pharmacies.

  **Record counts, names, types, contacts and ids are untouched in every package.** Only `lat`/`lng`, `commune`, `commune_code` and `wilaya_code` changed, plus the `metadata.json` fields derived from them (sante's bbox reaches 37.065 now that Chetaibi is on the coast). Ten of the thirteen were rebuilt by re-running their own generator against its committed capture, offline; the other three cannot replay offline and were patched by `scripts/sync-commune-centroid-dependents.mjs`, which reproduces the same reads of the flagship and nothing else.

  **This release is also the first rebuild since the JORA name corrections of 2.1.0**, which no dependent had picked up either. That accounts for a further 3,031 `commune` labels now matching the flagship spelling (`Ain Madhi` to `Aïn Madhi`, `Hassi R'mel` to `Hassi R'Mel`), 258 `commune_code` and 47 `wilaya_code` from the same earlier pass, and one vocational centre in Ouamri that is placed for the first time because its commune name now resolves.

  **A guard keeps the class out.** `pnpm validate` now checks every record that declares a commune-level placement against the flagship: 1,151 of them, and a coordinate that is not the current centre of the commune it names fails the build. It is a table of the bound `geo_method` values, not a guess, because three commune-flavoured methods in this repository are deliberately not a flagship centre (the Ooredoo 5G per-commune points, and the wilaya-mean placements of industrie-pharmaceutique and enseignement-superieur).

  Closes yasserstudio/geoalgeria.com#169.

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

## 2.2.1

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 2.2.0

### Minor Changes

- 586c0cc: Refresh the public OSM, ANEM, and mobile-operator sources through 2026-08-31,
  including updated records, opening hours, labels, and canonical Mobilis wilaya
  assignments.

### Patch Changes

- ef41100: Keep retired public record IDs permanently reserved across data refreshes and
  exclude the internal retirement ledger from catalog distributions.

## 2.1.1

### Patch Changes

- 64b10a1: Replace duplicated and missing `code_commune` values with the 1,541 unique codes from the official ONS 2021 Code Géographique National. Cascade the corrected foreign keys through every linked dataset, preserve Algérie Poste's differing provider-native values, enforce the SQL and repository-wide FK contracts, retain the 2021 mother-wilaya prefix for communes promoted in later reforms, and document the code contract.
- 64b10a1: Correct school wilaya and commune linkage by resolving the containing wilaya before choosing its nearest commune, while preserving public IDs across known OSM way-to-relation migrations.

## 2.1.0

### Minor Changes

- 2a141bc: Fresh OpenStreetMap re-extract for the 2026 rentrée (2026-08-06 pull, `timestamp_osm_base` 2026-08-06T14:37:32Z): 11,830 to **11,855** schools, **8,635** named, all 69 wilayas. Id churn is minimal, 11,829 of 11,830 ids carry over, 26 added and 1 dropped (`16-00454` in Ben Aknoun, gone upstream or absorbed by de-dup), so existing joins on `id` keep working. Precision 2,843 exact / 9,012 approximate; de-dup removed 41 same-name-within-40m pairs plus 3 exact-coincident points. Cycle tallies barely move: primaire 4,019, moyen 2,378, secondaire 1,576, préscolaire 268, autre 3,614 (most of the growth lands in `autre`, the unnamed/uncycled bucket).

  Coverage denominator is now the ministry's own number. `estimated_universe` moves from the round ~28,000 order-of-magnitude estimate to **29,702**, the aggregate the Ministry of National Education publishes on `education.gov.dz` ("Education in numbers", 2024-2025 school year). Same honest-denominator role, now an exact sourced figure: coverage reads **39.9%** instead of ~40% against a guess. `coverage_note` and the three READMEs cite the source.

  Commune join now runs under the point-in-polygon wilaya-containment guard, so a nearest-centroid commune match can no longer land across a wilaya boundary.

  No API or shape changes: record contract, file layout and loaders are exactly as before.

## 2.0.0

### Major Changes

- e84384a: Data v2 — one canonical record contract across every sector package (breaking schema overhaul).

  Every sector package now shares a single record shape defined by the new `@geoalgeria/schema` dependency, replacing the hand-written, drifted `types/index.d.ts` per package. Read [`packages/schema/MIGRATING.md`](https://github.com/yasserstudio/geoalgeria/blob/main/packages/schema/MIGRATING.md) before adopting `2.0.0`.

  - **Breaking record shape**: `wilaya_code` is a zero-padded **string** (`"16"`, not `16`); commune linkage is `commune_code` (string ONS code) + `commune`; coordinates are `lat`/`lng`; external ids collapse into `refs: { osm, wikidata, … }`; `id` is an opaque string unique within its file (no more global `{sector}:{WW}-{seq}` form). Every record ships in **JSON, CSV and GeoJSON**.
  - **Breaking `geo_precision`**: strictly `exact | approximate | null`, **null if and only if** the record has no coordinate; the old method vocabulary moved to a new `geo_method` field under the same null-iff rule. `exact` now requires ≥3 decimals and a point unique within its file — 409 records that could not carry that claim were downgraded to `approximate`.
  - **Honest metadata**: real per-source `retrieved` dates; licence URLs only where the source is genuinely open, `conditionsOfAccess` prose otherwise. A root `index.json` catalog and a `schema.org/Dataset` descriptor ship alongside the data.
  - **Data fixes**: the capital-coordinate 9-cycle swap repaired; 30+11 mislinked records relinked; emploi communes recovered; 972 previously-dropped tourisme values restored.

  Not part of this release: the core `geoalgeria` dataset and `@geoalgeria/telecom` predate this contract and stay on their current v1 versions until migrated.

## 1.0.0

Algeria's schools — 11,830 geocoded from OpenStreetMap, classified by cycle, bilingual, typed and ready to map.

### Added

- 11,830 schools and kindergartens across all 69 wilayas, extracted from
  OpenStreetMap (ODbL) — the largest openly-geocoded school layer for Algeria,
  framed honestly against the ~28,000 establishments of the national network
  (primaire + moyen + secondaire)
- Cycle classification on every record (`cycle`: primaire / moyen / secondaire /
  prescolaire / autre) inferred from `isced:level` and the French/Arabic name —
  4,020 primaire, 2,377 moyen (CEM), 1,574 secondaire (lycée), 268 préscolaire;
  93% of named schools resolve to a specific cycle, with FR/AR labels
- Establishment `kind` (regular / langues / coranique / conduite / formation /
  special) with FR/AR labels — orthogonal to cycle, so the special-purpose places
  OSM files under `amenity=school` (language institutes, Quranic & driving
  schools, training centres, special-needs schools) are a filterable category
  instead of being buried in `autre`: 11,640 regular + 190 special-purpose
- `isced_levels` (OSM `isced:level` normalized to a sorted list, e.g. `"1;2"`) on
  2,037 records, and a single-line `address` from OSM `addr:*` tags on 2,625
- Bilingual naming (`name`, `name_ar`, `name_fr`) — 8,640 named, strictly
  script-routed — and a `sector` flag (`public` / `private`) where the map signals it
- Commune/wilaya linkage (`wilaya`, `wilaya_ar`, `wilaya_code`, `commune`,
  `commune_code`) attached by nearest-centroid join against the geoalgeria
  commune model — wilaya exact, commune best-effort
- Per-record provenance (`source: osm`, `osm_id`) and `geo_precision`
  (`osm_node` / `osm_centroid`)
- Export formats: JSON, CSV, GeoJSON, with TypeScript types and helper accessors
