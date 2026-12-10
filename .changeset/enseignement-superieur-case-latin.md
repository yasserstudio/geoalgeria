---
"@geoalgeria/enseignement-superieur": minor
---

Words written in ALL CAPS in institution names are now in normal case: 5 `name` values change, in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as EPSECG, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged. One exception: "EP" (école préparatoire) is written "Ep" in all 5, because the shared keep-list cannot hold it while other packages use "EP" for "épouse" (as in poste).
