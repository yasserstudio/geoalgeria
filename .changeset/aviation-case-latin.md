---
"@geoalgeria/aviation": minor
---

Words written in ALL CAPS in airport names and addresses are now in normal case ("Aéroport de JIJEL/FERHAT ABBAS" becomes "Aéroport de Jijel/Ferhat Abbas"): 44 airport values change (20 `name`, 24 `address`), in JSON, CSV and GeoJSON, and 8 route endpoint `name` values change, with the `from_name`/`to_name` copied from them in the routes GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Keep-list acronyms such as ENNA or AVA, codes, numbers and every Arabic field stay as published; ids are unchanged. "OR Tambo" (Johannesburg) reads "Or Tambo": "OR" stays off the keep-list because it is also a French word. The package gains a `build` script that re-emits the airports from their committed records.
