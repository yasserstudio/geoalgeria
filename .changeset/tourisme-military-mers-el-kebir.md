---
"@geoalgeria/tourisme": minor
---

**Migration.** `historic-376` (قلعة المرسى الكبير, Oran), the Mers el-Kébir fort inside the naval base in service, is retired and reserved in `data/retired-ids.json`, which grows to 90 reserved ids. The project publishes no military location, so it leaves the package in JSON, CSV and GeoJSON, and its OpenStreetMap element is excluded by id in the build. It gets no `migrations` entry. The package publishes **4,258** sites: 1,571 lodging, 1,200 attractions and 1,178 historic sites.
