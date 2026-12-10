---
"geoalgeria": minor
---

The postal mirror in `data/poste/` is regenerated from `@geoalgeria/poste`: post office and ATM names and addresses are now written in normal case instead of ALL CAPS ("CITE 20 AOUT" becomes "Cite 20 Aout"), 9,751 values in `name` and `address` only. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Arabic fields, codes and commune labels are unchanged.
