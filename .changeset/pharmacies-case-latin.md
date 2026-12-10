---
"@geoalgeria/pharmacies": minor
---

Words written in ALL CAPS in pharmacy names and addresses are now in normal case ("pharmacie KAZI" becomes "pharmacie Kazi"): 710 values change (329 `name`, 359 `name_fr`, 22 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as CNAS or CAMSP, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged.
