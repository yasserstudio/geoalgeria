---
"@geoalgeria/tourisme": minor
---

**Migration.** Seventeen records leave the package and their ids are retired for good. They are never reused and have no forward, because the places were removed rather than merged: `attraction-172`, `attraction-386`, `attraction-478`, `attraction-827`, `attraction-928`, `attraction-1174`, `attraction-1177`, `attraction-1188`, `historic-391`, `historic-744`, `lodging-422`, `lodging-1057`, `lodging-1058`, `lodging-1059`, `lodging-1064`, `lodging-1368` and `lodging-1598`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it resolves to nothing by design.

**Seventeen points whose name names no place are no longer published.** Each OpenStreetMap element was checked on the OSM API. The names were keyboard noise or fragments ("Hffvh", "Ne", "So", "Car m", "M RET", "Cette 1850 HMD", "Dr."), notes to self ("Rdv p1" to "Rdv p3", "beaux-parents"), a museum named after its own e-mail address ("venec"), and names that read as something other than the tag: a control post tagged as a viewpoint ("P_Contrôle"), a tax office and a slaughterhouse tagged as lodging ("Les impos", "Battoir") and a company tagged as a castle ("EPW-EREPEV"). One reads as a former anti-aircraft regiment ("ex 410 raa"). `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element, and a data test fails if one of these names comes back with a refresh. The statue "Le Conjadeur" in Jijel, a bronze fisherman from 1888, was checked too and stays.

Counts: 4,241 records, down from 4,258. Attractions 1,192 from 1,200, historic sites 1,176 from 1,178, lodging 1,564 from 1,571. Every record is still geocoded.
