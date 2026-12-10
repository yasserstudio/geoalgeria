---
"@geoalgeria/jeunesse": minor
---

Youth establishment names and addresses are now written in normal case instead of ALL CAPS ("AUBERGE DE JEUNES 19 MARS" becomes "Auberge de Jeunes 19 Mars"): 1,164 values change (702 names, 462 addresses), only in `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms, codes, numbers, commune and daira labels and every Arabic field stay exactly as they were; ids are unchanged (carried on `refs.mjs`).
