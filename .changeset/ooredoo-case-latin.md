---
"@geoalgeria/ooredoo": minor
---

Ooredoo store names and addresses are now written in normal case instead of ALL CAPS ("EO TIZI OUZOU 1" becomes "EO Tizi Ouzou 1"): 600 values change (135 `name`, 465 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Store codes (ESO001016), type acronyms (EO, ESO, CSO), numbers, `operator_wilaya`, type labels and all Arabic fields stay exactly as published; ids are unchanged.
