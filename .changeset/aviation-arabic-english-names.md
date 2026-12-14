---
"@geoalgeria/aviation": minor
---

The 36 airports now carry `name_ar`, `name_en` and, where ANAC gives an address, `address_ar`. ANAC (33 airports) publishes in French only and the 3 OurAirports records are named in French here, so each is our reviewed translation, marked `"translation"` in the new `name_ar_source`, `name_en_source` and `address_ar_source` fields (ADR 0007). `Airport` types the six fields; the CSV gains their columns after `name` and before `icao`, so CSV readers should read columns by name, not position. Ids, names and points are unchanged.
