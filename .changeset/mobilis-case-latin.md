---
"@geoalgeria/mobilis": minor
---

Mobilis agency and point-of-sale names and addresses are now written in normal case instead of ALL CAPS ("CITE 200 LOGTS LPA" becomes "Cite 200 Logts LPA"): 24,326 values change, only in `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Acronyms, codes, numbers and every Arabic field stay exactly as Mobilis writes them. The fetcher gains a `--cache` mode that rebuilds from the committed `sources/mobilis` captures, and it now joins Mobilis's spelling of In Salah (عين صالح) to wilaya 53.
