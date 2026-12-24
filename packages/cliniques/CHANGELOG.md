# @geoalgeria/cliniques

## 1.4.1

### Patch Changes

- 0e79644: Two records pointed at a military site; both are fixed.
  
  - sante: EHS Azur Plage (16-ehs-11) was placed on a nearby military facility. It now sits on the Azur Plage hospital itself (OSM way/347755866). The generator now skips OSM and Wikidata objects that are military or police facilities when it places an establishment. Mixed hospitals run with the Ministry of Health stay.
  - banques: BNA agency AP Oran - Soummam (bna-254) gave a military zone as its address. It now shows the street address from BNA's own agency locator: 04, Boulevard de la Soummam Hai El Amir.
  - cliniques: the facility that sante no longer uses is excluded by its OSM id, so it never enters this package. Its output is unchanged; the README exclusion counts are updated (en/fr/ar).

## 1.4.0

### Minor Changes

- ef51ae6: Words written in ALL CAPS in care facility names and addresses are now in normal case ("Clinique SEDJRARI" becomes "Clinique Sedjrari"): 123 values change (48 `name`, 64 `name_fr`, 11 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as EPH, CHU or SEMEP, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 3 clinic values change (1 `name`, 1 `name_fr`, 1 `address`), in JSON, CSV and GeoJSON ("Ben-S'rour 28215" becomes "Ben-S'Rour 28215"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 9f36b7e: 192 records named in Arabic only now carry our reviewed French and English names in `name_fr` and `name_en`, marked `"translation"` in the new `name_fr_source` and `name_en_source` fields (ADR 0007). The types declare the new optional fields. The CSV gains `name_fr_source`, `name_en`, `name_en_source`, so CSV readers should read columns by name, not position. An unmarked name stays the source's own. Ids, Arabic names and points are unchanged.
- 44b3d2a: **Migration.** Twelve records leave the package in JSON, CSV and GeoJSON and are retired and reserved in `data/retired-ids.json`, which grows to 24 reserved ids. The project publishes no military or police location. Two are military: `08-00008` ("HMRB 3°RM") and `08-00016` ("Centre Medical 3eme RM"), both in Béchar. Ten are police: `10-00034`, `16-00013`, `16-00257`, `16-00258` ("DGSN SCAS"), `21-00048`, `22-00014`, `34-00023`, `04-00023`, `16-00045` (operator DGSN) and `16-00318` ("Villa Magnon" police hospital). Their OpenStreetMap elements are excluded by id in the generator, which keeps them out of every later rebuild, and the classifier logs them as `military` or `police`. None gets a `migrations` entry, because nothing in the project carries them now. The package publishes **1,902** care facilities, 1,900 `exact` and 1,595 named.
- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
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

## 1.3.1

### Patch Changes

- 03973d9: **cliniques: one maternity moves to the registry tier.** `06-00001` (Polyclinique d'Accouchement Targa Ouzemmour, node 2466300649) is the maternity site of CHU Béjaïa, which `@geoalgeria/sante` now ships as `06-chu-01-s3`. Every OSM element a sante record cites is excluded here, so the record leaves cliniques and its id is retired. 1,914 care facilities (1,607 named, 405 polycliniques, 615 public).

## 1.3.0

### Minor Changes

- 92872ed: **Migration.** `22-00028` (Maternité Benatou Mira, Sidi Bel Abbes) is retired and reserved in `data/retired-ids.json`. It was the second OpenStreetMap element of a place `@geoalgeria/sante` already publishes: `22-ehs-03`, the EHS gynécologie-obstétrique of Sidi Bel Abbes, carries it now (sante's `way/219028752`, 17 m from this package's `way/223396517`, both named Maternité Benatou Mira). The place moved to another package, so there is no `migrations` entry; follow it to `22-ehs-03` in `@geoalgeria/sante`. 1,917 care facilities become 1,916. `16-00234` (Clinique militaire les Oliviers, Kouba) retires with it: a project decision of 2026-10-29 keeps every military location out of GeoAlgeria, so the record leaves the package and its OpenStreetMap element `way/186937625` is excluded by id in the generator. It gets no `migrations` entry either, because nothing in the project carries it now. 1,916 care facilities become 1,915, of which 1,608 are named.

  **Double mappings of a sante hospital are excluded.** An element within 40 m of an element sante ships for a hospital-tier record, whose name shares a Loose name key with it, is the same place mapped twice and is no longer published here (`sante_double_mapping`). A proximity facility (polyclinique, salle de soins, centre de santé) is never treated so, because a hospital-tier record is never one: a same-name match there means sante pinned its hospital onto the facility. That is the case of `16-00319` Polyclinique Douera, which stays published: sante's `16-chu-03` (CHU Douera) points at OpenStreetMap `node/4218102291`, a node named Polyclinique Douera 5 m from this record, while OpenStreetMap maps the hospital itself as `way/40072354` "Hopital Douira" about 120 m away. The build reports it as a sante geocode conflict, owed a sante fix.

  **No military location is published.** The generator's first guard is a set of OpenStreetMap element ids, checked before any name test, so a military facility stays out of every rebuild whatever a later edit renames it to (`military`). Over the committed capture it matches one element. The guard is keyed on the id and not on a name pattern on purpose: a record that only mentions the army in an address or an operator is a civilian facility and keeps its place.

  Source: OpenStreetMap (ODbL 1.0), the committed 2026-10-25 capture `sources/cliniques/osm.json`; no element was re-pulled.

### Patch Changes

- 2d1279d: **The cross-reference to `@geoalgeria/sante` states this release's counts.** The README's disjointness note (the one that says these 1,917 care facilities must never be summed with the registry tier) quoted the sante figures, and sante merged four FR/AR half-record pairs in this release. The note now reads 657 registry establishments, 121 of them referencing an OpenStreetMap element, 85 of those on a hospital and excluded here by construction, 36 on an EPSP and kept here, and 536 carrying no OSM reference at all. Nothing about this package changed: no record, no field, no coordinate.

  Three of those numbers were also wrong before this release, written when sante still held 668 records: the OSM-referencing count read 121 where the data said 122, the EPSP count read 35 where it said 36, and the no-reference count read 547 where it said 539. They are read off the shipped data now, and they add up in the open: 85 and 36 make 121, and 121 and 536 make 657.

  The hospital tier the exclusion actually covers is named in full, too. It is CHU, EPH, EHS and the registry's plain `hopital` type, which is what `loadSanteOsmIds` has always matched on; the note listed only the first three, so its count never reconciled with the types beside it.

  Same fix in all three locales (`README.md`, `README.fr.md`, `README.ar.md`).

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 1.2.1

### Patch Changes

- 91055e8: No published name uses an en dash as a separator any more.

  476 name values carried one, and each now reads with a spaced hyphen: `Université
de Blida 1 - Saad Dahlab`, `Dar El Baroud - musée de site de Ténès`, `Aéroport de
Constantine - Mohamed Boudiaf`. It is the same substitution the em dash already
  took, for the same reason: the character is a typographic habit of the page the
  name was read from, not a fact about the place, and someone keying or searching
  the name has no way to type it. Nothing else about any name changes, and no claim
  is made about a house separator.

  Where they were: 315 in `@geoalgeria/culture`, 106 in
  `@geoalgeria/enseignement-superieur`, 29 in `@geoalgeria/aviation` (14 airport
  names and 15 route endpoints, which the route GeoJSON resolves `from_name` and
  `to_name` from), 23 in `@geoalgeria/sante`, 2 in `@geoalgeria/cliniques` and 1 in
  `@geoalgeria/ferroviaire`. Ids, coordinates, codes, counts and every `name_ar`
  that did not carry one are unchanged.

  A name cannot open or close on a separator either, there being nothing on the
  other side of it: the Relizane psychiatric hospital in `@geoalgeria/sante`, whose
  upstream name ends on the dash, now ends on its own last word. A hyphen glued to
  the word beside it is part of that word and stays.

  A dash between two digits is a range rather than a separator, so it is left
  exactly as it stands: three `@geoalgeria/sports` facilities name an eponym's
  years, `Stade Mohammed Dahbi Chraa (1933 – 2020)`, and that package is not
  touched here.

  Neither dash can come back. The shared writer folds every name it emits, the
  fetchers that read raw OpenStreetMap names fold them as they clean them, and the
  gate `pnpm validate` runs over every published record now reports both
  characters, `@geoalgeria/livraison` included, which was outside it.

## 1.2.0

### Minor Changes

- f718fbf: **Migration.** Two records are retired for good and listed in `data/retired-ids.json`: `21-00004`, the El Harrouch psychiatric hospital (`node/2239891060`), is now `@geoalgeria/sante` record `21-ehs-01`, and `31-00061`, the Hadj Abed Atika mother-and-child hospital in Oran (`way/293367044`), is now `sante` record `31-ehs-09`. Their places moved to another package rather than into another record here, so the ledger carries no `migrations` entry for them; follow them by OpenStreetMap element into `sante`.

  **Why they left.** `sante` merged the French and Arabic Ministry of Health posts of both hospitals into one record each, and the merged records now match these OpenStreetMap elements. An element a `sante` hospital-tier record ships is never republished here. The other way round, the Setif CHU in `sante` now matches the hospital building instead of the unnamed `amenity=clinic` node `node/4077454962` in Ouled Si Ahmed, which ships here again as `19-00013`. 1,917 care facilities, down from 1,918.

  The README's statement that every OSM element `sante` references is excluded here was too broad: only the 86 on a hospital are. The 35 EPSP references anchor the entity on one of its proximity facilities, and those facilities stay in this package, as the classifier always intended.

## 1.1.3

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

- 2310783: `@geoalgeria/sante` comes from its own generator again, with every published id intact: 695 records, 62 corrected, 0 retired, 0 minted, 0 renumbered, and thirteen locations verified by hand.

  The previous release moved sante's coordinates with `scripts/sync-commune-centroid-dependents.mjs` because replaying its generator retired two published ids (`05-epsp-07`, `16-ehs-14`) and minted one (`05-epsp-13`). Ids are public join keys, so the release stopped rather than churn them. Replaying it now, on the corrected commune centres, would have retired sixteen. Four separate things were wrong, and none of them was a fact about the establishments.

  **The carry key followed the geocoding match, not the place.** `carryOverIds` pinned each record back to the id it shipped under, keyed on its OpenStreetMap id and only falling back to the Ministry of Health post id. The OSM id is the outcome of a proximity match, so a facility that merely matched a different OSM way looked like a different facility: fifteen of the sixteen retirements were one establishment under one MSP post id whose OSM match had moved, including all three the previous batch reported. The key now reads the MSP registry id first, which is the establishment's own identity in the source of record and survives a re-pairing or a new OSM match. OSM and Wikidata stay as fallbacks for the records the MSP pull never named.

  **A commune reached on a fragment of its name was treated as proof that two posts are one facility.** The registry publishes each establishment twice, once in French and once in Arabic, and the two are paired on a shared commune when nothing stronger matches. The weakest commune tier matches a single long token, so `EHS Chirurgie Cardiaque Clinique Mohamed Abderrahmani` lands in the commune Mohamed Belouzdad on the given name alone, as does the Arabic post of `EHS Dr Maouche Mohand Amokrane`. They were paired: the sixteenth retirement was a real Algiers cardiology hospital deleted, its Arabic name reattached to a different one. The pairing now refuses a commune that only two such fragments agree on, and `matchCommune` reports whether the match covered the whole commune name or part of it. A partial match still places and geocodes the record; it no longer identifies it.

  **A shared facility-class word counted as a name match.** The generator upgrades a commune centroid to a real point by matching the establishment against OpenStreetMap and Wikidata facilities in the same commune on shared name tokens. Words that say what kind of place this is were among them, and every health facility carries some: sharing only `عيادة`, clinic, was enough to stamp the polyclinic `way/1171998839`, tagged `amenity=clinic` and `name:fr=Polyclinique Hai El Badr`, onto the Arabic record of the cardiac-surgery Clinique Abderrahmani. Because `@geoalgeria/cliniques` may not republish an OSM element sante ships, that one wrong stamp also evicted a cliniques record and would have retired `16-00227`, a public id, for a place that still exists. The facility-class vocabulary is now dropped in both languages before the match, alongside the wilaya and commune names it already dropped. The specialty signal is not part of it: a specialty discriminates and is kept.

  **A lone establishment and a lone facility in one commune were matched even when their names contradicted each other.** With no other candidate in the commune, the commune itself is the evidence and no shared name token is required, which is right for a facility OpenStreetMap names only `Polyclinique`, or by its commune, or not at all. It is wrong when both names do say something specific and none of it agrees: reaching that fallback means the ordinary matcher found nothing in common, so two specific names that disagree are evidence against one place. It put the Setif anti-cancer centre on the city's tuberculosis and respiratory-disease service, the Texenna rehabilitation hospital on an EPSP named after someone else, and the Saida EPH on an unrelated Arabic-named clinic. The fallback now declines when both sides still carry a specific token. Two related corrections came out of the same case: the words that make a facility a _service for a class of disease_ (`service`, `controle`, `maladies`, `مصلحة`, `مكافحة`, `الأمراض` and the rest) join the class vocabulary, and the Arabic specialty table now tests the chest patterns before the psychiatric one, because `التنفسيه`, respiratory, literally contains `نفسيه`, mental, so every Arabic chest facility was reading as psychiatric.

  **Thirteen locations are verified by hand** and recorded as data, in `quality/overrides/sante.json`, the reviewed-correction ledger `writePackageV2` applies on every build, so a replay keeps them. Each decision carries its evidence URL, its check date and the old value it expects, and each corrected record publishes `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`. `02-eph-03` moves to Chlef, the commune it names, from Oued Fodda, which the generator reached on the token `OULED`. `16-ehs-03` moves to Bir Mourad Rais from Mohamed Belouzdad, reached on the given name Mohamed; its Arabic half-record `16-ehs-13` joins it at the same point, and the two stay separate records until the merge is decided. `07-ehs-03`, `07-eph-01`, `23-ehs-03`, `41-epsp-01`, `42-ehs-03` and `43-epsp-01` get their real building, `42-ehs-03` moving out of Cherchell to Nador. `52-epsp-03` is placed for the first time, in Tabelbala. `19-ehs-01`, the Setif anti-cancer centre, gets its building; its commune stays Setif, decided by point in polygon against the committed OpenStreetMap commune outlines rather than by the nearer centre, which is Ain Arnat's. `16-ehs-04` and `16-ehs-14`, the two half-records of the CNMS Dr Maouche Mohand Amokrane, both move to Dely Ibrahim, also confirmed by point in polygon; `16-ehs-04` had no coordinate at all. New vocabulary: `geo_method` `owner_verified`, declared in the package types.

  **What else moved in the 695 records**, each checked against the published file field by field: 29 `commune` labels now read the flagship's own spelling (`Tebessa` to `Tébessa`, `N Gaous` to `N'Gaous`); 2 gained the `commune_code` their commune has since been given; 8 upgraded from a commune centroid to an OpenStreetMap point and 9 came back down to a centroid, the facility they had matched resting on a class word alone, or contradicting the name outright, or no longer being nearest their commune; and 1 re-matched to the Bechar facility whose name it actually shares. Names, types, sectors, slugs, wilaya codes and the record count are untouched. Precision: 124 `exact`, the same count as before, and now honest about which records earn it.

  Two Wikidata points are among the nine that fall back, and both were on the wrong record of a pair of twins. `Q18785599` is `hôpital d'Adrar`, `Adrar Hospital`, inception 1975, and it sat on `01-eph-03`, the **Nouveau** Hopital d'Adrar, beside the plain `01-eph-01` EPH Adrar it belongs to. `Q7894776` is `centre hospitalier universitaire d'Oran` / `المركز الإستشفائي الجامعي وهران`, and it sat on `31-chu-02`, the **EHU** Oran, while the registry separately lists `31-chu-01` Centre Hospitalo Universitaire Oran and `31-chu-04` `المركز الإستشفائي الجامعي لوهران`, which is that label almost verbatim. Neither point is restored: a class word (`hopital`, `universitaire`) was the whole of the evidence that picked the twin, and re-asserting it would publish a coordinate for the wrong establishment. Attaching each item to the right twin needs the twins resolved first.

  `@geoalgeria/cliniques` follows sante, which it reads to exclude the hospital tier: 1,918 care facilities, up five, **no id retired and no record changed**. The OSM elements sante released come back to the community tier as `08-00007`, `16-00077`, `19-00004`, `20-00001` and `42-00036`.

  **Generators no longer write an empty `retired-ids.json`.** Every file under a package's `data/` enters its npm tarball, and an empty ledger states nothing, so `writePackageV2` and `writeRetiredIds` now skip it and delete an empty one already on disk. The eight empty ledgers the last release committed are removed from `agriculture`, `culture`, `djezzy`, `ferroviaire`, `formation-professionnelle`, `industrie-pharmaceutique`, `mosquees` and `ooredoo`; their data is unchanged. A package that has retired an id still ships its ledger, unchanged.

## 1.1.2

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

## 1.1.1

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 1.1.0

### Minor Changes

- 586c0cc: Refresh the public OSM, ANEM, and mobile-operator sources through 2026-08-31,
  including updated records, opening hours, labels, and canonical Mobilis wilaya
  assignments.

## 1.0.1

### Patch Changes

- 64b10a1: Replace duplicated and missing `code_commune` values with the 1,541 unique codes from the official ONS 2021 Code Géographique National. Cascade the corrected foreign keys through every linked dataset, preserve Algérie Poste's differing provider-native values, enforce the SQL and repository-wide FK contracts, retain the 2021 mother-wilaya prefix for communes promoted in later reforms, and document the code contract.

## 1.0.0

### Major Changes

- 3053af4: New package `@geoalgeria/cliniques`, Algeria's clinics and proximity-care facilities from OpenStreetMap. 1,894 geocoded records across 66 wilayas, classified by type (polyclinique, salle de soins, centre de santé, maternité, clinique) with bilingual labels, a `sector` flag asserted only on signal, and speciality/address/phone/opening_hours/emergency where the map carries them. This is the OSM community tier of the health sector: the Ministry of Health registry tier (CHU/EPH/EHS/EPSP) is excluded and stays in `@geoalgeria/sante`, and every OSM element a `sante` hospital-tier record (CHU/EPH/EHS) references is excluded by construction, so no hospital is published twice under the same OSM element. Elements a `sante` EPSP record references are kept on purpose: there the reference is a geocoding anchor on the entity's seat, and the element is usually one of the facilities that EPSP runs, which is this package's population. The two describe different tiers and must never be summed. Wilaya by point-in-polygon, commune by nearest centroid inside it. JSON, CSV, GeoJSON, TypeScript.
