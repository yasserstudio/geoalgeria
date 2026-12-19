# Constantine and Basel-Mulhouse, 19 Dec 2026 (#646)

Both legs ship `listed` under `MLH`, the code Air Algérie files for
EuroAirport (collection rules, Basel-Mulhouse). The Official source is
Constantine airport's own weekly board (EGSA Constantine), which is enough for
`listed` (section 35) and not for `verified`.

## The board, read 19 Dec 2026

`https://www.egsa-constantine.dz/programme_vols.php?jour=N&type_vol=Tous&lang=fr`,
N = 1 for Sunday to 7 for Saturday. The page is server-rendered, with a
departures pane and an arrivals pane.

| Day | Pane | Flight | City | Time | Carrier |
| --- | --- | --- | --- | --- | --- |
| Tue (3) | Arrivals | AH 1171 | Mulhouse | 13:30 | Air Algérie |
| Thu (5) | Departures | AH 1170 | Mulhouse | 08:00 | Air Algérie |
| Thu (5) | Arrivals | AH 1171 | Mulhouse | 13:30 | Air Algérie |
| Sat (7) | Departures | AH 1170 | Mulhouse | (status "Décollé") | Air Algérie |
| Sat (7) | Arrivals | AH 1171 | Mulhouse | 13:30 | Air Algérie |

Sunday, Monday, Wednesday and Friday show neither number. The board shows no
Tuesday departure for the Tuesday arrival, so `czl-mlh` keeps null `days`.
`mlh-czl` takes Tuesday, Thursday and Saturday. FlightMapper's AH 1170 page
(on #646) gives Tuesday, Thursday and Saturday for the outbound; that is a
lead, not a source. This supersedes the side find in
`verification-2026-12-19-domestic.md` ("Tuesday and Thursday"), which was read
before the Saturday page.

## Why not `verified`

trip.com's AH 1170 and AH 1171 pages, read the same day, carry no history:
each shows only the 19 Dec 2026 flight as `Canceled`, with no times, which
section 36 reads as nothing. The board shows the same Saturday flight as
"Décollé" (taken off); the airport's own board is the Official source and its
reading stands (section 9), so the trip.com cancellation casts no doubt on the
leg. Their scheduled block times (2h05 out, 2h20 back)
are announcements. A leg moves to `verified` once three `Arrived` rows with
their own times are recorded here, or an airport board gives the duration.
EuroAirport's own arrivals board, read on a Thursday or Saturday, would give
AH 1170's landing time against the 08:00 departure here, and so the duration.
Until then the Guide, which shows `verified` legs only, leaves it out.
