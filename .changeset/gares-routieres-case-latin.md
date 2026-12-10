---
"@geoalgeria/gares-routieres": minor
---

Words written in ALL CAPS in station names and addresses are now in normal case ("CONSTANTINE - POLE D'ECHANGE" becomes "Constantine - Pole d'Echange"): 74 values change (73 `name`, 1 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as BBA or ALN, numbers and every Arabic field stay as published; ids are unchanged.
