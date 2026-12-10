---
"@geoalgeria/protection-civile": minor
---

Casing rule fixes re-cased from the published source: 86 unit values change (86 `address`), in JSON, CSV and GeoJSON ("Cite El BADR 622LOGEMENTS, Bechar" becomes "Cite El Badr 622Logements, Bechar"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
