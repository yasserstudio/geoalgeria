---
"@geoalgeria/gares-routieres": minor
---

Casing rule fixes re-cased from the published source: 1 station value change (1 `name`), in JSON, CSV and GeoJSON ("M'sila" becomes "M'Sila"). A keep-list word after the article El/Al is now a name ("Hai El Badr"), the word after a one-letter elision such as M' or N' is capitalised, a word glued to a number is cased, "CH-" reads "Ch-", and a French ordinal is written joined to its number ("1 ER" becomes "1er"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged. Station ids are now carried over on a matching key (the name in lowercase, without spaces), so the recased "M'Sila" keeps its id 28-01 instead of retiring it.
