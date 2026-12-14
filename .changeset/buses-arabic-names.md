---
"@geoalgeria/buses": minor
---

Lines and Stations with a Latin name and no published Arabic now carry our reviewed Arabic in `name_ar`, `terminus1_ar` and `terminus2_ar` (889 station names, 291 line and terminus names), and so do the 76 shapes in `shapes.json` and `shapes.geojson` (68 names, 38 + 38 termini), marked `"translation"` in the new `name_ar_source`, `terminus1_ar_source` and `terminus2_ar_source` fields (ADR 0007). `BusLine`, `BusStation` and `BusShape` type the new fields; the lines and stations CSVs gain `name_ar_source` after `name_ar`, so CSV readers should read columns by name, not position. An unmarked Arabic value stays the source's own. Unnamed Stations keep `name_ar` as `null`. Ids, names and points are unchanged.
