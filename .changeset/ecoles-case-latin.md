---
"@geoalgeria/ecoles": minor
---

Words written in ALL CAPS in school names and addresses are now in normal case ("CEM BENTOUNSI" becomes "CEM Bentounsi"): 552 values change (222 `name`, 279 `name_fr`, 51 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as CEM, CFPA or INSFP, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged. One exception, as in poste: "EP" (école primaire) is written "Ep" in one school's `name` and `name_fr`, because the shared keep-list cannot hold it while other packages use "EP" for "épouse".
