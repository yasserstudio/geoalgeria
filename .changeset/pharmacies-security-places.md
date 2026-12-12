---
"@geoalgeria/pharmacies": minor
---

**Migration.** `16-00271` ("MDN", Bordj El Kiffan, named for the Ministry of National Defence) and `16-00322` ("Pharmacie DGSN", El Achour, a police pharmacy) are retired and reserved in `data/retired-ids.json`, which grows to 37 reserved ids. The project publishes no military or police location, so both records leave the package in JSON, CSV and GeoJSON, and their OpenStreetMap elements `node/3280641444` and `node/3923265565` are excluded by id in the generator, which keeps them out of every later rebuild. Neither gets a `migrations` entry, because nothing in the project carries them now. The package publishes **3,808** pharmacies, 3,808 `exact` and 2,471 named.
