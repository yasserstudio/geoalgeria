---
"@geoalgeria/emploi": minor
---

Employment-agency names and addresses are now written in normal case instead of ALL CAPS ("ALEM REGGANE" becomes "ALEM Reggane"): 365 values change (324 `name`, 41 `address`), across JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as ALEM and AWEM, codes, numbers, manager names and the served `communes` list stay exactly as ANEM writes them; ids are unchanged.
