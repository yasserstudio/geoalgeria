---
"@geoalgeria/ecoles": minor
"@geoalgeria/pharmacies": minor
---

**Migration:** four ids are retired and will never be reused. Each one now points to the record that replaces it in `data/retired-ids.json` (`migrations.<id>.merged_into`). If you stored one of these ids, switch to its new id:

| Package | Retired id | Use instead | Place |
|---|---|---|---|
| ecoles | 05-00004 | 05-00127 | Batna, 15 m apart |
| ecoles | 16-00340 | 16-00025 | Casbah, Algiers, 6 m apart |
| ecoles | 39-00037 | 39-00280 | El Oued, 4 m from the school's outline |
| pharmacies | 07-00005 | 07-00031 | Biskra, 9 m apart |

OpenStreetMap held each of these places twice: once as a named school or pharmacy, and once as a nameless point a few metres away with no other detail. We checked each pair on the map by hand and kept the named record. ecoles now has 11,844 schools (was 11,847) and pharmacies 3,807 (was 3,808).
