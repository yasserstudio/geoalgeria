# Changelog

## 3.2.0

### Minor Changes

- ef0c99b: Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.
  
  46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
- 465d224: Points of sale, sports facilities and youth institutions now carry a `commune_code`, and so an Arabic commune name (`commune_ar`, `commune_ar_source: "derived"`), wherever the source's commune label names exactly one commune in the record's wilaya. The label is matched on the commune's current, former (JORA) or official 2021 ONS name, allowing a small spelling difference only when one commune is that close. For sports and jeunesse the point must also be inside that commune's outline, so a label and point that disagree are left alone.
  
  12,144 of 12,180 points of sale, 5,054 of 5,234 sports facilities and 2,235 of 2,334 youth institutions now have a `commune_code` (before: none, 284 and 143). The other 36, 180 and 99 keep `commune_code: null` and are listed with a reason in `quality/commune-by-name-review.json`; nothing is guessed.
  
  **Migration.** No field is removed or renamed, and no id changes. 503 points of sale whose commune is now in one of wilayas 59 to 69 move `wilaya_code` to that wilaya and keep the Mobilis value in a new `source_wilaya_code` field, as the other packages already do; one sports facility (`02802`, El Aouinet) moves from 26 to 67 the same way. A reader filtering points of sale by a pre-2026 wilaya should also read `source_wilaya_code`. The `Pdv` type declares `source_wilaya_code`, `commune_ar` and `commune_ar_source`, and `pdv.csv` gains those columns, so a reader that indexes columns by position must read them by name.
- 31e330e: Youth establishment names and addresses are now written in normal case instead of ALL CAPS ("AUBERGE DE JEUNES 19 MARS" becomes "Auberge de Jeunes 19 Mars"): 1,164 values change (702 names, 462 addresses), only in `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms, codes, numbers, commune and daira labels and every Arabic field stay exactly as they were; ids are unchanged (carried on `refs.mjs`).
- a09e721: One youth-establishment address now keeps "OGX" in capitals ("Hassi el bostane OGX" instead of "Ogx"), now that it is on the shared casing keep-list. Minor rather than patch because a reader that matches the value exactly, case included, sees a new string.
- 02a0344: Ordinals re-cased from the published source: 1 institution value changes (1 `address`), in JSON, CSV and GeoJSON ("Rue 1eme Novambre" becomes "Rue 1er Novambre", the source's own spelling otherwise kept). A French ordinal written in capitals now takes its French abbreviation (Académie française, Imprimerie nationale): "1ER" reads "1er", "1ERE" "1re", "4EME" and "4EM" "4e"; only 1 takes "er" or "re", and "1EME" reads "1er". Before a month it is a date, always "1er" with no leading zero ("01 ERE NOVEMBRE" reads "1er Novembre"). It read "1ere" and "4eme" before. Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 18 institution values change (9 `name`, 9 `address`), in JSON, CSV and GeoJSON ("Oued M'zi" becomes "Oued M'Zi"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 9ee86f9: One youth-establishment address now keeps "SAP" in capitals ("Rue de la SAP lakhdaria" instead of "Sap"), now that it is on the shared casing keep-list. Minor rather than patch because a reader that matches the value exactly, case included, sees a new string.
- 9f36b7e: 64 records named in Arabic only now carry our reviewed French and English names in `name_fr` and `name_en`, marked `"translation"` in the new `name_fr_source` and `name_en_source` fields (ADR 0007). The types declare the new optional fields. The CSV gains `name_fr`, `name_fr_source`, `name_en`, `name_en_source`, so CSV readers should read columns by name, not position. An unmarked name stays the source's own. Placeholder names are cleared: one Arabic "لايوجد" ("none") and three Latin "/". Ids and points are unchanged.
- 298688e: Every type label now ships in French, Arabic and English (ADR 0007). Each label gains an English field (`type_label_en`, and `cycle_label_en`, `kind_label_en` in ecoles, `nature_label_en` in industrie-pharmaceutique) and a `_source` after each language we wrote. The value is `"translation"`: our own, from a reviewed table in `translations/` that keeps one wording for every record with the same label. sports and enseignement-superieur gain `type_label_ar`, which they did not have. formation-professionnelle, whose type label MFEP publishes in Arabic, gains `type_label_fr` and `type_label_en`; its Arabic `type_label` stays as published.
  
  The Arabic labels agriculture, cliniques, culture, ecoles, industrie-pharmaceutique, jeunesse, ooredoo and sante already had were written by our own fetch scripts, not by the source, so they are now marked `"translation"`. Three of them change wording: the shadda is dropped from محدّد (ecoles) and مصنّع (industrie-pharmaceutique), and jeunesse's Salle polyvalente becomes قاعة متعددة الاستعمالات (multi-purpose), no longer قاعة متعددة الرياضات (multi-sports). The validator now refuses a labelled record with a missing language or `_source`, or with a translation that is not the table's reviewed one.
  
  26,146 records gain English labels: ecoles 11,849, sports 5,234, jeunesse 2,334, formation-professionnelle 1,963, cliniques 1,914, culture 1,083, sante 659, ooredoo 572, agriculture 196, industrie-pharmaceutique 171, enseignement-superieur 171.
  
  **Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain the new columns right after the label they translate, so a reader that indexes columns by position must read them by name. The types declare each new field; `_source` is `"publisher" | "derived" | "translation" | string`.

### Patch Changes

- f18dc1a: Clearer data terms.
  
  - `sante` and `tourisme` are now licensed under the ODbL 1.0 as a whole (`MIT AND ODbL-1.0`), because both are derivative databases of OpenStreetMap. The Ministry of Health registry and the ASAL thermal springs inside them stay factual public listings: credit the ministry or ASAL as the source.
  - The ministry and agency registers (`agriculture`, `aviation`, `emploi`, `enseignement-superieur`, `formation-professionnelle`, `industrie-pharmaceutique`, `jeunesse`, `sports`) no longer say their records are "© the ministry, redistributed for reference". They are factual public listings: GeoAlgeria claims no rights over the facts, reuse them with credit to the source and to GeoAlgeria. The source states no open licence, so none is granted.
  - No data changed.
- d22e4ac: An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.

## 3.1.0

### Minor Changes

- 3dd6c4f: **Migration.** `commune` and `daira` are now `string | null`. 21 records published a placeholder commune `":"` (3 of them also a placeholder daira), which is the SIG leaving its commune referential unset, and they now publish `null`. Guard a display or a join: `r.commune ?? r.commune_code ?? ""`, and `r.daira ?? ""`. Every record now also carries **`refs.mjs`**, the SIG's own per-record UUID, and ids are carried on it from now on, so an establishment the ministry renames, re-addresses or re-places keeps its id. In `data/csv/institutions.csv` the new `refs` column (a JSON string) sits after `source`, which shifts every later column one place to the right for a reader that indexes columns by position. No id changes.

  Refresh jeunesse from the Ministry of Youth and Sports SIG, layer `etablissements_de_jeunes` (sig.mjs.gov.dz), retrieved 2026-10-27 over an Algerian connection and committed as `sources/jeunesse/sig-etablissements.json`: 2,334 establishments, unchanged (previous pull 2026-06-23). The SIG returned 2,337 features; the 3 it added since June are unfinished entries with no type, which the fetcher drops as before.

  **The register is unchanged, and so are the ids.** For this one transition every published id is carried on the establishment itself (type, point, names and address) rather than on its sort position, which the committed capture would otherwise have reshuffled for 213 records; from the next refresh on, ids carry on `refs.mjs`. No id is retired and none is minted.

  **What changes.**

  - The 21 placeholder communes and 3 placeholder dairas now publish `null` (see Migration), as the fetcher already did for every other unset field.
  - `00728`, a maison de jeunes at Serguine (wilaya 64, Ksar Chellala), no longer carries a review receipt: the build now places it in wilaya 64 / commune 1439 itself, from the dataset's 2026-09-24 Serghine to Serguine rename (JORA n 25 of 2026, loi 26-06), so the reviewed correction it carried had nothing left to correct and was retired (Owner decision, 2026-10-28). Its place, wilaya and commune are unchanged; it now carries `source_wilaya_code: "14"`, like every other record the 2026 reform reconciled.
  - 2 addresses that carried an en dash as a separator (`01134`, `01544`) are folded to `-`, as sports now folds its addresses.
  - The shared reconciler reads a commune's former JORA spelling, so the 6 records that would otherwise have fallen back to their pre-reform wilaya keep the 2026 wilaya they are published under.

  `retrieved` and `updated` move to 2026-10-27, the date of the capture.

### Patch Changes

- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 3.0.4

### Patch Changes

- e056b8d: Reform-stale wilaya corrections (yasserstudio/geoalgeria.com#209): records whose source still files them under the wilaya their commune belonged to before the 2026 reform (law 26-06, JO 25; presidential decree 26-206, JO 40) now carry the current wilaya, with the commune the correction was derived from. Each is a reviewed decision in `quality/overrides/jeunesse.json`, so a regeneration reapplies it and stops if the source's own value has moved. No id changes.

## 3.0.3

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

## 3.0.2

### Patch Changes

- 68a06ac: Correct reviewed current-Wilaya assignments for the Annaba airport, Algérie Poste offices and ATMs, and Ministry of Youth and Sports establishments while preserving differing Source codes and keeping the flagship Poste mirror synchronized.

## 3.0.1

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 3.0.0

### Major Changes

- e84384a: Data v2 — one canonical record contract across every sector package (breaking schema overhaul).

  Every sector package now shares a single record shape defined by the new `@geoalgeria/schema` dependency, replacing the hand-written, drifted `types/index.d.ts` per package. Read [`packages/schema/MIGRATING.md`](https://github.com/yasserstudio/geoalgeria/blob/main/packages/schema/MIGRATING.md) before adopting `2.0.0`.

  - **Breaking record shape**: `wilaya_code` is a zero-padded **string** (`"16"`, not `16`); commune linkage is `commune_code` (string ONS code) + `commune`; coordinates are `lat`/`lng`; external ids collapse into `refs: { osm, wikidata, … }`; `id` is an opaque string unique within its file (no more global `{sector}:{WW}-{seq}` form). Every record ships in **JSON, CSV and GeoJSON**.
  - **Breaking `geo_precision`**: strictly `exact | approximate | null`, **null if and only if** the record has no coordinate; the old method vocabulary moved to a new `geo_method` field under the same null-iff rule. `exact` now requires ≥3 decimals and a point unique within its file — 409 records that could not carry that claim were downgraded to `approximate`.
  - **Honest metadata**: real per-source `retrieved` dates; licence URLs only where the source is genuinely open, `conditionsOfAccess` prose otherwise. A root `index.json` catalog and a `schema.org/Dataset` descriptor ship alongside the data.
  - **Data fixes**: the capital-coordinate 9-cycle swap repaired; 30+11 mislinked records relinked; emploi communes recovered; 972 previously-dropped tourisme values restored.

  Not part of this release: the core `geoalgeria` dataset and `@geoalgeria/telecom` predate this contract and stay on their current v1 versions until migrated.

## 2.0.0

Algeria's youth establishments — 2,334 from the official Ministry of Youth and Sports GIS, typed and geocoded.

### Added

- `name_ar` (Arabic name, backfilled from the legacy ministry map by type-checked
  nearest-neighbour geo-match, ~59% of records)
- New per-record fields: address, capacity, year of reception, operational status,
  PMR accessibility, and built / land area
- Sister package to `@geoalgeria/sports` — both from the same official Ministry of Youth and Sports GIS (sig.mjs.gov.dz)

### Improved

- Rebuilt from the official Ministry of Youth and Sports GIS — 2,334
  establishments (was 2,076), spanning 58 wilayas
- Primary names are now French, with stable type codes (`MJ`, `CSP`, `SPA`, `AJ`,
  `CJ`, `CLS`, `FJ`, `CC`, `BA`) and sequential integer ids

### Dropped

- Arabic as the primary `name` (now French — read `name_ar` for the Arabic name)
  and the legacy youthconnect source; old type codes and ids. Join `wilaya_code`
  against `geoalgeria` for French commune/wilaya names

## 1.0.0

### Added

- 2,076 youth & sports institutions sourced from the Ministry of Youth and Sports
  (youthconnect.mjeunesse.gov.dz) — official Arabic names, institution type,
  commune / daïra / wilaya, and GPS coordinates
- Nine institution types: maisons de jeunes, complexes sportifs de proximité,
  salles polyvalentes, auberges de jeunes, centres culturels, camps de jeunes,
  centres de loisirs scientifiques, clubs de jeunes, and piscines de proximité
- Wilaya linkage (`wilaya_code`) joining the geoalgeria wilaya model
- Export formats: JSON, CSV, GeoJSON
- npm package with typed helper accessors (`institutions()`, `institutionById()`,
  `institutionsByWilaya()`, `institutionsByType()`, `metadata()`)
