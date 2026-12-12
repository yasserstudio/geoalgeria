---
"@geoalgeria/sante": minor
---

66 public hospitals and health establishments (EPH, CHU, EPSP) move from a commune centroid onto their own OpenStreetMap object: `lat`/`lng` change, `geo_precision` becomes `"exact"` and `geo_method` becomes `"osm_point"`, in JSON, CSV and GeoJSON. Each move is a reviewed correction in `quality/overrides/sante.json` and carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence` (the OpenStreetMap URL). Each rests on one open object with a clear identity and counts as one source, not two (ADR 0001); for two hospitals a coarse Wikidata point agrees and is cited as corroboration only. An EPSP moves only when the OpenStreetMap object is named as that EPSP, never onto one of its polyclinics. Ids are unchanged.
