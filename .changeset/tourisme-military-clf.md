---
"@geoalgeria/tourisme": minor
---

**Migration.** `attraction-1032` ("CLF 3°RM"), a facility of the 3rd Military Region in Béchar that OpenStreetMap tags as a theme park, is retired and reserved in `data/retired-ids.json`, which grows to 89 reserved ids before the Mers el-Kébir fort brings it to 90. The project publishes no military location, so it leaves the package in JSON, CSV and GeoJSON, and its OpenStreetMap element is excluded by id in the build. It gets no `migrations` entry. The CIEES launch pads (`historic-737`, `historic-738`), launch pads of a French test range used from 1952 to 1967, stay as colonial-era heritage. The package publishes **4,259** sites (1,571 lodging, 1,200 attractions); the Mers el-Kébir retirement in the same release brings it to 4,258.
