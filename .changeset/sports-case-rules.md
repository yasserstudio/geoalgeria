---
"@geoalgeria/sports": minor
---

Casing rule fixes re-cased from the published source: 13 facility values change (4 `name`, 9 `address`), in JSON, CSV and GeoJSON ("Cite Lala Fatma N'soumer" becomes "Cite Lala Fatma N'Soumer"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
