# Road addresses

One table per package (`cliniques.json`, `ecoles.json`, `pharmacies.json`) naming, for each
record with no address and an `exact` point, the nearest named OpenStreetMap street within
25 m (residential to primary; never a trunk road, motorway or pedestrian way). The package
writers read it last and publish `"<street>, <commune>"` as `address` with
`address_source: "derived_osm_road"` (CONTEXT.md, **Road address**; private tracker #606).

Each entry keeps the point it was derived for: once the record's point moves, the entry is
refused until the table is rebuilt. Rebuild it from a fresh Geofabrik extract with
`scripts/derive-road-addresses.mjs` (the osmium steps are in its header), then re-emit the
three packages. Road data: OpenStreetMap contributors, ODbL 1.0.
