# @geoalgeria/transport

## 2.1.0

### Minor Changes

- 28706bc: New package `@geoalgeria/roads`: Algeria's 8 numbered Motorways, A1 to A102, as numbered by the Arrêté of 29 March 2022 (JORADP n° 36). Each Motorway carries its official `ref`, its names and termini in French, Arabic and English (each with a `*_source`), the wilayas it crosses, and its OpenStreetMap geometry as one MultiLineString: 1,421 km across 23 wilayas. `motorways()` returns all 8 and `motorwayByRef("A1")` finds one. Geometry is ODbL (© OpenStreetMap contributors); the numbering is credited to the Arrêté and to Algérienne des Autoroutes (ADA).
  
  It also holds 198 National roads (routes nationales) drawn from OpenStreetMap: `nationalRoads()` returns them and `nationalRoadByRef("RN 5")` finds one. 21 of them name the décret that classified them in `classified_by`. Where OpenStreetMap leaves a stretch without its number, the unnumbered main road that joins the two ends is drawn as part of the road.
  
  And it holds 10 roads under construction, nine link motorways and the first part of the 4th Algiers ring road: `roadWorks()` returns them. Each one needs both a line OpenStreetMap draws as under construction and an official source, and carries its official length, finished sections, latest progress figure and works status, each with its date. They count in neither the Motorways nor the National roads.
  
  `@geoalgeria/transport` now re-exports it as `transport.roads`.

### Patch Changes

- Updated dependencies [5bdba9e]
- Updated dependencies [5dc2fe5]
- Updated dependencies [28706bc]
  - @geoalgeria/aviation@3.0.0
  - @geoalgeria/buses@2.5.0
  - @geoalgeria/roads@1.0.0

## 2.0.7

### Patch Changes

- Updated dependencies [33db24a]
- Updated dependencies [411c4c6]
- Updated dependencies [d05c3c6]
- Updated dependencies [411c4c6]
- Updated dependencies [33db24a]
- Updated dependencies [d05c3c6]
- Updated dependencies [02a0344]
- Updated dependencies [51a59c8]
- Updated dependencies [9f36b7e]
- Updated dependencies [efc3af2]
- Updated dependencies [ef0c99b]
- Updated dependencies [33db24a]
- Updated dependencies [d05c3c6]
- Updated dependencies [9f36b7e]
- Updated dependencies [33db24a]
- Updated dependencies [d05c3c6]
- Updated dependencies [51a59c8]
- Updated dependencies [f18dc1a]
- Updated dependencies [d22e4ac]
- Updated dependencies [615d16d]
  - @geoalgeria/aviation@2.12.0
  - @geoalgeria/buses@2.4.0
  - @geoalgeria/ferroviaire@2.2.0
  - @geoalgeria/gares-routieres@3.0.0

## 2.0.6

### Patch Changes

- 91ff643: Restate `@geoalgeria/buses`'s data terms in the umbrella LICENSE as prose, matching the member package: Line data © the respective Operators; redistributed for reference, with its CC BY-SA 4.0 and ODbL 1.0 parts named.
- Updated dependencies [924b092]
- Updated dependencies [91ff643]
- Updated dependencies [2310783]
  - @geoalgeria/ferroviaire@2.0.4
  - @geoalgeria/gares-routieres@2.2.6
  - @geoalgeria/buses@2.2.1

## 2.0.5

### Patch Changes

- e693ea4: Republish the transport and pharma umbrellas on a fresh version number after an aborted staged publish reserved the previous one.

  transport 2.0.4 and pharma 2.0.2 were staged on npm on 2026-09-27 and the staged uploads were dropped before approval; npm never reuses a version it has seen, so those numbers can no longer be published. This release carries exactly the same content: transport depends on aviation ^2.6.0, buses ^2.2.0, gares-routieres ^2.2.5 and ferroviaire ^2.0.3; pharma depends on industrie-pharmaceutique ^2.0.3 and pharmacies ^2.2.2.

## 2.0.4

### Patch Changes

- 5d84d16: Carry the umbrella to buses 2.2.0, so its published dependency range and docs name 16 bus Operators.

  `@geoalgeria/buses` 2.2.0 adds ETUS-C Constantine and ETUS Skikda as its fifteenth and sixteenth Operators. The umbrella's own `workspace:^` range already resolves to it, but the last published manifest pins `^2.1.1` and the published READMEs (EN/FR/AR) still say 14 Operators. This patch republishes the umbrella so the resolved range and the counts match the member package. No API change.

- Updated dependencies [ecaaa2c]
- Updated dependencies [5d84d16]
- Updated dependencies [4deabd3]
  - @geoalgeria/aviation@2.6.0
  - @geoalgeria/buses@2.2.0
  - @geoalgeria/ferroviaire@2.0.3
  - @geoalgeria/gares-routieres@2.2.5

## 2.0.3

### Patch Changes

- 5fc1b8e: Publish the umbrella licence declaration.

  `license` became `SEE LICENSE IN LICENSE` in the repository when the restricted and umbrella packages were corrected, but the registry still serves `MIT` for the last published version, because no release since has touched this package. This patch carries the manifest to npm so the published terms match the `LICENSE` file, which states the MIT grant for the code and lists each member's data terms separately.

## 2.0.2

### Patch Changes

- 76dfd0d: Declare the exact per-package licence terms in the manifest and the LICENSE file.
- Updated dependencies [76dfd0d]
- Updated dependencies [76dfd0d]
- Updated dependencies [76dfd0d]
- Updated dependencies [76dfd0d]
  - @geoalgeria/aviation@2.5.1
  - @geoalgeria/buses@2.1.1
  - @geoalgeria/ferroviaire@2.0.2
  - @geoalgeria/gares-routieres@2.2.4

## 2.0.1

### Patch Changes

- 0308a2a: Reconcile ETUS Tiaret with its extracted official Line payload, publish all five official ETUSTO Lines (three with reusable OSM shapes), add five ETUS Béjaïa Lines with typed stop counts and transcribed service hours, add four ETUS M'Sila Lines from official route pages and diagrams, add eight ETUS Sidi Bel Abbès Lines with complete directional departure lists from supplied official HTML, and add five official ETUS Setif Lines with a verified reusable OSM shape for Line 101. Published Line provenance now identifies Operator sources first and uses OSM only where it supplies reusable geometry.
- Updated dependencies [05e17e5]
- Updated dependencies [0308a2a]
- Updated dependencies [b3746f5]
- Updated dependencies [186a9c5]
- Updated dependencies [23c4df9]
- Updated dependencies [354eac0]
- Updated dependencies [ccc9ebf]
- Updated dependencies [24518b5]
- Updated dependencies [14aa4bf]
- Updated dependencies [ce1509f]
- Updated dependencies [ef41100]
- Updated dependencies [bb24c0b]
  - @geoalgeria/buses@2.1.0
  - @geoalgeria/gares-routieres@2.2.3

## 2.0.0

### Major Changes

- e84384a: Data v2 — one canonical record contract across every sector package (breaking schema overhaul).

  Every sector package now shares a single record shape defined by the new `@geoalgeria/schema` dependency, replacing the hand-written, drifted `types/index.d.ts` per package. Read [`packages/schema/MIGRATING.md`](https://github.com/yasserstudio/geoalgeria/blob/main/packages/schema/MIGRATING.md) before adopting `2.0.0`.

  - **Breaking record shape**: `wilaya_code` is a zero-padded **string** (`"16"`, not `16`); commune linkage is `commune_code` (string ONS code) + `commune`; coordinates are `lat`/`lng`; external ids collapse into `refs: { osm, wikidata, … }`; `id` is an opaque string unique within its file (no more global `{sector}:{WW}-{seq}` form). Every record ships in **JSON, CSV and GeoJSON**.
  - **Breaking `geo_precision`**: strictly `exact | approximate | null`, **null if and only if** the record has no coordinate; the old method vocabulary moved to a new `geo_method` field under the same null-iff rule. `exact` now requires ≥3 decimals and a point unique within its file — 409 records that could not carry that claim were downgraded to `approximate`.
  - **Honest metadata**: real per-source `retrieved` dates; licence URLs only where the source is genuinely open, `conditionsOfAccess` prose otherwise. A root `index.json` catalog and a `schema.org/Dataset` descriptor ship alongside the data.
  - **Data fixes**: the capital-coordinate 9-cycle swap repaired; 30+11 mislinked records relinked; emploi communes recovered; 972 previously-dropped tourisme values restored.

  Not part of this release: the core `geoalgeria` dataset and `@geoalgeria/telecom` predate this contract and stay on their current v1 versions until migrated.

### Patch Changes

- Updated dependencies [e84384a]
  - @geoalgeria/aviation@2.0.0
  - @geoalgeria/gares-routieres@2.0.0
  - @geoalgeria/ferroviaire@2.0.0
  - @geoalgeria/buses@2.0.0

## 1.0.0

### Added

- Umbrella meta-package for Algeria's transport sector — install once to get
  `@geoalgeria/aviation`, `@geoalgeria/ferroviaire`, `@geoalgeria/gares-routieres`
  and `@geoalgeria/buses`, re-exported namespaced (`aviation`, `ferroviaire`,
  `garesRoutieres`, `buses`).
