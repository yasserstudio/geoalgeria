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

The tracker legs stay `listed`: the tracker confirms operator and direction,
and this pass did not record block times.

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
| CZL-LIL | Cited to the 2019 launch. No landed outbound found; LIL-CZL alone is no evidence for this direction. |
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
  as `unclear`. Planned routes keep `unclear` until they fly (section 10).

## Follow-ups

- N'Djamena to Addis Ababa: the leg of AH 5370 beyond N'Djamena is not carried.
- ALG-VLC ships `seasonal` on a table citation about Budapest via Vienna. Check
  whether it is miscited.
- LIL-CZL: its flight number and history were not read in this pass.
