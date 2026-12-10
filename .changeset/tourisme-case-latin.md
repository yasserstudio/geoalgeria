---
"@geoalgeria/tourisme": minor
---

Words written in ALL CAPS in place names and addresses are now in normal case ("FORAGE DAR OUAD" becomes "Forage Dar Ouad"): 423 values change across attractions, historic sites, lodging, parks and thermal springs (379 `name`, 40 `name_fr`, 4 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as APC, CPIE or SNVI, codes, numbers, commune and daira labels and every Arabic field stay as published; ids are unchanged.
