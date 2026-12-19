# Verification 2026-12-18: the Wikipedia-only legs (#661)

Twenty-two Air Algérie legs shipped with a Wikipedia airport article as their
`source`, because the Wikipedia merge used the article itself whenever the table
row cited nothing. Wikipedia, Soar and AeroDataBox are leads, never sources
(sections 5 and 19), so from this pass `validate-packages` refuses a Route whose
`source` is on one of those sites, and the merge no longer emits such a row
(a suspended leg excepted: it ships on its citable suspension).

Each leg was searched for an Airline, airport or regulator page, then for two
independent Reported sources (section 9). One search per leg; airport pages at
Paris and Marseille are still closed to automated reading (2026-10-09 note).

## Re-sourced

| Leg | Source | Tier | Note |
| --- | --- | --- | --- |
| ORN-BOD | bordeaux.aeroport.fr, Air Algérie carrier page | Official | "Destinations desservies: Alger, Oran". `active`, `listed`. flightconnections (AH 1192) and air-journal (June 2026) agree |
| BOD-ORN | the same page | Official | the page lists what flies out of Bordeaux; added with ORN-BOD (review of 00471eb6) |

## Paris Aéroport departures board, read by the Owner

parisaeroport.fr/en/passengers/flights/all-flights-departures, filtered by city,
read by hand on 2026-12-18 (boards for 18, 19 and 20 Dec, by city and by
airline) and pasted into the session.
It names the operator, the Paris airport and the flight number for one direction.

| Leg | Flight | Effect |
| --- | --- | --- |
| ORY-AAE | AH 1145 | added, `active`, `listed` |
| CDG-CFK | AH 1149 | added, `active`, `listed` |
| ORY-CZL | AH 1123 | added, `active`, `listed` |
| ORY-QSF | AH 1109 | added, `active`, `listed` |
| ORY-BSK | AH 1125 | added, `active`, `listed` |
| ORY-BJA | AH 1113 | added, `active`, `listed` |
| CDG-BJA | AH 1115 | added, `active`, `listed` |
| ORY-TLM | AH 1287 | added, `active`, `listed` |
| CDG-ORN, ORY-ORN | AH 1083, AH 1085 (CDG); AH 1061 (ORY) | already carried; agrees |
| CDG-ALG, ORY-ALG | AH 1215, 1013, 1231, 1003, 1001 (CDG); AH 1005, 1007, 1009, 1011 (ORY) | already carried; agrees |
| CDG-AAE | ASL 5O 321, not Air Algérie | confirms AAE-CDG below is not an Air Algérie leg |

Not changed: `cdg-czl` stays as verified. The board showed only Orly for
Constantine that day, and one day's silence is not a negative (section 7). The
return legs (Algeria to Paris) need the board's Arrivals tab.

`aae-cdg` survived the first commit of this pass on a second table row citing an
air-journal article about ASL Airlines France. That citation is now MISCITED, and
the leg leaves with the others.

## Out of `routes()`, handed to the July test (#663)

A single aggregator is Insufficient under section 9, so these legs leave the
dataset until #663 settles them. flightconnections.com is the only page found for
each; it is recorded here as the lead.

| Leg | Lead found | Why it does not ship |
| --- | --- | --- |
| AAE-CDG | flightconnections, AH 1544 | one aggregator |
| AAE-IST | flightconnections, AH 3020, 2/wk | one aggregator (flightmapper unopened) |
| AAE-MRS | flightconnections, AH 1150 | one aggregator |
| AAE-ORY | flightconnections, AH 1144, 3/wk | one aggregator |
| ALG-SSH | none: "no direct flights" | the only Sharm service found is an ORN charter, Aug-Sep 2026 (observalgerie, 31 Jul 2026) |
| BJA-MRS | flightconnections, AH 1196 | one aggregator |
| BJA-ORY | flightconnections, AH 1112 | one aggregator |
| BLJ-MRS | flightconnections, AH 1106, 1/wk | one aggregator |
| CFK-CDG | flightconnections, AH 1148, 2/wk | one aggregator |
| CZL-CDG | flightconnections, AH 1528 | one aggregator |
| CZL-JED | flightconnections, AH 468 / AH 464, 2/wk | one aggregator |
| CZL-MED | flightconnections, AH 330 / AH 326 | one aggregator |
| CZL-MRS | flightconnections, AH 1426 | one aggregator |
| CZL-ORY | flightconnections, AH 1122 | one aggregator |
| DJG-CDG | none: "no direct flights" | one-stop only |
| ELU-CDG | flightconnections, AH 1162, 1/wk | one aggregator |
| GJL-MRS | none: "no direct flights" | via ALG only |
| ORN-BCN | flightconnections, AH 2018 | one aggregator (observalgerie Sept 2025 unopened) |
| ORN-MRS | flightconnections, AH 1068 | one aggregator |
| TLM-CDG | flightconnections, AH 1286 | one aggregator, and the same flight is shown on TLM-ORY: the Paris airport is in doubt (2026-10-09 note, `AH1287`) |
| TLM-ORY | flightconnections, AH 1286 | as TLM-CDG |

## Not checked

airalgerie.dz route pages, parisaeroport.fr, marseille.aeroport.fr and aena.es were
not opened in this pass; an Owner reading them by hand (section 15) is the fastest
way back into `routes()` for the Paris and Marseille legs.
