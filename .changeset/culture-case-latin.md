---
"@geoalgeria/culture": minor
---

Words written in ALL CAPS in cultural place names are now in normal case ("STATION AIN MLILA, CNRPAH" becomes "Station Ain Mlila, CNRPAH"): 92 values change (46 `name`, 46 `name_fr`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as CNRPAH, CNCA or CAREX, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged.
