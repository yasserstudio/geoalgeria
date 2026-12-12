---
"@geoalgeria/banques": minor
---

79 bank branches gain a point from a reviewed OpenStreetMap match: 64 exact (an OSM node) and 15 approximate (a building outline's centre). 61 of them had no coordinate before, so 1,386 of 1,704 branches are now geocoded (was 1,325), and HBTF and Fransabank get their first points. Each match agrees on the bank, the wilaya and a commune named in the official address, and is the only object of that bank in that commune. Every changed record carries `review_status`, `reviewed_at`, `reviewed_by` and its OSM link in `review_evidence`. Ids are unchanged.
