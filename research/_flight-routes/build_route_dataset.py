#!/usr/bin/env python3
"""Merge everything collected into one tiered route dataset.

The map was drawing 11 legs while the collection had evidence for 60 pairs. The
fix is not to wait for perfect evidence on all of them, it is to ship each claim
with its confidence attached, which is what every other GeoAlgeria dataset does
with `geo_precision`. So each route carries an `evidence` tier and the app renders
the tiers differently.

Two tiers, and the wording of each is deliberate:

  verified  Operator confirmed as OPERATING the leg, direction recorded, and the
            duration checked against the great circle. These are the legs a human
            walked through end to end.

  listed    A published table lists Air Algérie serving this pair. This claims
            SERVICE, not operation, and the distinction is not pedantry: a
            codeshare puts an AH flight number on another airline's aircraft, so
            "Air Algérie sells this" and "Air Algérie flies this" are different
            facts and only the first is supported here.

Nothing is invented. A `listed` route ships the citation Wikipedia's own table
carries, so a reader can check the claim at its real strength, and it upgrades to
`verified` the moment a schedule check confirms operation and direction.

Usage: python3 build_route_dataset.py
"""

import json
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "..")

# The date the network claim was last checked against schedules, NOT the date
# this script last ran. Routes churn seasonally, unlike every other GeoAlgeria
# dataset, so the package carries this as a validity stamp (`routes_as_of` in
# metadata.json) rather than reading as evergreen. Bump it only after a real
# collection/verification pass (see verification-YYYY-MM-DD.md).
#
# It stays 2026-10-09 through the first-flight pass of 2026-10-26, deliberately.
# That pass re-read ONE question, whether each of the six lines announced for the
# 25-29 Oct window has a dated report of its first flight, and moved the two legs
# that do. It did not re-check the network against the winter schedule, and that
# schedule turns over on 25 Oct: Berlin's slot moves to Sunday, the Douala and
# Libreville returns take their NW26 numbers, Doha is announced daily and the
# Nigeria services restructure through Lagos. Stamping 2026-10-26 here would claim
# all of that was checked. The pass that does it bumps the date.
#
# It stays 2026-10-09 through the re-checks of 2026-10-28 and 2026-10-30 for the
# same reason, and that is a correction to the plan the 28 Oct note wrote down: it
# said the date would move on 30 October together with the Douala and Libreville
# NW26 numbers. The 30 Oct pass answered first-flight questions only, the three
# returns in section 1 of verification-2026-10-30.md, so the winter schedule is
# still unread and the stamp still describes what was actually checked.
AS_OF = "2026-10-09"

# Air Algerie's own statement of 24 Oct 2026 (Algiers), announcing five new
# international lines at the departure of Algiers: Conakry on 25 Oct,
# Brazzaville, Lagos and Shanghai on 26 Oct, Tripoli on 28 Oct. It calls four of
# them African and says Shanghai becomes the third Chinese city after Beijing
# and Guangzhou.
#
# The carrier publishes no press or newsroom section: airalgerie.dz is a
# WordPress site whose `post-sitemap.xml` stops at Apr 2026, its
# news-and-promotions page carries Miles offers only, and its social accounts
# answer an automated fetch with a login wall. So the cited URL is the fullest
# readable rendering of the statement rather than the carrier's own page, and
# the state news agency corroborates that it is a statement of that date: "Le
# Groupe Air Algerie a annonce, samedi dans un communique, le lancement, des
# dimanche, de 5 nouvelles lignes internationales" (aps.dz, 24 Oct 2026 16:45,
# /fr/economie/commerce-et-service/mvmkm2ni-air-algerie-lance-5-nouvelles-lignes-internationales-vers-l-afrique-et-l-asie).
# That wire runs one sentence and names no route, which is why it is not the
# cited URL.
#
# What the statement does NOT carry: no flight number, no day name and no
# airport for Tripoli. So it never replaces the report a row's `flight` or `days`
# rests on: it is an EXTRA url in that row's `sources` list, the best evidence
# for the route and its launch dates, while `source` stays the report that covers
# the fields the row ships (ADR 0002). AS_OF is unchanged for the same reason: this
# is a provenance addition on the announcements, not a re-check of the schedule.
AH_STATEMENT_2026_10_24 = (
    "https://www.algerie360.com/air-algerie-nouvelles-destinations-conakry-shanghai-tripoli/"
)

# The first-flight pass of 2026-10-26 (verification-2026-10-26.md). Six lines were
# announced for the 25-29 Oct window and only two have a dated report that the
# aircraft flew, so only two legs leave plannedRoutes() here. Silence on the rest
# is not a negative: each keeps its planned row and a re-check date.
#
#   CKY_LANDED_2026_10_26  Africaguinee, 26 Oct 2026: "L'aeronef assurant ce vol
#                          inaugural a touche le tarmac de l'Aeroport international
#                          Ahmed Sekou Toure de Conakry dans la nuit du dimanche 25
#                          au lundi 26 octobre 2026", with the three weekly
#                          frequency. It names the arrival end of the leg, which is
#                          what makes it this direction's evidence.
#   CKY_LANDED_GUINEE114   The same landing in a second Guinean outlet, 26 Oct
#                          2026: "un vol d'Air Algerie a atterri sur le tarmac de
#                          l'aeroport Ahmed Sekou Toure de Conakry ce dimanche 25
#                          octobre 2026".
#   PVG_FLEW_2026_10_26    Observalgerie, 26 Oct 2026 15:52, after the 13:00
#                          departure slot: "Air Algerie a inaugure, ce lundi 26
#                          octobre 2026, une nouvelle liaison aerienne directe
#                          entre Alger et Shanghai [...] Le premier vol a ete lance
#                          depuis l'aeroport international Houari-Boumediene
#                          d'Alger". It carries AH3082/AH3083 and mon/wed/sat too,
#                          so it covers every field the row ships.
#   PVG_APS_2026_10_26     APS, Algeria's own press agency, 26 Oct 2026 12:00: "Le
#                          groupe Air Algerie a inaugure, lundi, au depart de
#                          l'Aeroport international d'Alger Houari-Boumediene, une
#                          nouvelle liaison aerienne vers Shanghai". Official tier
#                          on the inauguration and nothing more: no flight number,
#                          no day name, no return leg, so it is an extra entry.
CKY_LANDED_2026_10_26 = (
    "https://www.africaguinee.com/transport-aerien-air-algerie-signe-son-grand-retour-en-guinee-apres-45-ans-dabsence/"
)
CKY_LANDED_GUINEE114 = (
    "https://www.guinee114.com/2026/10/26/45-ans-apres-un-avion-dair-algerie-atterrit-en-guinee-reouverture-de-la-ligne-alger-conakry-fruit-dune-victoire-diplomatique/"
)
PVG_FLEW_2026_10_26 = (
    "https://observalgerie.com/2026/10/26/voyage/air-algerie-inaugure-une-nouvelle-liaison-long-courrier"
)
PVG_APS_2026_10_26 = (
    "https://www.aps.dz/fr/economie/commerce-et-service/mvp5bhj8-air-algerie-ouvre-une-nouvelle-liaison-vers-shanghai"
)

# The re-check of 2026-10-28 (verification-2026-10-28.md). Of the sixteen legs the
# 26 Oct pass left planned, one has a dated report that the aircraft flew.
#
#   MJI_FLEW_2026_10_28    Visa-algerie, 28 Oct 2026 08:45 UTC: "Le vol AH 4006 a
#                          decolle de l'aeroport d'Alger a 9 h ce mercredi et devait
#                          atterrir a l'aeroport international de Mitiga vers midi",
#                          and "La ligne sera assuree a raison de deux vols par
#                          semaine". Operator, direction, flight number and both
#                          ends' times, so it is the `source` of a `verified` row.
#   MJI_LANDED_SPUTNIK     Sputnik Arabic, 28 Oct 2026 14:53 GMT, the arrival end:
#                          Mitiga "received today, Wednesday, the first Air Algerie
#                          flights to Tripoli", two weekly "on Wednesdays and
#                          Fridays". It is what `days` rests on.
#   SVO_POSTPONED_2026_10_26  Ratanews, 26 Oct 2026 10:34 UTC, quoting the Russian
#                          ambassador to Algeria's interview with RIA: "We hope to
#                          resume direct flights between Algeria and Russia at the
#                          beginning of next year." An extra entry on the planned
#                          Moscow rows, never their `source`: it moves no field.
MJI_FLEW_2026_10_28 = (
    "https://www.visa-algerie.com/air-algerie-de-retour-en-libye-dans-un-contexte-favorable/"
)
MJI_LANDED_SPUTNIK = (
    "https://sarabic.ae/20261028/%D8%A7%D9%84%D8%AE%D8%B7%D9%88%D8%B7-%D8%A7%D9%84%D8%AC%D9%88%D9%8A%D8%A9-%D8%A7%D9%84%D8%AC%D8%B2%D8%A7%D8%A6%D8%B1%D9%8A%D8%A9-%D8%AA%D8%B3%D8%AA%D8%A3%D9%86%D9%81-%D8%B1%D8%AD%D9%84%D8%A7%D8%AA%D9%87%D8%A7-%D8%A7%D9%84%D9%85%D8%A8%D8%A7%D8%B4%D8%B1%D8%A9-%D8%A5%D9%84%D9%89-%D9%84%D9%8A%D8%A8%D9%8A%D8%A7-%D8%A8%D8%B9%D8%AF-%D8%A7%D9%86%D9%82%D8%B7%D8%A7%D8%B9-%D9%84%D9%80-12%D8%B9%D8%A7%D9%85%D8%A7-1118210958.html"
)
SVO_POSTPONED_2026_10_26 = (
    "https://ratanews.ru/turindustriya/reisy-iz-rossii-v-alzir-mogut-vozobnovitsia-v-nacale-2027-goda"
)

# The return pass of 2026-10-30 (verification-2026-10-30.md), and the one thing
# that made it possible: by the Owner's decision of 2026-10-30 a flight tracker's
# own flight HISTORY, a dated leg marked "Landed", is accepted as first-flight
# evidence. Collection-rules section 36 records the rule and its limits; the short
# version is that the history is a dated report that the leg flew, where a
# schedule, a route map or booking inventory is not, and that trackers stay
# non-citable for everything else unless the leg is observed flown.
#
# The free history window is SEVEN DAYS, so the link stops showing what was read
# off it. Every observation below is therefore written out in the verification
# note with its date, its landing time and the aircraft's registration, which is
# what keeps the citation readable after the page has rolled over.
#
#   PVG_ALG_FR24   AH 3083's history, read 30 Oct 2026: PVG 06:32 -> ALG 13:28 on
#                  Tue 27 Oct (A330-900 7T-VJF) and PVG 06:22 -> ALG 13:26 on Thu
#                  29 Oct (7T-VJE), both Landed, with 1, 3 and 5 Nov scheduled.
#                  Two operations on two of the three days the row already
#                  carried, so tue/thu/sun is unchanged.
#   CKY_ALG_FR24   AH 5359's history, read 30 Oct 2026: three Landed legs out of
#                  Conakry, Mon 26 Oct 01:11 -> 06:54 (737 MAX 8 7T-VLR), Wed
#                  28 Oct 00:58 -> 06:22 (737-600 7T-VJU) and Fri 30 Oct 01:19 ->
#                  06:41 (737-700 7T-VKS), with 2, 4, 6 and 9 Nov scheduled. The
#                  Conakry departure day was the one fact nothing published gave,
#                  and three observed nights give it: mon/wed/fri.
#   MJI_ALG_FR24   AH 4007's history, read 30 Oct 2026: MJI 14:21 -> ALG 15:06 on
#                  Wed 28 Oct (737 7T-VKT), Landed, with 30 Oct, 4 and 6 Nov
#                  scheduled. It is also the first source to give this direction a
#                  flight number.
PVG_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah3083"
CKY_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah5359"
MJI_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah4007"

# The second half of the same 2026-10-30 pass, six more legs read off the same kind
# of page under the same section 36 rule.
#
#   ALG_BZV_FR24  AH 5390's history: ALG 19:49 -> BZV 01:45 next day on Mon 26 Oct
#                 and 19:18 -> 01:19 on Wed 28 Oct, both Landed, both 737-800
#                 7T-VKJ, with 31 Oct and 2, 4, 7, 9 Nov scheduled. mon/wed/sat
#                 confirmed on two of its three days.
#   BZV_ALG_FR24  AH 5391's history: BZV 03:45 -> ALG 09:31 on Tue 27 Oct and
#                 02:16 -> 08:08 on Thu 29 Oct, Landed, 7T-VKJ, with 1, 3, 5 and
#                 8 Nov scheduled. The 25 Oct row reads CANCELED, which is the one
#                 shape on these pages that is neither an operation nor a schedule,
#                 and it is recorded rather than read as a negative (section 7).
#                 `days` was null here and the observations give tue/thu/sun.
#   NGA_FR24      AH 5354's history, the number BOTH Nigeria rotations fly, so one
#                 page carries all four sectors: ABV 01:21 -> LOS 02:11 on Tue
#                 27 Oct and LOS 03:04 -> ALG 07:24 the same Tuesday, both 7T-VKS;
#                 ALG 19:56 -> LOS 23:59 on Thu 29 Oct and LOS 01:13 -> ABV 02:02
#                 on Fri 30 Oct, both 7T-VKT. All Landed. A duplicate 29 Oct row
#                 reading Unknown is ignored: no status, no times, no airframe.
#                 It also covers ALG-ABV on Mon 26 Oct and ABV-ALG on Fri 30 Oct,
#                 which agree with the mon and fri those two operating rows already
#                 ship, so neither is touched.
ALG_BZV_FR24 = "https://www.flightradar24.com/data/flights/ah5390"
BZV_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah5391"
NGA_FR24 = "https://www.flightradar24.com/data/flights/ah5354"

# The 2026-11-21 pass (verification-2026-11-21.md), the same section 36 rule: the
# Owner read each flight's own Flightradar24 history and reported the Landed dates
# below. Dates are local departure dates; 21 Nov 2026 is a Saturday. The second
# read of the same day added landing times and registrations to the note, and the
# five legs at the end of this list.
#
#   ALG_NDJ_FR24  AH 5370: Landed Sat 14 and Wed 18 Nov. wed/sat.
#   NDJ_ALG_FR24  AH 5371: Landed Sun 15 and Thu 19 Nov, Sun 22 and Thu 26 Nov
#                 scheduled. thu/sun.
#   AAE_JED_FR24  AH 486: Landed Mon 16 and Wed 18 Nov, Mon 23 and Wed 25 Nov
#                 scheduled. mon/wed. The same number's ALG to JED sector of Sat
#                 21 Nov was only Scheduled when read, so `alg-jed` waited. The
#                 2026-11-28 read (verification-2026-11-28.md) shows it Landed:
#                 7T-VKJ, off 21:20 Sat 21 Nov, Landed 04:07. One rotation and no
#                 pattern, so `alg-jed` ships `unclear` with null days (section 39).
#   ALG_BOD_FR24  AH 1190: Landed Sat 14 and Sun 15 Nov (Sun 15 on LZ-FSA, a
#                 wet-leased A320 flying the AH number), Sun 22 and Sat 28 Nov
#                 scheduled. sat/sun.
#   ALG_SXB_FR24  AH 1452: Landed Sat 14, Tue 17 and Sat 21 Nov, Tue 24 and Sat
#                 28 Nov scheduled. tue/sat, replacing the mon/thu the airport's
#                 announcement gave: that was the launch schedule.
#   SXB_ALG_FR24  AH 1453: Landed Sat 14 Nov, flew Tue 17 and Sat 21 Nov, Tue 24
#                 and Sat 28 Nov scheduled. tue/sat.
#   CZL_IST_FR24  AH 3022: Landed Sat 14, Mon 16, Tue 17, Thu 19 and Fri 20 Nov,
#                 21 to 28 Nov scheduled on the same weekdays. mon/tue/thu/fri/sat.
#   CFK_MRS_FR24  AH 1136: Landed Sat 14 and Wed 18 Nov, 21, 25 and 28 Nov
#                 scheduled. wed/sat.
#   QSF_PARIS_FR24  AH 1108, one number into BOTH Paris airports, which the
#                 page's own "About" box states for the last seven days (QSF to ORY
#                 and QSF to CDG). Orly: Landed Sat 14, Sun 15 and Tue 17 Nov, with
#                 22, 24 and 28 Nov scheduled into Orly, so sat/sun/tue. CDG: Landed
#                 Mon 16 Nov, with Mon 23 Nov scheduled into CDG, so mon.
#   ORN_CDG_FR24  AH 1084: Landed every day Sat 14 to Thu 19 Nov, no flight on
#                 Fri 20 Nov; 21 to 26 and 28 Nov scheduled, none on Fri 27 Nov. Every
#                 day but Friday.
#   ORN_LIL_FR24  AH 1078: Landed Sat 14, Mon 16 and Wed 18 Nov; 21, 23, 25
#                 and 28 Nov scheduled. mon/wed/sat.
#   CZL_NCE_FR24  AH 1198: Landed Sat 14, Mon 16 and Thu 19 Nov; 21, 23, 26
#                 and 28 Nov scheduled. mon/thu/sat.
#   ALG_ORY_FR24  AH 1008: Landed every day Sat 14 to Fri 20 Nov, 22 to 28 Nov
#                 scheduled. Every day.
#   ALG_LIL_FR24  AH 1074: Landed Sat 14, Mon 16, Tue 17 and Wed 18 Nov (16 and
#                 17 on TS-INK, a wet-leased A320 flying the AH number), Sat 21
#                 live; 23, 24, 25 and 28 Nov scheduled. mon/tue/wed/sat.
#   LIL_ALG_FR24  AH 1075: Landed on the same four days. mon/tue/wed/sat.
#   ALG_GVA_FR24  AH 2046: Landed Sat 14, Mon 16, Thu 19, Fri 20 and Sat 21 Nov;
#                 23, 26, 27 and 28 Nov scheduled. mon/thu/fri/sat.
#   GVA_ALG_FR24  AH 2047: Landed Sat 14, Mon 16 and Thu 19 Nov; Fri 20 departed
#                 with no Landed status, so it is not counted; 23, 26, 27 and 28
#                 Nov scheduled on the outbound's days. mon/thu/fri/sat.
ALG_NDJ_FR24 = "https://www.flightradar24.com/data/flights/ah5370"
NDJ_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah5371"
AAE_JED_FR24 = "https://www.flightradar24.com/data/flights/ah486"
ALG_BOD_FR24 = "https://www.flightradar24.com/data/flights/ah1190"
ALG_SXB_FR24 = "https://www.flightradar24.com/data/flights/ah1452"
SXB_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah1453"
CZL_IST_FR24 = "https://www.flightradar24.com/data/flights/ah3022"
CFK_MRS_FR24 = "https://www.flightradar24.com/data/flights/ah1136"
QSF_PARIS_FR24 = "https://www.flightradar24.com/data/flights/ah1108"
ORN_CDG_FR24 = "https://www.flightradar24.com/data/flights/ah1084"
ORN_LIL_FR24 = "https://www.flightradar24.com/data/flights/ah1078"
CZL_NCE_FR24 = "https://www.flightradar24.com/data/flights/ah1198"
ALG_ORY_FR24 = "https://www.flightradar24.com/data/flights/ah1008"
ALG_LIL_FR24 = "https://www.flightradar24.com/data/flights/ah1074"
LIL_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah1075"
ALG_GVA_FR24 = "https://www.flightradar24.com/data/flights/ah2046"
GVA_ALG_FR24 = "https://www.flightradar24.com/data/flights/ah2047"
SXB_ANNOUNCEMENT = "https://www.strasbourg.aeroport.fr/passagers/nouveau-alger-avec-air-algerie-2/"

# The reports the two flipped legs arrived on. A promotion moves the `source` to
# the report of the operation, and these stay in the list behind it rather than
# being dropped, because they are what `flight` and `days` rest on (ADR 0002).
AH_PROGRAMME_2026_09_26 = (
    "https://www.algerie360.com/air-algerie-nouvelles-lignes-afrique-conakry-brazzaville-lagos/"
)
AH_SALES_2026_08_21 = (
    "https://www.visa-algerie.com/air-algerie-les-ventes-sont-ouvertes-pour-quatre-nouvelles-lignes-internationales/"
)
AH_CHINA_2026_08_15 = (
    "https://www.visa-algerie.com/air-algerie-ouvre-une-nouvelle-ligne-vers-la-chine-dates-horaires-et-prix/"
)

# Legs walked end to end: operator confirmed as operating, direction recorded,
# duration checked. Flight numbers are the operating carrier's own, and none of
# these came back with a codeshare object.
VERIFIED = [
    {"from": "CZL", "to": "TLS", "flight": "AH 1052", "status": "active", "days": ["tue"],
     "source": "https://www.toulouse.aeroport.fr/vols-et-destinations/constantine"},
    {"from": "TLS", "to": "CZL", "flight": "AH 1053", "status": "active", "days": ["tue"],
     "source": "https://www.toulouse.aeroport.fr/vols-et-destinations/constantine"},
    {"from": "TLM", "to": "LYS", "flight": "AH 1098", "status": "active", "days": ["wed"],
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    # The return of the leg above, from the same page: Lyon airport's own Air
    # Algerie page lists Tlemcen among the cities AH serves FROM Lyon (2h10
    # flight time), which is the departure direction. Flight number and times
    # from the 2026-07-29 schedule check (AH1099, 17:30->18:40, a 2h10 block
    # across the one-hour timezone step, matching the page's stated duration
    # exactly). No day-of-week is published on the page, so days stays null.
    {"from": "LYS", "to": "TLM", "flight": "AH 1099", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "ORN", "to": "ETZ", "status": "seasonal",
     "source": "https://www.lorraineaeroport.com/vols-destinations/oran/"},
    {"from": "ETZ", "to": "ORN", "flight": "AH 1185", "status": "seasonal",
     "source": "https://www.lorraineaeroport.com/vols-destinations/oran/"},
    # Lyon, the five cities the 2026-12-18 board pass (#662) walked end to end.
    # The airport's own flight board (its public flights JSON, read for 10 to 24
    # Dec 2026) names "Air Algerie" (ICAO DAH) as operator, the AH number as the
    # main flight number, not a codeshare, and no intermediate stop. Algeria to
    # Lyon durations are observed takeoff to landing; Lyon to Algeria durations
    # are the airport's own destination pages. All ratios 0.78 to 1.06. Days stay
    # null: the board covered a holiday fortnight. Receipts in
    # verification-2026-12-18-boards.md.
    {"from": "AAE", "to": "LYS", "flight": "AH 1156", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "LYS", "to": "AAE", "flight": "AH 1157", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "QSF", "to": "LYS", "flight": "AH 1154", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "LYS", "to": "QSF", "flight": "AH 1155", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "BJA", "to": "LYS", "flight": "AH 1138", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "LYS", "to": "BJA", "flight": "AH 1139", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "BLJ", "to": "LYS", "flight": "AH 1038", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "LYS", "to": "BLJ", "flight": "AH 1039", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "BSK", "to": "LYS", "flight": "AH 1258", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "LYS", "to": "BSK", "flight": "AH 1259", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    # The same board shows the three Lyon arrivals whose return was already
    # verified: AH 1032 and AH 1036 from Algiers (88 to 104 min), AH 1460 from
    # Constantine (92 to 100 min, one 156 min outlier) and AH 1080 from Oran
    # (104 to 119 min). The first Algiers number is the row's.
    {"from": "ALG", "to": "LYS", "flight": "AH 1032", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "CZL", "to": "LYS", "flight": "AH 1460", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    {"from": "ORN", "to": "LYS", "flight": "AH 1080", "status": "active",
     "source": "https://www.lyonaeroports.com/en/flight-and-destinations/airlines-tour-operators/air-algerie"},
    # Metz-Nancy-Lorraine (#662). The airport's own Alger page: "Vol régulier Air
    # Algérie", 2h05, departures Monday, Tuesday, Wednesday and Friday for the
    # 13 Sep 2026 to 27 Mar 2027 season. Its live board on 18 Dec 2026 showed
    # AH 1216 in from Alger (landed 15:15) and AH 1217 out to Alger (16:05), both
    # B738. ALG-ETZ days stay null: the page publishes departure days only.
    {"from": "ALG", "to": "ETZ", "flight": "AH 1216", "status": "active",
     "source": "https://www.lorraineaeroport.com/vols-destinations/alger/"},
    {"from": "ETZ", "to": "ALG", "flight": "AH 1217", "status": "active",
     "days": ["mon", "tue", "wed", "fri"],
     "source": "https://www.lorraineaeroport.com/vols-destinations/alger/"},
    # The Constantine page: Air Algérie, 2h15, departure on Wednesday. Flight
    # number unpublished, as on ORN-ETZ above. CZL-ETZ stays `listed` below.
    {"from": "ETZ", "to": "CZL", "status": "active", "days": ["wed"],
     "source": "https://www.lorraineaeroport.com/vols-destinations/constantine/"},
    # Constantine and Basel-Mulhouse (#646), under MLH, the code Air Algérie
    # files (collection rules, section 2). Both airports' own boards, read 19 Dec
    # 2026 (verification-2026-12-19-czl-mlh.md). Constantine's weekly board:
    # AH 1170 leaves at 08:00, AH 1171 lands at 13:30, Air Algérie. EuroAirport's
    # board: AH 1170 lands from Constantine at 10:05 to 10:15 on 19, 22 and 24
    # Dec (26 Dec "sous réserve") and AH 1171 leaves for Constantine at 11:10 on
    # 19, 22, 24 and 26 Dec, one city each, no stop.
    # Blocks 2h05 to 2h15 out (ratio 1.00 to 1.08) and 2h20 back (1.12).
    {"from": "CZL", "to": "MLH", "flight": "AH 1170", "status": "active",
     "days": ["tue", "thu", "sat"],
     "source": "https://www.euroairport.com/vols-a-l-arrivee",
     "extra_sources": ["https://www.egsa-constantine.dz/programme_vols.php?jour=5&type_vol=Tous&lang=fr"]},
    {"from": "MLH", "to": "CZL", "flight": "AH 1171", "status": "active",
     "days": ["tue", "thu", "sat"],
     "source": "https://www.euroairport.com/vols-au-depart",
     "extra_sources": ["https://www.egsa-constantine.dz/programme_vols.php?jour=3&type_vol=Tous&lang=fr"]},
    # Montpellier (#662). The airport's own board, read for 18 to 31 Dec 2026,
    # shows AH 1070 in from Algiers, AH 1071 out to Algiers, AH 1072 in from Oran
    # and AH 1073 out to Oran; its Algiers and Oran pages give 1h30 each (ratios
    # 1.03 and 0.88). The carrier page below names Air Algérie on both cities.
    {"from": "ALG", "to": "MPL", "flight": "AH 1070", "status": "active",
     "source": "https://www.montpellier.aeroport.fr/en/passengers/flight-destinations/airlines"},
    {"from": "MPL", "to": "ALG", "flight": "AH 1071", "status": "active",
     "source": "https://www.montpellier.aeroport.fr/en/passengers/flight-destinations/airlines"},
    {"from": "ORN", "to": "MPL", "flight": "AH 1072", "status": "active",
     "source": "https://www.montpellier.aeroport.fr/en/passengers/flight-destinations/airlines"},
    {"from": "MPL", "to": "ORN", "flight": "AH 1073", "status": "active",
     "source": "https://www.montpellier.aeroport.fr/en/passengers/flight-destinations/airlines"},
    # Rotterdam (#662). The airport's own flight data names Air Algerie (DAH):
    # AH 2084 in from Algiers on block 10:07 UTC on 15 Dec 2026, AH 2085 out to
    # Algiers off block 11:07 UTC the same day, and both scheduled every Tuesday
    # and Saturday to 16 Jan 2027. The NW25 filing gives a 2h45 block both ways
    # (ratio 1.05) and day codes 2 and 6, so its Tuesday was right all along.
    {"from": "ALG", "to": "RTM", "flight": "AH 2084", "status": "active",
     "days": ["tue", "sat"],
     "source": "https://www.rotterdamthehagueairport.nl/en/airlines/air-algerie/",
     "extra_sources": ["https://www.aeroroutes.com/eng/250901-ahnw25rtm"]},
    {"from": "RTM", "to": "ALG", "flight": "AH 2085", "status": "active",
     "days": ["tue", "sat"],
     "source": "https://www.rotterdamthehagueairport.nl/en/airlines/air-algerie/",
     "extra_sources": ["https://www.aeroroutes.com/eng/250901-ahnw25rtm"]},
    {"from": "ALG", "to": "CDG", "flight": "AH 1002", "status": "active",
     "source": "https://www.parisaeroport.fr/"},
    {"from": "CDG", "to": "ALG", "flight": "AH 1013", "status": "active",
     "source": "https://www.parisaeroport.fr/"},
    {"from": "ALG", "to": "MRS", "flight": "AH 1020", "status": "active",
     "source": "https://www.marseille.aeroport.fr/"},
    # Batna's Paris service is at ORLY, not CDG. The record shipped as BLJ-CDG on
    # an aeroroutes homepage citation that names no airport, and the dispute stood
    # open since 2026-07-29. Three independent flight-tracking aggregators now
    # converge on ORY for both AH1120 and AH1121, with nothing current naming CDG,
    # which is the Reported tier of section 9: cross-checked secondary sources, so
    # it ships with the most specific page as the citation. Each direction cites
    # its own page, because direction is established per leg. Durations (2h24 out,
    # 2h15 back, against a 1,478 km great circle) clear the 1.35x technical-stop
    # check comfortably.
    {"from": "BLJ", "to": "ORY", "flight": "AH 1120", "status": "active",
     "source": "https://www.flightsfrom.com/BLJ-ORY"},
    {"from": "ORY", "to": "BLJ", "flight": "AH 1121", "status": "active",
     "source": "https://www.flightsfrom.com/ORY-BLJ"},
    {"from": "TLM", "to": "MRS", "flight": "AH 1092", "status": "active",
     "source": "https://www.marseille.aeroport.fr/vols-et-destinations/destinations/toutes-les-destinations/afrique/algerie/tlemcen"},
    # Budapest, re-dated. The Saturday and Wednesday the rows carried came from the
    # NW25 filing of 28 Jul 2025, and a newer filing of 2 Jan 2026 supersedes it:
    # the resumption slipped from Oct 2025 to Apr 2026 and the triangle now runs a
    # MONDAY ALG-VIE-BUD-ALG rotation and a THURSDAY ALG-BUD-VIE-ALG rotation, both
    # on AH2028/AH2029, effective 1 and 4 Apr 2026.
    #
    # So the nonstop ALG-BUD leg is the Thursday rotation's Algiers departure, and
    # `days` records that. BUD-ALG is the Monday rotation's leg home, and section
    # 33's rule applies: the filing dates the rotation from Algiers, nothing
    # published says which day the aircraft leaves Budapest, so `days` goes null
    # rather than inheriting the Monday. The flight number is unchanged because the
    # filing names AH2028 and AH2029 for the rotations without splitting them by
    # leg, and guessing which number comes home is exactly the inference this file
    # does not make.
    {"from": "ALG", "to": "BUD", "flight": "AH 2028", "status": "active", "days": ["thu"],
     "source": "https://www.aeroroutes.com/eng/260102-ahapr26bud"},
    {"from": "BUD", "to": "ALG", "flight": "AH 2028", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260102-ahapr26bud"},
    # Hurghada is a summer charter. The bare observalgerie.com homepage named no
    # route; the July test (#663) cites the report of the first 2026 charter, with
    # the 2025 summer charter filing behind it.
    {"from": "ALG", "to": "HRG", "status": "seasonal",
     "source": "https://observalgerie.com/2026/07/26/voyage/air-algerie-le-1er-vol-charter-alger-hurghada-effectue/",
     "extra_sources": ["https://www.aeroroutes.com/eng/250722-ah3q25eg"]},
    {"from": "ORN", "to": "IST", "flight": "AH 3024", "status": "active",
     "source": "https://www.aeroroutes.com/"},
    # The African long-haul block, AH 53xx, on Air Algérie's own metal: neither
    # returned a codeshare object.
    {"from": "ALG", "to": "JNB", "flight": "AH 5360", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Douala outbound. `AH 5350` is the number this leg flies ON this AS_OF: it is
    # the shared number of the ALG-DLA-LBV-ALG / ALG-LBV-DLA-ALG triangle, which
    # the 9 Jun 2026 filing states for both rotations from 16 and 19 Jun 2026. The
    # citation moves to that filing, because the airline's own destination list,
    # the previous source, carries no flight number for this leg at all and so
    # never covered the field the row ships.
    #
    # The NW26 programme splits the triangle into point-to-point numbers from
    # 25 Oct 2026. Those are NOT written in: the dataset is a snapshot as of
    # AS_OF, and a number that takes effect sixteen days from now is a future
    # change, exactly as Doha's 25 Oct step-up to daily was on 2026-10-02. They go
    # in with the 25-29 Oct flip pass; see verification-2026-10-09.md section 6.
    {"from": "ALG", "to": "DLA", "flight": "AH 5350", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260609-ahjun26lbv"},
    # Missed entirely by the Wikipedia sweep: the Algiers article lists Tunis
    # under Nouvelair and Tunisair but NOT Air Algérie, even though AH 4001,
    # 4002 and 4003 fly it in both directions with no codeshare. Proof that the
    # `listed` tier is a floor and not a ceiling.
    {"from": "ALG", "to": "TUN", "flight": "AH 4002", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "TUN", "to": "ALG", "flight": "AH 4001", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Missed the same way as Tunis: the Algiers article lists Cairo under
    # EgyptAir only. AH 4039 flies CAI-ALG with no codeshare, and the outbound
    # was seen on a booking screen the same day.
    {"from": "ALG", "to": "CAI", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "CAI", "to": "ALG", "flight": "AH 4039", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Spain and the UK, seen operating on booking screens in both directions on
    # 14 Aug, every leg duration-checked between 0.94 and 1.16. Vueling flies the
    # Spanish pairs too and BA Euroflyer flies Gatwick, none of which changes
    # what Air Algérie itself operates.
    {"from": "ORN", "to": "ALC", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "ALC", "to": "ORN", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "ALG", "to": "ALC", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "ALC", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "ALG", "to": "BCN", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "BCN", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "STN", "to": "ALG", "status": "active",
     "source": "https://www.aps.dz/en/economy/trade-services/mm0cvuxi-air-algerie-expands-its-uk-presence-with-heathrow-stansted-routes"},
    {"from": "LHR", "to": "ALG", "status": "active",
     "source": "https://www.aps.dz/en/economy/trade-services/mm0cvuxi-air-algerie-expands-its-uk-presence-with-heathrow-stansted-routes"},
    # Guangzhou: the longest leg in the network at 10,106 km, 12h50 nonstop.
    {"from": "ALG", "to": "CAN", "status": "active",
     "source": "https://www.air-journal.fr/2025-08-29-air-algerie-etend-son-reseau-a-linternational-desservant-addis-abeba-et-guangzhou-5265040.html"},
    # Frankfurt inbound. Only this direction is verified: the outbound was probed
    # over six consecutive days and returned nothing, so it stays `listed` until
    # something actually shows it. Direction is established per leg, never
    # inferred from the opposite one.
    {"from": "FRA", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Montreal inbound, twice daily at 7h50. The only transatlantic leg in the
    # network, and another route an empty probe said nothing about: ALG-YUL came
    # back with zero offers earlier the same day.
    {"from": "YUL", "to": "ALG", "status": "active",
     "source": "https://www.visa-algerie.com/air-algerie-se-renforce-a-montreal-pour-compenser-labsence-dair-canada/"},
    # France inbound, the largest single market. Every Air Algérie leg on a
    # France-to-Algeria country probe, 14 Aug, all duration-checked between 0.97
    # and 1.15 with nothing flagged. Note Paris resolves to BOTH airports here,
    # which is exactly why the scope insists on airport-level arcs: CDG and ORY
    # each fly to Algiers, Oran and Constantine, and they are different routes.
    #
    # Only INBOUND is verified. The same probe in the opposite direction returned
    # 26 flights with no Air Algérie leg at all, which per section 23 says
    # nothing either way, so the outbound legs stay as they were.
    {"from": "MRS", "to": "CZL", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "NCE", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "TLS", "to": "ORN", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "MRS", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "BOD", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "MRS", "to": "ORN", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "LYS", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "LYS", "to": "CZL", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "LYS", "to": "ORN", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "ORY", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "CDG", "to": "CZL", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "NTE", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "ORY", "to": "ORN", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "CDG", "to": "ORN", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Istanbul, on Air Algérie's own metal: four flights each way daily at
    # 3h30/3h35, against Turkish's own 3h45/3h50 on the same pair, plus IST-CZL
    # at 3h00. Previously excluded here by misreading codeshare.host_iata.
    {"from": "ALG", "to": "IST", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "IST", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "IST", "to": "CZL", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Brussels, both directions, and Air Algérie is the ONLY carrier on either.
    # This closes the oldest open question on the track: it was ORN-BRU that
    # could not be settled because brusselsairport.be blocks tooling, and the
    # aggregators claimed TUI Fly had taken the route over.
    {"from": "ALG", "to": "BRU", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "BRU", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Nouakchott, both ways, Air Algérie the only carrier on either. The
    # asymmetry is real rather than an error: 4h15 south against 3h35 north over
    # the same 2,774 km, which is what a headwind down the Atlantic coast does.
    {"from": "ALG", "to": "NKC", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    {"from": "NKC", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Vienna, and it independently corroborates the Budapest triangle. The
    # schedule filing has the Wednesday rotation flying ALG-VIE-BUD-ALG, so a
    # nonstop ALG-VIE leg has to exist, and here it is at 2h45, ratio 1.06.
    # The triangle was reconstructed from a trade filing months ago; this is the
    # first time the Vienna leg has been seen directly.
    {"from": "ALG", "to": "VIE", "status": "active",
     "source": "https://www.aeroroutes.com/eng/250728-ahnw25bud"},
    # Ouagadougou, promoted from listed. Air Algérie the only carrier, 4h30,
    # ratio 1.14.
    {"from": "ALG", "to": "OUA", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Johannesburg northbound, completing the pair. The outbound was verified
    # earlier at 9h20 and the return runs 9h15, ratios 0.95 and 0.94: the
    # longest route in the network in both directions.
    {"from": "JNB", "to": "ALG", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Kuala Lumpur, promoted from listed. At 10,580 km it is the longest arc in
    # the network, flown in 12h35 for an implied 841 kph, which is ordinary
    # long-haul cruise. Ratio 0.92: see the note below on why long-haul legs
    # always score under 1 against this heuristic.
    {"from": "ALG", "to": "KUL", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Dakar, and it lands on DSS exactly as the endpoint table pinned it. Blaise
    # Diagne replaced Leopold Sedar Senghor (DKR) in 2017, and pinning the
    # familiar code would have put this arc on a closed field.
    {"from": "ALG", "to": "DSS", "status": "active",
     "source": "https://www.airalgerie.dz/decouvrir/nos-destinations/"},
    # Abuja has operated since 2025. The NW26 booking inventory confirms the
    # outbound direction, Air Algerie metal and the Monday AH5354 leg before it
    # continues to Lagos. Corroborated 2026-10-02 against algerie360's own launch
    # report of 7 Apr 2025, which dates the inaugural Nigeria flight to 6 Apr 2025
    # and carries both directions' schedule; the agenceecofin citation stands
    # because it is the piece that named the launch, and it answers an automated
    # fetch with HTTP 403 rather than having gone away.
    {"from": "ALG", "to": "ABV", "flight": "AH 5354", "status": "active",
     "days": ["mon"],
     "source": "https://www.agenceecofin.com/actualites-services/0704-127328-air-algerie-a-lance-sa-ligne-alger-abuja"},
    # The Abuja return, promoted out of plannedRoutes() on 2026-10-02. It shipped
    # as planned on the NW26 sale inventory, which reads as "announced, not yet
    # operating", and that was wrong: algerie360's launch report of 7 Apr 2025
    # states the route's own return schedule, "des vols retour d'Abuja vers Alger
    # chaque vendredi a 3h30", so the leg has been flying since April 2025. The NW26
    # programme restructures it through Lagos from 29 Oct 2026, which changes the
    # routing and not whether the leg operates. `days` keeps the Friday both the
    # 2025 schedule and the NW26 inventory carry.
    {"from": "ABV", "to": "ALG", "flight": "AH 5354", "status": "active",
     "days": ["fri"],
     "source": "https://www.algerie360.com/air-algerie-accelere-son-envol-en-afrique-avec-40-vols-hebdomadaires-a-lhorizon-2026/"},
    # Doha, planned since the Sep 2026 sale inventory and OPERATING since the
    # resumption flew. Hamad International's own welcome of the first Air Algerie
    # arrival, reported 30 Sep 2026, is what moves the pair out of
    # plannedRoutes(): an announcement is a plan, an airport operator receiving the
    # aircraft is an operation. Three readable Algerian reports of 25 and 27 Sep
    # 2026 converge on the frequency, "trois vols par semaine, chaque dimanche,
    # mardi et vendredi" from 29 Sep, with the Algiers departure at 00:55, and that
    # is what `days` carries. The same reports announce DAILY service from 25 Oct
    # 2026, which is a future change and not this snapshot's fact: it is logged in
    # the ROADMAP for the next pass rather than written in early.
    #
    # The 2026-10-26 pass looked for that change and `days` is UNCHANGED. Everything
    # readable on the seven-weekly schedule predates the date it starts: the 25 and
    # 27 Sep Algerian reports, the visa-algerie piece of 27 Sep ("Air Algerie compte
    # effectivement assurer, a partir du 25 octobre prochain, des vols quotidiens
    # vers Doha") and the English trade coverage of the same announcement. Nothing
    # dated on or after 25 October reports the daily programme in effect, and an
    # announced date passing is not evidence, which is the rule Moscow sits on
    # below. The three days that ship are reported operating days, not a claim that
    # the route flies on no others. RE-CHECK AFTER 2026-11-01.
    {"from": "ALG", "to": "DOH", "flight": "AH 4078", "status": "active",
     "days": ["sun", "tue", "fri"],
     "source": "https://thepeninsulaqatar.com/article/30/09/2026/hia-welcomes-first-air-algerie-flight-as-direct-doha-algiers-service-launches"},
    # Both legs carry the same days, which is sourced rather than mirrored: the
    # 25 Sep report calls them "trois rotations par semaine : mardi, vendredi et
    # dimanche", and a rotation is out and back inside the day. The headline the
    # 30 Sep piece runs, "direct Doha-Algiers service launches", covers this
    # direction explicitly.
    {"from": "DOH", "to": "ALG", "flight": "AH 4079", "status": "active",
     "days": ["sun", "tue", "fri"],
     "source": "https://thepeninsulaqatar.com/article/30/09/2026/hia-welcomes-first-air-algerie-flight-as-direct-doha-algiers-service-launches"},
    # Two 2026 summer launches observed operating. Only the directly evidenced
    # outbound legs are promoted; the return directions are not inferred.
    {"from": "ALG", "to": "DJE", "flight": "AH 4708", "status": "seasonal",
     "source": "https://www.visa-algerie.com/air-algerie-relance-ses-vols-saisonniers-vers-la-destination-la-plus-prisee-de-tunisie/"},
    {"from": "CZL", "to": "SSH", "status": "seasonal",
     "source": "https://www.visa-algerie.com/apres-djerba-en-tunisie-air-algerie-se-pose-a-charm-el-cheikh-en-egypte/"},
    # Berlin, planned since the sales opened and OPERATING since Monday 14 Sep
    # 2026, when the inaugural rotation flew. `plannedRoutes()` means announced
    # but not yet operating, so the pair belongs here now, and each direction
    # cites a page covering that direction: the launch report for the outbound,
    # and the winter-schedule report, which carries the Berlin departure and
    # confirms the leg stays nonstop, for the return.
    # One weekly same-day rotation. The winter programme moves the slot from
    # Monday to SUNDAY on 25 Oct 2026; `days` records the day the route operates
    # on as of AS_OF and the next pass moves it.
    {"from": "ALG", "to": "BER", "flight": "AH 2072", "status": "active", "days": ["mon"],
     "source": "https://www.algerie360.com/air-algerie-nouvelle-ligne-directe-berlin/"},
    {"from": "BER", "to": "ALG", "flight": "AH 2073", "status": "active", "days": ["mon"],
     "source": "https://www.visa-algerie.com/air-algerie-la-nouvelle-ligne-vers-leurope-maintenue-sans-escale-en-hiver/"},
    # Strasbourg outbound, promoted from the Wikipedia pass on the airport's own
    # page for the service: it names Air Algerie, the direction (a new service at
    # Strasbourg) and the days, twice weekly Monday and Thursday, for the winter
    # 2025-2026 and summer 2026 seasons both. Its mon/thu was the launch
    # schedule: on 2026-11-21 AH 1452's own history showed the leg landing on
    # Saturdays and Tuesdays (section 36), so the history is `source`, the days
    # are tue/sat, and the announcement follows it. The page carries no flight
    # number; the history does.
    {"from": "ALG", "to": "SXB", "flight": "AH 1452", "status": "active",
     "days": ["tue", "sat"],
     "source": ALG_SXB_FR24,
     "extra_sources": [SXB_ANNOUNCEMENT]},
    # Manchester, both directions on one Official-tier source. The airport
    # operator's own press release names the carrier, both directions, the
    # inaugural (Sunday 14 Jun 2026) and the twice-weekly Tuesday/Sunday pattern.
    # `seasonal` is the status the route actually has: the schedule runs 14 Jun to
    # 8 Sep 2026, so on this AS_OF the summer season has closed and the arc is part
    # of the structure of the network rather than a departure-board entry.
    {"from": "ALG", "to": "MAN", "flight": "AH 2058", "status": "seasonal",
     "days": ["tue", "sun"],
     "source": "https://mediacentre.manchesterairport.co.uk/air-algerie-to-launch-first-flights-from-manchester-airport-to-north-african-hub/"},
    {"from": "MAN", "to": "ALG", "flight": "AH 2059", "status": "seasonal",
     "days": ["tue", "sun"],
     "source": "https://mediacentre.manchesterairport.co.uk/air-algerie-to-launch-first-flights-from-manchester-airport-to-north-african-hub/"},
    # Stansted outbound, promoted from the Wikipedia pass. London Stansted's own
    # press release carries operator, both directions and the full day and time
    # detail of the launch schedule, 10:20 Wed/Thu and 09:00 Sat/Sun out of
    # Algiers. Those are the launch days, which is what the cited page supports; a
    # denser current schedule is claimed only by sources this project does not cite.
    {"from": "ALG", "to": "STN", "flight": "AH 2056", "status": "active",
     "days": ["wed", "thu", "sat", "sun"],
     "source": "https://mediacentre.stanstedairport.com/new-airline-air-algerie-launches-direct-flights-to-algiers/"},
    # Montreal outbound, completing the only transatlantic pair in the network. The
    # trade filing reads the Canadian Transportation Agency's approval of an
    # increase to 12 weekly from 14 Jun to 31 Oct 2026 and gives the Algiers
    # departures as AH2700 and AH2702. `flight` stays null because the filing names
    # two numbers for this one direction and the field holds one; both are recorded
    # in verification-2026-10-09.md. `days` stays null: the filing gives a weekly
    # frequency, never day names.
    {"from": "ALG", "to": "YUL", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260430-ahns26yul"},
    # Beijing, both directions, new to the dataset. The filing carries each leg's
    # flight number and times, which is what makes this verified rather than
    # listed, and a frequency (2x weekly from May 2026) without day names, which is
    # why `days` is null.
    {"from": "ALG", "to": "PEK", "flight": "AH 3060", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260416-ahmay26pek"},
    {"from": "PEK", "to": "ALG", "flight": "AH 3061", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260416-ahmay26pek"},
    # Guangzhou and Kuala Lumpur inbound. Both outbound legs were already verified
    # from the airline's own destination list; these are the returns, each on the
    # NW26 continuation filing that states its own flight number and times. The
    # outbound rows are deliberately NOT re-cited to this filing: they carry no
    # flight number, so nothing on them needs a source the airline's own page
    # cannot support (the Shanghai precedent, verification-2026-10-02.md section 6).
    {"from": "CAN", "to": "ALG", "flight": "AH 3181", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260620-ahnw26cankul"},
    {"from": "KUL", "to": "ALG", "flight": "AH 3157", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260620-ahnw26cankul"},
    # Douala and Libreville. The 29 Jun 2026 filing is what makes these legs
    # `verified`: it states the operator, each direction, its times and its flight
    # number, and it raises both routes to 3x weekly. It gives no day names, so
    # `days` is null on all of them.
    #
    # `flight` is NULL on both return legs, deliberately. The numbers this filing
    # gives for them, AH5349 and AH5041, are the NW26 point-to-point numbers and
    # take effect 25 Oct 2026, sixteen days after this AS_OF; the dataset is a
    # snapshot, so a future number does not ship. The numbers these legs fly today
    # are the shared triangle number on the rotation that carries them home, and no
    # read source splits that number by leg, which is the inference this file does
    # not make. So the field stays null rather than carrying either a future value
    # or a guess. The outbound legs keep `AH 5350` because the June filing states
    # it for the rotation's departure from Algiers.
    #
    # The NW26 numbers for all four legs are recorded in
    # verification-2026-10-09.md section 6 and go into the data with the 25-29 Oct
    # flip pass.
    {"from": "DLA", "to": "ALG", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260629-ahnw26"},
    {"from": "ALG", "to": "LBV", "flight": "AH 5350", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260609-ahjun26lbv"},
    {"from": "LBV", "to": "ALG", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260629-ahnw26"},
    # Luanda, both directions, promoted from the Wikipedia pass. `NBJ` is Dr.
    # Antonio Agostinho Neto International, which replaced Quatro de Fevereiro
    # (LAD) as Luanda's airport, and the endpoint table has had it pinned that way
    # since the Dakar DKR/DSS trap. These are the two Algeria-touching legs of the
    # ALG-LAD-JNB-ALG rotation the 8 Jun 2026 filing states, in scope as a
    # rotation's legs under collection-rules.md section 33, at 5x weekly south and
    # 6x weekly north from 3 Jul 2026 with no day names published.
    {"from": "ALG", "to": "NBJ", "flight": "AH 5360", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260608-ahjul26nbj"},
    {"from": "NBJ", "to": "ALG", "flight": "AH 5361", "status": "active",
     "source": "https://www.aeroroutes.com/eng/260608-ahjul26nbj"},
    # Conakry outbound, OPERATING since the inaugural landed. Two Guinean outlets
    # of 26 Oct 2026 report the aircraft on the tarmac at Ahmed Sekou Toure in the
    # night of Sunday 25 to Monday 26 October, which is the first flight the
    # announcements promised, so the leg leaves plannedRoutes(). The landing report
    # becomes the `source`, the way Abuja's launch piece and Doha's arrival report
    # are theirs; `flight` and `days` keep the sale inventory and the programme
    # report behind it in `sources`.
    #
    # ONLY this direction moves. CKY-ALG is its own fact and no read report covers
    # the Conakry departure, which is the standing rule and not a doubt about the
    # aircraft: see the planned row below.
    {"from": "ALG", "to": "CKY", "flight": "AH 5358", "status": "active",
     "days": ["tue", "thu", "sun"],
     "source": CKY_LANDED_2026_10_26,
     "extra_sources": [
         CKY_LANDED_GUINEE114,
         AH_PROGRAMME_2026_09_26,
         AH_SALES_2026_08_21,
         AH_STATEMENT_2026_10_24,
     ]},
    # Shanghai outbound, OPERATING since the inaugural rotation left Algiers on
    # Monday 26 October 2026. The report is dated that day at 15:52, after the
    # 13:00 departure slot, and states it in the past tense: the first flight was
    # launched from Houari Boumediene. The aircraft is still airborne as this ships,
    # the arrival at Pudong being due the 27th, and what the row claims is the leg
    # operating rather than a completed block time. APS, Official tier, carries the
    # inauguration at the departure airport the same day and joins as an extra.
    #
    # The statement's "third Chinese city after Beijing and Guangzhou" stays a copy
    # fact. The "first time Air Algerie links Shanghai" claim in the 21 Oct news
    # post is NOT carried anywhere: no primary source read says it.
    #
    # PVG-ALG stays planned on its own evidence: AH3083's first departure from
    # Shanghai cannot have flown before the aircraft arrives.
    {"from": "ALG", "to": "PVG", "flight": "AH 3082", "status": "active",
     "days": ["mon", "wed", "sat"],
     "source": PVG_FLEW_2026_10_26,
     "extra_sources": [PVG_APS_2026_10_26, AH_CHINA_2026_08_15, AH_STATEMENT_2026_10_24]},
    # Tripoli outbound, OPERATING since the inaugural left Algiers at 09:00 on
    # Wednesday 28 October 2026 and was received at Mitiga the same day. The
    # departure report is the `source`: it names AH 4006, the direction and both
    # ends' times. The Mitiga arrival report carries the Wednesday and Friday days,
    # and the 1 Oct report that first named MITIGA, and the carrier's 24 Oct
    # statement, stay behind them in `sources`.
    #
    # MJI-ALG stays planned on its own evidence: the first return is scheduled for
    # Friday 30 October and nothing reports it yet.
    {"from": "ALG", "to": "MJI", "flight": "AH 4006", "status": "active",
     "days": ["wed", "fri"],
     "source": MJI_FLEW_2026_10_28,
     "extra_sources": [
         MJI_LANDED_SPUTNIK,
         "https://maghrebemergent.news/fr/air-algerie-renoue-avec-tripoli-apres-une-decennie-dinterruption/",
         AH_STATEMENT_2026_10_24,
     ]},
    # The three returns, OPERATING since the 2026-10-30 pass read each flight's own
    # history on Flightradar24 and found dated legs marked Landed. Each one is the
    # answer to the question its planned row kept asking, "when did the aircraft
    # leave the far end", and each history is the row's `source` with the reports
    # that carry `flight` and the announcement behind it, never dropped (ADR 0002).
    #
    # Shanghai home. Two Landed legs out of Pudong, Tuesday 27 and Thursday 29
    # October, on the days the row already carried off the 15 Aug China report, so
    # `days` is confirmed rather than changed and tue/thu/sun stands: the Sunday is
    # scheduled for 1 November and is not claimed as flown.
    {"from": "PVG", "to": "ALG", "flight": "AH 3083", "status": "active",
     "days": ["tue", "thu", "sun"],
     "source": PVG_ALG_FR24,
     "extra_sources": [AH_CHINA_2026_08_15, AH_STATEMENT_2026_10_24]},
    # Conakry home, and the one row where the history supplies a field nothing
    # published had. `days` was null here, because the programme report dates the
    # Algiers departure and says nothing about the Conakry one; three Landed legs on
    # Monday 26, Wednesday 28 and Friday 30 October state it, so `days` is
    # mon/wed/fri. It is read off the observations and not mirrored from the
    # outbound's tue/thu/sun, which is the standing rule and which it contradicts:
    # the aircraft turns around overnight and comes home the next morning.
    {"from": "CKY", "to": "ALG", "flight": "AH 5359", "status": "active",
     "days": ["mon", "wed", "fri"],
     "source": CKY_ALG_FR24,
     "extra_sources": [AH_SALES_2026_08_21, AH_STATEMENT_2026_10_24]},
    # Tripoli home. One Landed leg, Wednesday 28 October, the same day the inaugural
    # outbound flew, so the turnaround is same-day and the row keeps the wed/fri the
    # 1 Oct report gives it ("les vols au depart de Tripoli vers Alger seront
    # egalement programmes les memes jours"). The history is also the first source to
    # name this direction's flight, AH 4007; the 30 Oct rotation was scheduled and
    # not yet flown when the page was read, and is not claimed.
    {"from": "MJI", "to": "ALG", "flight": "AH 4007", "status": "active",
     "days": ["wed", "fri"],
     "source": MJI_ALG_FR24,
     "extra_sources": [
         "https://algerie-eco.com/2026/10/01/air-algerie-annonce-son-retour-a-tripoli/",
         AH_STATEMENT_2026_10_24,
     ]},
    # Brazzaville, both ways, OPERATING on the same 2026-10-30 pass. The outbound's
    # own history confirms the mon/wed/sat the 26 Sep programme report gives it, two
    # of the three days observed on one airframe, 7T-VKJ.
    {"from": "ALG", "to": "BZV", "flight": "AH 5390", "status": "active",
     "days": ["mon", "wed", "sat"],
     "source": ALG_BZV_FR24,
     "extra_sources": [
         AH_PROGRAMME_2026_09_26,
         AH_SALES_2026_08_21,
         AH_STATEMENT_2026_10_24,
     ]},
    # The Brazzaville return, and Conakry's lesson repeated: `days` was null because
    # nothing published dates the Maya-Maya departure, and the observations give
    # TUE/THU/SUN, a day later than the outbound's mon/wed/sat. The aircraft reaches
    # Brazzaville after midnight and comes home in the small hours of the next day,
    # so mirroring the outbound would have been wrong on every one of the three.
    #
    # The Sunday is the published pattern's third day and is scheduled for 1 Nov; it
    # is not claimed as flown. The 25 Oct row on the page reads CANCELED, which is
    # recorded in the note and changes nothing: a cancelled rotation is not a leg
    # that does not operate (section 7), and the two that flew settle the question.
    {"from": "BZV", "to": "ALG", "flight": "AH 5391", "status": "active",
     "days": ["tue", "thu", "sun"],
     "source": BZV_ALG_FR24,
     "extra_sources": [AH_SALES_2026_08_21, AH_STATEMENT_2026_10_24]},
    # The two Nigeria triangles, now complete: all four sectors that were still
    # planned flew in the 27-30 Oct window, and one history carries all of them
    # because both rotations fly as AH 5354. ALG-ABV and ABV-ALG were already
    # operating and the same page agrees with their mon and fri, so they are
    # untouched.
    #
    # The Monday rotation, ALG-ABV-LOS-ALG: the middle sector and the leg home both
    # fly on TUESDAY local time, 27 October, because the aircraft reaches Abuja at
    # 00:06 that morning. ABV-LOS carried `days` ["mon"] off the filing's rotation
    # day and the observation corrects it to tue; LOS-ALG already shipped tue.
    #
    # ABV-LOS also gains `flight` AH 5354, the first this leg has carried: the
    # 20 Aug filing states the routing and no number per sector, and the history
    # shows the sector flying under the rotation's own number.
    {"from": "ABV", "to": "LOS", "flight": "AH 5354", "status": "active",
     "days": ["tue"],
     "source": NGA_FR24,
     "extra_sources": ["https://www.aeroroutes.com/eng/260820-ahnw26af"]},
    {"from": "LOS", "to": "ALG", "flight": "AH 5354", "status": "active",
     "days": ["tue"],
     "source": NGA_FR24,
     "extra_sources": [AH_SALES_2026_08_21, AH_STATEMENT_2026_10_24]},
    # The Thursday rotation, ALG-LOS-ABV-ALG, and the leg the 26 Oct pass warned
    # about: the NONSTOP Algiers to Lagos leg is this rotation's first sector, not
    # the Monday one that routes via Abuja. It flew on Thursday 29 October, which is
    # the `days` the row already carried, so the trap is closed by an observation
    # rather than by an argument.
    {"from": "ALG", "to": "LOS", "flight": "AH 5354", "status": "active",
     "days": ["thu"],
     "source": NGA_FR24,
     "extra_sources": [AH_SALES_2026_08_21, AH_STATEMENT_2026_10_24]},
    # The Thursday rotation's middle sector, and the mirror of ABV-LOS: it carried
    # `days` ["thu"] off the rotation day and leaves Lagos at 01:13 on FRIDAY local
    # time, so the observation corrects it to fri. It gains `flight` AH 5354 for the
    # same reason ABV-LOS does. ABV-ALG completing the rotation on Friday at 02:48
    # is the day this one hands over to, which is why both read fri.
    {"from": "LOS", "to": "ABV", "flight": "AH 5354", "status": "active",
     "days": ["fri"],
     "source": NGA_FR24,
     "extra_sources": ["https://www.aeroroutes.com/eng/260820-ahnw26af"]},
    # The 2026-11-21 pass: twelve legs OPERATING on their flights' own observed
    # histories (section 36, verification-2026-11-21.md). Each history is the
    # row's `source` and whatever the row rested on before stays behind it.
    #
    # N'Djamena, both ways. The outbound left PLANNED: AH 5370 landed on Saturday
    # 14 and Wednesday 18 November, so the 28 Oct launch the 22 Jun filing gave
    # happened, and the filing stays in `sources`. AH 5370 continues from
    # N'Djamena to Addis Ababa, which is why it says nothing for `alg-add`.
    {"from": "ALG", "to": "NDJ", "flight": "AH 5370", "status": "active",
     "days": ["wed", "sat"],
     "source": ALG_NDJ_FR24,
     "extra_sources": ["https://www.aeroroutes.com/eng/260622-ahnw267m8"]},
    # The return comes from Addis Ababa through N'Djamena; only its N'Djamena to
    # Algiers leg is carried. thu/sun off the observed nights, not mirrored.
    {"from": "NDJ", "to": "ALG", "flight": "AH 5371", "status": "active",
     "source": NDJ_ALG_FR24, "days": ["thu", "sun"]},
    # Annaba to Jeddah, AH 486's regular sector.
    {"from": "AAE", "to": "JED", "flight": "AH 486", "status": "active",
     "days": ["mon", "wed"],
     "source": AAE_JED_FR24},
    # Algiers to Jeddah. AH 486 landed here once, Sat 21 Nov 2026 (7T-VKJ), which
    # retired the OPERATED_BY_OTHERS entry (section 39, Owner decision
    # 2026-11-28). The July test (#663) found the weekly flight: AH 484, landed
    # ALG to JED on Tue 24 Nov, 1, 8 and 15 Dec 2026 on its tracker history, while
    # AH 486's history from 30 Nov is Annaba to Jeddah only. The 21 Nov rotation
    # was a one-off on Annaba's number. It stays `verified`: the July-test note's
    # receipts (#672) record AH 484's four landings and its scheduled block,
    # 17:05 to 23:59 local, 4h 54m, the schedule shown on the tracker page.
    {"from": "ALG", "to": "JED", "flight": "AH 484", "status": "active",
     "days": ["tue"],
     "source": "https://ph.trip.com/flights/status-ah484/",
     "extra_sources": [AAE_JED_FR24]},
    # Algiers to Bordeaux, the outbound BOD-ALG has long had.
    {"from": "ALG", "to": "BOD", "flight": "AH 1190", "status": "active",
     "days": ["sat", "sun"],
     "source": ALG_BOD_FR24},
    # Strasbourg home, `seasonal` until now on a bare observalgerie.com homepage
    # that named no route; that citation is dropped, and the airport's own
    # announcement of the service follows the history.
    {"from": "SXB", "to": "ALG", "flight": "AH 1453", "status": "active",
     "days": ["tue", "sat"],
     "source": SXB_ALG_FR24,
     "extra_sources": [SXB_ANNOUNCEMENT]},
    # Constantine to Istanbul and Chlef to Marseille, both promoted from the
    # Wikipedia pass; the airport article each arrived on stays behind the history.
    {"from": "CZL", "to": "IST", "flight": "AH 3022", "status": "active",
     "days": ["mon", "tue", "thu", "fri", "sat"],
     "source": CZL_IST_FR24,
     "extra_sources": ["https://en.wikipedia.org/wiki/Mohamed_Boudiaf_International_Airport"]},
    {"from": "CFK", "to": "MRS", "flight": "AH 1136", "status": "active",
     "days": ["wed", "sat"],
     "source": CFK_MRS_FR24,
     "extra_sources": ["https://en.wikipedia.org/wiki/Chlef_International_Airport"]},
    # Setif to Paris on AH 1108, which lands at Orly on some days and at Charles de
    # Gaulle on others, so the two airports are two rows with their own days. Orly
    # was a Wikipedia-pass row and keeps that article behind the history; CDG is new.
    {"from": "QSF", "to": "ORY", "flight": "AH 1108", "status": "active",
     "days": ["tue", "sat", "sun"],
     "source": QSF_PARIS_FR24,
     "extra_sources": ["https://en.wikipedia.org/wiki/Ain_Arnat_Airport"]},
    {"from": "QSF", "to": "CDG", "flight": "AH 1108", "status": "active",
     "days": ["mon"],
     "source": QSF_PARIS_FR24},
    # Oran to Paris CDG, the direction `cdg-orn` was missing.
    {"from": "ORN", "to": "CDG", "flight": "AH 1084", "status": "active",
     "days": ["mon", "tue", "wed", "thu", "sat", "sun"],
     "source": ORN_CDG_FR24},
    # Oran to Lille and Constantine to Nice, both promoted from the Wikipedia pass
    # with the airport article behind the history.
    {"from": "ORN", "to": "LIL", "flight": "AH 1078", "status": "active",
     "days": ["mon", "wed", "sat"],
     "source": ORN_LIL_FR24,
     "extra_sources": ["https://en.wikipedia.org/wiki/Ahmed_Ben_Bella_Airport"]},
    {"from": "CZL", "to": "NCE", "flight": "AH 1198", "status": "active",
     "days": ["mon", "thu", "sat"],
     "source": CZL_NCE_FR24,
     "extra_sources": ["https://en.wikipedia.org/wiki/Mohamed_Boudiaf_International_Airport"]},
    # The second read of 21 Nov. Algiers to Orly and Algiers to Lille were `listed`
    # off the Wikipedia table; each history is now the `source` and the citation
    # the table gave stays behind it.
    {"from": "ALG", "to": "ORY", "flight": "AH 1008", "status": "active",
     "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
     "source": ALG_ORY_FR24,
     "extra_sources": ["https://www.parisaeroport.fr/en/passengers/flights/airlines/airline?airline=AH&"]},
    {"from": "ALG", "to": "LIL", "flight": "AH 1074", "status": "active",
     "days": ["mon", "tue", "wed", "sat"],
     "source": ALG_LIL_FR24,
     "extra_sources": ["https://www.tsa-algerie.com/air-algerie-renonce-a-quitter-laeroport-de-londres-heathrow-voici-les-raisons/"]},
    # Lille home and Geneva both ways, new legs.
    {"from": "LIL", "to": "ALG", "flight": "AH 1075", "status": "active",
     "days": ["mon", "tue", "wed", "sat"],
     "source": LIL_ALG_FR24},
    {"from": "ALG", "to": "GVA", "flight": "AH 2046", "status": "active",
     "days": ["mon", "thu", "fri", "sat"],
     "source": ALG_GVA_FR24},
    {"from": "GVA", "to": "ALG", "flight": "AH 2047", "status": "active",
     "days": ["mon", "thu", "fri", "sat"],
     "source": GVA_ALG_FR24},
]

# Operating legs whose citation is Official or Reported tier but does NOT confirm
# operation end to end: an airport operator's carrier page names Air Algérie and
# the cities it serves, a trade network list names the route, and neither gives
# the per-direction days, times or flight number that `verified` asserts.
#
# This collection exists because neither curated collection above could carry
# them. `VERIFIED` stamps `evidence: "verified"` on everything in it by
# construction, and `PLANNED` is the lifecycle boundary, not an evidence tier. The
# only way into `routes()` at `listed` was the Wikipedia merge, which meant a leg
# Lyon airport publishes on its own site could not ship at all unless Wikipedia
# happened to carry the same row, and where it did, the weaker citation won. Each
# row here carries its own `evidence`, the same way `PLANNED` does.
LISTED = [
    # Paris. Paris Aéroport's own departures board, read by hand by the Owner on
    # 2026-12-18 (boards for 18, 19 and 20 Dec) (#661; the site blocks automated reading, section 15). Each row
    # names Air Algérie, the Paris airport and the flight number for that
    # direction, so Official tier; one day's board gives no weekly pattern, so
    # `listed`. The return legs are not inferred (section 10).
    {"from": "ORY", "to": "AAE", "flight": "AH 1145", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    {"from": "CDG", "to": "CFK", "flight": "AH 1149", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    {"from": "ORY", "to": "CZL", "flight": "AH 1123", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    {"from": "ORY", "to": "BSK", "flight": "AH 1125", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    {"from": "ORY", "to": "BJA", "flight": "AH 1113", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    {"from": "ORY", "to": "TLM", "flight": "AH 1287", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    {"from": "CDG", "to": "BJA", "flight": "AH 1115", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    {"from": "ORY", "to": "QSF", "flight": "AH 1109", "status": "active", "evidence": "listed",
     "source": "https://www.parisaeroport.fr/en/passengers/flights/all-flights-departures"},
    # Bordeaux. The airport's own Air Algérie carrier page lists Alger and Oran as
    # the destinations served (checked 2026-12-18, #661). Official tier, no day or
    # flight number, so `listed`. It replaces the Wikipedia article this leg used to
    # cite; flightconnections (AH 1192) and air-journal (June 2026) agree.
    {"from": "ORN", "to": "BOD", "status": "active", "evidence": "listed",
     "source": "https://www.bordeaux.aeroport.fr/vols-destinations/compagnies-aeriennes/air-algerie"},
    # The same page lists what flies out of Bordeaux, so it states BOD-ORN as
    # directly as ORN-BOD (the Lyon pattern below).
    {"from": "BOD", "to": "ORN", "status": "active", "evidence": "listed",
     "source": "https://www.bordeaux.aeroport.fr/vols-destinations/compagnies-aeriennes/air-algerie"},
    # Constantine to Metz-Nancy-Lorraine. The airport's destinations page lists
    # Constantine (2h15) under Air Algérie, and ETZ-CZL is verified above on its
    # Wednesday departure. This direction stays `listed`: the live board shows
    # one day only and no CZL arrival was on it on 18 Dec 2026 (#662).
    {"from": "CZL", "to": "ETZ", "status": "active", "evidence": "listed",
     "source": "https://lorraineaeroport.com/vols-destinations/"},
    # Nantes. The airport's own Air Algérie page says Algiers is its only Algerian
    # destination. NTE-ALG is already verified above.
    {"from": "ALG", "to": "NTE", "status": "active", "evidence": "listed",
     "source": "https://www.nantes.aeroport.fr/fr/air-algerie"},
    # Rome Fiumicino, both directions, and the reversal of this file's oldest wrong
    # exclusion. See the note on OPERATED_BY_OTHERS below for why the July screen
    # read as a negative when the route had been flying all along. The citation is
    # the 6 Jul 2026 trade post listing Fiumicino among 23 routes Air Algérie flew
    # with a wet-leased A320 for the 1 Jul to 24 Oct 2026 window: it is a network
    # list, so it names the route and nothing per-leg, which is `listed` exactly.
    # A wet-lease is an aircraft arrangement and not an operator change: the AH
    # flight number was never hosted by another carrier, which is the test
    # collection-rules.md section 16 actually applies. Still `listed` after the
    # 2026-12-18 board pass (#662): Rome airport's own flight board refuses
    # automated reads (HTTP 403) and no other per-leg Official source was found.
    {"from": "ALG", "to": "FCO", "status": "active", "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/260706-ahns26320"},
    {"from": "FCO", "to": "ALG", "status": "active", "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/260706-ahns26320"},
    # Heathrow outbound. LHR-ALG has been verified since the APS report of the UK
    # expansion; this is the other direction, and its own evidence is the 20 Jul
    # 2026 post on the 737 MAX 8's first revenue service, "AH2054 ALG-LHR" with a
    # first flight of 14 Jul 2026 and 5x weekly. `days` is null: the five day names
    # recorded anywhere for this leg come from an aggregator and not from this
    # filing, and a frequency is not a day list.
    {"from": "ALG", "to": "LHR", "flight": "AH 2054", "status": "active",
     "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/260720-ahjul267m8"},
    # Beirut and Dubai inbound. Neither leg was in the dataset, which left the
    # SUSPENDED override below with nothing to dim in this direction while the APS
    # notice names both. They enter as `listed` and the override sets their status
    # and their source; the map is structural, so a suspended arc belongs in
    # `routes()` dimmed, never deleted (collection-rules.md section 2).
    {"from": "BEY", "to": "ALG", "status": "suspended", "evidence": "listed",
     "source": "https://www.aps.dz/fr/economie/commerce-et-service/mmexsi27-maintien-de-la-suspension-des-vols-au-depart-et-a-destination-de-doha-beyrouth-amman-et-dubai"},
    {"from": "DXB", "to": "ALG", "status": "suspended", "evidence": "listed",
     "source": "https://www.aps.dz/fr/economie/commerce-et-service/mmexsi27-maintien-de-la-suspension-des-vols-au-depart-et-a-destination-de-doha-beyrouth-amman-et-dubai"},
    # The July test (#663, collection-rules.md section 43). Each leg below landed
    # on dated rows of its flight's tracker history between 23 Nov and 18 Dec
    # 2026 (section 36), read 2026-12-18. `days` are the weekdays observed, never
    # mirrored; a leg served by two numbers, or a number that alternates
    # airports, gets null days. The Paris rows the Owner also saw on Paris
    # Aéroport's arrivals board that day carry it as a second source. They stay
    # `listed`: a tracker confirms operator and direction but this pass did not
    # read block times.
    {"from": "AAE", "to": "CDG", "flight": "AH 1544", "status": "active", "evidence": "listed",
     "days": None,
     "source": "https://ph.trip.com/flights/status-ah1544/"},
    {"from": "AAE", "to": "ORY", "flight": "AH 1144", "status": "active", "evidence": "listed",
     "days": None,
     "source": "https://ph.trip.com/flights/status-ah1144/",
     "extra_sources": ["https://www.parisaeroport.fr/en/passengers/flights/all-flights-arrivals"]},
    {"from": "AAE", "to": "MRS", "flight": "AH 1150", "status": "active", "evidence": "listed",
     "days": ["mon", "tue", "thu", "fri", "sun"],
     "source": "https://ph.trip.com/flights/status-ah1150/"},
    {"from": "AAE", "to": "IST", "flight": "AH 3020", "status": "active", "evidence": "listed",
     "days": ["wed", "sun"],
     "source": "https://ph.trip.com/flights/status-ah3020/"},
    {"from": "BJA", "to": "ORY", "flight": "AH 1112", "status": "active", "evidence": "listed",
     "days": None,
     "source": "https://ph.trip.com/flights/status-ah1112/",
     "extra_sources": ["https://www.parisaeroport.fr/en/passengers/flights/all-flights-arrivals"]},
    {"from": "BJA", "to": "CDG", "flight": "AH 1114", "status": "active", "evidence": "listed",
     "days": None,
     "source": "https://ph.trip.com/flights/status-ah1114/",
     "extra_sources": ["https://www.parisaeroport.fr/en/passengers/flights/all-flights-arrivals"]},
    {"from": "BJA", "to": "MRS", "flight": "AH 1196", "status": "active", "evidence": "listed",
     "days": ["thu", "sun"],
     "source": "https://ph.trip.com/flights/status-ah1196/"},
    {"from": "BLJ", "to": "MRS", "flight": "AH 1106", "status": "active", "evidence": "listed",
     "days": ["mon"],
     "source": "https://ph.trip.com/flights/status-ah1106/"},
    # Biskra's Paris outbound lands at Charles de Gaulle; the table's BSK-ORY row
    # failed the test (FAILED_JULY_TEST). ORY-BSK AH 1125 comes home to Orly.
    {"from": "BSK", "to": "CDG", "flight": "AH 1124", "status": "active", "evidence": "listed",
     "days": ["sat"],
     "source": "https://ph.trip.com/flights/status-ah1124/"},
    {"from": "CFK", "to": "CDG", "flight": "AH 1148", "status": "active", "evidence": "listed",
     "days": ["wed", "sat"],
     "source": "https://ph.trip.com/flights/status-ah1148/"},
    {"from": "CZL", "to": "CDG", "flight": "AH 1528", "status": "active", "evidence": "listed",
     "days": ["mon", "tue", "wed", "thu"],
     "source": "https://ph.trip.com/flights/status-ah1528/"},
    {"from": "CZL", "to": "ORY", "flight": "AH 1122", "status": "active", "evidence": "listed",
     "days": ["fri", "sat", "sun"],
     "source": "https://ph.trip.com/flights/status-ah1122/"},
    {"from": "CZL", "to": "MRS", "flight": "AH 1426", "status": "active", "evidence": "listed",
     "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
     "source": "https://ph.trip.com/flights/status-ah1426/"},
    {"from": "CZL", "to": "JED", "flight": "AH 468", "status": "active", "evidence": "listed",
     "days": None,
     "source": "https://ph.trip.com/flights/status-ah468/"},
    {"from": "CZL", "to": "MED", "flight": "AH 326", "status": "active", "evidence": "listed",
     "days": ["thu"],
     "source": "https://ph.trip.com/flights/status-ah326/"},
    {"from": "ELU", "to": "CDG", "flight": "AH 1162", "status": "active", "evidence": "listed",
     "days": ["mon"],
     "source": "https://ph.trip.com/flights/status-ah1162/"},
    {"from": "ORN", "to": "MRS", "flight": "AH 1068", "status": "active", "evidence": "listed",
     "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
     "source": "https://ph.trip.com/flights/status-ah1068/"},
    {"from": "ORN", "to": "BCN", "flight": "AH 2018", "status": "active", "evidence": "listed",
     "days": ["thu", "sun"],
     "source": "https://ph.trip.com/flights/status-ah2018/"},
    {"from": "TLM", "to": "CDG", "flight": "AH 1286", "status": "active", "evidence": "listed",
     "days": None,
     "source": "https://www.trip.com/flights/status-ah1286/"},
    {"from": "TLM", "to": "ORY", "flight": "AH 1286", "status": "active", "evidence": "listed",
     "days": None,
     "source": "https://www.trip.com/flights/status-ah1286/"},
    {"from": "ALG", "to": "ABJ", "flight": "AH 5318", "status": "active", "evidence": "listed",
     "days": ["mon", "wed", "fri"],
     "source": "https://ph.trip.com/flights/status-ah5318/"},
    # Constantine and Lille, weekly on Wednesdays, both ways: AH 1180 landed CZL
    # to LIL and AH 1181 LIL to CZL on 25 Nov, 2, 9 and 16 Dec 2026 (trip.com
    # histories, #672; AH 1180's history is on us.trip.com, the ph page is a
    # 404). The Owner's fare search of 18 Dec shows the leg on sale for 6 Jan
    # 2027 (lille-constantine-2026-12-18.receipt.md). This retires CZL-LIL's
    # FAILED_JULY_TEST entry, which had no landed outbound.
    {"from": "CZL", "to": "LIL", "flight": "AH 1180", "status": "active", "evidence": "listed",
     "days": ["wed"],
     "source": "https://us.trip.com/flights/status-ah1180/"},
    {"from": "LIL", "to": "CZL", "flight": "AH 1181", "status": "active", "evidence": "listed",
     "days": ["wed"],
     "source": "https://ph.trip.com/flights/status-ah1181/"},
    # Frankfurt: Reported (section 9). Air-journal on 16 Sep 2026 names "les quatre
    # fréquences hebdomadaires déjà opérées par Air Algérie vers Francfort", and
    # Observ Algérie on 2 May 2026 reports the airline's terminal move there.
    {"from": "ALG", "to": "FRA", "status": "active", "evidence": "listed",
     "source": "https://www.air-journal.fr/2026-09-16-air-algerie-ouvre-alger-berlin-une-liaison-directe-attendue-depuis-2014-5277525.html",
     "extra_sources": ["https://observalgerie.com/2026/05/02/voyage/air-algerie-attention-a-ce-changement-a-laeroport-de-francfort/"]},
    # Monastir: summer 2026, first flight 22 Jun, two a week to 9 Oct (La Presse,
    # 26 Jun 2026), and the Arab Air Carriers' Organization's launch notice.
    {"from": "CZL", "to": "MIR", "status": "seasonal", "evidence": "listed",
     "source": "https://www.lapresse.tn/2026/06/26/ete-2026-air-algerie-lance-des-vols-vers-une-perle-touristique-tunisienne/",
     "extra_sources": ["https://www.aaco.org/media-center/news/aaco-members/air-algerie-commences-constantine-monastir-and-algiers-luanda-services-in-june-2026"]},
]

# Domestic legs, both ends in Algeria, for Air Algérie and Domestic Airlines
# (#664, ADR 0009, collection-rules.md section 44). About a hundred rows, so
# they live as data beside this file, in the same shape as LISTED. Each row's
# `basis` says how it was proved: `czl-board` is Constantine airport's own weekly
# board (Official tier); `trip.com` is three or more dated `Arrived` rows on the
# flight's history (section 36), written out in
# verification-2026-12-19-domestic.md.
DOMESTIC = json.load(open(os.path.join(HERE, "domestic-legs.json"), encoding="utf-8"))


# Explicitly announced, but not operating on AS_OF. These stay separate from
# VERIFIED because `plannedRoutes()` is the package's lifecycle boundary. A
# booking result can establish carrier, direction, flight number and duration;
# a reported announcement stays `listed` until those details are confirmed.
# Behind the Delhi rows' 19 Nov 2026 filing, in this order: India's ambassador
# Swati Vijay Kulkarni announcing the route at a press conference on 7 Jul 2026,
# then the three reports of the September withdrawal, AeroRoutes' of 11 Sep ("Air
# Algerie during this week's schedule update removed the filing for planned
# service to India"), Observ Algerie's of 12 Sep and Algerie360's of 13 Sep.
DEL_EXTRA_SOURCES = [
    "https://algerie-eco.com/2026/07/09/air-algerie-un-vol-direct-alger-new-delhi-a-partir-de-fin-octobre-2026/",
    "https://www.aeroroutes.com/eng/260911-ahnw26del",
    "https://observalgerie.com/2026/09/12/voyage/air-algerie-retire-une-nouvelle-ligne-long-courrier-de-son-programme/",
    "https://www.algerie360.com/air-algerie-repousse-lancement-vol-direct-alger-delhi/",
]

PLANNED = [
    # Neither Brazzaville leg is here any more. Both left on 2026-10-30, when AH 5390
    # and AH 5391's histories each showed two Landed legs: see the operating rows
    # above. The 26 Sep programme report that `days` rested on, and the 21 Aug sale
    # inventory that `flight` rested on, stay in each row's `sources` behind the
    # history.
    {"from": "ALG", "to": "ICN", "status": "unclear", "evidence": "listed",
     "source": "https://www.visa-algerie.com/air-algerie-une-ligne-directe-vers-la-coree-du-sud-se-precise/"},
    # The announced Algiers-Kuwait-Amman-Algiers triangle, one weekly Monday
    # rotation on a 737-800 from 26 Oct 2026, confirmed on the record by Algeria's
    # ambassador to Kuwait. A triangle yields ONE-DIRECTIONAL nonstops, and only
    # the Algeria-touching legs are this dataset's business, so it produces
    # exactly two rows: ALG-KWI outbound and AMM-ALG inbound. There is no ALG-AMM
    # row and no KWI-ALG row, because neither is ever flown nonstop on this
    # rotation, and the KWI-AMM leg touches Algeria at neither end.
    # Evidence is `verified` as of the 2026-10-26 pass, and the condition the 2 Oct
    # note set is exactly what was met: "no flight number, filed schedule or sale
    # inventory has appeared". One had, on a page this file already cites for the
    # Douala and Libreville returns. AeroRoutes' NW26 Africa / Mid-East filing of
    # 29 Jun 2026 states the whole rotation in one line, "Algiers - Kuwait City -
    # Amman - Algiers eff 26OCT26 1 weekly 737-800, AH4064 ALG1340 - 2105KWI2205 -
    # 0030+1AMM0145+1 - 0500+1ALG", so it carries the operator, every leg, its
    # times and its number, which is what separates `verified` from `listed`.
    #
    # The filing becomes the `source` on all three legs because it covers the fields
    # they now ship; the ambassador's on-record confirmation stays behind it.
    #
    # `flight` is AH 4064 on each leg: the filing gives ONE number for the rotation
    # and never splits it by leg, which is the Douala triangle's case and the same
    # answer (section 33). Nothing is inferred by carrying it; inventing a second
    # number would be the inference.
    #
    # STILL PLANNED on 2026-10-26: the rotation's first departure is 13:40 today,
    # Amman is reached at 00:30 on the 27th and Algiers at 05:00, and no dated
    # report of any leg operating was found in French, Arabic or English, including
    # the Kuwaiti and Jordanian press and the two airport operators. A filed
    # schedule is not an operation. RE-CHECK AFTER 2026-10-27.
    #
    # STILL PLANNED on 2026-10-30, and the rule that promoted nine other legs that
    # day is what makes this one informative rather than merely unanswered: AH 4064
    # and AH 4065 were looked up on Flightradar24 and NEITHER NUMBER HAS ANY DATA,
    # no operation and no schedule. All three legs stay as they are. Still not a
    # negative (section 7): an empty tracker page is a silence, and this rotation's
    # one weekly Monday departure may simply not be flying under the filed number.
    # RE-CHECK AFTER 2026-11-03.
    # 2026-11-21, Owner decision (collection-rules.md section 38): the 26 Oct start
    # did not happen and no schedule is on sale, so the filing's day no longer
    # stands. `evidence` drops to `listed` and `days` to null; the row stays planned
    # because the route is still announced and nothing says it was withdrawn.
    {"from": "ALG", "to": "KWI", "flight": "AH 4064", "status": "unclear",
     "days": None, "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/260629-ahnw26",
     "extra_sources": [
         "https://www.visa-algerie.com/air-algerie-le-projet-dune-nouvelle-ligne-vers-le-golfe-confirme-officiellement/",
         "https://observalgerie.com/2026/11/05/voyage/air-algerie-bientot-des-vols-directs-entre-alger-koweit-city/",
     ]},
    # The triangle's middle leg, added 2026-10-02 on the Owner's decision, and it
    # widens a scope line this file used to draw: the 27 Sep pass recorded "nothing
    # for the Kuwait to Amman leg, which touches Algeria at neither end". The dataset
    # models Air Algerie's international network as directional nonstop legs, and
    # KWI-AMM is one of them, flown by Air Algerie on the same weekly rotation as the
    # two legs already here. Leaving it out drew a rotation with a hole in the
    # middle. See collection-rules.md section 33 for the amended rule.
    # `days` is MONDAY as of the 2026-10-26 pass, and it is read rather than
    # mirrored: the 29 Jun filing times the Kuwait departure at 22:05 on the day the
    # rotation leaves Algiers, "2105KWI2205", before the date rolls over at Amman.
    # The note this replaces said nothing published says which day the aircraft
    # leaves Kuwait; the filing does.
    # 2026-11-21, Owner decision (collection-rules.md section 38): the 26 Oct start
    # did not happen and no schedule is on sale, so the filing's day no longer
    # stands. `evidence` drops to `listed` and `days` to null; the row stays planned
    # because the route is still announced and nothing says it was withdrawn.
    {"from": "KWI", "to": "AMM", "flight": "AH 4064", "status": "unclear",
     "days": None, "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/260629-ahnw26",
     "extra_sources": [
         "https://www.visa-algerie.com/air-algerie-le-projet-dune-nouvelle-ligne-vers-le-golfe-confirme-officiellement/",
         "https://www.algerie360.com/air-algerie-reprise-vols-alger-amman-2027/",
     ]},
    # Tripoli, the first Libyan service since the 2016 suspension, announced 1 Oct
    # 2026 with reservations already open and a first flight on Wednesday 28 Oct
    # 2026, two weekly rotations on Wednesdays and Fridays. The airport is MITIGA
    # (MJI), named explicitly by the report cited on the outbound; Tripoli
    # International (TIP) is a different field and is not carried. The "ATI" on the
    # promotional fare means "all taxes included", not Afriqiyah: no partner airline
    # appears in any of the four reports read, so there is no codeshare to record.
    # Evidence stays `listed`: three independent outlets, open sale inventory, a
    # named airport, a date and a frequency clear the plannedRoutes() bar, but no
    # flight number, filed schedule or booking result has appeared, which is the same
    # lower boundary Kuwait and Incheon sit on. This supersedes the 27 Sep pass,
    # which left ALG-TIP out as "an on-record objective with no filed schedule".
    #
    # The carrier's 24 Oct 2026 statement joins both legs' `sources` as an extra
    # entry: it groups Tripoli with the African destinations and gives the same
    # 28 Oct first flight. It writes the city only, Tripoli, and names no airport,
    # so MITIGA keeps the 1 Oct report that does name it as its `source`; the TIP
    # guard below is unchanged.
    #
    # Neither Tripoli leg is in this collection any more. ALG-MJI left it on
    # 2026-10-28, when the inaugural flew; MJI-ALG left it on 2026-10-30, when
    # AH 4007's history showed the 28 October return had landed at Algiers. See the
    # two operating rows above. The TIP guard below still applies to both.
    # The leg home, and `days` is TUESDAY on the same filing: "0030+1AMM0145+1 -
    # 0500+1ALG" dates the Amman departure to the day after the Monday the rotation
    # leaves Algiers. The note this replaces assumed nothing pinned it down and
    # cited the Nigeria triangle as the reminder not to mirror the outbound day;
    # that caution was right and the filing simply answers it.
    # 2026-11-21, Owner decision (collection-rules.md section 38): the 26 Oct start
    # did not happen and no schedule is on sale, so the filing's day no longer
    # stands. `evidence` drops to `listed` and `days` to null; the row stays planned
    # because the route is still announced and nothing says it was withdrawn.
    {"from": "AMM", "to": "ALG", "flight": "AH 4064", "status": "unclear",
     "days": None, "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/260629-ahnw26",
     "extra_sources": [
         "https://www.visa-algerie.com/air-algerie-le-projet-dune-nouvelle-ligne-vers-le-golfe-confirme-officiellement/",
         "https://www.algerie360.com/air-algerie-reprise-vols-alger-amman-2027/",
     ]},
    # No Nigeria sector is here any more. The 2026-10-26 pass left four of them
    # planned, and all four flew in the 27-30 Oct window on AH 5354's history: see
    # the operating rows above, where the triangles are set out sector by sector.
    #
    # The trap that comment used to carry is worth keeping, because it is why this
    # collection ever held ALG-LOS: every report of 25 and 26 October has Air
    # Algerie "opening Lagos" on Monday 26 October, and none of it was evidence for
    # the NONSTOP Algiers to Lagos leg, which belongs to the OTHER rotation,
    # Algiers - Lagos - Abuja - Algiers, filed eff 29OCT26. The observation of
    # Thursday 29 October is what finally answered it, and a city pair being served
    # from Monday was never the answer (section 11).
    #
    # The 20 Aug filing the two middle sectors rested on, and the 21 Aug sale
    # inventory the Algeria-touching legs rested on, stay in their `sources`.
    # Moscow. The pair entered as a single `listed` row from the Wikipedia pass on a
    # 2026 resumption report; this curated entry carries the reported schedule and
    # supersedes it. The 6 Sep 2026 report, reading Rosaviatsia and Sheremetyevo,
    # says "Air Algerie devrait assurer ses vols vers Moscou a partir du 2 octobre
    # prochain" at "trois vols par semaine, a savoir chaque lundi, mercredi et
    # vendredi".
    #
    # It stays PLANNED, deliberately, and that is the whole judgement here. The
    # framing is the French conditional section 10 warns about, the accreditation of
    # Air Algerie's representative in Russia was still open on 6 Sep, a second
    # readable report of the same date says "la reprise effective ne sera actee qu'au
    # moment de l'ouverture de la billetterie", and nothing dated on or after the
    # announced 2 Oct resumption reports a first flight. An announced date passing is
    # not evidence the aircraft flew: the Berlin and Doha promotions each waited for
    # a dated report of the operation, and this one has none.
    #
    # 2026-10-28: still no first flight, and the Russian ambassador to Algeria told
    # RIA on 26 Oct that he hopes direct flights resume "at the beginning of next
    # year". By the Owner's decision of 2026-10-28 both legs stay PLANNED with that
    # interview as an extra entry: a postponement is not a withdrawal, and only a
    # stated withdrawal removes a planned row (see WITHDRAWN below). `source` and
    # `days` keep the 6 Sep report they rest on.
    #
    # 2026-10-30, and this is the lead to pick up next: Flightradar24's Sheremetyevo
    # page lists AH 3000, Algiers to SVO, as SCHEDULED, arriving 2 Nov 03:10 (73H),
    # 4 Nov 03:10 (73H) and 6 Nov 15:05 (73W). Nothing has flown, so neither row
    # moves and a schedule is never evidence either way (section 36). What it does
    # do is contradict the "early 2027" interview above, and it reads the departures
    # as Sunday, Tuesday and Thursday rather than the mon/wed/fri this row carries
    # off the 6 Sep report. Both facts wait for an operation.
    # RE-CHECK AH 3000's HISTORY AFTER 2026-11-03; if it flew, confirm `days` then
    # rather than reading them off the schedule.
    {"from": "ALG", "to": "SVO", "status": "unclear", "days": ["mon", "wed", "fri"],
     "evidence": "listed",
     "source": "https://www.visa-algerie.com/air-algerie-le-retour-des-vols-vers-moscou-se-precise-voici-la-date-annoncee/",
     "extra_sources": [SVO_POSTPONED_2026_10_26]},
    # The Moscow return, missing until now. The same report describes a resumption of
    # "vols directs entre Alger et Moscou" at three weekly flights, which is a
    # point-to-point rotation rather than a triangle, so the inbound leg is part of
    # what is announced rather than an inference from the outbound. `days` stays null:
    # the three days given are the Algiers departures and nothing published says when
    # the aircraft leaves Sheremetyevo.
    {"from": "SVO", "to": "ALG", "status": "unclear", "evidence": "listed",
     "source": "https://www.visa-algerie.com/air-algerie-le-retour-des-vols-vers-moscou-se-precise-voici-la-date-annoncee/",
     "extra_sources": [SVO_POSTPONED_2026_10_26]},
    # Seoul is the only announced return left in this collection. The four that sat
    # beside it, CKY-ALG, PVG-ALG, BZV-ALG and LOS-ALG, all left on 2026-10-30 on
    # their flights' own observed histories: see the operating rows above. Every
    # citation each of them rested on went with it, behind the history.
    {"from": "ICN", "to": "ALG", "status": "unclear", "evidence": "listed",
     "source": "https://www.visa-algerie.com/air-algerie-une-ligne-directe-vers-la-coree-du-sud-se-precise/"},
    # N'Djamena left this collection on 2026-11-21: AH 5370 was observed flying.
    # See the operating rows above.
    # Delhi, back in this collection on the Owner's decision of 2026-11-21, and it
    # knowingly bends section 10: see collection-rules.md section 37. The 2026 plan
    # was withdrawn in September (the reports are in `sources`), and AeroRoutes'
    # 19 Nov 2026 post reports a TENTATIVE relaunch "on 28MAR27 at the earliest,
    # currently listed until 08JUN27. Reservations for this remain unavailable."
    # That post is `source` because it is the current plan and the one page that
    # states what these rows ship: "AH3104 ALG1000 - 0015+1DEL 339 247" and
    # "AH3105 DEL0145 - 0735ALG 339 135", 3 weekly on the A330-900neo. The day
    # digits are AeroRoutes' Monday-is-1 notation, so the outbound leaves Algiers on
    # tue/thu/sun and the return leaves Delhi at 01:45 on mon/wed/fri, the night
    # the outbound lands, read off the filing rather than mirrored.
    # `evidence` stays `listed`: a tentative filing with no bookings open is the
    # lower boundary section 31 drew for Delhi in August, and nothing since has
    # raised it. India's ambassador's 7 Jul 2026 announcement follows the filing.
    {"from": "ALG", "to": "DEL", "flight": "AH 3104", "status": "unclear",
     "days": ["tue", "thu", "sun"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261119-ahns27del",
     "extra_sources": DEL_EXTRA_SOURCES},
    {"from": "DEL", "to": "ALG", "flight": "AH 3105", "status": "unclear",
     "days": ["mon", "wed", "fri"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261119-ahns27del",
     "extra_sources": DEL_EXTRA_SOURCES},
    # Bamako resumes, added 2026-12-11. Air Algérie last served Algiers-Bamako in
    # October 2024, so the old `alg-bko` Wikipedia row (listed, unclear) had fallen
    # out of section 2's 24-month window; these curated rows replace it, and
    # `seen` keeps the table from adding it back.
    #
    # The announcement is the airline's own: on 8 Dec 2026 Air Algérie posted
    # "Alger - Bamako - Alger" on its Facebook page with fares, and bookings are
    # open from 2 Jan 2027 (TSA, 9 Dec, which read the fares on the booking site).
    # The AeroRoutes filing of 2 Dec carries the operator, both legs, times and
    # numbers for NS27, from 28 Mar 2027, five weekly on 737s: "AH5326 ALG2100 -
    # 0035+1BKO 737 x25" and "AH5327 BKO0135 - 0650ALG 737 x36". That is what
    # separates `verified` from `listed` (the Kuwait-Amman reading, 2026-10-26).
    # x25 = not Tue or Fri; x36 = not Wed or Sat, which is the outbound's night
    # turn arriving after midnight, so the two day sets agree with each other.
    #
    # `days` is the NS27 filing. The January to March schedule behind the 2 Jan
    # start is not published; if the first flights run on other days, `days` goes
    # null until a tracker history shows the pattern. Promotion: first Landed
    # rotation, section 36.
    {"from": "ALG", "to": "BKO", "flight": "AH 5326", "status": "unclear",
     "days": ["mon", "wed", "thu", "sat", "sun"], "evidence": "verified",
     "source": "https://www.aeroroutes.com/eng/261202-ahns27bko",
     "extra_sources": ["https://www.tsa-algerie.com/air-algerie-ouvre-les-reservations-pour-alger-bamako-des-69-935-da/"]},
    {"from": "BKO", "to": "ALG", "flight": "AH 5327", "status": "unclear",
     "days": ["mon", "tue", "thu", "fri", "sun"], "evidence": "verified",
     "source": "https://www.aeroroutes.com/eng/261202-ahns27bko",
     "extra_sources": ["https://www.tsa-algerie.com/air-algerie-ouvre-les-reservations-pour-alger-bamako-des-69-935-da/"]},
    # Muscat and Athens, added 2026-12-11 on the Owner's decision (collection-rules
    # section 41), which knowingly bends section 10 as section 37 did for Delhi:
    # each rests on an AeroRoutes schedule filing alone, with no airline
    # announcement found. So every row is `listed`, never `verified`.
    #
    # Muscat (AeroRoutes, 8 Dec 2026, reservations not yet available): one weekly
    # A330-200 rotation each way, as AH4080 on both lines.
    #   Thu from 17 Jun 2027: "AH4080 ALG2300 - 0905+1MCT1035+1 - 1115+1DOH1245+1
    #   - 1720+1ALG 332 4", so ALG-MCT Thursday, MCT-DOH and DOH-ALG Friday.
    #   Sat from 19 Jun 2027: "AH4080 ALG2320 - 0725+1DOH0855+1 - 1125+1MCT1255+1
    #   - 1735+1ALG 332 6", so ALG-DOH Saturday, DOH-MCT and MCT-ALG Sunday.
    # Both Doha legs that touch Algeria already ship as operating rows (AH 4078 /
    # AH 4079), so they add frequencies to existing pairs and get no planned row;
    # the duplicate guard would refuse one. That leaves four rows. `flight` is the
    # one number the filing prints, never a guessed AH 4081 (section 33).
    {"from": "ALG", "to": "MCT", "flight": "AH 4080", "status": "unclear",
     "days": ["thu"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261208-ahjun27mct"},
    {"from": "MCT", "to": "DOH", "flight": "AH 4080", "status": "unclear",
     "days": ["fri"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261208-ahjun27mct"},
    {"from": "DOH", "to": "MCT", "flight": "AH 4080", "status": "unclear",
     "days": ["sun"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261208-ahjun27mct"},
    {"from": "MCT", "to": "ALG", "flight": "AH 4080", "status": "unclear",
     "days": ["sun"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261208-ahjun27mct"},
    # Athens (AeroRoutes, 18 Nov 2026): weekly 737-800 nonstop from 24 Dec 2026,
    # "AH3040 ALG1605 - 2000ATH 73H 4" and "AH3041 ATH2100 - 2315ALG 73H 4",
    # Thursday both ways. Promotion: first Landed rotation, section 36.
    {"from": "ALG", "to": "ATH", "flight": "AH 3040", "status": "unclear",
     "days": ["thu"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261118-ahdec26ath"},
    {"from": "ATH", "to": "ALG", "flight": "AH 3041", "status": "unclear",
     "days": ["thu"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261118-ahdec26ath"},
    # Warsaw (AeroRoutes, 27 Nov 2026): two weekly triangles through Budapest, as
    # AH2080 on both lines.
    #   Sun from 28 Mar 2027, 737-700: "AH2080 ALG0935 - 1325BUD1420 - 1540WAW1640
    #   - 1915ALG 73W 7", so ALG-BUD, BUD-WAW and WAW-ALG all Sunday.
    #   Tue from 30 Mar 2027, 737-600: "AH2080 ALG0930 - 1400WAW1500 - 1620BUD1720
    #   - 1920ALG 736 3", so ALG-WAW, WAW-BUD and BUD-ALG all Tuesday.
    # ALG-BUD and BUD-ALG already ship as operating rows (AH 2028), so the two
    # Budapest legs touching Algeria are extra frequencies and get no planned row.
    {"from": "BUD", "to": "WAW", "flight": "AH 2080", "status": "unclear",
     "days": ["sun"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261127-ahns27waw"},
    {"from": "WAW", "to": "ALG", "flight": "AH 2080", "status": "unclear",
     "days": ["sun"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261127-ahns27waw"},
    {"from": "ALG", "to": "WAW", "flight": "AH 2080", "status": "unclear",
     "days": ["tue"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261127-ahns27waw"},
    {"from": "WAW", "to": "BUD", "flight": "AH 2080", "status": "unclear",
     "days": ["tue"], "evidence": "listed",
     "source": "https://www.aeroroutes.com/eng/261127-ahns27waw"},
]

# Planned legs withdrawn before they ever operated. Kept as a record, not as
# data: `plannedRoutes()` is a claim that a route is coming, so a withdrawal has
# to remove the rows rather than restyle them. This is the one case where a
# planned route leaves the dataset, and it needs the same thing an arrival needs,
# a citable source, because section 7's "silence is never a negative" cuts both
# ways: what removes these rows is a source stating the withdrawal, never an
# empty probe.
#
#   ALG-DEL / DEL-ALG  Air Algérie withdrew the traffic-rights authorization
#                      request for the India route, reported 12 Sep 2026: "Air
#                      Algérie a retiré la demande d'autorisation pour la liaison
#                      prévue vers l'Inde". The three weekly A330-900neo
#                      rotations from 25 Oct 2026 that the 19 Jun schedule filing
#                      carried (AH3104/AH3105) are gone from the forward
#                      programme with the 11 Sep update.
#                      https://www.visa-algerie.com/air-algerie-reporte-le-lancement-dune-nouvelle-ligne-internationale/
#                      LEFT THIS SET on 2026-11-21: the Owner put both legs back
#                      in PLANNED on the 19 Nov 2026 tentative refiling for
#                      March 2027 (collection-rules.md section 37). The record
#                      above stays, because the withdrawal still happened.
WITHDRAWN = set()

# Wikipedia-table citations that say nothing about the row they are pinned to.
# The pass would otherwise carry them into `sources`, where they read as evidence
# for that leg. Each entry names the url to drop from that pair's table row; a url
# the row no longer carries fails the build, so a stale entry cannot sit here
# looking effective.
#
#   ALG-BEY  The table cites the 20 Jun 2026 algerie-eco report "Air Algerie prevoit
#            d'ouvrir des vols vers Delhi et Shanghai des l'hiver prochain" on its
#            Beirut row. It is about Delhi and Shanghai, not Beirut. Removed
#            2026-11-21; the row's `source` stays the APS suspension notice.
#   AAE-CDG  The table cited an air-journal piece about ASL Airlines France (#661).
#            The entry went 2026-12-18 when the July test (#663) put Air Algérie's
#            own AH 1544 on the leg, which shadows the table row.
MISCITED = {
    ("ALG", "BEY"): "https://algerie-eco.com/2026/06/20/air-algerie-prevoit-douvrir-des-vols-vers-delhi-et-shanghai-des-lhiver-prochain/",
}

# Pairs whose Wikipedia row names the WRONG airport of a multi-airport city, so a
# curated record above carries the same service under the right code. Without
# this the table re-adds the wrong endpoint as a `listed` row beside the corrected
# one and the map draws both.
#
#   BLJ-CDG  The table's citation is a 2017 routesonline piece about PROPOSED new
#            French routes, which is a plan and not an operating pair (section 11).
#            Batna's Paris service operates at Orly; see the BLJ-ORY / ORY-BLJ
#            records above.
#   ALG-TIP  Tripoli is two fields. Every report of the 28 Oct 2026 resumption that
#            names one names MITIGA, so the service ships as ALG-MJI / MJI-ALG. The
#            Wikipedia table carries no Tripoli row today; this entry is here so that
#            when one appears it cannot land on Tripoli International beside the
#            Mitiga rows and have the map draw both.
AIRPORT_CORRECTED = {("BLJ", "CDG"), ("ALG", "TIP")}

# Pairs the July test (#663, collection-rules.md section 43) removed: the table
# lists them with a citation, but nothing shows the leg flying in about the last
# 24 months or a published forward schedule (section 2). The reason is the
# record; the dated note is verification-2026-12-18-july-test.md. A key no table
# row carries fails the build, so a stale entry cannot sit here.
FAILED_JULY_TEST = {
    ("ORN", "SSH"): "one 2025 charter filing on one aggregator (AeroRoutes), the same filing that fails ALG-SSH (Insufficient, section 9)",
    ("ALG", "ADD"): "filed as Algiers-N'Djamena-Addis Ababa (AeroRoutes 6 Dec 2025), not a nonstop; ALG-NDJ ships",
    ("ALG", "AYT"): "one promo post, no schedule and no flight seen (Insufficient, section 9)",
    ("ALG", "NIM"): "no report of the leg flying since the 2023 announcement, and no schedule",
    ("ALG", "OPO"): "announced as coming soon; no launch, flight or schedule found",
    ("ALG", "VLC"): "announced 9 Jun 2026 for Thursdays and Sundays from 14 Jun (Algérie Eco, Observ Algérie); no report of it flying and no tracker history, and the 2024 run ended 13 Sep 2024, over 24 months ago (#672)",
    ("BSK", "ORY"): "cited to a 2011 airline page; Biskra's Paris outbound AH 1124 lands at CDG",
}

# Legs a citable, dated source says are not operating on AS_OF. The map is
# structural (section 2), so a suspension DIMS the arc and never deletes it: the
# record keeps its evidence tier and its place in `routes()`, and gains the status
# plus the source that dates the suspension. The override is applied to whichever
# collection carries the pair, so a pair listed by the Wikipedia pass does not
# need a curated duplicate just to change its status.
#
#   ALG-DXB  Air Algérie has not resumed its Algiers-Dubai service, suspended since
#   DXB-ALG  28 Feb 2026. The citation is now APS, Algeria's own press agency, on
#            6 Mar 2026: "Le Groupe Air Algérie annonce le maintien de la
#            suspension des vols à destination et en provenance de Doha, Beyrouth,
#            Amman et Dubaï, jusqu'à nouvel ordre." That replaces the 10 Sep 2026
#            airspace-closure report the pair shipped on, which is a stronger piece
#            of context but a weaker citation for this fact: the closure is about
#            UAE-registered aircraft, while the APS notice is the airline's own
#            suspension, dated, named per city and named in both directions. Doha
#            alone has since resumed (29 Sep 2026) and is in the operating
#            collection; Dubai, Beirut and Amman are still down.
#   ALG-BEY  The same APS notice names Beirut in both directions. It also settles a
#   BEY-ALG  live disagreement: several aggregators still advertise a weekly
#            Algiers-Beirut Air Algérie flight, and none of them is citable here,
#            while the notice that contradicts them is official and dated.
SUSPENDED = {
    ("ALG", "DXB"): "https://www.aps.dz/fr/economie/commerce-et-service/mmexsi27-maintien-de-la-suspension-des-vols-au-depart-et-a-destination-de-doha-beyrouth-amman-et-dubai",
    ("DXB", "ALG"): "https://www.aps.dz/fr/economie/commerce-et-service/mmexsi27-maintien-de-la-suspension-des-vols-au-depart-et-a-destination-de-doha-beyrouth-amman-et-dubai",
    ("ALG", "BEY"): "https://www.aps.dz/fr/economie/commerce-et-service/mmexsi27-maintien-de-la-suspension-des-vols-au-depart-et-a-destination-de-doha-beyrouth-amman-et-dubai",
    ("BEY", "ALG"): "https://www.aps.dz/fr/economie/commerce-et-service/mmexsi27-maintien-de-la-suspension-des-vols-au-depart-et-a-destination-de-doha-beyrouth-amman-et-dubai",
}

# Pairs a booking probe shows being flown by ANOTHER airline, with Air Algérie
# only selling seats on it. See collection-rules.md section 16.
#
# `codeshare.host_iata` is the OPERATING carrier; `partner_iatas` are the airlines
# marketing it. Read the host, never the flight number. ALG-IST and CZL-IST were
# excluded here on the opposite reading and were wrong: CZL-IST comes back as
# `TK 8666` with `host: "AH"`, which is Turkish marketing an Air Algérie flight,
# and TK's 8xxx range is exactly where marketing numbers live. A country probe
# then showed Air Algérie flying Istanbul four times a day each way. Both are
# restored to verified above.
#
# What survives is the case the rule was actually for: ALG-DOH returns QR 1380
# with `host: "QR"`, so Qatar flies it and Air Algérie merely sells it.
# ALG-DOH used to return only Qatar Airways metal. AH4078/AH4079 are now in
# Air Algerie's own forward inventory from 29 Sep 2026, so Doha moved to the
# explicit planned list above and no current pair remains excluded here.
CODESHARE_ONLY = set()

# Screened and found to be flown by ANOTHER airline entirely, with no Air Algérie
# leg at all, not even a codeshare. A published table listing Air Algérie on these
# is not enough to draw them: the probe returns Saudia and Royal Jordanian metal
# and nothing of Air Algérie's. They may be seasonal, Hajj-period or simply a
# table error, and either way an arc here would assert something unsupported.
OPERATED_BY_OTHERS = {
    # ALG-JED was here on two August probes that returned only Saudia (SV 0340 /
    # SV 0342). Removed 2026-11-28: AH 486 landed Algiers to Jeddah on Sat 21 Nov
    # 2026 on its own Flightradar24 history, which is Air Algerie metal on the
    # pair (section 39).
    # Amman, re-checked 2026-09-27 and still excluded in THIS direction. The
    # 2026-07-28 screen found RJ 0518 and no Air Algérie leg, and Air Algérie's own
    # Amman service has stayed suspended since. What changed is the other
    # direction: the announced Algiers-Kuwait-Amman-Algiers triangle flies AMM-ALG
    # on Air Algérie metal, so `amm-alg` ships as a planned route while nonstop
    # ALG-AMM stays out. The exclusion was never about the endpoint, it was about a
    # leg, which is why it survives the triangle rather than being repealed by it.
    ("ALG", "AMM"),   # RJ 0518, Royal Jordanian
    # Lille to Sétif and Tlemcen: the table's Air Algérie rows cite air-journal's
    # 6 Jan 2025 piece on ASL Airlines France, and ASL's own site sells the
    # Lille-Sétif nonstop. No Air Algérie flight on either pair (#663).
    ("QSF", "LIL"),   # ASL Airlines France
    ("TLM", "LIL"),   # ASL Airlines France
    # ALG-FCO was here, on a 14 Aug country-form probe that returned ONE Algeria to
    # Italy flight, ITA Airways, and no Air Algérie leg from any Algerian airport.
    # Removed 2026-10-09. It was a false negative, and the instructive part is
    # which rule caught it: section 20's country-form probe widened a silence into
    # a statement about a whole country, and section 7 says a silence is never a
    # negative at any width. ITA's own AZ-numbered nonstop surfaced that day and
    # Air Algérie's AH-numbered one did not, which told us about the probe's
    # coverage and nothing about the route. The 6 Jul 2026 trade post lists Rome
    # Fiumicino among the routes Air Algérie flew for the whole summer window,
    # before the exclusion was even written, and no source anywhere announces a
    # Rome launch or resumption, which is the shape of a standing route a probe
    # missed. ITA's AZ801/AZ802/AZ803 run as a separate, independently scheduled
    # service on the same city pair: two carriers on one pair, not a codeshare, and
    # no AH-numbered flight on it resolves to ITA metal. See LISTED above.
}


# Citation list (ADR 0002). Every row ships `sources`, an ordered list of the
# urls behind it whose first entry is always the row's `source`, so the
# single-citation field keeps its meaning and a reader gains the rest of the
# provenance instead of losing it. Plain urls: a reader opens them.


def attach_sources(row, record=None, suspended_from=None):
    """Build `sources` for one row: entry 0 is always its `source`."""
    record = record or {}
    urls = [row["source"]]
    if suspended_from:
        # A suspension notice becomes the row's `source`, so it leads the list,
        # and the citation the row arrived with stays behind it.
        urls.append(suspended_from)
    urls.extend(record.get("extra_sources", []))
    seen = []
    for url in urls:
        if not url.startswith("http"):
            raise SystemExit(f"{row['id']}: {url} is not a url")
        if url not in seen:
            seen.append(url)
    row["sources"] = seen


def haversine(a, b, c, d):
    p1, p2 = math.radians(a), math.radians(c)
    dp, dl = math.radians(c - a), math.radians(d - b)
    return 2 * 6371 * math.asin(math.sqrt(
        math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2))


def main():
    airports = json.load(open(os.path.join(DATA, "packages", "aviation", "data", "airports.json"), encoding="utf-8"))
    foreign = json.load(open(os.path.join(HERE, "foreign-endpoints.json"), encoding="utf-8"))
    wiki = json.load(open(os.path.join(HERE, "routes-wikipedia.json"), encoding="utf-8"))
    dest_iata = json.load(open(os.path.join(HERE, "destination-iata-cache.json"), encoding="utf-8"))
    # Per-language names from Wikidata (localize_endpoint_names.py). Every
    # endpoint must have one: shipping a single-language name is the bug this
    # file exists to fix, so a missing entry fails the build rather than
    # falling back to it.
    names = json.load(open(os.path.join(HERE, "endpoint-names.json"), encoding="utf-8"))

    def named(iata, name_fr, lat, lng, country):
        n = names.get(iata)
        if not n:
            raise SystemExit(f"{iata}: not in endpoint-names.json; run localize_endpoint_names.py")
        return {"iata": iata, "name": name_fr if name_fr is not None else n["name_fr"],
                "name_en": n["name_en"], "name_ar": n["name_ar"],
                "lat": lat, "lng": lng, "country": country}

    ep = {}
    for a in airports:
        if a.get("iata"):
            # The Algerian ends keep the aviation package's French house style
            # as `name`; only en/ar come from Wikidata.
            ep[a["iata"]] = named(a["iata"], a["name"], a["lat"], a["lng"], "DZ")
    for f in foreign:
        if f["iata"] in ep:
            continue
        # Foreign `name` was OurAirports English pretending to be the French
        # display field; the Wikidata French label replaces it. The lookup
        # happens inside named() so a missing IATA gets the actionable error,
        # not a bare KeyError evaluated before the call.
        ep[f["iata"]] = named(f["iata"], None, f["lat"], f["lng"], f["country"])
    dz = {a["iata"] for a in airports if a.get("iata")}

    routes, planned_routes = [], []
    skipped = {"no_endpoint": [], "codeshare": [], "domestic": [], "withdrawn": [], "lead_only": []}
    seen = set()

    def route_id(frm, to, carrier):
        # Air Algérie ids keep their published from-to form; any other Airline
        # flying the same leg gets its IATA code appended (ADR 0009, #660).
        base = f"{frm.lower()}-{to.lower()}"
        return base if carrier == "AH" else f"{base}-{carrier.lower()}"

    def add_curated_route(record, destination, evidence):
        carrier = record.get("carrier", "AH")
        key = (record["from"], record["to"])
        if record["from"] not in ep or record["to"] not in ep:
            skipped["no_endpoint"].append(key)
            return
        key = (*key, carrier)
        # Three curated collections can now name the same leg, and a leg in two of
        # them would emit two rows with one id, which build-routes.mjs rejects far
        # from the cause. Fail here, where the duplicate is.
        if key in seen:
            raise SystemExit(f"{key[0]}-{key[1]}/{carrier}: named by more than one curated "
                             f"collection; keep it in exactly one")
        seen.add(key)
        destination.append({
            "id": route_id(record["from"], record["to"], carrier),
            "from": record["from"], "to": record["to"], "carrier": carrier,
            "flight": record.get("flight"), "status": record["status"], "days": record.get("days"),
            "evidence": evidence, "source": record["source"],
            # Kept for the citation pass at the end of main(), which runs after
            # the suspensions so a row's list reflects the state it ships with.
            "_record": record,
        })

    for record in VERIFIED:
        add_curated_route(record, routes, "verified")

    for record in LISTED:
        add_curated_route(record, routes, record["evidence"])

    for record in DOMESTIC:
        # Section 44's invariants, checked here so a bad row fails loudly instead of
        # being skipped as "no endpoint" or shipping a tier the rules do not allow.
        leg = f'{record["from"]}-{record["to"]}/{record["carrier"]}'
        for end in (record["from"], record["to"]):
            if end not in ep or ep[end].get("country") != "DZ":
                raise SystemExit(f"{leg}: domestic-legs.json names {end}, not an Algerian airport")
        if record["evidence"] != "listed" or record.get("basis") not in ("czl-board", "trip.com"):
            raise SystemExit(f"{leg}: a domestic leg ships listed, on czl-board or trip.com (section 44)")
        add_curated_route(record, routes, record["evidence"])

    for record in PLANNED:
        add_curated_route(record, planned_routes, record["evidence"])

    miscited_used = set()
    failed_used = set()
    for r in wiki:
        if r["carrier"] != "Air Algérie":
            continue
        to = dest_iata.get(r["to_article"])
        frm = r["from_iata"]
        if not to:
            continue
        if to in dz:
            skipped["domestic"].append((frm, to)); continue
        key = (frm, to)
        if (frm, to, "AH") in seen:
            continue
        if key in CODESHARE_ONLY or key in OPERATED_BY_OTHERS:
            skipped["codeshare"].append(key); continue
        # A withdrawal removes the pair for good, so the Wikipedia table must not
        # put it back as a `listed` row the way it would any other absent pair.
        if key in WITHDRAWN or key in AIRPORT_CORRECTED:
            skipped["withdrawn"].append(key); continue
        if key in FAILED_JULY_TEST:
            failed_used.add(key)
            skipped["withdrawn"].append(key); continue
        if frm not in ep or to not in ep:
            skipped["no_endpoint"].append(key); continue
        source_urls = list(r["source_urls"])
        # The table can hold one pair twice, so a MISCITED url is matched per row
        # and checked once over the whole table, after the loop.
        if key in MISCITED and MISCITED[key] in source_urls:
            source_urls.remove(MISCITED[key])
            miscited_used.add(key)
        # A row the table cites nothing for would ship with the article itself as
        # its source, and Wikipedia is a lead, never a source (#661). The leg stays
        # out until a curated collection carries it on a page that can vouch for it;
        # the July test (#663) is where such legs are settled. A suspended leg is
        # the exception: it ships on the citable suspension, applied below.
        if not source_urls and key not in SUSPENDED:
            skipped["lead_only"].append(key); continue
        seen.add((frm, to, "AH"))
        # "begins"/"resumes" means announced but not yet flying, which the locked
        # scope says is a SEPARATE collection rather than a status: a planned
        # route must never be drawn like an operating one, and must never count
        # toward the destination figure. Without this the Shanghai launch was
        # being drawn as a solid arc alongside routes that actually fly.
        planned = any(n in r["notes"] for n in ("begins", "resumes"))
        status = "unclear"
        if "seasonal" in r["notes"]:
            status = "seasonal"
        (planned_routes if planned else routes).append({
            "id": route_id(frm, to, "AH"),
            "from": frm, "to": to, "carrier": "AH",
            "flight": None, "status": status, "days": None,
            "evidence": "listed",
            "source": source_urls[0] if source_urls else None,
            "source_is_the_table": False,
            "listed_at": r["from_article"],
        })

    for key in MISCITED.keys() - miscited_used:
        raise SystemExit(f"{key[0]}-{key[1]}: MISCITED names a url no table row "
                         f"cites; drop the entry")
    for key in FAILED_JULY_TEST.keys() - failed_used:
        raise SystemExit(f"{key[0]}-{key[1]}: FAILED_JULY_TEST names a pair no table "
                         f"row reaches; drop the entry")
    # The July test settles every table row: a leg is curated, failed, or
    # suspended. A table row that reaches `routes` any other way has not been
    # tested, whatever status the table's notes gave it (ALG-VLC shipped
    # `seasonal` on a Budapest article, #672), so it must go through the test
    # before it ships. That holds for `planned_routes` too: a table row noted
    # "resumes" is no more tested than one noted "seasonal". A suspended table row is settled too: the override below
    # sets its status. Curated rows are not checked here: sections 9 and 39 let a
    # curated leg ship `unclear` on its own evidence.
    untested = [f"{r['from']}-{r['to']}" for r in routes + planned_routes
                if "listed_at" in r and (r["from"], r["to"]) not in SUSPENDED]
    if untested:
        raise SystemExit(f"{' '.join(untested)}: a Wikipedia table row with no July "
                         f"test; curate it, fail it or suspend it "
                         f"(collection-rules.md section 43)")

    # Suspensions are applied last, over whichever collection carries the pair, so
    # a citable "this is not flying" only has to name the leg. A key that matches
    # nothing is a stale override, not a silent no-op: fail instead. A key names an
    # Air Algérie leg; another Airline's suspension would need its own keyed entry.
    for key, url in SUSPENDED.items():
        hits = [r for r in routes + planned_routes
                if (r["from"], r["to"]) == key and r["carrier"] == "AH"]
        if not hits:
            raise SystemExit(f"{key[0]}-{key[1]}: SUSPENDED names a leg the dataset "
                             f"does not carry; drop the override or add the leg")
        for r in hits:
            r["status"] = "suspended"
            r["_suspended_from"] = r["source"]
            r["source"] = url
            r["source_is_the_table"] = False

    # Citation lists, last, so each one describes the row as it ships: `sources`
    # entry 0 is the row's `source`, and the rest is the provenance a single
    # string could never hold (ADR 0002).
    for r in routes + planned_routes:
        attach_sources(r, r.pop("_record", None), r.pop("_suspended_from", None))

    used = sorted({c for r in routes + planned_routes for c in (r["from"], r["to"])})
    endpoints = [ep[c] for c in used]

    # Sanity: no arc may be zero-length or absurdly long for a nonstop.
    for r in routes + planned_routes:
        a, b = ep[r["from"]], ep[r["to"]]
        km = haversine(a["lat"], a["lng"], b["lat"], b["lng"])
        r["great_circle_km"] = round(km)
        if km < 50:
            raise SystemExit(f"{r['id']}: {km:.0f} km apart, that is not a route")

    out = {
        "as_of": AS_OF,
        "routes": sorted(routes, key=lambda r: r["id"]),
        "planned": sorted(planned_routes, key=lambda r: r["id"]),
        "endpoints": endpoints,
    }
    path = os.path.join(HERE, "route-dataset.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write("\n")

    ver = sum(1 for r in routes if r["evidence"] == "verified")
    lis = sum(1 for r in routes if r["evidence"] == "listed")
    unsourced = sum(1 for r in routes if not r["source"])
    print(f"wrote {len(routes)} routes ({ver} verified, {lis} listed) "
          f"across {len(endpoints)} endpoints -> {path}")
    print(f"  listed routes with no citation: {unsourced}")
    print(f"  skipped: {len(skipped['codeshare'])} codeshare-only, "
          f"{len(skipped['domestic'])} domestic, {len(skipped['no_endpoint'])} without an endpoint, "
          f"{len(skipped['withdrawn'])} withdrawn or corrected, "
          f"{len(set(skipped['lead_only']) - {(f, t) for f, t, _ in seen})} with only Wikipedia behind them: "
          f"{' '.join(f'{a}-{b}' for a, b in sorted(set(skipped['lead_only']) - {(f, t) for f, t, _ in seen}))}")
    print(f"  planned (announced, not yet flying): {len(planned_routes)}"
          + (f" -> {', '.join(r['id'] for r in planned_routes)}" if planned_routes else ""))
    print(f"  longest arc: {max(r['great_circle_km'] for r in routes)} km")


if __name__ == "__main__":
    main()
