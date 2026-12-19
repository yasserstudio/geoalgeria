# Constantine and Basel-Mulhouse, 19 Dec 2026 (#646)

Both legs ship `verified` under `MLH`, the code Air Algérie files for
EuroAirport (collection rules, Basel-Mulhouse), on both airports' own boards.
This follows the 2026-12-18 board pass (`verification-2026-12-18-boards.md`):
a board row with one origin and no stop is the nonstop check, and the times on
the two boards give the block for the duration check.

## Constantine board (EGSA Constantine), read 19 Dec 2026

`https://www.egsa-constantine.dz/programme_vols.php?jour=N&type_vol=Tous&lang=fr`,
N = 1 for Sunday to 7 for Saturday. Server-rendered, with a departures pane and
an arrivals pane.

| Day | Pane | Flight | City | Time | Carrier |
| --- | --- | --- | --- | --- | --- |
| Tue (3) | Arrivals | AH 1171 | Mulhouse | 13:30 | Air Algérie |
| Thu (5) | Departures | AH 1170 | Mulhouse | 08:00 | Air Algérie |
| Thu (5) | Arrivals | AH 1171 | Mulhouse | 13:30 | Air Algérie |
| Sat (7) | Departures | AH 1170 | Mulhouse | "Décollé" (taken off) | Air Algérie |
| Sat (7) | Arrivals | AH 1171 | Mulhouse | 13:30 | Air Algérie |

The board shows no Tuesday AH 1170 departure. EuroAirport's Tuesday arrival
below fills that gap, so it was a silence (section 7), not a missing day.

## EuroAirport board, read 19 Dec 2026

`https://www.euroairport.com/vols-a-l-arrivee` and `/vols-au-depart`, with
`field_scheduled_time=<date> 00:00`. Server-rendered. Each row names one city.

| Date | AH 1170 from Constantine, lands | AH 1171 to Constantine, leaves |
| --- | --- | --- |
| Sat 19 Dec | 10:05 | 11:10 |
| Tue 22 Dec | 10:10 | 11:10 |
| Thu 24 Dec | 10:15 | 11:10 |
| Sat 26 Dec | "Sous réserve" | 11:10 |

Sun 20, Mon 21 and Fri 25 Dec show neither number. Wed 23 Dec shows an AH 1171
departure; the Constantine weekly board has no Wednesday, and the arrivals pass
did not confirm an AH 1170 landing that day, so the row may be a one-off or a
board quirk. Either way `days` keeps the weekly pattern. Days before 19 Dec no longer
show either number, which reads as the board dropping past days, not as a gap.
The site began returning Cloudflare 522 errors after these reads, and was not
queried again.

## Durations

Algeria and France are both on UTC+1 in December. Great circle 1,261 km;
expected block about 125 min (the section 27 formula).

| Leg | Flight | Board times | Block | Ratio | Effect |
| --- | --- | --- | --- | --- | --- |
| CZL-MLH | AH 1170 | dep 08:00 CZL, arr 10:05 to 10:15 MLH | 2h05 to 2h15 | 1.00 to 1.08 | **verified**, tue/thu/sat |
| MLH-CZL | AH 1171 | dep 11:10 MLH, arr 13:30 CZL | 2h20 | 1.12 | **verified**, tue/thu/sat |

Constantine's times are scheduled. EuroAirport's AH 1170 landing moves from
10:05 to 10:15 across days, so some of those may be estimated or actual times;
the ratios hold either way. The next
board pass should record an actual landing time.

## Trackers

trip.com's AH 1170 and AH 1171 pages, read the same day, carry no history: each
shows only the 19 Dec 2026 flight as `Canceled`, with no times, which section 36
reads as nothing. Constantine's board shows that flight as taken off, and the
airport's own board stands over the tracker (section 9). FlightMapper's AH 1170
page (on #646) gives Tuesday, Thursday and Saturday, which the boards now
confirm.

This supersedes the side find in `verification-2026-12-19-domestic.md`
("Tuesday and Thursday"), which was read before the Saturday page.
