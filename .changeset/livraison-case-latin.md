---
"@geoalgeria/livraison": minor
---

Words written in ALL CAPS in stop-desk names and addresses are now in normal case ("RUE BAHLOUL BRAHIM" becomes "Rue Bahloul Brahim"): 44 values change (5 `name`, 39 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as APC, CNAS or ONA, numbers and every Arabic field stay as published; ids and carriers.json are unchanged.
