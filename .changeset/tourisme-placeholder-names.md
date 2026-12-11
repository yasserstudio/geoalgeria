---
"@geoalgeria/tourisme": minor
---

**Migration.** Eight records leave the package and their ids are retired for good, never reused and with no forward, because the places were removed rather than merged: `attraction-48`, `attraction-72`, `attraction-152`, `attraction-475`, `attraction-509`, `attraction-510`, `attraction-511` and `lodging-994`. They are listed in `data/retired-ids.json`. If you hold one of these ids, it is gone and resolves to nothing by design.

**Placeholders are no longer published as names.** All eight are OpenStreetMap points with no other tag to name them from: three palm plots in Ouargla numbered "2-10" to "2-12" and described only as "palms", a hotel in Mostaganem named "2015", and four housing estates tagged as artworks or attractions: "435 logts" and "Cité 96 logts" in Algiers, "Cite 800 log chahmi" in Annaba, and a "logement lpp -chantier-" building site in Ouargla. `packages/tourisme/scripts/build.mjs` keeps them out by OpenStreetMap element.

**The Dahredj cave gets its name.** `attraction-847`, in Guelma, was named by its bare Wikidata item, "Q138820394", because the item has no English, French or Arabic label. It is now "Dahredj", from the item's only label, and carries the review fields that point to Wikidata and Wikipedia.

The memorial named "1954-1962" (`historic-667`) is kept: the years of the War of Independence are its name. A data test now fails if a Wikidata item id, a housing estate tagged as an artwork or attraction, or a name made only of digits and dashes (memorials aside) comes back with a refresh.

Counts: 4,291 records, down from 4,299. Attractions 1,217 from 1,224, lodging 1,585 from 1,586. Wilaya coverage is unchanged at 69 and every record is still geocoded.
