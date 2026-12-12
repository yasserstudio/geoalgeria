---
"@geoalgeria/telecom": minor
---

**Migration.** Djezzy site `djezzy-978cf32ab9` ("Groupement gendarmerie nationale", El Khroub), whose point locates a gendarmerie command, is retired and reserved in `data/retired-ids.json`. The project publishes no military or police location, so the record leaves the package in JSON, CSV and GeoJSON, and the generator excludes the site id on every pull, logging each exclusion as `military` or `police`. A site whose label only names a neighbourhood ("Cite Police Sahraoui_1") stays. It gets no `migrations` entry. The package publishes **4,092** 5G records, 999 of them Djezzy.
