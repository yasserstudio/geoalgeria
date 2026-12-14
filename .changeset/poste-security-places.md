---
"@geoalgeria/poste": minor
"geoalgeria": minor
---

**Migration.** ATM `13502` ("Direction Police Judiciaire Chateau Neuf", Ben Aknoun), which stands inside the judicial police directorate, is retired and reserved in `data/retired-ids.json` and in the `geoalgeria` mirror under `data/poste/`. The project publishes no military or police location, so the record leaves both packages in JSON, CSV and GeoJSON, and the generator excludes the operator's id on every refresh. It gets no `migrations` entry, because nothing in the project carries it now. The packages publish **2,022** ATMs beside 3,907 post offices.
