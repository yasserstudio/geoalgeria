---
"@geoalgeria/ferroviaire": minor
---

Words written in ALL CAPS in station names are now in normal case ("Cité Universitaire CUBE 1" becomes "Cité Universitaire Cube 1"): 2 values change (1 `name`, 1 `name_fr`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as SNTF, IGMO or USTO, numbers and every Arabic field stay as published; ids are unchanged.
