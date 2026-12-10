---
"@geoalgeria/poste": minor
---

Post office and ATM names and addresses are now written in normal case instead of ALL CAPS ("CITE 20 AOUT" becomes "Cite 20 Aout"): 9,751 values change, only in `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms, codes, numbers, commune and wilaya labels and every Arabic field stay exactly as Algérie Poste writes them. The fetcher cases on a live pull and on a `--cache` replay alike, and the review ledger's name and address values are written in the cased form. One exception: "EP" (établissement postal) is written "Ep" in 8 office names, because the shared keep-list cannot hold it while other packages use "EP" for "épouse".
