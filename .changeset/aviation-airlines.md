---
"@geoalgeria/aviation": major
---

Routes are now open to every Airline serving Algeria, domestic legs included (ADR 0009). New `airlines()` and `airlineByIata(code)` return each Airline a Route names, with its IATA and ICAO codes, its name in English, French and Arabic, and where each name comes from (`name_*_source`: `"publisher"` or `"translation"`). This release lists Air Algérie (AH) and Domestic Airlines (SF). Every Route's `carrier` resolves to one of them, and there is at most one Route per direction and Airline. Air Algérie Route ids are unchanged (`alg-cdg`); a Route flown by another Airline gets its IATA code appended (`alg-ist-tk`). This is a major version because `routes()` may now hold Routes from Airlines other than Air Algérie and Routes with both ends in Algeria, which a consumer filtering on neither would now count.

`metadata.routes_as_of` now moves with the newest dated change to the network, a schedule check or a recorded Route decision: it is `2026-12-18`, the re-sourcing pass below, where it had stayed at `2026-10-09` (#612).

The Annaba airport (`dabb`) carries `review_status: "corrected"` since 9 Sep 2026: ANAC lists it under wilaya 36 (El Tarf, kept as `source_wilaya_code`), and `wilaya_code` was corrected to 23 (Annaba), the wilaya the airport is in, per its operator EGSA Constantine. The correction is right and stays.

No Route cites Wikipedia, Soar or AeroDataBox as its `source` any more, and the validator refuses one that does (#661). Twenty-two legs cited only a Wikipedia airport article. Oran-Bordeaux now cites Bordeaux airport's own Air Algérie page. The other 21 found no airport or airline page and no second independent report, so they leave `routes()` until the next schedule check settles them. Paris Aéroport's own departures board adds eight Paris to Algeria legs: Orly to Annaba, Béjaïa, Biskra, Constantine, Sétif and Tlemcen, and Paris-CDG to Béjaïa and Chlef. Bordeaux to Oran joins Oran to Bordeaux. 166 operating legs, down from 178, between 79 airports. The list is in `research/_flight-routes/verification-2026-12-18.md`.

Twenty-two Air Algérie legs move from `evidence: "listed"` to `"verified"` after checks against the airports' own flight boards and destination pages at Lyon, Metz-Nancy, Montpellier and Rotterdam (#662). Twenty-one of them now carry their flight number. Algiers-Rotterdam now carries its real days, Tuesday and Saturday, in place of Wednesday and Saturday. Constantine to Metz and both Rome legs stay `listed`. The reasons are in `research/_flight-routes/verification-2026-12-18-boards.md`.
