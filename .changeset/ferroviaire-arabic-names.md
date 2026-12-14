---
"@geoalgeria/ferroviaire": minor
---

109 stations with a Latin name and no Arabic on Wikidata or OpenStreetMap now carry our reviewed Arabic in `name_ar`, marked `"translation"` in the new `name_ar_source` field (ADR 0007); an Arabic name from Wikidata or OpenStreetMap is `"publisher"`, or unmarked where `name` itself is Arabic. `Station` types `name_ar_source`; the stations CSV gains it after `name_ar`, so CSV readers should read columns by name, not position. Ids, names and points are unchanged.
