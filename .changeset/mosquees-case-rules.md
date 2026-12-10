---
"@geoalgeria/mosquees": minor
---

Casing rule fixes re-cased from the published source: 10 mosque values change (5 `name`, 5 `name_fr`), in JSON, CSV and GeoJSON ("Mosquée El BADR in Besbes" becomes "Mosquée El Badr in Besbes"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged. The fetch script gains `--reemit`, which re-emits the committed records with no pull, so a shared rule change lands without the staged Wikidata capture.
