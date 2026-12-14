---
"@geoalgeria/jeunesse": minor
---

64 records named in Arabic only now carry our reviewed French and English names in `name_fr` and `name_en`, marked `"translation"` in the new `name_fr_source` and `name_en_source` fields (ADR 0007). The types declare the new optional fields. The CSV gains `name_fr`, `name_fr_source`, `name_en`, `name_en_source`, so CSV readers should read columns by name, not position. An unmarked name stays the source's own. Placeholder names are cleared: one Arabic "لايوجد" ("none") and three Latin "/". Ids and points are unchanged.
