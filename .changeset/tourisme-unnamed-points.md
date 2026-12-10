---
"@geoalgeria/tourisme": minor
---

**Migration.** Twenty-two records leave the package and their ids are retired for good, never reused and with no forward, because the places were removed rather than merged: `attraction-39`, `attraction-40`, `attraction-41`, `attraction-42`, `attraction-43`, `attraction-44`, `attraction-45`, `attraction-46`, `attraction-47`, `attraction-49`, `attraction-50`, `attraction-51`, `attraction-52`, `attraction-53`, `attraction-54`, `attraction-55`, `attraction-56`, `attraction-57`, `attraction-58`, `attraction-170`, `attraction-171` and `lodging-465`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it is gone and resolves to nothing by design.

**Points with no real name are no longer published.** All 22 are OpenStreetMap points, 20 in Algiers and 2 in Boumerdès, 21 tagged as artworks and one as an apartment, whose only name was an inventory code ("112PA123456,87,IN,INV", "118PA611425") or a bare number ("213406", "3"). No other tag named the place, so there was nothing to name them from. `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element, and a data test now fails if a register code, or an artwork named only by a number, comes back with a refresh.

Counts: 4,299 records, down from 4,321. Attractions 1,224 from 1,245, lodging 1,586 from 1,587. Wilaya coverage is unchanged at 69 and every record is still geocoded.
