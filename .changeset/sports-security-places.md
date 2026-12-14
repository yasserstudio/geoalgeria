---
"@geoalgeria/sports": minor
---

**Migration.** Five facilities that stand inside a police or gendarmerie site are retired and reserved in `data/retired-ids.json`, which grows to 192 reserved ids: `01531` (a ground at a police centre, Mansourah), `01976` (a 25 m pool at the gendarmerie NCO school, Ouled Saber), `02154` (a ground at the Sûreté Nationale leisure centre, Saïda), `02666` (a ground inside the gendarmerie, El Mansourah, Constantine) and `03776` ("groupement gendarmerie el tarf"). The project publishes no military or police location, so they leave the package in JSON, CSV and GeoJSON, and the generator excludes their MJS uuids on every rebuild. Grounds that only sit near a police station or in a "cité police" neighbourhood stay. None gets a `migrations` entry. The package publishes **5,229** facilities, 3,572 named.
