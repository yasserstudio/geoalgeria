---
"@geoalgeria/buses": minor
---

Every Operator in `operators.json` now has an Arabic name. The 10 that publish one keep it, now marked `"publisher"` in the new `name_ar_source` field. The 6 that publish none (ETUS Aïn Defla, ETUS Béjaïa, ETUS Mostaganem, ETO, ETUS Tiaret, ETUSTO) carry our reviewed Arabic of their French name `name_fr`, marked `"translation"` (ADR 0007). `BusOperator` types `name_ar` as `string` and adds `name_ar_source`. Ids, names and counts are unchanged.
