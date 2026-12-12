---
"@geoalgeria/agriculture": minor
---

6 institutions (agricultural services directorates, forest conservations, chambers of agriculture) move from a centroid onto their own OpenStreetMap object: `lat`/`lng` change, `geo_precision` becomes `"exact"` and `geo_method` becomes `"osm_point"`, in JSON, CSV and GeoJSON. Four of them also gain the commune they sit in. Each move is a reviewed correction in `quality/overrides/agriculture.json` with `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`. The types widen to match: `GeoMethod` adds `"osm_point"`, `geo_precision` is `"exact" | "approximate"`, and the four review fields are optional. Ids are unchanged.
