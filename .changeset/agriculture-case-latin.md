---
"@geoalgeria/agriculture": minor
---

Words written in ALL CAPS in institution names are now in normal case ("Filiale SARBO" becomes "Filiale Sarbo"): 2 `name` values change, in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as GVAPRO, ANDI or AGF, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged. The package gains a `build` script that re-emits it from its committed records.
