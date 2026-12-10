---
"@geoalgeria/poste": minor
---

Casing rule fixes re-cased from the published source: 288 post office and ATM values change (100 `name`, 188 `address`), in JSON, CSV and GeoJSON ("Alger 1ER Mai" becomes "Alger 1er Mai"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged. The Arabic address table now matches a recased value whose ordinal was joined, so translated addresses such as "Rue 1er Novembre Boudouaou" keep their Arabic.
