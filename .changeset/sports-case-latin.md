---
"@geoalgeria/sports": minor
---

Sports facility names and addresses are now written in normal case instead of ALL CAPS ("AIN SIDI ALI" becomes "Ain Sidi Ali"): 1,423 values change (456 names, 967 addresses), only in `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms, codes, numbers, commune and daira labels and every Arabic field stay exactly as the ministry writes them; ids are unchanged (carried on `refs.mjs`).
