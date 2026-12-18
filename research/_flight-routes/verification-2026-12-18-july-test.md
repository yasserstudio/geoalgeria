# The July test, 2026-12-18 (#663)

Every Air Algérie leg the Wikipedia pass shipped as `unclear`, and the 21 legs
#661 took out of `routes()`, went through the inclusion test of
collection-rules.md section 2: keep a leg that flew in about the last 24 months
or has a published forward schedule, remove the rest. Section 43 records the
rule this pass adds.

Sources, read 2026-12-18:

- Tracker histories on trip.com, `https://ph.trip.com/flights/status-ahNNNN/`
  (AH 1286 at `www.trip.com`). Each kept leg below has dated `Arrived` rows
  between 23 Nov and 18 Dec 2026 (section 36). A plain `curl` of these pages gets
  a challenge page; the pages were read through the normal fetch tool, which got
  the page, and no challenge was worked around (section 15).
- Paris Aéroport's arrivals board, read by the Owner on 18 Dec 2026:
  `paris-arrivals-2026-12-18.receipt.md`.
- Press and filings named per leg.

## Kept (25)

| Leg | Flight | Status | Days seen | Evidence |
|---|---|---|---|---|
| AAE-CDG | AH 1544 | active | null (AH 1144 adds Sundays) | tracker, 7 landed 3-17 Dec |
| AAE-ORY | AH 1144 | active | null (seen wed fri; AH 1144 alternates with CDG) | tracker + Paris board |
| AAE-MRS | AH 1150 | active | mon tue thu fri sun | tracker |
| AAE-IST | AH 3020 | active | wed sun | tracker |
| BJA-ORY | AH 1112 | active | null (seen thu-sun; AH 1112 alternates with CDG) | tracker + Paris board |
| BJA-CDG | AH 1114 | active | null (AH 1112 adds mon wed) | tracker + Paris board |
| BJA-MRS | AH 1196 | active | thu sun | tracker |
| BLJ-MRS | AH 1106 | active | mon | tracker |
| BSK-CDG | AH 1124 | active | sat | tracker (new pair, see BSK-ORY) |
| CFK-CDG | AH 1148 | active | wed sat | tracker |
| CZL-CDG | AH 1528 | active | mon tue wed thu | tracker |
| CZL-ORY | AH 1122 | active | fri sat sun | tracker |
| CZL-MRS | AH 1426 | active | daily | tracker |
| CZL-JED | AH 468 | active | null (seen wed; AH 464 also serves it) | tracker (AH 464 the same day) |
| CZL-MED | AH 326 | active | thu | tracker |
| ELU-CDG | AH 1162 | active | mon | tracker |
| ORN-MRS | AH 1068 | active | daily | tracker |
| ORN-BCN | AH 2018 | active | thu sun | tracker |
| TLM-CDG | AH 1286 | active | null | tracker; the number alternates CDG and Orly |
| TLM-ORY | AH 1286 | active | null | same |
| ALG-ABJ | AH 5318 | active | mon wed fri | tracker |
| ALG-JED | AH 484 | active | tue | tracker; see below |
| ALG-FRA | none | active | none | air-journal 16 Sep 2026 + Observ Algérie 2 May 2026 (Reported) |
| ALG-HRG | none | seasonal | none | Observ Algérie 26 Jul 2026 first charter + AeroRoutes 2025 filing |
| CZL-MIR | none | seasonal | none | La Presse 26 Jun 2026 (22 Jun to 9 Oct) + AACO notice |

The tracker legs stay `listed`: the tracker confirms operator and direction.
ALG-JED is the exception: its scheduled block is in the receipts below.

**ALG-JED.** It shipped on AH 486's single Algiers rotation of 21 Nov 2026
(section 39). AH 486's history from 30 Nov is Annaba to Jeddah only, and AH 484
landed Algiers to Jeddah on Tuesdays 24 Nov, 1, 8 and 15 Dec. The leg now ships
on AH 484 with the 21 Nov history behind it.

**AAE-CDG.** #661 removed it as an ASL leg on a miscited article. AH 1544 is Air
Algérie metal, so the `MISCITED` entry goes with it.

## Removed (12)

| Leg | Reason |
|---|---|
| ALG-ADD | Filed as Algiers-N'Djamena-Addis Ababa (AeroRoutes `251206-ahns26add`), not a nonstop. ALG-NDJ already ships. |
| ALG-AYT | One promo post. No schedule, no flight seen (Insufficient, section 9). |
| ALG-NIM | No report of the leg flying since its announcement, and no schedule. |
| ALG-OPO | Announced as "bientôt". No launch, flight or schedule found. |
| BSK-ORY | Cited to a 2011 airline page. Biskra's Paris outbound AH 1124 lands at CDG. |
| CZL-LIL | Cited to the 2019 launch. No landed outbound found; LIL-CZL alone is no evidence for this direction. Back in #672: AH 1180 found, see Follow-ups. |
| QSF-LIL | ASL Airlines France flies it (aslairlines.fr Lille-Sétif page). Now in `OPERATED_BY_OTHERS`. A fare calendar the Owner checked on 18 Dec 2026 shows no direct Lille-Sétif flight for the rest of December 2026, from any carrier, Air Algérie included. That is a silence about one month, not a negative (section 7), and it does not put an Air Algérie flight on the pair. |
| TLM-LIL | Same air-journal ASL citation as QSF-LIL. Now in `OPERATED_BY_OTHERS`. A fare search the Owner ran on 18 Dec 2026 shows Lille to Tlemcen as an ASL Airlines France nonstop (07:00 to 09:55). That is the other direction, but it is the same carrier on the pair. |
| DJG-CDG | One outlet (visa-algerie, Oct 2024). Insufficient. Stays out as lead only. |
| GJL-MRS | One outlet for summer 2025, and a 2024 report that the line was dropped. Stays out as lead only. |
| ALG-SSH | One 2025 charter filing, nothing for 2026. Stays out as lead only. |
| ORN-SSH | The same single 2025 AeroRoutes filing as ALG-SSH, one aggregator only (Insufficient, section 9). Now in `FAILED_JULY_TEST`. Kept in the first commit of this pass; the review caught it. |

The six table rows with a citation are in `FAILED_JULY_TEST` in
`build_route_dataset.py`, each with its reason. The last three have no citation
in the table, so the build already leaves them out.

## Result

- 176 operating legs, up from 166, between 77 airports (11 Algerian, 66
  foreign). Gone: ADD, AYT, NIM, OPO. New: El Oued (ELU), Medina (MED).
- No operating Route is `unclear`. The build now fails if a table row would ship
  on its own, whatever its status (widened under #672, see Follow-ups). Planned routes keep `unclear` until they fly (section 10).

## Follow-ups

- N'Djamena to Addis Ababa: the leg of AH 5370 beyond N'Djamena is not carried.
- ALG-VLC: failed in #672. The table's citation was about Budapest via Vienna,
  and the row slipped past the guard as `seasonal`. Its own sources, Algérie Eco
  and Observ Algérie (both 9 Jun 2026), announce Thursdays and Sundays from
  14 Jun; Algérie 360 and Maghreb Emergent (9 Jun) say the same. No report that
  it flew, and trip.com's AH 2008 and AH 2009 pages show no history. The 2024
  run ended 13 Sep 2024, over 24 months ago. The Owner's fare search of 18 Dec
  shows only Volotea selling the nonstop, for 1 May 2027
  (`algiers-valencia-2026-12-18.receipt.md`); Volotea is out of scope. The guard now fires on every table
  row that would ship on its own, in `routes()` and `plannedRoutes()` (section 43).
- ALG-JED: stays `verified`. The receipts below record AH 484's scheduled block
  time, 4h 54m.
- CZL-MED: AH 330's trip.com page is a 404, so whether it also serves the leg is
  still unread. `days` stays `thu`, as AH 326 shows.
- CZL-LIL and LIL-CZL: back in #672, `listed`, Wednesdays. AH 1180 and AH 1181,
  receipts below. The Owner's fare search of 18 Dec shows LIL-CZL on sale for
  6 Jan 2027 at 11:40 (`lille-constantine-2026-12-18.receipt.md`), earlier than
  the 12:02 to 12:53 departures in the history.

## Tracker receipts (section 36)

Read again on 18 Dec 2026, evening, from the trip.com pages each row cites.
Each line gives the date, then the departure and landing times as the page
shows them (local times, `+1` = next day), then the aircraft type code. Only
`Arrived` rows count. trip.com shows no aircraft registration on any of these
pages, so none is recorded: see the note after the list. Where a page gives a
scheduled time, it does so for the latest row only, and that time is in
brackets.

- **AH 1544 AAE-CDG** (738): Thu 3 Dec 15:26-17:46; Mon 7 Dec 14:37-17:06; Tue 8 Dec 13:45-16:04; Thu 10 Dec 14:05-16:31; Mon 14 Dec 14:10-16:27; Tue 15 Dec 15:55-18:04; Thu 17 Dec 14:46-16:49 (sched 13:50-16:10).
- **AH 1144 AAE-ORY / CDG** (738): Fri 4 Dec ORY canceled; Sun 6 Dec **CDG** 15:15-17:39; Wed 9 Dec ORY 14:02-16:18; Fri 11 Dec ORY 15:10-17:31; Sun 13 Dec **CDG** 14:00-16:30; Wed 16 Dec ORY 13:58-15:53; Fri 18 Dec ORY 14:39-16:31 (sched 13:45-16:05).
- **AH 1150 AAE-MRS** (738): Thu 10 Dec 08:36-09:50; Fri 11 Dec 10:19-11:33; Sun 13 Dec 08:35-09:44; Mon 14 Dec 09:19-10:30; Tue 15 Dec 11:15-12:17; Thu 17 Dec 09:25-10:41; Fri 18 Dec 09:35-10:49 (sched 08:30-10:00).
- **AH 3020 AAE-IST** (738): Wed 25 Nov 20:40-01:15+1; Sun 29 Nov 22:49-03:17+1; Wed 2 Dec 20:46-01:30+1; Sun 6 Dec 20:56-01:20+1; Wed 9 Dec 21:06-01:40+1; Sun 13 Dec 21:02-01:33+1; Wed 16 Dec 21:01-01:31+1 (sched 20:30-01:15+1).
- **AH 1112 BJA-ORY / CDG** (738): Fri 11 Dec ORY 08:30-10:48; Sat 12 Dec ORY 07:17-09:25; Sun 13 Dec ORY 10:25-12:26; Mon 14 Dec **CDG** 07:55-10:25; Wed 16 Dec **CDG** 09:40-11:41; Thu 17 Dec ORY 10:00-11:50; Fri 18 Dec ORY 08:10-09:58 (sched 08:00-10:20).
- **AH 1114 BJA-CDG** (738): Fri 27 Nov 15:20-17:49; Mon 30 Nov 15:05-17:59; Fri 4 Dec 16:55-19:06; Mon 7 Dec 16:30-19:30; Fri 11 Dec 15:52-18:24; Mon 14 Dec 15:24-17:35. Fri 18 Dec was still en route at reading and is not counted.
- **AH 1196 BJA-MRS** (738): Thu 26 Nov 16:39-17:50; Sun 29 Nov 17:00-18:35; Thu 3 Dec 17:45-18:50; Sun 6 Dec 17:49-19:07; Thu 10 Dec 17:00-18:14; Sun 13 Dec 16:59-18:10; Thu 17 Dec 16:48-17:56 (sched 16:50-18:15).
- **AH 1106 BLJ-MRS** (738): Mon 23 Nov 12:59-14:21; Mon 30 Nov 13:00-14:14; Mon 7 Dec 15:11-16:32; Mon 14 Dec 13:05-14:24 (sched 12:55-14:25).
- **AH 1124 BSK-CDG** (738): Sat 28 Nov 10:10-12:50; Sat 5 Dec 10:35-13:23; Sat 12 Dec 10:15-12:46 (sched 10:10-12:45).
- **AH 1148 CFK-CDG** (738): Wed 25 Nov 11:50-14:06; Sat 28 Nov 11:05-13:25; Wed 2 Dec 10:45-13:10; Sat 5 Dec 10:45-12:59; Wed 9 Dec 11:08-13:35; Sat 12 Dec 10:55-13:07; Wed 16 Dec 11:00-13:14 (sched 10:45-13:30).
- **AH 1528 CZL-CDG** (738): Tue 8 Dec 13:31-15:52; Wed 9 Dec 13:35-16:02; Thu 10 Dec 14:50-17:26; Mon 14 Dec 14:30-16:42; Tue 15 Dec 14:58-16:58; Wed 16 Dec 13:52-15:54; Thu 17 Dec 13:48-15:52 (sched 13:35-15:55).
- **AH 1122 CZL-ORY** (738): Fri 4 Dec 13:38-15:48; Sat 5 Dec 14:50-16:55; Sun 6 Dec 14:19-16:14; Fri 11 Dec 13:53-16:15; Sat 12 Dec 13:44-16:01; Sun 13 Dec 14:00-16:07; Fri 18 Dec 14:18-16:08 (sched 13:30-15:50).
- **AH 1426 CZL-MRS** (738): Sun 13 Dec 08:24-09:35; Mon 14 Dec 08:05-09:22; Tue 15 Dec 09:55-11:05; Wed 16 Dec 08:11-09:17; Thu 17 Dec 08:10-09:34; Fri 18 Dec 08:16-09:28 (sched 08:15-09:45). No Saturday was in this window; Sat 19 Dec shows only as scheduled.
- **AH 468 CZL-JED** (332): Wed 25 Nov 08:08-14:25; Wed 2 Dec 08:34-14:20; Wed 9 Dec 07:50-14:00; Wed 16 Dec 09:18-16:27 (sched 07:45-14:20).
- **AH 326 CZL-MED** (332): Thu 26 Nov 15:43-21:43; Thu 3 Dec 19:05-00:57+1; Thu 10 Dec 15:21-21:05; Thu 17 Dec 14:55-20:45 (sched 14:40-21:10).
- **AH 1162 ELU-CDG** (738): Mon 23 Nov 11:00-14:17; Mon 30 Nov 11:13-13:40; Mon 7 Dec 11:55-14:35; Mon 14 Dec 11:00-14:04 (sched 10:50-13:30, block 2h 40m).
- **AH 1068 ORN-MRS** (738): Sun 13 Dec 08:50-10:11; Mon 14 Dec 09:45-11:23; Tue 15 Dec 09:30-11:03; Wed 16 Dec 09:16-10:43; Thu 17 Dec 15:03-16:24 (sched 14:45-16:30); Fri 18 Dec 09:12-10:43 (sched 09:00-10:45). No Saturday was in this window either.
- **AH 2018 ORN-BCN** (738): Sun 29 Nov 10:33-11:48; Thu 3 Dec 11:55-13:09; Sun 6 Dec 10:20-11:29; Thu 10 Dec 16:12-17:19; Sun 13 Dec 10:15-11:21; Thu 17 Dec 10:58-12:03 (sched 10:30-11:50).
- **AH 1286 TLM-CDG / ORY** (738, `www.trip.com`): Thu 10 Dec CDG 08:38-12:33; Fri 11 Dec CDG 08:42-11:29; Sun 13 Dec ORY 07:03-09:18; Mon 14 Dec CDG 16:58-19:32; Tue 15 Dec ORY 07:27-09:47; Thu 17 Dec CDG 09:45-12:07 (sched 09:20-11:55); Fri 18 Dec ORY 09:35-11:51 (sched 09:25-12:00).
- **AH 5318 ALG-ABJ**: Fri 4 Dec 20:10-23:59 (737); Mon 7 Dec 20:10-23:55 (737); Wed 9 Dec 20:05-23:51 (738); Fri 11 Dec 20:40-00:13+1 (736); Mon 14 Dec 21:20-01:03+1 (738); Wed 16 Dec 20:10-00:15+1 (738) (sched 20:00-00:25).
- **AH 484 ALG-JED**: Tue 24 Nov 18:28-00:49+1 (332); Tue 1 Dec 18:55-01:33+1 (339); Tue 8 Dec 18:00-00:34+1 (332); Tue 15 Dec 19:25-02:08+1 (332) (sched 17:05-23:59, block 4h 54m).
- **AH 330** (`ph.trip.com/flights/status-ah330/`): 404, no page. CZL-MED's second number is still unread.

**No registrations.** Section 36 asks for them, and trip.com does not show
them. What stands in for them here is the run of separate dated landings, at
least three per leg, with their own times and, for AH 5318 and AH 484, changing
aircraft types. The Owner accepted that on 18 Dec 2026 (#672), and section 36 now
says so: at least three dated `Arrived` rows with their own times, where the
tracker shows no registration.

### Added in #672: Constantine and Lille

- AH 1180 CZL-LIL (us.trip.com; the ph page is a 404), all 738, all `Arrived`:
  Wed 25 Nov 08:45-10:53, Wed 2 Dec 08:55-11:23, Wed 9 Dec 09:00-11:30,
  Wed 16 Dec 08:28-10:32.
- AH 1181 LIL-CZL (ph.trip.com), all 738, all `Arrived`: Wed 25 Nov
  12:17-15:04, Wed 2 Dec 12:53-15:15, Wed 9 Dec 12:53-14:53, Wed 16 Dec
  12:02-14:35.
