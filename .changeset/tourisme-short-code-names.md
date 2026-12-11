---
"@geoalgeria/tourisme": minor
---

**Migration.** Twenty-two more records leave the package and their ids are retired for good, never reused and with no forward, because the places were removed rather than merged: `attraction-99` to `attraction-101`, `attraction-128` to `attraction-134`, `attraction-164` to `attraction-167`, `attraction-563`, `lodging-471`, `lodging-472`, `lodging-473`, `lodging-490`, `lodging-492`, `lodging-1107` and `historic-715`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it is gone and resolves to nothing by design.

**Short label codes are no longer published as names.** All twenty-two are OpenStreetMap points named only by a block, plot or survey label, with no other tag to name them from: three artworks in Algiers named by a housing block ("ilot 661", "Îlot 661", "Îlot 616"), seven artworks "A1" to "B2" in Annaba, five points "CS1" to "Cs8" in Illizi, apartments "D1" to "D3", a chalet "F29" and a guest house "A13" in Algiers, a chalet "C5" in Oran and a monument "HR001" in Laghouat. Eight of them had already been deleted or stripped of their tags on OpenStreetMap. `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element.

Lodging named after its housing estate ("Cité 617 logements", "Cité 200 logements") is kept: a rental may carry its estate's name. The islets named "3 Ilots" in Tipaza keep their name too. A data test now fails if a name made of one to three letters run straight into digits, or a bare "îlot" or "bloc" with a number, comes back with a refresh.

Counts: 4,269 records, down from 4,291. Attractions 1,202 from 1,217, lodging 1,579 from 1,585, historic sites 1,179 from 1,180. Wilaya coverage is unchanged at 69 and every record is still geocoded.
