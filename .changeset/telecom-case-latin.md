---
"@geoalgeria/telecom": minor
---

5G coverage site names and addresses are now written in normal case instead of ALL CAPS ("AIN BENIAN" becomes "Ain Benian"): 4,020 values change (3,285 `name`, 735 `address`) across the three operator files, in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as AADL and ZI, codes, numbers, the operators' `commune` labels and all Arabic fields stay exactly as published; ids are unchanged.
