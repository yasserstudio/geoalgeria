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
| AAE-LYS | AH 1156 | 89 to 113 min, 4 days | 0.84 to 1.06 | **verified** |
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
(AH 1460, 92 to 100 min on four days; 156 min on 13 Dec, ratio 1.43, still one origin and `NB_ESC` 1, so time in the air on a delayed day and no stop) and ORN-LYS (AH 1080, 104 to 119 min).
All three are now **verified**.

Observed takeoff to landing, by arrival date (December 2026). The board keeps
no history, so this list is the receipt:

| Flight | From | Minutes |
| --- | --- | --- |
| AH 1156 | AAE | 10th 113, 12th 99, 13th 89, 17th 89 |
| AH 1154 | QSF | 10th 100, 12th 98, 13th 98, 15th 89, 17th 86 |
| AH 1138 | BJA | 13th 95 |
| AH 1038 | BLJ | 12th 107 |
| AH 1258 | BSK | 13th 111 |
| AH 1032 | ALG | 10th 93, 12th 96, 15th 91, 17th 88 |
| AH 1036 | ALG | 10th 104, 13th 102, 15th 95, 16th 102, 17th 89, 18th 89 |
| AH 1460 | CZL | 12th 100, 13th 156, 15th 98, 18th 92 |
| AH 1080 | ORN | 10th 119, 12th 110, 13th 117, 15th 104, 16th 105, 17th 111 |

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
| ETZ-CZL | none published | page: Wednesday departure, 2h15 | 0.99 | **verified**, days wed (the ORN-ETZ precedent: verified on its page, no flight number) |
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

**Inbound durations at Metz and Montpellier.** Both boards give an arrival time
and one origin, with no takeoff time. So the ratio on ALG-ETZ, ALG-MPL and
ORN-MPL is the outbound page's block time (Lorraine's Alger page 2h05,
Montpellier's Algiers and Oran pages 1h30) applied to the return leg, not a
time measured in that direction. The nonstop check is the board itself: each
row names one origin and no stop. The next board pass should record a takeoff
time for these three legs to measure them directly.

## Rotterdam The Hague: the airport's flight data

`data.rotterdamthehagueairport.nl/api/v1/operational-information/public/flights`,
the feed behind its flights page, filtered on Algiers. Airline Air Algerie (DAH).

| Leg | Flight | Evidence | Ratio | Effect |
| --- | --- | --- | --- | --- |
| ALG-RTM | AH 2084 | on block 10:07 UTC, 15 Dec; scheduled every Tue and Sat to 16 Jan 2027 | 1.05 | **verified**, days tue/sat |
| RTM-ALG | AH 2085 | off block 11:07 UTC, 15 Dec; same days | 1.05 | **verified**, days tue/sat |

Duration is the NW25 filing's 2h45 block
(<https://www.aeroroutes.com/eng/250901-ahnw25rtm>, 1 Sep 2025, kept in each
row's `sources`), whose 11:00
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
  the three Lyon arrivals. 21 carry a flight number; ETZ-CZL has none published.
- 3 stay `listed`, each with its reason above: CZL-ETZ, ALG-FCO, FCO-ALG.
- No leg added or removed: 166 operating legs between 79 airports, unchanged.
- `test/aviation-board-pass-662.test.mjs` pins each promoted leg's evidence
  and flight number.
