---
"@geoalgeria/buses": minor
---

3 ETUSA stops in Algiers that shipped without a `name` now carry the one OpenStreetMap mappers have added since our pull: 2 El Biar stops on lines 10 and 50, and the Inforba stop on line 72, which already had its French name. The El Biar stops are tagged `name:en` only, but El Biar is a commune name written the same way in French, so it fills `name` and `name_fr`, as in the earlier OpenStreetMap name recovery. Buses now reads a reviewed correction ledger like the other packages; each entry carries its OpenStreetMap link in `review_evidence`. Stations type the four optional review fields (`review_status`, `reviewed_at`, `reviewed_by`, `review_evidence`) and the stations CSV gains those columns. Five stops on lines 82, 105 and D105 tagged "Bel court" stay unnamed: they sit about 5 km from Belcourt (Belouizdad), so the tag looks wrong. Ids and points are unchanged.
