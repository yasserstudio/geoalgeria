# @geoalgeria/buses

## 2.5.0

### Minor Changes

- 5dc2fe5: Every Operator in `operators.json` now has an Arabic name. The 10 that publish one keep it, now marked `"publisher"` in the new `name_ar_source` field. The 6 that publish none (ETUS Aïn Defla, ETUS Béjaïa, ETUS Mostaganem, ETO, ETUS Tiaret, ETUSTO) carry our reviewed Arabic of their French name `name_fr`, marked `"translation"` (ADR 0007). `BusOperator` types `name_ar` as `string` and adds `name_ar_source`. Ids, names and counts are unchanged.

## 2.4.0

### Minor Changes

- 33db24a: Lines and Stations with a Latin name and no published Arabic now carry our reviewed Arabic in `name_ar`, `terminus1_ar` and `terminus2_ar` (889 station names, 291 line and terminus names), and so do the 76 shapes in `shapes.json` and `shapes.geojson` (68 names, 38 + 38 termini), marked `"translation"` in the new `name_ar_source`, `terminus1_ar_source` and `terminus2_ar_source` fields (ADR 0007). `BusLine`, `BusStation` and `BusShape` type the new fields; the lines and stations CSVs gain `name_ar_source` after `name_ar`, so CSV readers should read columns by name, not position. An unmarked Arabic value stays the source's own. Unnamed Stations keep `name_ar` as `null`. Ids, names and points are unchanged.
- d05c3c6: Words written in ALL CAPS in station names are now in normal case ("DOMAINE SI BOUALEM" becomes "Domaine Si Boualem"): 249 values change (235 `name`, 14 `name_fr`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Operator acronyms such as ETUSA, ETUS or ETO, line codes such as "AD-1", numbers and every Arabic field stay as published; ids and Line names are unchanged.
- 02a0344: Ordinals re-cased from the published source: 3 station values change (3 `name`), in JSON, CSV and GeoJSON ("عمارات 9eme" becomes "عمارات 9e"). A French ordinal written in capitals now takes its French abbreviation (Académie française, Imprimerie nationale): "1ER" reads "1er", "1ERE" "1re", "4EME" and "4EM" "4e"; only 1 takes "er" or "re", and "1EME" reads "1er". Before a month it is a date, always "1er" with no leading zero ("01 ERE NOVEMBRE" reads "1er Novembre"). It read "1ere" and "4eme" before. Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 51a59c8: Casing rule fixes re-cased from the published source: 14 station values change (14 `name`), in JSON, CSV and GeoJSON ("Station Hai El BADR" becomes "Station Hai El Badr"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
- 9f36b7e: 8 records (lines, stations and shapes) named in Arabic only now carry our reviewed French and English names in `name_fr` and `name_en`, marked `"translation"` in the new `name_fr_source` and `name_en_source` fields (ADR 0007). The types declare the new optional fields. The CSV gains `name_fr_source`, `name_en`, `name_en_source`, so CSV readers should read columns by name, not position. An unmarked name stays the source's own. Ids, Arabic names and points are unchanged.
- efc3af2: 3 ETUSA stops in Algiers that shipped without a `name` now carry the one OpenStreetMap mappers have added since our pull: 2 El Biar stops on lines 10 and 50, and the Inforba stop on line 72, which already had its French name. The El Biar stops are tagged `name:en` only, but El Biar is a commune name written the same way in French, so it fills `name` and `name_fr`, as in the earlier OpenStreetMap name recovery. Buses now reads a reviewed correction ledger like the other packages; each entry carries its OpenStreetMap link in `review_evidence`. Stations type the four optional review fields (`review_status`, `reviewed_at`, `reviewed_by`, `review_evidence`) and the stations CSV gains those columns. Five stops on lines 82, 105 and D105 tagged "Bel court" stay unnamed: they sit about 5 km from Belcourt (Belouizdad), so the tag looks wrong. Ids and points are unchanged.

## 2.3.0

### Minor Changes

- 3d89a0c: **Stop order now says how far it can be trusted.** `sequence_status` on each Direction and each Station Membership used to be `osm_member_order_unvalidated` everywhere. It now carries the verdict of geometric checks that compare the OpenStreetMap member order with the Direction's drawn path (Stations near the path, in order along it, the first and last near its ends, and no gap in the path), under `docs/adr/0005`:

  - `osm_member_order_consistent` – 36 Directions (633 Memberships) pass every check.
  - `osm_member_order_inconsistent` – 69 Directions (2,047 Memberships) fail at least one. They are still published, flagged rather than withheld.
  - `osm_member_order_unvalidated` – 23 Directions (2 Memberships) have fewer than two Stations, so there is no order to check. The value keeps its meaning.

  A Membership always carries its Direction's status. Consistent means the OSM order agrees with the OSM path, not that an Operator confirmed it: no value here claims passenger stop order. The detailed check results stay in the repository (`research/buses/qa/report.json`), not in the package. `SequenceStatus` in the TypeScript types gains the two new values. **If you `switch` over `sequence_status` exhaustively, add a `default` branch**: a later minor release may add `operator_sequence`, for order taken from an Operator's own published stop list.

  **OpenStreetMap data refreshed to the 2026-11-19 pull.** The same 76 shapes and 128 Directions ship, and 49 shapes are redrawn to follow mappers' edits. Stations go from 1,603 to 1,599: `osm-node-10035219305`, `osm-node-10035232567` and `osm-node-10035252951` were deleted in OpenStreetMap and `osm-node-10751048813` is no longer tagged as a stop. 382 Stations gain a `name_fr`. Memberships go from 2,685 to 2,682.

  **Membership ids are positional.** A Membership id is its Direction plus the member's index in the OpenStreetMap relation, so when mappers add or remove members the same id can name a different stop: 471 ids now point to a different Station and 21 no longer exist. `source_sequence` is positional too: 170 `direction_id` + `source_sequence` pairs now point to a different Station. No combination of Membership fields stays a stable key across OpenStreetMap refreshes. `direction_id` + `station_id` is the steadiest, but loop Directions repeat a Station (11 duplicate pairs), so pair it with `source_sequence` for order and expect to re-key after each refresh.

  **Each Line says when its Operator last confirmed it.** Every Line, and its shape (so map features carry it), gains `last_confirmed` (`string | null`, also in `csv/lines.csv`, `BusLine` and `BusShape`): the date of the official Operator source that states the Line. That is the document's own date when it carries one (Sétif 2026-05-26, Laghouat 2026-07-09), otherwise the day it was read or supplied. 107 Lines are dated. The other 77 (76 ETUSA, 1 Mostaganem) are `null`: only Wikipedia or OpenStreetMap name them, so no official Operator source dates them. A null does not mean the Line stopped running. OpenStreetMap refreshes never set or move the date.

  A Line has no status field of its own: read it from its Directions. A Line with no Direction (108 of 184) has no geometry yet; the README explains how to derive the rest.

## 2.2.3

### Patch Changes

- b440da1: **Four stops now exact.** `osm-node-5380774823` (1er Mai), `osm-node-5387204314` (PARNET), `osm-node-5400974163` (Oukba) and `osm-node-9031893754` (an unnamed stop in Tiaret) are real OpenStreetMap nodes whose position the capture's six-decimal rounding cut short (36.7599996 became 36.76), so the decimals test read them as rounded placeholders. Each now ships the node's stored position, read from the OpenStreetMap API at a recorded version (`NODE_FULL_POSITION` in `scripts/fetch.mjs`), and moves less than 1 m. The three stops mapped as ways stay `approximate`. Precision: 1,600 exact, 3 approximate.
- f1a05b8: These packages now work in a bundled app: esbuild and Vite can follow the data path.

  Before this release, `import { stations } from "@geoalgeria/ferroviaire"` (and the same for every package here) built fine and then threw `ENOENT ... /data/stations.json` on the first call. The JSON was read at run time from a path joined off `import.meta.url`; esbuild and Vite inline the module without relocating that read, so it went looking for the data next to the generated bundle. Node and Next.js with Turbopack were never affected, which is why this took until now to surface.

  Each package now reaches its data through a generated `loaders.cjs`: one `require` of a literal path per data file, inside a function. A bundler can trace a literal path, and the `require` stays lazy, so importing the package still parses nothing until you call a loader. Every call still answers with a fresh copy, as it always did, so a caller that sorts what it gets cannot reorder another caller's records.

  Nothing is different for you: same exports, same arguments, same return values, same TypeScript types, and not one record of data changed. Verified by packing each real tarball and running it three ways, under plain Node, an esbuild bundle and a Vite 8 SSR bundle (rolldown), with the three required to agree. Those are the three that are checked, and the only ones claimed.

  Turbopack is the one bundler that cannot be checked that way, because it needs a `next build`. It already served these packages before the fix, and the fix gives it a graph it has not seen before (an ESM index importing a CommonJS loader whose JSON arrives by literal `require`), so the proof for it is the geoalgeria.com preview build released in the same batch, which loads `@geoalgeria/gares-routieres` through its index on a live page.

## 2.2.2

### Patch Changes

- 4a7b7c9: The noun "licence" is now spelled the en-GB way in everything these packages publish.

  `@geoalgeria/buses` states "no open reuse licence" in its 14 Operator source
  descriptors, in `data/metadata.json` and in the catalog entry. That is the
  wording its NOTICE, its README and the `## Data` section of its LICENSE already
  carried; the LICENSE's `## Code` preamble was the one line still reading "This
  license applies to package code", and reads "licence" now too. The descriptor
  text is written by `scripts/lib/v2-transforms.mjs`, so it was corrected there
  and regenerated rather than edited in place.

  `@geoalgeria/sante` asks for "a compatible licence" in the OpenStreetMap
  share-alike sentence of both its README and its LICENSE, which is what
  `packages/dataset/LICENSE` already said.

  The identifier keeps its own spelling throughout: the manifest `license` key,
  the `license` metadata field, SPDX expressions, the `LICENSE` file name, licence
  URLs, the shields.io badge labels and every use of the verb or adjective
  "licensed". The French and Arabic READMEs are untouched. No record changes.

  The same sweep corrected the English README of every other package too, so that
  no English README heading spells the noun "License" any more (`Licence &
attribution` in 19 of them, `Source & licence` in 7, a bare `Licence` in 4,
  `Licence & disclaimer` in the root README, and `Sources and licences` in buses,
  which already read that way). Those packages are deliberately not bumped here:
  nothing they publish changed but README prose, and each carries the corrected
  text into whatever release it next has for a reason of its own.

## 2.2.1

### Patch Changes

- 91ff643: State the data terms as prose instead of an SPDX expression: no Operator states a licence, so `conditionsOfAccess` now reads "Line data © the respective Operators; redistributed for reference", with the CC BY-SA 4.0 and ODbL 1.0 parts named, and the invented `LicenseRef-Operator-Data` identifier is gone from LICENSE, NOTICE and the metadata.

## 2.2.0

### Minor Changes

- 5d84d16: Add the 25 ETUS-C Constantine and 6 ETUS Skikda Lines: 184 reviewed bus Lines across 16 Operators.

  ETUS-C Constantine (wilaya 25) joins as the fifteenth Operator, with 25 numbered route identities and their Arabic and French termini transcribed from two Operator graphics supplied by the project owner: a route list and a schematic network map. The artwork is validation-only and is not redistributed, and the schematic is not treated as reusable geometry, so the new Lines are directory-only: no shape, no intermediate Stations, no service hours and no schedules, with the transcribed route colours kept as presentation evidence rather than a published colour standard.

  ETUS Skikda (wilaya 21) joins as the sixteenth Operator, with the 6 numbered Lines of the Operator's own website page, read in a browser by the project owner because the site served an expired TLS certificate. Every Line starts at the city-centre square ساحة الشهداء, and the page publishes each Line's complete ordered Arabic stop sequence: those sequences are committed as Source evidence and `stops` carries their length (10, 9, 12, 16, 30 and 31), but the page gives no coordinates, so no Station and no shape ships. Only the shared origin has a sourced French name (Place des Martyrs, from OpenStreetMap); the other five termini stay Arabic rather than transliterated. The network-wide 06:00 to 19:00 service window, the 30-bus fleet and the six named served areas are recorded as Source evidence, not as per-Line fields, because the page never binds an area or a departure time to a Line number.

  Shapes (76), Directions (128), Stations (1,603) and station memberships (2,685) are unchanged, and no existing record was modified.

## 2.1.1

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.

## 2.1.0

### Minor Changes

- 05e17e5: Accept ETUSA Line identity from an evidenced OpenStreetMap operator match, not
  only from the retained 50-Line registry. That registry is a single crowdsourced
  list of Lines 1-99 and omits the 6xx/7xx suburban network entirely, so 23 Lines
  that OSM carries with an operator or Wikidata tag were being dropped. Each
  publishes with source "osm" and no termini, since a relation's from/to names one
  direction's endpoints rather than the Line's published termini.

  Also joins ETUSA refs on a canonical form, which restores geometry to published
  Lines 3 and 6: OSM writes them zero-padded and the exact-string match silently
  denied them their shapes.

  Widens BusStation to the stops OSM maps as ways. Their coordinate is the way's
  derived centre, so they publish geo_method "osm_way_center" and approximate
  precision rather than claiming a node position they do not have.

  Cross-wilaya routes remain excluded.

- 0308a2a: Reconcile ETUS Tiaret with its extracted official Line payload, publish all five official ETUSTO Lines (three with reusable OSM shapes), add five ETUS Béjaïa Lines with typed stop counts and transcribed service hours, add four ETUS M'Sila Lines from official route pages and diagrams, add eight ETUS Sidi Bel Abbès Lines with complete directional departure lists from supplied official HTML, and add five official ETUS Setif Lines with a verified reusable OSM shape for Line 101. Published Line provenance now identifies Operator sources first and uses OSM only where it supplies reusable geometry.
- b3746f5: Add ETO Oran with Line 83 (Station El Hamri to HPC 41, Ain El Beida), the one
  numbered route among six ETO published as drawings on its official page and
  the project owner supplied. The five destination-named services (Ain El Turck,
  1800 logements Sidi El Bachir, 1430 logements, Mohamed Boudiaf, Tafraoui via
  the airport) are kept as evidence with their via points, not given invented
  refs. Directory-only; the drawings are validation-only geometry.
- 186a9c5: Add ETUL Laghouat Lines 02, 04, 05 and 07 from two supplied official operating
  programs. The Lines are directory-only; dated duty allocations, service times,
  vehicle numbers and an ambiguous ADL route code remain evidence-only.
- 23c4df9: Add ETUS Ain Defla: 16 official Lines across Ain Defla city, Khemis Miliana and
  El Attaf, transcribed from the Operator's 2025 route artwork and Eid al-Adha
  service program supplied by the project owner. Line AD-2 (Hai Mazouni to the
  gare routiere) carries reusable OSM geometry reconciled to that identity; the
  other Lines are directory-only until public geometry appears. Wilaya 44 joins
  the map through AD-2's Stations.
- 354eac0: Add ETUS Annaba: the six Lines the Operator numbers in its Eid al-Adha 2026
  service program (05, 25, 26, 30, 33, 41), transcribed with bilingual termini
  from artwork supplied by the project owner. Nineteen unnumbered services are
  kept as evidence rather than given invented refs. Directory-only: wilaya 23's
  OSM relations carry no identity to match.
- ccc9ebf: Add ETUS Oum El Bouaghi Lines 01–05 with bilingual termini, transcribed from
  numbered Operator diagrams supplied by the project owner. The diagrams' major
  Stations and distances remain source evidence; the Lines are directory-only
  because no reusable public geometry was established.
- 24518b5: Add ETUS Tlemcen: the ten Lines of its Eid al-Adha 2026 service program
  (2A, 2B, 2C, 03, 4B, 4C, 4E, 11, 44, H) with bilingual termini, transcribed
  from artwork supplied by the project owner. Directory-only: the wilaya 13 OSM
  routes are a private corridor pair and university shuttles, none carrying an
  ETUS ref.
- 14aa4bf: Keep the three ETUSA suburban Lines that cross out of Alger: 604 Dergana to
  Reghaia (El Kerrouche) and 630 Hammedi to El Harrach, both matching the AOTU-A
  network plan termini, and 747 Zeralda to Ain Tagourait, carrying the same
  evidenced operator tag. ETUSA's remit is urban and suburban Alger, so these are
  its runs, not another operator's; cross-wilaya routes of any other operator stay
  excluded. Their Stations in Boumerdes and Tipaza are placed by point-in-wilaya.
- ce1509f: Give every Operator its verified official links: `website_url` and `facebook_url`
  on BusOperator, null when not verified rather than guessed. Lines sourced from an
  Operator's Facebook announcement (Setif, Ain Defla) now carry that page as
  `source_url` instead of leaking the internal source key. Add first-party-verified
  Facebook pages for Béjaïa, Sidi Bel Abbès, Laghouat and ETUSTO.
- bb24c0b: Add the reviewed first urban/suburban multi-Operator release: 59 Lines, 42 OSM shapes,
  75 Directions, 1,046 Stations, and 1,878 source-ordered Station memberships across
  ETUSA, ETUS Tiaret, and ETUS Mostaganem.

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

Algeria's urban bus networks — line-level data, starting with ETUSA (Alger).

### Added

- 50 ETUSA (Établissement de transport urbain et suburbain d'Alger) bus lines from
  fr.wikipedia — termini, stop counts (44/50), communes served, and metro/tram/gare
  stations served en route
- Multi-operator design: `operator`/`network` on every line; more cities/operators
  to be added under the same schema
- `wilaya_code` (16, Alger) joins the geoalgeria model
- Export formats: JSON, CSV, with TypeScript types and helper accessors
- Scope note: **line-level attributes only** — per-stop and per-line geometry
  (OSM `route=bus`) is deferred to v1.1 (ETUSA-tagged OSM route coverage is thin).
  Covers 50 of ~122 ETUSA passenger lines.
