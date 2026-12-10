---
"@geoalgeria/formation-professionnelle": minor
---

Vocational-training establishment names and addresses are now written in normal case instead of ALL CAPS ("DFEP ADRAR" becomes "DFEP Adrar"): 2,260 values change (1,374 `name_fr`, 870 `adresse_fr`, and 16 `name` values that carry Latin words), across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms, codes, numbers, commune labels, abbreviations and every Arabic word stay exactly as the ministry writes them; ids are unchanged (carried on code and type).
