---
"@geoalgeria/ecoles": patch
"@geoalgeria/mosquees": patch
"@geoalgeria/cliniques": patch
"@geoalgeria/pharmacies": patch
---

14,522 schools, mosques, clinics and pharmacies whose point is the centre of their own OpenStreetMap outline change `geo_precision` from `"approximate"` to `"exact"` (ADR 0008), in JSON, CSV and GeoJSON: 8,999 schools, 4,391 mosques, 829 clinics and 303 pharmacies. `lat`, `lng`, `geo_method` and ids are unchanged, so `geo_method` (`osm_centroid`, `osm_way`, `osm_relation`) still tells an outline from a surveyed node. 141 points stay `"approximate"`: they lie more than 20 m outside their outline or their outline could not be measured (`research/_outline-precision/off-outline.json`), as do rounded placeholders.
