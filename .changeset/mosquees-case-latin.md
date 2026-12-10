---
"@geoalgeria/mosquees": minor
---

Words written in ALL CAPS in mosque names are now in normal case ("Mosquée de BENI-HAOUA" becomes "Mosquée de Beni-Haoua"): 864 values change (416 `name`, 448 `name_fr`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as AADL or USTHB, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged.
