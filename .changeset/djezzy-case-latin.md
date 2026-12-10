---
"@geoalgeria/djezzy": minor
---

Djezzy boutique names and addresses are now written in normal case instead of ALL CAPS ("ADRAR" becomes "Adrar"): 77 values change (52 `name`, 25 `address`), in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Codes, numbers, hours, the `commune` label and all Arabic fields stay exactly as published; ids are unchanged. The fetcher gains `--cache`, which replays the committed boutiques with their committed dates (the store locator has no stored capture).
