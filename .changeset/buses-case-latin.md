---
"@geoalgeria/buses": minor
---

Words written in ALL CAPS in station names are now in normal case ("DOMAINE SI BOUALEM" becomes "Domaine Si Boualem"): 249 values change (235 `name`, 14 `name_fr`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Operator acronyms such as ETUSA, ETUS or ETO, line codes such as "AD-1", numbers and every Arabic field stay as published; ids and Line names are unchanged.
