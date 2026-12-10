---
"@geoalgeria/industrie-pharmaceutique": minor
---

Manufacturer names are now written in normal case instead of ALL CAPS ("EPE SPA GROUPE INDUSTRIEL SAIDAL DAR EL BEIDA" becomes "EPE SPA Groupe Industriel Saidal Dar El Beida"): 169 of 171 `name` values change, in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Legal forms and acronyms such as SPA, SARL, EURL, IMC or KPMA, `operateur`, `role`, the nature labels and every Arabic field stay as published; ids are unchanged. The package gains a `build` script that re-emits it from its committed records.
