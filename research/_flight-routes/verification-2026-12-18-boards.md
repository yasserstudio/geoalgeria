# Verification 2026-12-18: airport boards for the Guide's missing legs (#662)

The Air Algérie Guide shows only `verified` legs (#645, option A). Eleven pairs
were `listed`, so the Guide left them out. Each direction was checked against
the airport's own flight board, for operator, flight number, direction and
duration (sections 9 and 27). A board is Official tier: the airport publishes
it, and it names the operating carrier on every row.

Ratio is the observed or published duration over the section 27 expectation
(great-circle km / 800 km/h + 30 min).

## Lyon: public flights JSON, 10 to 24 Dec 2026

`lyonaeroports.com/en/api/flights/list?direction=A|D&date=...`, the data behind
the real-time flight page. Every Air Algérie row reads `CIE_LIBELLE` "Air
Algerie", `NUMOACI` DAH, the AH number as `NUMVOL_PRINCIPAL` (no codeshare) and
`NB_ESC` 1 with a single origin (nonstop). Duration in is takeoff
(`ATOT_OUTSTATION`) to landing. Duration out is the airport's own destination
page (`/flights-lyon-setif`, `-annaba`, `-bejaia`, `-batna`, `-biskra`).

| Leg | Flight | Duration | Ratio | Effect |
| --- | --- | --- | --- | --- |
| AAE-LYS | AH 1156 | 89 to 113 min, 4 days | 0.84 to 1.07 | **verified** |
| LYS-AAE | AH 1157 | 1h45 (page) | 0.99 | **verified** |
| QSF-LYS | AH 1154 | 86 to 100 min, 5 days | 0.78 to 0.91 | **verified** |
| LYS-QSF | AH 1155 | 1h40 (page) | 0.91 | **verified** |
| BJA-LYS | AH 1138 | 95 min | 0.90 | **verified** |
| LYS-BJA | AH 1139 | 1h30 (page) | 0.86 | **verified** |
| BLJ-LYS | AH 1038 | 107 min | 0.94 | **verified** |
| LYS-BLJ | AH 1039 | 1h55 (page) | 1.01 | **verified** |
| BSK-LYS | AH 1258 | 111 min | 0.92 | **verified** |
| LYS-BSK | AH 1259 | 2h00 (page) | 0.99 | **verified** |

The same board settles three arrivals outside the eleven pairs, whose returns
were already verified: ALG-LYS (AH 1032 and AH 1036, 88 to 104 min), CZL-LYS
(AH 1460, 92 to 100 min, one 156 min day) and ORN-LYS (AH 1080, 104 to 119 min).
All three are now **verified**.

Days stay null: a holiday fortnight is not a season's pattern. The Béjaïa page
does publish "Tuesdays, Wednesdays, Fridays and Sundays" for its direction.

## Metz-Nancy-Lorraine: live board and destination pages, 18 Dec 2026

The board on `lorraineaeroport.com/vols-destinations/` shows today only.
The Alger page reads "Vol régulier Air Algérie", 2h05, departures Monday,
Tuesday, Wednesday and Friday, season 13 Sep 2026 to 27 Mar 2027. The
Constantine page reads Air Algérie, 2h15, departure Wednesday.

| Leg | Flight | Evidence | Ratio | Effect |
| --- | --- | --- | --- | --- |
| ETZ-ALG | AH 1217 | board: departs 16:05, B738; page days | 0.93 | **verified**, days mon/tue/wed/fri |
| ALG-ETZ | AH 1216 | board: landed 15:15, B738 | 0.93 | **verified**, days null |
| ETZ-CZL | none published | page: Wednesday departure, 2h15 | 0.99 | **verified**, days wed (the ETZ-ORN precedent) |
| CZL-ETZ | none | no board day seen, no direction-specific page | n/a | stays **listed** |

**CZL-ETZ, why it stays listed.** The page states a departure day only, which is
the ETZ-CZL direction. The board covers one day, a Friday, and showed no
Constantine row. Silence is not a negative (section 7), so the leg keeps
shipping as `listed`. Next check: the board on a Wednesday (23 Dec 2026).

## Montpellier: official board, 18 to 31 Dec 2026

`montpellier.aeroport.fr/en/passengers/flight-destinations/flights-departures-arrivals`,
read in the browser. Air Algérie seen on 20, 22, 25, 27 and 29 Dec (Sunday,
Tuesday, Friday). The Algiers and Oran destination pages give 1h30 each.

| Leg | Flight | Board | Ratio | Effect |
| --- | --- | --- | --- | --- |
| ALG-MPL | AH 1070 | arrives 10:25 | 1.03 | **verified** |
| MPL-ALG | AH 1071 | departs 16:30 | 1.03 | **verified** |
| ORN-MPL | AH 1072 | arrives 15:30 | 0.88 | **verified** |
| MPL-ORN | AH 1073 | departs 11:25 | 0.88 | **verified** |

Days stay null, as at Lyon.

## Rotterdam The Hague: the airport's flight data

`data.rotterdamthehagueairport.nl/api/v1/operational-information/public/flights`,
the feed behind its flights page, filtered on Algiers. Airline Air Algerie (DAH).

| Leg | Flight | Evidence | Ratio | Effect |
| --- | --- | --- | --- | --- |
| ALG-RTM | AH 2084 | on block 10:07 UTC, 15 Dec; scheduled every Tue and Sat to 16 Jan 2027 | 1.05 | **verified**, days tue/sat |
| RTM-ALG | AH 2085 | off block 11:07 UTC, 15 Dec; same days | 1.05 | **verified**, days tue/sat |

Duration is the NW25 filing's 2h45 block (AeroRoutes, 1 Sep 2025), whose 11:00
arrival and 12:00 departure match the board to the minute. **Correction:** the
rows carried Wednesday and Saturday. The filing's day codes are 2 and 6, Tuesday
and Saturday, and the airport's data agrees. The old comment read the codes
wrongly.

## Rome Fiumicino: not reachable

`adr.it` answers HTTP 403 to automated reads, the departures page included.
A block is never bypassed. Air Algérie's own timetable is behind
Akamai (section 15). ALG-FCO and FCO-ALG stay **listed** on the 6 Jul 2026 trade
post. A board read by hand, as with Paris (#661), would settle both.

## Result

- 22 legs promoted from `listed` to `verified`: the 19 in the eleven pairs and
  the three Lyon arrivals.
- 3 stay `listed`, each with its reason above: CZL-ETZ, ALG-FCO, FCO-ALG.
- No leg added or removed: 166 operating legs between 79 airports, unchanged.
- `test/aviation-board-pass-662.test.mjs` pins each promoted leg's evidence
  and flight number.
