---
"@geoalgeria/industrie-pharmaceutique": minor
---

One manufacturer moves from its commune centroid onto its own OpenStreetMap object: `lat`/`lng` change, `geo_precision` becomes `"exact"` and `geo_method` becomes `"osm_point"`, in JSON, CSV and GeoJSON. The move is a reviewed correction in `quality/overrides/industrie-pharmaceutique.json` with `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`. The types widen to match: `GeoMethod` adds `"osm_point"`, `geo_precision` is `"exact" | "approximate"`, and the four review fields are optional. The id is unchanged.
