---
"@geoalgeria/cliniques": minor
---

Casing rule fixes re-cased from the published source: 3 clinic values change (1 `name`, 1 `name_fr`, 1 `address`), in JSON, CSV and GeoJSON ("Ben-S'rour 28215" becomes "Ben-S'Rour 28215"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
