# Domestic legs, 19 Dec 2026 (#664)

The domestic network comes back (ADR 0009, collection-rules.md section 44). 105 legs ship, all `listed`: 83 Air Algérie and 22 Domestic Airlines. 22 rest on Constantine airport's own weekly board, 83 on trip.com flight histories (section 36). 96 legs seen in the FlightStats sweep of 16 to 22 Dec are not proved and wait for batch 2026-22.

FlightStats is a lead only: it said which flight numbers to read, and no leg ships on it. It also settled stop order where the board names one city (section 33).

## Constantine board (Official tier)

EGSA Constantine's weekly programme, `https://www.egsa-constantine.dz/programme_vols.php?jour=N&type_vol=Tous&lang=fr` (N = 1 Sunday to 7 Saturday), read 19 Dec 2026. Departures and arrivals are separate panes, so each row states its direction. A leg ships when the board names a single city for it and the sweep shows the same number flying that sector nonstop. Days are the board's; a leg served by two or more numbers, on the board or in the sweep, ships with null `days` and null `flight`.

- **ALG-CZL** (AH): AH 6012 Tue, Fri; AH 6024 Thu; AH 6026 Mon, Thu, Fri, Sun; AH 6102 Wed; AH 6190 Mon, Thu, Fri, Sun; AH 6192 Mon, Tue, Fri, Sun; AH 6194 Mon, Wed, Thu, Fri, Sun; AH 6324 Mon.
- **AZR-CZL** (AH): AH 6387 Mon, Tue, Thu, Fri.
- **CZL-ALG** (AH): AH 6027 Mon, Tue, Wed, Thu, Fri, Sun; AH 6191 Mon, Thu, Fri, Sun; AH 6193 Mon, Tue, Fri, Sun; AH 6195 Mon, Wed, Thu, Fri, Sun; AH 6197 Wed; AH 6325 Mon.
- **CZL-AZR** (AH): AH 6386 Tue, Fri.
- **CZL-DJG** (AH): AH 6354 Wed, Sun; AH 6356 Fri.
- **CZL-ELG** (AH): AH 6166 Thu.
- **CZL-GHA** (AH): AH 6350 Wed.
- **CZL-OGX** (AH): AH 6344 Fri.
- **CZL-ORN** (AH): AH 6169 Mon, Tue, Wed, Thu, Fri.
- **CZL-TIN** (AH): AH 6348 Mon, Thu.
- **CZL-TMR** (AH): AH 6352 Mon, Fri, Sun.
- **DJG-CZL** (AH): AH 6355 Mon, Thu.
- **ELG-CZL** (AH): AH 6167 Fri.
- **GHA-CZL** (AH): AH 6351 Thu.
- **ORN-CZL** (AH): AH 6168 Mon, Tue, Wed, Thu, Fri.
- **TIN-CZL** (AH): AH 6349 Tue, Fri.
- **TMR-CZL** (AH): AH 6353 Mon, Tue.
- **ALG-CZL** (SF): SF 2110 Wed; SF 2112 Thu; SF 2116 Thu; SF 2118 Fri.
- **CZL-ALG** (SF): SF 2111 Mon, Thu; SF 2113 Fri; SF 2119 Fri.
- **CZL-TMX** (SF): SF 2302 Fri.
- **CZL-VVZ** (SF): SF 2365 Wed.
- **TMX-CZL** (SF): SF 2303 Fri.

Left out on purpose:

- Rhourde Nouss and TFT have no IATA code, so they cannot be an endpoint.
- The SF 1xxx numbers (to Hassi Messaoud, Hassi R'Mel, In Amenas, Rhourde Nouss, TFT, and some to Tindouf, Béchar, Bordj Badji Mokhtar and Algiers) are on no public schedule: trip.com has no page for SF 1131, 1322, 1845, 1856 or 1876 on any host, and the sweep never saw one. They read as oil-industry charters, not scheduled service, so they do not ship.
- Board legs whose city label names two stops ("IN AMENAS /DJANET", "Ghardaia / Ain Salah") or whose number the sweep shows on another sector; those went to trip.com like every other leg.

## Tracker receipts (section 36)

Read on 19 Dec 2026 from the trip.com page each line cites. Each line gives the date, then the departure and landing times as the page prints them (local, one time zone, `+1` = next day), then the aircraft type code. Only `Arrived` rows count, and a leg needs at least three with their own times. Two checks were added for this pass. Rows with identical times on different dates count once, because templated rows look like that. And trip.com prints a multi-stop flight's whole journey as one row, so a row counts only if its block time fits a nonstop flight between the two airports: 0.6 to 1.45 times (great-circle distance at 450 km/h for an ATR, 700 km/h for any other type, plus 25 minutes). The pages print no scheduled-versus-actual label on the time pair, and no registration.

- **AH 6007 AAE-ALG** (`ph.trip.com`): Thu 10 Dec 06:38-07:20 (738); Fri 11 Dec 07:35-08:30 (738); Sat 12 Dec 06:14-07:00 (738); Mon 14 Dec 06:05-06:55 (738); Thu 17 Dec 06:05-06:50 (738); Fri 18 Dec 06:05-06:55 (738); Sat 19 Dec 08:00-09:00 (738).
- **AH 6164 AAE-ORN** (`ph.trip.com`): Mon 30 Nov 15:42-17:39 (AT75); Sat 5 Dec 22:40-23:51 (738); Mon 7 Dec 16:15-17:55 (AT75); Thu 10 Dec 22:27-23:28 (738); Sat 12 Dec 23:01-00:06+1 (738); Mon 14 Dec 16:29-18:04 (AT75); Thu 17 Dec 22:13-23:23 (738).
- **AH 6420 AAE-TMR** (`ph.trip.com`): Fri 27 Nov 22:52-01:21 (738); Fri 4 Dec 00:51-02:56 (738); Fri 11 Dec 23:01-01:06 (738); Fri 18 Dec 00:39-03:18 (738).
- **AH 6170 ALG-AAE** (`ph.trip.com`): Sun 13 Dec 06:15-07:20 (AT76); Mon 14 Dec 06:36-07:35 (AT76); Tue 15 Dec 08:54-09:39 (738); Thu 17 Dec 08:51-09:34 (736); Fri 18 Dec 06:10-07:15 (AT75).
- **AH 6140 ALG-AZR** (`ph.trip.com`): Thu 10 Dec 18:57-21:23 (AT76); Sat 12 Dec 19:36-22:05 (AT76); Tue 15 Dec 17:08-19:38 (AT76); Thu 17 Dec 16:53-18:50 (AT75).
- **AH 6142 ALG-AZR** (`us.trip.com`): Thu 10 Dec 00:43-02:15 (738); Sat 12 Dec 00:10-01:50 (738); Sun 13 Dec 23:55-02:15+1 (738); Thu 17 Dec 00:31-02:15 (AT76); Fri 18 Dec 23:21-01:56+1 (AT75).
- **AH 6050 ALG-BJA** (`us.trip.com`): Thu 3 Dec 09:45-10:10 (738); Sun 6 Dec 09:35-10:11 (738); Wed 9 Dec 07:34-08:13 (738); Thu 10 Dec 08:35-09:19 (738); Sun 13 Dec 08:45-09:15 (738); Wed 16 Dec 08:00-08:28 (738); Thu 17 Dec 08:30-08:58 (738).
- **AH 6038 ALG-BLJ** (`ph.trip.com`): Wed 9 Dec 16:30-17:23 (AT72); Fri 11 Dec 17:01-17:51 (AT75); Sat 12 Dec 12:35-13:25 (AT75); Wed 16 Dec 16:23-17:12 (AT75); Fri 18 Dec 16:20-17:06 (AT76).
- **AH 6040 ALG-BSK** (`us.trip.com`): Thu 10 Dec 12:54-13:58 (AT75); Sun 13 Dec 09:30-10:15 (738); Mon 14 Dec 15:20-16:15 (AT75); Tue 15 Dec 09:05-09:56 (738); Sat 19 Dec 08:50-09:25 (738).
- **AH 6132 ALG-CBH** (`ph.trip.com`): Thu 3 Dec 22:03-23:10 (738); Sat 5 Dec 16:06-18:10 (AT75); Thu 10 Dec 22:45-00:00+1 (738); Sat 12 Dec 15:30-17:30 (AT76); Mon 14 Dec 19:05-21:05 (AT75); Thu 17 Dec 23:05-00:05+1 (738).
- **AH 6136 ALG-CBH** (`ph.trip.com`): Fri 27 Nov 19:35-21:25 (AT72); Wed 2 Dec 20:22-22:14 (AT76); Fri 11 Dec 18:52-20:11 (AT76); Sun 13 Dec 23:16-00:55+1 (AT76); Wed 16 Dec 20:40-22:25 (AT75); Fri 18 Dec 18:25-19:45 (738).
- **AH 6294 ALG-DJG** (`ph.trip.com`): Sun 6 Dec 23:35-01:40+1 (320); Tue 8 Dec 00:20-02:37 (737); Fri 11 Dec 22:27-00:25+1 (738); Sat 12 Dec 23:42-01:45+1 (320); Sun 13 Dec 23:02-00:58+1 (738); Tue 15 Dec 00:50-02:48 (736); Fri 18 Dec 23:29-01:28+1 (738).
- **AH 6250 ALG-ELU** (`ph.trip.com`): Mon 30 Nov 09:30-10:15 (738); Mon 7 Dec 09:42-10:33 (738); Mon 14 Dec 09:40-10:30 (738).
- **AH 6200 ALG-GHA** (`ph.trip.com`): Sat 12 Dec 07:01-08:05 (AT76); Mon 14 Dec 19:15-20:25 (AT75); Tue 15 Dec 07:30-08:40 (AT75); Wed 16 Dec 01:10-02:25 (AT75); Thu 17 Dec 07:05-08:15 (AT75); Fri 18 Dec 07:45-09:00 (AT75); Sat 19 Dec 07:30-08:40 (AT72).
- **AH 6202 ALG-GHA** (`ph.trip.com`): Sat 28 Nov 18:47-19:58 (AT76); Sun 29 Nov 19:25-20:40 (AT76); Sat 5 Dec 19:05-20:10 (AT75); Sun 6 Dec 19:35-20:50 (AT72); Sat 12 Dec 18:55-20:00 (AT76).
- **AH 6058 ALG-GJL** (`ph.trip.com`): Wed 9 Dec 15:00-15:45 (AT76); Sat 12 Dec 17:23-18:04 (AT75); Sun 13 Dec 16:15-16:55 (AT76).
- **AH 6228 ALG-HME** (`ph.trip.com`): Fri 4 Dec 08:25-09:53 (AT75); Sat 5 Dec 07:20-08:40 (AT72); Thu 10 Dec 09:00-10:25 (AT72); Fri 11 Dec 07:00-08:00 (738); Fri 18 Dec 07:48-08:45 (738).
- **AH 6070 ALG-LOO** (`ph.trip.com`): Sun 29 Nov 07:25-08:22 (AT75); Mon 30 Nov 10:18-11:20 (AT75); Sun 13 Dec 07:52-08:46 (AT76); Mon 14 Dec 10:00-10:50 (AT72).
- **AH 6216 ALG-OGX** (`ph.trip.com`): Tue 24 Nov 09:56-11:15 (AT75); Sat 28 Nov 19:59-21:19 (AT76); Thu 10 Dec 20:18-21:07 (738); Thu 17 Dec 21:41-22:35 (738).
- **AH 6180 ALG-ORN** (`ph.trip.com`): Thu 10 Dec 05:52-06:50 (AT76); Sat 12 Dec 07:12-08:05 (AT76); Sun 13 Dec 08:15-09:05 (AT72); Mon 14 Dec 08:15-09:34 (AT76); Tue 15 Dec 08:45-09:40 (AT76); Thu 17 Dec 06:10-07:00 (AT76).
- **AH 6212 ALG-QSF** (`ph.trip.com`): Sat 5 Dec 12:45-13:25 (AT75); Sat 12 Dec 12:09-12:55 (AT76); Wed 16 Dec 07:50-08:30 (AT72).
- **AH 6032 ALG-TEE** (`ph.trip.com`): Fri 11 Dec 08:02-09:10 (AT76); Sun 13 Dec 12:05-13:05 (AT72); Mon 14 Dec 10:31-11:42 (AT75); Tue 15 Dec 09:55-11:24 (AT72); Fri 18 Dec 09:15-10:15 (AT72).
- **AH 6266 ALG-TGR** (`ph.trip.com`): Thu 3 Dec 12:11-13:15 (AT75); Sun 6 Dec 05:28-06:37 (AT75); Thu 10 Dec 12:00-13:15 (AT76); Sun 13 Dec 05:26-06:09 (736); Mon 14 Dec 09:19-10:00 (738).
- **AH 6146 ALG-TIN** (`ph.trip.com`): Thu 10 Dec 23:59-02:00+1 (738); Fri 11 Dec 00:37-02:45 (738); Sat 12 Dec 23:55-02:10+1 (738); Mon 14 Dec 00:35-02:55 (736); Wed 16 Dec 00:20-02:25 (738); Thu 17 Dec 00:25-02:43 (738); Fri 18 Dec 00:15-02:00 (738).
- **AH 6116 ALG-TLM** (`ph.trip.com`): Thu 26 Nov 08:00-08:47 (738); Thu 3 Dec 08:10-08:49 (738); Thu 10 Dec 07:30-08:25 (738); Thu 17 Dec 07:40-08:34 (738).
- **AH 6234 ALG-TMR** (`ph.trip.com`): Tue 24 Nov 22:55-01:30+1 (320); Tue 1 Dec 22:55-01:10+1 (738); Wed 9 Dec 22:52-00:57+1 (738); Thu 10 Dec 23:45-01:51+1 (320); Mon 14 Dec 00:40-02:55 (320); Tue 15 Dec 22:25-00:40+1 (738).
- **AH 6156 ALG-TMX** (`ph.trip.com`): Sat 5 Dec 12:04-14:15 (AT75); Mon 7 Dec 14:35-15:45 (738); Thu 10 Dec 14:20-15:38 (738); Sat 12 Dec 12:25-14:42 (AT76); Mon 14 Dec 16:19-17:40 (738).
- **AH 6141 AZR-ALG** (`ph.trip.com`): Thu 3 Dec 07:55-10:34 (AT76); Sat 5 Dec 23:35-01:51+1 (AT76); Sat 12 Dec 23:25-01:51+1 (AT76); Tue 15 Dec 13:04-15:35 (AT76); Thu 17 Dec 08:00-10:32 (AT76); Fri 18 Dec 12:49-15:13 (AT75).
- **AH 6143 AZR-ALG** (`us.trip.com`): Fri 11 Dec 03:00-04:47 (738); Sat 12 Dec 02:56-05:29 (AT75); Sun 13 Dec 02:45-04:25 (738); Mon 14 Dec 03:13-04:44 (738); Fri 18 Dec 04:25-06:50 (AT76); Sat 19 Dec 02:55-05:20 (AT75).
- **AH 6391 AZR-ORN** (`ph.trip.com`): Wed 25 Nov 01:15-02:35 (738); Sun 29 Nov 03:20-04:35 (738); Sun 6 Dec 02:25-04:01 (738); Wed 9 Dec 01:00-02:15 (738); Sun 13 Dec 03:10-04:32 (738); Wed 16 Dec 03:25-04:45 (738).
- **AH 6053 BJA-ALG** (`ph.trip.com`): Thu 3 Dec 21:49-22:22 (738); Mon 7 Dec 00:14-00:40 (738); Thu 10 Dec 21:35-22:00 (738); Sun 13 Dec 16:10-16:38 (738).
- **AH 6039 BLJ-ALG** (`ph.trip.com`): Mon 7 Dec 16:07-17:07 (AT76); Wed 9 Dec 19:05-20:10 (AT72); Fri 11 Dec 18:45-19:35 (AT75); Sat 12 Dec 14:46-15:36 (AT75); Wed 16 Dec 18:17-19:10 (AT75).
- **AH 6041 BSK-ALG** (`ph.trip.com`): Mon 7 Dec 17:08-18:06 (AT76); Sat 12 Dec 17:05-17:45 (738); Sun 13 Dec 17:50-18:30 (738); Mon 14 Dec 17:05-18:00 (AT75); Tue 15 Dec 18:06-18:40 (738).
- **AH 6137 CBH-ALG** (`ph.trip.com`): Wed 2 Dec 23:05-01:14 (AT76); Wed 9 Dec 23:30-01:25 (AT72); Fri 11 Dec 21:26-23:19 (AT76); Mon 14 Dec 01:50-03:55 (AT76); Wed 16 Dec 23:25-01:12 (AT75); Fri 18 Dec 21:10-22:10 (738).
- **AH 6389 CBH-ORN** (`ph.trip.com`): Sat 12 Dec 11:10-12:21 (AT75); Sun 13 Dec 20:35-22:18 (AT75); Fri 18 Dec 02:05-03:00 (738).
- **AH 6295 DJG-ALG** (`ph.trip.com`): Sat 5 Dec 02:45-04:45 (B38M); Sun 6 Dec 02:15-04:26 (320); Sat 12 Dec 01:35-03:40 (738); Sun 13 Dec 03:15-05:19 (320); Tue 15 Dec 03:55-05:55 (736).
- **AH 6412 DJG-ORN** (`ph.trip.com`): Wed 25 Nov 02:55-05:55 (738); Wed 9 Dec 02:15-05:45 (738); Wed 16 Dec 03:00-06:05 (738).
- **AH 6409 ELG-ALG** (`ph.trip.com`): Tue 24 Nov 18:47-20:35 (AT76); Thu 3 Dec 17:49-19:30 (AT76); Tue 15 Dec 18:55-20:09 (AT72).
- **AH 6255 ELU-ORN** (`ph.trip.com`): Fri 11 Dec 23:10-01:04+1 (AT75); Tue 15 Dec 17:20-19:04 (AT75); Fri 18 Dec 23:10-00:47+1 (AT75).
- **AH 6201 GHA-ALG** (`ph.trip.com`): Sun 13 Dec 13:30-14:50 (AT76); Mon 14 Dec 21:20-22:35 (AT75); Tue 15 Dec 09:25-10:35 (AT75); Wed 16 Dec 03:20-04:44 (AT75); Thu 17 Dec 09:20-10:35 (AT75).
- **AH 6381 GHA-ORN** (`ph.trip.com`): Wed 2 Dec 00:15-01:40 (AT75); Sat 5 Dec 16:10-17:35 (AT75); Wed 9 Dec 00:25-01:40 (AT75); Sat 12 Dec 15:55-17:18 (AT75); Wed 16 Dec 00:15-01:26 (AT75).
- **AH 6059 GJL-ALG** (`ph.trip.com`): Tue 8 Dec 18:50-19:35 (AT72); Wed 9 Dec 16:26-17:01 (AT76); Thu 10 Dec 17:55-18:30 (AT76); Sat 12 Dec 18:47-19:30 (AT75); Sun 13 Dec 17:40-18:20 (AT76).
- **AH 6223 HME-ALG** (`ph.trip.com`): Mon 7 Dec 08:10-09:50 (AT76); Tue 8 Dec 07:50-09:20 (AT76); Sat 12 Dec 08:20-09:55 (AT75); Sun 13 Dec 19:38-21:15 (AT72); Mon 14 Dec 08:00-09:35 (AT75); Fri 18 Dec 21:15-22:25 (AT72); Sat 19 Dec 08:30-10:07 (AT76).
- **AH 6229 HME-ALG** (`ph.trip.com`): Thu 3 Dec 10:40-12:15 (AT72); Fri 4 Dec 10:52-12:21 (AT75); Fri 18 Dec 10:00-11:00 (738).
- **AH 6382 HME-ORN** (`ph.trip.com`): Fri 4 Dec 18:00-19:58 (AT75); Tue 8 Dec 00:22-01:52 (738); Wed 9 Dec 19:10-21:01 (AT75); Fri 11 Dec 17:40-19:25 (AT75); Tue 15 Dec 01:55-03:12 (738); Wed 16 Dec 19:25-21:13 (AT75); Fri 18 Dec 17:40-19:32 (AT75).
- **AH 6245 IAM-ALG** (`ph.trip.com`): Tue 24 Nov 00:55-03:29 (AT76); Wed 25 Nov 00:55-03:25 (AT72); Fri 4 Dec 00:55-03:31 (AT75).
- **AH 6297 INZ-ALG** (`ph.trip.com`): Fri 11 Dec 01:55-04:45 (AT76); Mon 14 Dec 03:00-05:32 (AT75); Tue 15 Dec 02:30-04:55 (AT76).
- **AH 6071 LOO-ALG** (`ph.trip.com`): Mon 30 Nov 12:02-13:10 (AT75); Wed 2 Dec 12:20-13:43 (AT75); Sun 13 Dec 09:45-10:45 (AT72).
- **AH 6165 ORN-AAE** (`ph.trip.com`): Mon 30 Nov 13:16-14:55 (AT75); Thu 3 Dec 00:19-01:28 (738); Sun 6 Dec 00:55-02:00 (738); Thu 10 Dec 00:34-01:50 (738); Sun 13 Dec 01:05-02:20 (738); Mon 14 Dec 13:29-15:14 (AT75).
- **AH 6107 ORN-ALG** (`ph.trip.com`): Fri 11 Dec 06:01-06:39 (738); Sat 12 Dec 06:05-06:45 (738); Mon 14 Dec 06:14-06:54 (738); Tue 15 Dec 06:49-07:29 (738); Wed 16 Dec 06:10-06:55 (738); Fri 18 Dec 07:36-08:17 (738); Sat 19 Dec 06:10-06:50 (738).
- **AH 6390 ORN-AZR** (`ph.trip.com`): Tue 24 Nov 23:05-00:30 (738); Sun 29 Nov 00:18-01:30 (738); Tue 1 Dec 00:49-01:54 (738); Sun 6 Dec 00:02-01:30 (738); Tue 8 Dec 22:46-23:55 (738); Tue 15 Dec 01:05-02:13 (738).
- **AH 6388 ORN-CBH** (`ph.trip.com`): Thu 10 Dec 00:45-01:45 (738); Sat 12 Dec 08:01-10:00 (AT75); Sun 13 Dec 17:56-19:50 (AT75); Mon 14 Dec 19:53-21:34 (AT75); Wed 16 Dec 11:53-13:35 (AT75); Thu 17 Dec 23:43-00:35+1 (738); Sat 19 Dec 08:11-10:00 (AT75).
- **AH 6406 ORN-DJG** (`ph.trip.com`): Thu 26 Nov 22:44-00:45+1 (738); Thu 3 Dec 22:34-00:45+1 (738); Thu 10 Dec 22:30-00:45+1 (738); Thu 17 Dec 23:25-01:32+1 (738).
- **AH 6254 ORN-ELU** (`us.trip.com`): Fri 11 Dec 20:38-22:27 (AT75); Tue 15 Dec 14:43-16:42 (AT75); Fri 18 Dec 20:33-21:55 (AT75).
- **AH 6380 ORN-GHA** (`ph.trip.com`): Tue 1 Dec 22:00-23:20 (AT75); Sat 5 Dec 13:45-14:57 (AT75); Tue 8 Dec 22:03-23:30 (AT75); Sat 12 Dec 13:45-14:59 (AT75); Tue 15 Dec 22:16-23:20 (AT75).
- **AH 6383 ORN-HME** (`ph.trip.com`): Fri 4 Dec 15:19-17:02 (AT75); Mon 7 Dec 22:17-23:26 (738); Wed 9 Dec 16:30-18:15 (AT75); Fri 11 Dec 14:32-16:12 (AT75); Mon 14 Dec 23:51-00:57+1 (738); Wed 16 Dec 16:36-18:15 (AT75); Fri 18 Dec 14:48-16:29 (AT75).
- **AH 6392 ORN-TIN** (`ph.trip.com`): Tue 8 Dec 21:35-23:45 (738); Wed 9 Dec 22:12-00:10+1 (738); Fri 11 Dec 23:15-01:10+1 (738); Sun 13 Dec 23:55-01:55+1 (738); Tue 15 Dec 21:55-00:04+1 (738); Wed 16 Dec 22:05-00:05+1 (738); Fri 18 Dec 23:29-01:10+1 (738).
- **AH 6404 ORN-TMR** (`ph.trip.com`): Sun 6 Dec 23:50-02:00+1 (738); Tue 8 Dec 22:00-23:55 (738); Thu 10 Dec 01:44-03:38 (738); Sat 12 Dec 23:22-01:19+1 (738); Sun 13 Dec 23:20-01:45+1 (738); Tue 15 Dec 23:13-01:06+1 (738); Thu 17 Dec 23:03-01:24+1 (738).
- **AH 6378 ORN-TMX** (`us.trip.com`): Wed 2 Dec 10:54-13:03 (AT75); Fri 4 Dec 07:59-10:15 (AT75); Wed 9 Dec 11:17-13:26 (AT75); Fri 11 Dec 08:15-10:10 (AT72); Wed 16 Dec 11:07-13:20 (AT75); Fri 18 Dec 08:05-10:15 (AT75).
- **AH 6213 QSF-ALG** (`ph.trip.com`): Wed 25 Nov 08:30-09:05 (AT76); Sat 28 Nov 14:35-15:10 (AT75); Wed 2 Dec 09:20-10:00 (AT76); Sat 12 Dec 13:50-14:25 (AT76).
- **AH 6033 TEE-ALG** (`ph.trip.com`): Tue 8 Dec 12:55-14:00 (AT76); Wed 9 Dec 16:15-17:30 (AT72); Fri 11 Dec 09:52-11:01 (AT76); Sun 13 Dec 13:50-15:05 (AT72); Mon 14 Dec 12:20-13:30 (AT75); Thu 17 Dec 18:46-19:55 (AT76).
- **AH 6267 TGR-ALG** (`us.trip.com`): Sun 6 Dec 07:45-08:55 (AT75); Mon 7 Dec 09:35-10:45 (AT76); Thu 10 Dec 14:10-15:22 (AT76); Sun 13 Dec 07:29-08:16 (736); Mon 14 Dec 11:10-12:05 (738); Wed 16 Dec 07:50-09:05 (AT76); Thu 17 Dec 14:20-15:35 (AT75).
- **AH 6150 TIN-ALG** (`ph.trip.com`): Wed 25 Nov 00:50-03:55 (738); Wed 2 Dec 23:45-03:04+1 (736); Wed 9 Dec 00:05-03:10 (738); Wed 16 Dec 00:25-03:55 (738).
- **AH 6393 TIN-ORN** (`ph.trip.com`): Wed 9 Dec 00:40-02:45 (738); Thu 10 Dec 01:20-02:58 (738); Sat 12 Dec 02:30-04:00 (738); Mon 14 Dec 02:40-04:24 (738); Wed 16 Dec 00:55-02:55 (738); Thu 17 Dec 01:20-03:00 (738); Sat 19 Dec 02:27-04:37 (738).
- **AH 6117 TLM-ALG** (`ph.trip.com`): Fri 27 Nov 17:13-18:00 (738); Wed 2 Dec 16:00-16:49 (738); Wed 9 Dec 15:34-16:23 (738); Fri 11 Dec 16:10-16:56 (738); Wed 16 Dec 19:31-20:18 (738); Fri 18 Dec 16:37-17:25 (738).
- **AH 6421 TMR-AAE** (`ph.trip.com`): Sat 28 Nov 01:54-04:17 (738); Sat 5 Dec 02:45-06:16 (738); Sat 12 Dec 02:10-04:31 (738); Sat 19 Dec 04:35-06:56 (738).
- **AH 6236 TMR-ALG** (`ph.trip.com`): Wed 9 Dec 03:14-05:16 (738); Sat 12 Dec 03:40-06:04 (320); Wed 16 Dec 03:35-05:44 (738); Sat 19 Dec 04:09-06:25 (320).
- **AH 6238 TMR-ALG** (`ph.trip.com`): Sun 6 Dec 01:15-04:40 (736); Sun 13 Dec 02:22-05:23 (738); Wed 16 Dec 03:00-06:30 (738).
- **AH 6405 TMR-ORN** (`ph.trip.com`): Mon 7 Dec 03:18-05:25 (738); Wed 9 Dec 01:10-03:18 (738); Sun 13 Dec 02:52-05:04 (738); Mon 14 Dec 02:41-04:53 (738); Wed 16 Dec 02:41-05:01 (738); Fri 18 Dec 02:45-04:52 (738).
- **AH 6161 TMX-ALG** (`ph.trip.com`): Wed 25 Nov 09:51-11:00 (738); Mon 30 Nov 03:07-04:27 (738); Mon 7 Dec 03:00-04:21 (738); Wed 9 Dec 02:25-03:46 (738); Mon 14 Dec 02:10-03:28 (738); Wed 16 Dec 03:15-04:35 (738).
- **AH 6379 TMX-ORN** (`ph.trip.com`): Fri 4 Dec 11:25-13:18 (AT75); Wed 9 Dec 14:10-15:53 (AT75); Fri 11 Dec 11:25-13:17 (AT75); Wed 16 Dec 13:55-15:44 (AT75); Fri 18 Dec 11:25-12:52 (AT75).
- **AH 6251 VVZ-ALG** (`ph.trip.com`): Thu 3 Dec 16:10-19:00 (738); Thu 10 Dec 15:50-18:55 (736); Thu 17 Dec 15:25-18:31 (738).
- **SF 2133 AAE-ALG** (`ph.trip.com`): Mon 23 Nov 13:53-14:48 (DH8D); Mon 30 Nov 13:18-14:13 (DH8D); Mon 7 Dec 15:08-16:03 (DH8D); Mon 14 Dec 14:05-15:00 (DH8D).
- **SF 2105 AAE-ELU** (`ph.trip.com`): Mon 30 Nov 09:50-10:41 (DH8D); Fri 4 Dec 19:36-20:26 (DH8D); Fri 11 Dec 13:02-13:52 (DH8D); Mon 14 Dec 10:21-11:00 (DH8D); Fri 18 Dec 12:48-13:45 (DH8D).
- **SF 2100 ALG-AAE** (`ph.trip.com`): Sun 29 Nov 18:42-19:35 (DH8D); Sun 6 Dec 17:59-18:50 (DH8D); Sun 13 Dec 18:12-19:15 (DH8D).
- **SF 2320 ALG-AZR** (`ph.trip.com`): Sat 28 Nov 10:17-11:47 (738); Wed 2 Dec 13:29-15:28 (DH8D); Wed 9 Dec 13:17-15:19 (DH8D).
- **SF 2382 ALG-CBH** (`ph.trip.com`): Wed 25 Nov 20:56-22:09 (738); Sun 29 Nov 09:02-10:13 (738); Wed 2 Dec 20:47-21:57 (738); Sun 6 Dec 08:10-09:20 (738); Sun 13 Dec 08:57-10:44 (738); Wed 16 Dec 20:34-21:42 (738).
- **SF 2206 ALG-ORN** (`ph.trip.com`): Fri 27 Nov 15:17-15:57 (738); Fri 4 Dec 14:40-15:37 (738); Fri 18 Dec 15:09-15:51 (738).
- **SF 2220 ALG-ORN** (`ph.trip.com`): Mon 23 Nov 17:16-17:57 (738); Sun 29 Nov 16:48-17:28 (738); Mon 30 Nov 17:16-17:57 (738); Sun 6 Dec 15:47-16:39 (738); Mon 7 Dec 18:31-19:11 (738); Sun 13 Dec 15:43-16:20 (738); Mon 14 Dec 18:46-19:23 (738).
- **SF 2340 ALG-TIN** (`ph.trip.com`): Sun 29 Nov 19:24-21:20 (738); Wed 2 Dec 21:13-23:17 (738); Sun 6 Dec 19:05-21:20 (738); Wed 9 Dec 19:46-21:58 (738); Wed 16 Dec 21:04-23:15 (738).
- **SF 2323 AZR-ALG** (`ph.trip.com`): Wed 25 Nov 23:42-01:15 (738); Wed 2 Dec 01:05-02:40 (738); Wed 16 Dec 00:57-02:37 (738).
- **SF 2352 AZR-ORN** (`ph.trip.com`): Sat 28 Nov 12:34-13:55 (738); Mon 30 Nov 19:41-21:37 (DH8D); Mon 14 Dec 21:06-22:48 (DH8D).
- **SF 2383 CBH-ALG** (`ph.trip.com`): Wed 25 Nov 23:51-01:03+1 (738); Sun 29 Nov 15:30-16:50 (738); Sun 6 Dec 15:40-16:50 (738); Wed 9 Dec 21:40-23:16 (738); Sun 13 Dec 17:04-18:11 (738); Wed 16 Dec 22:41-23:51 (738).
- **SF 2104 ELU-AAE** (`ph.trip.com`): Mon 23 Nov 12:02-13:00 (DH8D); Mon 30 Nov 11:34-12:37 (DH8D); Fri 11 Dec 10:52-11:49 (DH8D); Mon 14 Dec 11:57-13:12 (DH8D).
- **SF 2207 ORN-ALG** (`ph.trip.com`): Fri 27 Nov 23:23-00:06+1 (738); Fri 4 Dec 23:33-00:13+1 (738); Fri 11 Dec 23:53-00:32+1 (738); Fri 18 Dec 00:10-00:47 (738).
- **SF 2353 ORN-AZR** (`ph.trip.com`): Sat 28 Nov 15:08-17:00 (738); Mon 30 Nov 16:47-18:38 (DH8D); Sat 12 Dec 21:14-23:05 (DH8D); Mon 14 Dec 18:17-20:07 (DH8D).
- **SF 2385 ORN-CBH** (`us.trip.com`): Sun 29 Nov 13:36-14:49 (738); Sun 6 Dec 13:23-14:20 (738); Sun 13 Dec 14:54-16:04 (738).
- **SF 2317 ORN-TMR** (`ph.trip.com`): Fri 27 Nov 16:51-18:58 (738); Fri 4 Dec 16:36-18:45 (738); Fri 11 Dec 17:01-19:15 (738); Fri 18 Dec 17:13-19:22 (738).
- **SF 2341 TIN-ALG** (`ph.trip.com`): Sun 29 Nov 22:42-00:45 (738); Sun 6 Dec 22:30-00:44 (738); Wed 9 Dec 22:47-00:52 (738); Wed 16 Dec 00:35-02:36 (738).
- **SF 2316 TMR-ORN** (`ph.trip.com`): Fri 27 Nov 19:31-21:45 (738); Fri 4 Dec 20:09-22:25 (738); Fri 11 Dec 20:16-22:35 (738); Fri 18 Dec 20:05-22:49 (738).

## Legs with two or more numbers

These ship with null `flight` and `days` (section 44, which extends section 43 to `flight`). Numbers from the board and from the FlightStats lead of 16 to 22 Dec:

- **ALG-CZL** (AH): AH 6012, AH 6024, AH 6026, AH 6102, AH 6190, AH 6192, AH 6194, AH 6196, AH 6258, AH 6324.
- **CZL-ALG** (AH): AH 6027, AH 6191, AH 6193, AH 6195, AH 6197, AH 6259, AH 6325, AH 6791.
- **CZL-DJG** (AH): AH 6354, AH 6356.
- **CZL-GHA** (AH): AH 6286, AH 6350.
- **CZL-OGX** (AH): AH 6342, AH 6344.
- **GHA-CZL** (AH): AH 6351, AH 6533.
- **ALG-CZL** (SF): SF 2110, SF 2112, SF 2116, SF 2118.
- **CZL-ALG** (SF): SF 2111, SF 2113, SF 2117, SF 2119.
- **AAE-ALG** (AH): AH 6001, AH 6005, AH 6007, AH 6009, AH 6171, AH 6173, AH 6175, AH 6177, AH 6179, AH 6303.
- **ALG-AAE** (AH): AH 6000, AH 6006, AH 6008, AH 6170, AH 6172, AH 6174, AH 6176, AH 6178, AH 6302.
- **ALG-AZR** (AH): AH 6140, AH 6142, AH 6144, AH 6420, AH 6454, AH 6458, AH 6464, AH 6570, AH 6862.
- **ALG-BJA** (AH): AH 6050, AH 6052.
- **ALG-BSK** (AH): AH 6040, AH 6042, AH 6044.
- **ALG-CBH** (AH): AH 6132, AH 6136, AH 6148, AH 6840.
- **ALG-DJG** (AH): AH 6292, AH 6294, AH 6312, AH 6472.
- **ALG-ELU** (AH): AH 6250, AH 6252, AH 6254, AH 6552, AH 6756, AH 6950.
- **ALG-GHA** (AH): AH 6200, AH 6202, AH 6236, AH 6530.
- **ALG-GJL** (AH): AH 6056, AH 6058.
- **ALG-HME** (AH): AH 6220, AH 6222, AH 6224, AH 6226, AH 6228, AH 6372.
- **ALG-OGX** (AH): AH 6216, AH 6218, AH 6228, AH 6240, AH 6304.
- **ALG-ORN** (AH): AH 6100, AH 6106, AH 6108, AH 6110, AH 6112, AH 6180, AH 6182, AH 6184, AH 6186, AH 6332, AH 6580.
- **ALG-TEE** (AH): AH 6030, AH 6032.
- **ALG-TGR** (AH): AH 6222, AH 6266.
- **ALG-TIN** (AH): AH 6138, AH 6146.
- **ALG-TLM** (AH): AH 6116, AH 6118, AH 6120.
- **ALG-TMR** (AH): AH 6230, AH 6232, AH 6234, AH 6238, AH 6288, AH 6892.
- **ALG-TMX** (AH): AH 6156, AH 6160, AH 6162.
- **AZR-ALG** (AH): AH 6141, AH 6143, AH 6145, AH 6297, AH 6421, AH 6456, AH 6573.
- **AZR-ORN** (AH): AH 6385, AH 6386, AH 6391.
- **BJA-ALG** (AH): AH 6051, AH 6053.
- **BLJ-ALG** (AH): AH 6037, AH 6039.
- **BSK-ALG** (AH): AH 6041, AH 6043, AH 6045.
- **CBH-ALG** (AH): AH 6133, AH 6137.
- **DJG-ALG** (AH): AH 6232, AH 6295, AH 6472.
- **DJG-ORN** (AH): AH 6407, AH 6410.
- **ELG-ALG** (AH): AH 6319, AH 6409, AH 6521.
- **ELU-ORN** (AH): AH 6252, AH 6255.
- **GHA-ALG** (AH): AH 6201, AH 6203, AH 6238.
- **GHA-ORN** (AH): AH 6381, AH 6412.
- **GJL-ALG** (AH): AH 6057, AH 6059.
- **HME-ALG** (AH): AH 1801, AH 6221, AH 6223, AH 6225, AH 6227, AH 6229, AH 6373.
- **INZ-ALG** (AH): AH 6297, AH 6299, AH 6464.
- **ORN-ALG** (AH): AH 1227, AH 6103, AH 6107, AH 6109, AH 6111, AH 6181, AH 6183, AH 6185, AH 6187, AH 6333.
- **ORN-AZR** (AH): AH 6384, AH 6387, AH 6390.
- **ORN-ELU** (AH): AH 6253, AH 6254.
- **ORN-GHA** (AH): AH 6380, AH 6410.
- **TEE-ALG** (AH): AH 6031, AH 6033.
- **TGR-ALG** (AH): AH 6223, AH 6267.
- **TIN-ALG** (AH): AH 6139, AH 6147, AH 6148.
- **TLM-ALG** (AH): AH 6117, AH 6119, AH 6121.
- **TMR-ALG** (AH): AH 5322, AH 6231, AH 6235, AH 6236, AH 6240, AH 6292.
- **TMX-ALG** (AH): AH 6157, AH 6161.
- **AAE-ALG** (SF): SF 2101, SF 2133.
- **ALG-AAE** (SF): SF 2100, SF 2132.
- **ALG-AZR** (SF): SF 2320, SF 2322.
- **ALG-ORN** (SF): SF 2202, SF 2206, SF 2220, SF 2254.
- **AZR-ALG** (SF): SF 2321, SF 2323.
- **ORN-ALG** (SF): SF 2207, SF 2221, SF 2253, SF 2255.

## Not proved, waiting for 2026-22

Each leg below is in the sweep but has no Official source and fewer than three nonstop `Arrived` rows on any number read. Most are the middle or last sector of a multi-stop rotation, which trip.com folds into one through row, or a weekly number whose page showed only `Canceled`. Silence is not a negative (section 7).

- **Air Algérie** (54): ALG-BMW, ALG-ELG, ALG-IAM, ALG-INZ, ALG-MZW, ALG-VVZ, AZR-BMW, AZR-GHA, AZR-INZ, BMW-ALG, BMW-AZR, BMW-TMR, CBH-CZL, CZL-CBH, CZL-TGR, DJG-ELU, DJG-GHA, DJG-OGX, DJG-TMR, DJG-VVZ, ELG-TMR, ELU-ALG, ELU-TMR, ELU-VVZ, GHA-AZR, GHA-DJG, GHA-INZ, GHA-TMR, HME-INZ, IAM-ORN, INF-TMR, INZ-CZL, INZ-HME, INZ-TMR, MZW-ALG, OGX-ALG, OGX-CZL, OGX-IAM, OGX-ORN, OGX-TMR, OGX-VVZ, ORN-IAM, ORN-OGX, TGR-CZL, TIN-CBH, TMR-BMW, TMR-DJG, TMR-ELG, TMR-ELU, TMR-GHA, TMR-INF, TMR-INZ, TMR-OGX, TMR-VVZ.
- **Domestic Airlines** (42): AAE-ORN, ALG-DJG, ALG-ELG, ALG-ELU, ALG-INZ, ALG-QSF, ALG-TID, ALG-TMR, ALG-TMX, AZR-BMW, AZR-ELU, AZR-TID, AZR-TMR, AZR-VVZ, BMW-AZR, BMW-TMR, CZL-ELU, DJG-ALG, DJG-TMR, DJG-VVZ, ELG-INZ, ELU-ALG, ELU-AZR, ELU-CZL, ELU-QSF, INZ-ALG, INZ-TMR, ORN-AAE, ORN-QSF, ORN-TMX, QSF-ALG, QSF-ELU, QSF-ORN, TID-ALG, TID-AZR, TMR-ALG, TMR-AZR, TMR-BMW, TMR-DJG, TMR-INZ, TMX-ORN, VVZ-CZL.

## Side finds

- CZL-MLH AH 1170/1171, Tuesday and Thursday, on the same board: for #646.
- Foreign Airlines on the board (Flynas, Saudia, Transavia, Volotea, Turkish, ASL Airlines France): for #665 and #666.
