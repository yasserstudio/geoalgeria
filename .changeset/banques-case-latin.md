---
"@geoalgeria/banques": minor
---

Bank branch names and addresses are now written in normal case instead of ALL CAPS ("RUE ATTIR SALAH" becomes "Rue Attir Salah"): 1,649 values change, only in the branches' `name` and `address`, across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms, codes, numbers, commune labels and every Arabic field stay exactly as each bank writes them; the bank and institution registries were already cased and do not change. The fetcher cases on a live pull and on a new `--cache` replay of the committed branches alike, and the review ledger's name and address values are written in the cased form.
