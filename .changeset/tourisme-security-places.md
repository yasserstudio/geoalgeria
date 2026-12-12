---
"@geoalgeria/tourisme": minor
---

**Migration.** Nine police places are retired and reserved in `data/retired-ids.json`, which grows to 88 reserved ids. On the lodging layer: `lodging-137` ("CRF Police Nationale"), `lodging-775` (نزل الشرطة), `lodging-859` ("Hôtel de la Mutuelle Générale de Police"), `lodging-893` ("Cité police", police housing), `lodging-1163` ("Hôtel de police Denoun"), `lodging-1197` (فندق ومحطة الشرطة), `lodging-1237` ("Centre de repos de la DGSN Boumerdès") and `lodging-1328` (مرقد الشرطة). On the attractions layer: `attraction-124` ("Bmpj", a judicial police brigade). The project publishes no military or police location, so they leave the package in JSON, CSV and GeoJSON, and their OpenStreetMap elements are excluded by id in the build. None gets a `migrations` entry. After this step the package publishes 4,260 sites (1,571 lodging, 1,201 attractions); a military retirement in the same release brings it to 4,259.
