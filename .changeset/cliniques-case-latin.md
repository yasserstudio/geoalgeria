---
"@geoalgeria/cliniques": minor
---

Words written in ALL CAPS in care facility names and addresses are now in normal case ("Clinique SEDJRARI" becomes "Clinique Sedjrari"): 123 values change (48 `name`, 64 `name_fr`, 11 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as EPH, CHU or SEMEP, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged.
