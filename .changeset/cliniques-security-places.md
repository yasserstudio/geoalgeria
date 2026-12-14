---
"@geoalgeria/cliniques": minor
---

**Migration.** Twelve records leave the package in JSON, CSV and GeoJSON and are retired and reserved in `data/retired-ids.json`, which grows to 24 reserved ids. The project publishes no military or police location. Two are military: `08-00008` ("HMRB 3°RM") and `08-00016` ("Centre Medical 3eme RM"), both in Béchar. Ten are police: `10-00034`, `16-00013`, `16-00257`, `16-00258` ("DGSN SCAS"), `21-00048`, `22-00014`, `34-00023`, `04-00023`, `16-00045` (operator DGSN) and `16-00318` ("Villa Magnon" police hospital). Their OpenStreetMap elements are excluded by id in the generator, which keeps them out of every later rebuild, and the classifier logs them as `military` or `police`. None gets a `migrations` entry, because nothing in the project carries them now. The package publishes **1,902** care facilities, 1,900 `exact` and 1,595 named.
