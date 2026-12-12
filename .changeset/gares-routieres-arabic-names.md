---
"@geoalgeria/gares-routieres": minor
---

The 74 coach stations now carry `name_ar` and, where SOGRAL gives an address, `address_ar`. SOGRAL publishes in French only, so each is our reviewed translation, marked `"translation"` in the new `name_ar_source` and `address_ar_source` fields (ADR 0007). `Station` types the four fields; the CSV gains their columns after `name` and `address`, so CSV readers should read columns by name, not position. Ids, names and points are unchanged.
