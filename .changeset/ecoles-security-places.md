---
"@geoalgeria/ecoles": minor
---

**Migration.** `16-00206` ("Maternelle DGSN", El Achour, a police nursery) and `30-00088` (الوحدة 6 لحفظ النظام, a police public-order unit in Ouargla that OpenStreetMap tags as a school) are retired and reserved in `data/retired-ids.json`, which grows to 18 reserved ids. The project publishes no military or police location, so both records leave the package in JSON, CSV and GeoJSON, and their OpenStreetMap elements `node/5641635842` and `way/386949621` are excluded by id in the generator, which logs each exclusion as `military` or `police`. Neither gets a `migrations` entry, because nothing in the project carries them now. The package publishes **11,847** schools, 8,202 named.
