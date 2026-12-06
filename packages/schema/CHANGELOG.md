# @geoalgeria/schema

## 1.2.0

### Minor Changes

- 1266f25: A review ledger's evidence item can now carry `"published": false`, which keeps its link in the ledger and out of a corrected record's `review_evidence`.

  Some sources' terms forbid reuse, so their link is evidence for the reviewer only. `published` must be a boolean when present, and a `patch` or `exclude` decision still needs at least one published item, so `review_evidence` is never empty. A new `publishedEvidenceUrls(decision)` export returns the URLs a corrected record publishes; `applyReviewedOverrides` and its re-apply check both use it, so a second build stays a no-op. Ledgers without the flag behave exactly as before.

### Patch Changes

- cfad15b: Wilaya boundaries now follow commune boundaries exactly. Both wilaya files are built from the commune outlines: each wilaya is the union of its own communes, so a wilaya boundary is the commune boundaries on either side of it, and neighbouring wilayas share one line and never overlap.

  - `data/geojson/commune-boundaries.geojson` (and the per-wilaya files in `data/geojson/commune-boundaries/`) is now one cleaned coverage: neighbouring communes share their boundary vertex for vertex, no two communes overlap (the worst pair overlapped by 1.03 km2 before), and no commune gains a detached fragment: a commune has more than one part only where OpenStreetMap draws one.
  - `data/geojson/wilaya-boundaries-detailed.geojson` is the exact union, 69 features, 7 of them `MultiPolygon` for coastal islands. Use it to find which wilaya a point is in.
  - `data/geojson/wilaya-boundaries.geojson` keeps its role as the light file for national maps, now simplified at 800 m as one network with coordinates at 4 decimals (it was the OpenStreetMap `admin_level=4` outline at 3 decimals). It still has 69 features, 68 `Polygon` and 1 `MultiPolygon` for Alger.

  The two earlier hand corrections (El Aricha out of Tlemcen, and the three communes moved to Touggourt and Ghardaïa) are now kept by construction, because commune membership draws the line. Against the old outline, measured as area on the sphere: in the detailed file Alger, the coarsest coast before, loses 11 km2 (1.4%) and every other wilaya moves by under 0.7%; in the display file Boumerdès loses 12 km2 (0.83%), Alger 6 km2 (0.76%), and every other wilaya moves by under 0.5%.

  `@geoalgeria/schema`'s point-in-wilaya check should be given the detailed file. Against it, every one of the 1,541 commune centres lies inside its own wilaya, and every capital lies inside its wilaya in both files. The burned-area totals in `data/fires/burned-area.json` move by one 21 ha cell in 20 wilaya-months along a boundary, where a cell's centre changed sides.

  Source: OpenStreetMap `admin_level=8` relations (ODbL 1.0, © OpenStreetMap contributors), Overpass `timestamp_osm_base` 2026-09-29T13:04:54Z, cleaned and dissolved with mapshaper 0.8.18.

## 1.1.2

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

## 1.1.1

### Patch Changes

- 76dfd0d: Confirm the MIT licence field against the new licence-terms validator rule.

## 1.1.0

### Minor Changes

- da9af34: Add a reusable reviewed-correction ledger contract with stale-baseline protection,
  public evidence requirements, and deterministic keep, patch, and exclusion actions.

## 1.0.1

### Patch Changes

- 64b10a1: Replace duplicated and missing `code_commune` values with the 1,541 unique codes from the official ONS 2021 Code Géographique National. Cascade the corrected foreign keys through every linked dataset, preserve Algérie Poste's differing provider-native values, enforce the SQL and repository-wide FK contracts, retain the 2021 mother-wilaya prefix for communes promoted in later reforms, and document the code contract.

## 1.0.0

Initial release. The canonical GeoAlgeria data contract (schema v2):

- TypeScript types: `GeoRecord`, `DatasetMetadata`, `SourceRef`, `Manifest`, `Refs`, `GeoPrecision`.
- Zero-dependency runtime validator: `validateRecords`, `validateMetadata` — string `wilaya_code`,
  string ONS `commune_code`, `geo_precision: exact|approximate`, coordinate pairing, an Algeria-bbox
  guard (catches lat/lng swaps + sign flips), and an optional point-in-wilaya boundary check.
- `loadBoundaries` throws on an index it could not build in full (no usable features, a feature it
  cannot index, a duplicate wilaya code) instead of returning an empty/partial Map — an un-indexed
  wilaya reads as "every point inside", so a silent index is a check that is off, not a check.
- Builders: `buildMetadata`, `buildManifest`, `buildDcat` (schema.org Dataset).
- Emit helpers: `toCSV`, `toGeoJSON`, `wcode`, `round6`, `haversine`, `bbox`.
