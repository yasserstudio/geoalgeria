---
"@geoalgeria/aviation": major
---

Routes are now open to every Airline serving Algeria, domestic legs included (ADR 0009). New `airlines()` and `airlineByIata(code)` return each Airline a Route names, with its IATA and ICAO codes, its name in English, French and Arabic, and where each name comes from (`name_*_source`: `"publisher"` or `"translation"`). This release lists Air Algérie (AH) and Domestic Airlines (SF). Every Route's `carrier` resolves to one of them, and there is at most one Route per direction and Airline. Air Algérie Route ids are unchanged (`alg-cdg`); a Route flown by another Airline gets its IATA code appended (`alg-ist-tk`). This is a major version because `routes()` may now hold Routes from Airlines other than Air Algérie and Routes with both ends in Algeria, which a consumer filtering on neither would now count.

`metadata.routes_as_of` now moves with the newest dated change to the network, a schedule check or a recorded Route decision: it is `2026-12-11`, the Bamako, Muscat, Athens and Warsaw decisions, where it had stayed at `2026-10-09` (#612).

The Annaba airport (`dabb`) carries `review_status: "corrected"` since 9 Sep 2026: ANAC lists it under wilaya 36 (El Tarf, kept as `source_wilaya_code`), and `wilaya_code` was corrected to 23 (Annaba), the wilaya the airport is in, per its operator EGSA Constantine. The correction is right and stays.
