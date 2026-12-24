# Roadmap

Open work on the data side. The app has its own roadmap at
[`geoalgeria.com/docs/ROADMAP.md`](https://github.com/yasserstudio/geoalgeria.com/blob/main/docs/ROADMAP.md);
items here are the ones whose work lives in **this** repo, even when the symptom
shows up in the app.

Every item states what it costs and what is genuinely unknown, so nothing here
reads as further along than it is.

---

## Contract

- [x] **`@geoalgeria/telecom` migrated to the v2 contract** (2.0.0): the
  coverage points ARE GeoRecords (operator-published presence points, every one
  geocoded), so the flat contract fit once the layout flattened to
  `data/5g-<operator>.json` and the union file was dropped in favour of
  `entities[]`. _(logged 2026-07-28, resolved 2026-07-31)_

## Aviation

- [ ] **Scheduled flight duration per route.** Asked for on the route card and
  refused, correctly: there is no duration field, and none of the 305 routes
  in `@geoalgeria/aviation` 3.0.0 carries one. The great-circle
  duration check used during verification was computed and discarded. Deriving a
  duration from distance would put a fabricated number beside sourced ones. Wants
  scheduled block times collected per route from a citable source.
  _(logged 2026-07-28)_

- [ ] **149 of 284 operating legs are `listed` rather than `verified`** (127 Air
  Algérie, 22 Domestic Airlines), and 39 operating legs have no recorded return.
  `listed` means a published table names the carrier serving the pair without
  confirming the carrier operates it. The screen + confirm pipeline exists now
  (`research/_flight-routes/screen_returns_soar.py`, hypotheses only, then
  citable confirmation); open-ended collection, better run as background.
  _(logged 2026-07-28, counts refreshed 2026-12-24)_

- [x] **Settled: `blj-cdg` was Orly all along.** Three independent
  flight-tracking aggregators name ORY for both AH1120 and AH1121 and nothing
  current names CDG, which is section 9's Reported tier. So `blj-cdg` is
  corrected to `blj-ory`, the `ory-blj` return leg ships, each direction cites
  its own route page, and the Wikipedia row for the old pair is guarded so the
  table cannot re-add it. parisaeroport.fr still blocks automated fetches and its
  Air Algérie page names no city, so the hoped-for single official source was
  never obtained. Detail in
  `research/_flight-routes/verification-2026-09-27.md`.
  _(logged 2026-07-29, resolved 2026-09-27)_

- [ ] **`alg-ber` / `ber-alg` move from Monday to Sunday on 25 Oct 2026.** The
  winter programme keeps the Algiers-Berlin weekly nonstop and changes its day
  ([visa-algerie, 20 Sep 2026](https://www.visa-algerie.com/air-algerie-la-nouvelle-ligne-vers-leurope-maintenue-sans-escale-en-hiver/)).
  `days: ["mon"]` is right for the 2026-09-27 snapshot, so this is a one-line edit
  plus an `as_of` bump at the next pass, not a correction to make now.
  _(logged 2026-09-27)_

- [x] **The winter programme's launch dates, to flip on the release-day pass.**
  Every row below is `planned` on the 2026-10-02 snapshot because its launch date
  is still ahead. Each flips to the operating collection only on a dated report
  that it flew, never because the date arrived: `alg-cky` / `cky-alg` (25 Oct),
  `alg-bzv` / `bzv-alg`, `abv-los`, `alg-pvg` / `pvg-alg`, `alg-kwi` / `kwi-amm` /
  `amm-alg` (26 Oct), `alg-mji` / `mji-alg` (28 Oct), `alg-los` / `los-abv`
  (29 Oct). `alg-svo` / `svo-alg` carried an announced 2 Oct resumption with no
  report of a first flight, so they are the first to re-check. Detail in
  `research/_flight-routes/verification-2026-10-02.md`.

  First-flight pass of 2026-10-26 (`verification-2026-10-26.md`): two legs flipped,
  `alg-cky` on two Guinean reports of the inaugural landing at Ahmed Sekou Toure and
  `alg-pvg` on the inaugural rotation's departure from Algiers, reported by APS and
  observalgerie. The other fourteen stay planned, each with its own re-check date:
  `cky-alg`, `alg-bzv` / `bzv-alg` and `abv-los` after 27 Oct, `los-alg` and
  `pvg-alg` after 28 Oct, `alg-kwi` / `kwi-amm` / `amm-alg` after 27 Oct, `alg-mji` /
  `mji-alg` after 29 Oct, `alg-los` / `los-abv` after 30 Oct. The Kuwait triangle
  also gained its filed flight number, `AH 4064`, and the Kuwait and Amman departure
  days, off the AeroRoutes NW26 filing of 29 Jun 2026 that this file already cites
  for the Douala and Libreville returns. `AS_OF` stays 2026-10-09: the pass re-read
  the six announced lines, not the winter schedule.

  Re-check of 2026-10-28 (`verification-2026-10-28.md`): `alg-mji` flipped on the
  inaugural `AH 4006` of 28 Oct, departure and Mitiga arrival both reported. The
  other fifteen stay planned with nothing found, all to re-check on 30 Oct, when
  `AS_OF` moves together with the Douala/Libreville NW26 numbers (Owner,
  2026-10-28). `alg-svo` / `svo-alg` stay planned with the Russian ambassador's
  26 Oct "early next year" interview cited; Berlin keeps Monday until a report
  dated on or after a Sunday flight (BER's own page says Sunday from 1 Nov, the
  filing from 25 Oct).

  Winter-launch pass of 2026-10-30 (`verification-2026-10-30.md`): **nine legs
  flipped**, each on its own flight's observed Flightradar24 history, under the
  Owner's rule of 30 Oct that a tracker's history is first-flight evidence
  (`collection-rules.md` section 36). The four returns `pvg-alg`, `cky-alg`,
  `mji-alg` and `bzv-alg`, the `alg-bzv` outbound, and all four remaining Nigeria
  sectors, `alg-los`, `los-alg`, `abv-los` and `los-abv`, which closes both
  triangles. Five rows gained or corrected a field no publisher gave: `cky-alg`
  mon/wed/fri and `bzv-alg` tue/thu/sun where `days` was null, each a day after
  its outbound; `abv-los` mon to tue and `los-abv` thu to fri, off the rotation
  day onto their own departure day, both also gaining `AH 5354`; `mji-alg` its
  first flight number, `AH 4007`. This item is now RESOLVED: every row it listed
  is operating, except the Kuwait-Amman rotation and `alg-svo` / `svo-alg`, which
  have their own entries below.

  `AS_OF` does NOT move, which corrects the 28 Oct plan: this pass read
  first-flight questions only, so Berlin's day, Doha and the Douala/Libreville
  numbers are still unread and go with the pass that re-reads the network.
  _(logged 2026-10-02, part-resolved 2026-10-26 and 2026-10-28, resolved 2026-10-30)_

- [x] **Flightradar24 pass of 2026-11-21, two reads** (`verification-2026-11-21.md`,
  section 36). Eighteen flights read on their own histories, with each Landed
  row's landing time and registration kept in the note. `alg-ndj` leaves planned
  (AH 5370). New legs: `ndj-alg`, `aae-jed`, `alg-bod`, `qsf-cdg`, `orn-cdg`,
  `lil-alg` and Geneva both ways (`alg-gva`, `gva-alg`, a new endpoint). Seven
  move from `listed` to `verified`: `czl-ist`, `czl-nce`, `cfk-mrs`, `qsf-ory`,
  `orn-lil`, `alg-ory` and `alg-lil`. Strasbourg: `sxb-alg` operates and both legs
  carry tue/sat. Routes are 178 nonstop and 9 planned, 80 endpoints; `as_of`
  stays 2026-10-09 because the pass read flights, not the network.
  _(logged and resolved 2026-11-21)_

- [x] **`alg-jed` on AH 486, re-check after 22 Nov 2026.** The 28 Nov read
  (`verification-2026-11-28.md`) shows the Sat 21 Nov Algiers to Jeddah sector
  Landed on 7T-VKJ. `alg-jed` ships `unclear` with null days and `ALG-JED` leaves
  `OPERATED_BY_OTHERS` (section 39, Owner decision). Doha was read the same day:
  one Landed rotation each way, Tue 24 Nov, the rest Canceled, so no daily
  service and no change. Routes are 179 nonstop and 9 planned, 80 endpoints.
  _(logged 2026-11-21, resolved 2026-11-28)_

- [ ] **Four planned destinations to promote when they fly** (#411, sections 40
  and 41). Bamako (`alg-bko`, `bko-alg`) is `verified` on Air Algérie's own
  announcement, with bookings from 2 Jan 2027. Athens, Muscat and Warsaw are
  `listed` on AeroRoutes schedule filings, on the Owner's decision of
  11 Dec 2026. Promote each one to `routes()` only on a dated report that it
  flew (section 36): Athens after 24 Dec 2026, Bamako after 2 Jan 2027, Warsaw
  after 28 Mar 2027, Muscat after 17 Jun 2027. Routes are 178 nonstop and 21
  planned, 83 endpoints.
  _(logged 2026-12-14)_

- [ ] **The Kuwait-Amman rotation has no tracker data at all, re-check after 3 Nov
  2026.** `AH 4064` and `AH 4065` were both looked up on Flightradar24 on 30 Oct
  and neither number carries any history or any schedule. `alg-kwi`, `kwi-amm` and
  `amm-alg` stay planned on the AeroRoutes NW26 filing of 29 Jun 2026, unchanged.
  An empty tracker page is a silence and not a negative: it is equally compatible
  with a one-weekly Monday rotation that has not started and with one flying under
  a number the filing does not give. The carrier's 24 Oct communique naming five
  new lines also omits Kuwait, and no page says it is cancelled.
  _(logged 2026-10-30)_

- [ ] **`alg-svo` / `svo-alg`: a filed schedule appeared, re-check after 3 Nov
  2026.** Flightradar24's Sheremetyevo page lists AH 3000, Algiers to SVO, as
  scheduled, arriving 2 Nov 03:10, 4 Nov 03:10 and 6 Nov 15:05. Nothing has flown,
  so both rows are unchanged, but it contradicts the Russian ambassador's 26 Oct
  "early next year" interview and reads the departures as sun/tue/thu where the
  rows carry mon/wed/fri off the 6 Sep report. Read AH 3000's history after
  3 November; if it flew, set `days` off the observations, never off the schedule.
  _(logged 2026-10-30)_

- [x] **`alg-ndj` may be stale in the other direction.** Algiers to N'Djamena first
  flew on 21 Oct 2025 (APS), so the 22 Jun 2026 filing the planned row rests on may
  be an extension of a line already operating rather than a launch, in which case
  the leg should be operating and not planned. Pulling the other way, the winter
  2026-27 reports drop the N'Djamena stop from the Douala routing (observalgerie,
  22 Oct 2026, matching the Cameroonian regulator's 14 Oct approval). Both need the
  pass that re-reads the network, which is the same pass that moves `as_of`. Batch
  2026-16.
  Resolved 21 Nov 2026: AH 5370 Landed on Sat 14 and Wed 18 Nov, so the row
  operates (wed/sat) and `ndj-alg` (AH 5371) joins it.
  _(logged 2026-10-30, resolved 2026-11-21)_

- [ ] **`alg-doh` / `doh-alg` go daily on 25 Oct 2026.** The resumed service runs
  three weekly, Sun/Tue/Fri, and the same reports announce a daily programme from
  25 October
  ([visa-algerie, 27 Sep 2026](https://www.visa-algerie.com/air-algerie-accelere-sur-le-qatar-avec-des-vols-quotidiens-des-octobre/)).
  `days: ["sun", "tue", "fri"]` is right for the 2026-10-02 snapshot, so this is a
  one-line edit plus an `as_of` bump at the next pass, the same shape as the
  Berlin item above.

  Checked 2026-10-26: still open. Everything readable on the seven-weekly schedule
  predates the date it starts, and nothing dated on or after 25 October reports the
  daily programme in effect, so `days` is unchanged. Re-check after 1 Nov 2026.
  _(logged 2026-10-02, re-checked 2026-10-26)_

- [ ] **Screened positive, awaiting a citable source: IST -> ORN** (AH3025
  en-route during the 2026-07-29 screen; istairport.com timed out, aeroroutes
  has no article). One departures-board row upgrades it.
  _(logged 2026-07-29)_

- [ ] **Next pass: 2.9.0 citation sweep.** `@geoalgeria/aviation` 2.8.0
  shipped 157 nonstop + 20 planned; the open citation gaps are 17 legs
  resting on a single aggregator that need an airport-side source, Lille
  and the Hajj charters needing a second source each, and 69 uncited legs,
  mostly to/from Paris. Same pass picks up the 25-29 Oct planned-to-operating
  flips above (Berlin's Monday-to-Sunday day change, Doha going daily,
  Tripoli MJI) plus Douala/Libreville's NW26 flight numbers and the
  N'Djamena route, none of which flip on the date alone, only on a dated
  report that they flew.
  Since: Tripoli flipped 30 Oct, N'Djamena and both Lille legs out of Algiers
  are `verified` on their Flightradar24 histories (21 Nov). Doha going daily
  was not observed on the 28 Nov read (`verification-2026-11-28.md`).
  _(logged 2026-10-09, updated 2026-11-28)_

- [ ] **Foreign carriers.** `@geoalgeria/aviation` 3.0.0 covers Air Algérie and
  Domestic Airlines. Foreign carriers also fly nonstop from Algeria and are not
  collected yet; they are planned for batch 2026-22.
  _(logged 2026-07-28, updated 2026-12-24)_

## Core dataset (geoalgeria)

- [ ] **`code_commune` duplicates are ingestion corruption, not a scheme.**
  34 duplicated code groups (79 rows); in 33 of them every colliding row also
  shared one identical postal_code, the signature of a forward-fill bug in the
  original ingestion. The code is the pre-2026 ONS code and was never meant to
  collide. Needs a per-row re-derivation against an ONS table. The POSTAL half
  of this item shipped 2026-08-07 (1.3.0, PR #168): codes are now derived from
  each commune's own Algérie Poste offices (`scripts/fix-commune-postal-codes.mjs`,
  rerunnable), zero duplicate postal codes remain, and the wilaya-prefix
  question resolved itself by policy: the operator keeps mother-wilaya
  prefixes for reform daughters, so we do too. `code_commune` itself is still
  the open half. _(logged 2026-07-29; postal half shipped 2026-08-07)_

- [ ] **Arabic name hygiene surfaced by the 2026-08-13 snippet audit.** The
  tatweel half **shipped 2026-10-01** (ticket #239): 22 commune `name_ar`
  values carried decorative tatweel/kashida characters
  (`أيت عقـواشة`, `بنــــي زمنزار`, ...) that render as broken typography in
  search snippets, 21 in wilaya 15 and Drean in wilaya 36, and the app had
  stripped them in its own committed copy. They are now stripped at source in
  all eleven carriers by `scripts/fix-commune-name-ar.mjs`, with Souk El
  Tenine's definite article repaired alongside them, and
  `test/commune-name-ar.test.mjs` holds the floor at zero so a regeneration
  cannot resurrect them. The daira half is resolved too: the Daira audit
  (#360, PR #353) gave `dairas.json` a `name_ar` with its `name_ar_source` for
  548 of 551 Dairas, read from decrees 21-198, 26-253, 26-112 and 91-306 or
  the seat Commune; the other 3 stay null rather than guessed, so the Arabic
  daira clause can return wherever a name exists.
  _(logged 2026-08-13; tatweel half shipped 2026-10-01; daira half 2026-11-21)_

- [x] **4 communes disagreed with the app file by tens of km** (Souama w15,
  Sidi Demed w67, M'fatha w67, Ouled Sidi Brahim w68): same name and wilaya,
  coordinates ~1 degree apart, and which side was right was unresolved.
  **Closed 2026-10-01.** Three of the four were settled by the 2026-09-27 and
  2026-09-29 commune-centre audits, which verified every centre against its own
  OpenStreetMap commune boundary and corrected it there
  (`research/_commune-centres/`); the app's remaining disagreement on Ouled Sidi
  Brahim was point-in-polygon tested on the Web side and the app's value fell
  outside wilaya 68 while this package's fell inside (ticket #179). There is no
  app file to disagree with any more: ticket #239 retired the Web fork of this
  table, and the app now serves this package's `algeria.json` byte for byte.
  _(logged 2026-07-29, closed 2026-10-01)_

- [ ] **39 records across packages sit geographically inside El Aricha (63)
  but still carry wilaya_code 13 or 22**, the boundary warnings the El Aricha
  fix surfaced (measured 2026-08-09, pre-fix): sports 16, jeunesse 9, poste 9,
  mosquees 3, formation-professionnelle 2, telecom 1. The packages whose
  wilaya is derived from coordinates self-correct at their next regeneration
  now that the boundary is fixed, `containingWilayaCode` resolves them to 63
  automatically. sports, jeunesse and poste instead take the wilaya their
  ministry source declares, and those sources still say the pre-reform
  wilaya, so a rebuild alone will not fix them; they need a deliberate
  reconciliation pass against El Aricha's new extent. Not fixed in this PR.
  _(logged 2026-08-09)_

- [ ] **Coordinate review engine, P2 to P4**, follow-ups to the coordinate
  review by independent votes (data ADR 0001, PR #252): import Owner verdicts
  from the review page into the ledger as Owner Votes so the page reads the
  engine's own Review queue; run sector records through the same voting module
  into `quality/overrides/`, starting with the ambiguous rows the 2026-10 wilaya
  triage left (poste 55, tourisme 40, protection-civile 24); a weekly scheduled
  drift watch that refreshes snapshots, re-votes accepted points and opens an
  issue on change. The replay test reads live package records for its
  record-median Vote, so any data change shifts its evidence by metres: freeze
  that input per run.
  _(logged 2026-10-01, updated 2026-10-03)_

- [x] **`communes.csv` and `communes.geojson` disagree with `algeria.json` on
  187 commune postal codes**: 132 where the table is null and the mirror has a
  value, 54 where both differ, 1 the other way.
  `scripts/fix-commune-postal-codes.mjs` wrote only the four JSON tables,
  never the geojson/csv/sql/ecommerce mirrors, so consumers of those mirrors
  read wrong postal codes. The script writes all eight carriers now, under the
  from/to refusal contract of `fix-commune-centres.mjs`, and
  `test/commune-postal-carriers.test.mjs` fails on any disagreement. The
  table's 132 nulls were stale: the Algérie Poste capture was reconciled with
  the current 69 wilayas after that run, so re-deriving fills 135 communes and
  replaces none.
  _(logged 2026-10-01, closed 2026-10-13)_

- [x] **`fix-jo-corrections.mjs` writes CSV and SQL outside `--target`**: its
  CSV/SQL/ecommerce writers ran at module top level against
  `packages/dataset/data` unconditionally, even under `--target`. The output
  queue drops anything that is not a `--target` when one is given, `--root`
  still moves the whole run to another checkout, and
  `test/jo-corrections-target.test.mjs` drifts all 20 outputs in a throwaway
  copy and fails if any of them is written.
  _(logged 2026-10-01, closed 2026-10-13)_

- [ ] **The `phone_code` of wilayas 1 to 58 has no established official source.**
  The 2026 cohort (59 to 69) now carries its evidence in
  `data/phone-code-provenance.json`, and the answer there is `null`: ARPCE
  allocates numbering resources under the ten-digit *plan national de
  numérotation* of 22 February 2008, whose geographic digits identify a numbering
  zone rather than a wilaya, and has published no allocation for the eleven; the
  creating texts are silent on numbering; Algérie Télécom has announced none. The
  58 codes the dataset already ships predate that ledger and were never traced to
  a JORA text, an ARPCE decision or an operator notice, and the commonly
  circulated per-wilaya table is community-compiled with no citations of its own.
  Every one of the ten wilayas the 2019 reform created carries exactly its mother
  wilaya's code, which is the signature of a derivation rather than a source. The
  work is to trace all 58 to an official text, or to say in the README that they
  are unsourced. Not a correction to make blind: the values are probably right in
  practice, and changing one without a source would be the same mistake twice.
  _(logged 2026-10-01, from the #235 source hunt)_

- [ ] **Follow-ups from the #288 postal review (batch 2026-13).** The wilaya
  half **shipped 2026-10-21** (geoalgeria 2.4.0, tracker #293): wilayas 49 to
  69 now publish their chef-lieu commune's postal code on every carrier, with a
  carrier-agreement test, so wilaya 59 no longer reads 59000 against Aflou's
  03001. Still open: 13
  communes keep (rule 2) a code belonging to one of their own offices other
  than the eponymous one (Tamantit, Bouzeghaia, Gosbat, Taourit Ighil,
  Taghzout, Ouled Rached, Sidi M'hamed w16, Casbah, Oued Ferragha, Hassiane,
  Machroha, Nezla, Zaouia El Abidia), listed as `RULE_2_KEEPS` in
  `test/commune-postal-eponymous.test.mjs`; each needs a source check. Also
  verify Mohamed Belouzdad 1604 -> 16244 (rule-3 branch, over 16009 HC)
  against an external directory. _(logged 2026-10-13, tracker #293; wilaya half
  shipped 2026-10-21)_

## Generators

- [ ] **A corrupt source coordinate silently rewrites a record's identity, and
  nothing asserts against it.** `attachCommune` derives wilaya and commune from
  the point, overwriting whatever the source declared, and for packages whose
  ids encode the wilaya it then decides the id too. So one bad longitude moves a
  record to the wrong wilaya, renames it after the commune it landed in, and
  changes its public join key, all without a warning. Seven `gares-routieres`
  stations shipped that way: Tindouf (2.1.0), then SEBDOU, MAGHENIA, EL OUED,
  AIN SEFRA, NAAMA and RELIZANE. Every one of the seven was detectable from data
  already in the record: `refs.sogral` encodes SOGRAL's own wilaya, and it
  disagreed with the derived `wilaya_code` in all seven. The guard is a test
  asserting that agreement, allow-listing the 11 records where the disagreement
  is legitimate (SOGRAL ids predate the 2019/2021/2026 reforms, so Touggourt is
  coded 30, Timimoun 01, Aïn Oussara 17). The same shape generalizes: any
  package whose source declares an administrative code should fail when the
  spatial join contradicts it, rather than silently preferring the point.
  _(logged 2026-08-13)_

- [ ] **The commune join has the same silent-rewrite problem one level down,
  with a correct coordinate.** Communes have no polygons, so `attachCommune`
  assigns the nearest commune centre within the containing wilaya, and a
  station between two centres lands on the wrong one without a warning:
  GHERDAIA published as "Dhayet Bendhahoua" on a 110 m margin until a reader
  reported it (four such labels fixed in the PR that logs this). The tell is
  again data already in the record: the source's own `city` field named the
  correct commune in all four. The guard is the wilaya one's sibling: flag any
  record whose joined commune disagrees with a commune the source itself
  names, then reconcile against OSM's admin_level-8 boundary and override only
  when boundary and source agree against the join. Four three-way cases
  (BISKRA, ALGER, ALI MENDJILI, BOUHNIFIFIA) are documented next to
  `COMMUNE_FIX` in the gares-routieres fetch as deliberately unresolved.
  _(logged 2026-08-14)_

- [x] **Nearest-centroid fallback can cross a boundary**, fixed in the shared
  helper: `attachCommune` now resolves the containing wilaya by point-in-polygon
  against the 69 boundaries first and restricts the centroid search to it, so
  the join can never cross a wilaya boundary (commune-level containment stays
  best-effort; commune polygons don't exist). Data effects land at each
  package's next refresh: the 3 known ooredoo records (documented in their
  coverageNote) repair themselves on the next ooredoo fetch. Per-package local
  copies of `nearestCommune` (djezzy, ooredoo, culture, ecoles,
  enseignement-superieur) converge on the shared helper as those packages are
  touched. _(logged 2026-08-01, fixed 2026-08-03)_

- [ ] **Ferroviaire regeneration drifts from the committed dataset.** Discovered
  while testing the fix above: re-running `packages/ferroviaire/scripts/fetch.mjs`
  on today's committed research/ferroviaire raws produces 233 coordinate
  changes, 232 name changes and 18 id add/removes against the committed data:
  the OSM↔Wikidata merge no longer reproduces what shipped, and the per-wilaya
  sequential ids reshuffle (the id-churn class the v2 generator rework
  eliminated elsewhere). Until diagnosed, do NOT regenerate ferroviaire; the
  regeneration was reverted and only the helper fix shipped.
  _(logged 2026-08-03)_

- [x] **`carryOverIds` does not persist retirements, so a retired id becomes
  reusable one survey later.** The reserve set is built from the committed file
  alone (`scripts/lib/v2-transforms.mjs:978`), so an id only stays protected
  while the record that held it is still in the data. Once a release that drops
  a record merges, that id is absent from the next run's `committed`, and the
  re-home loop preferentially fills the lowest free slot, so it actively hands
  the gap to an unrelated new record. Reproduced end to end on pharmacies: with
  the 2026-08 data committed, a synthetic new Ghardaïa pharmacy is assigned
  `47-00001`, the id that belonged to a different pharmacy removed in that same
  release. Latent gaps already sit in the committed data: `16-00454` in ecoles,
  and `30-005`, `30-010`, `58-003` in protection-civile. Note the widths, these
  are the real committed ids. Fix shape: persist retirements, either a
  per-package `retired-ids.json` or a `reserved` parameter seeded into the set
  at `v2-transforms.mjs:978`, plus a run N+1 case in
  `test/carry-over-ids.test.mjs`. The current shrink test only models run N, so
  it asserts the retired id is not reused within a single run and cannot catch
  this. The 2.1.0 pharmacies release retired ids `44-00029` and `47-00001`, so
  the next pharmacies re-survey WILL reuse them unless retirements are
  persisted first; this item now gates that re-survey.
  Fixed with persistent `retired-ids.json` ledgers, a run N+1 regression test,
  and a release gate that rejects any retired id appearing in live data.
  _(logged 2026-08-08, fixed 2026-08-30)_

- [ ] **pharmacies is the last generator bypassing `writePackageV2`.**
  `packages/pharmacies/scripts/fetch.mjs` hand-rolls `buildMetadata` + `toCSV` +
  `toGeoJSON` and has no `writeCapture` source capture, so it skips
  `validateRecords`, `demoteSharedPoints`, the source-declared check, atomic
  writes and `colsFor`. Two defects traced to exactly that during the 2026-08
  re-survey: ids churned because nothing called `carryOverIds`, and
  `evidence_type` silently vanished from the OpenStreetMap source because
  `buildMetadata` passes `sources[]` through verbatim. Both were patched in
  place; the durable fix is to migrate the package onto the shared writer, after
  which the `evidence_type` pin becomes redundant but harmless. Its local
  `attachCommune` also predates the boundary guard in the entry above.
  _(logged 2026-08-08)_

- [ ] **The schema `build.js` citation template joins name and licence with an
  em dash character** (`packages/schema/src/build.js:247`), which regenerates
  into every package's `dataset-metadata.json` descriptor.
  Deferred out of the cliniques branch on purpose. A repo-wide 3-line sweep,
  worth doing at the next coordinated bump rather than alone.
  _(logged 2026-08-09)_

- [x] **Decided and shipped 2026-10-21: the en dash (U+2013) in published
  names folds to " - "** (batch 2026-14, tracker #294). The name gate in
  `scripts/lib/no-em-dash.mjs` covers U+2013, every generator folds it, cnep-156
  reads Aïn Azel, cliniques and pharmacies `cleanName` use `withoutEmDash`, and
  livraison is inside the gate. The original note follows. #287 bans the em dash in published names, but
  486 name-keyed values across 10 packages use an en dash in the same
  separator role (culture 315, enseignement-superieur 106, aviation 29, sante
  23, and others), for example aviation's "Aéroport d'Alger - Houari
  Boumediene". Decide: allow it, or fold it to " - " like the em dash; if
  folded, extend the name gate in `scripts/lib/no-em-dash.mjs` and each
  generator, then regenerate. A related defect needs fixing either way:
  banques branch cnep-156 reads "AIN –AZEL" (en dash, U+2013) (should be Aïn Azel). Also owed
  from the same review: `withoutEmDash` in the cliniques and pharmacies
  `cleanName` (once #283 and #286 land), and `livraison` sits outside the
  name gate entirely. _(logged 2026-10-13, tracker #294)_

## Transport

- [x] **`@geoalgeria/roads`: Motorways and National roads (#658, batch 2026-21).**
  New package: the 8 Motorways the Arrêté of 29 March 2022 (JORADP n° 36) numbers,
  A1 to A102, as MultiLineString geometry from OpenStreetMap, 1,421 km across 23
  wilayas, names in en/fr/ar with a `*_source` on each. ADA numbering credited.
  Also 198 National roads from OpenStreetMap, 21 with the décret that classified
  them, 32,067 km. An unnumbered main road that directly joins the two ends of a
  cut is drawn as part of its National road: 631 of 755 cuts closed (#688).
  And 10 roads under construction, `roadWorks()` (#688), each with an OSM
  construction line and an official source, every fact dated. Checked again at
  each data release; a road that has fully opened leaves the list.
  Named `roads` by Owner decision on 19 Dec (was `autoroutes`, never published).
  Released as 1.0.0 on 2026-12-24.

- [x] **`@geoalgeria/buses` reviewed OSM route release (completed 2026-09-01).**
  The additive release preserves the 50 ETUSA Line ids and publishes the safe reviewed
  subset: 42 shapes, 75 Directions, 1,046 Stations and 1,878 raw ordered memberships,
  plus 8 ETUS Tiaret and 1 ETUS Mostaganem Line. The original investigation follows.
  The package previously was 50 ETUSA lines scraped from Wikipedia with
  **no coordinates at all**: line-level attributes, `lat`/`lng` null on every
  record, `geocoded_pct` 0. Its coverage note says OSM `route=bus` coverage
  tagged ETUSA "is currently thin", and **that is now stale**. Measured against
  a live Overpass pull on 2026-08-09 (`timestamp_osm_base`
  2026-08-09T10:51:50Z):

  - **215 bus route relations in Algeria**, of which **100 are ETUSA** (network
    `إيتوزا` / `ETUSA`), plus Tiaret 28 (ETUS TIARET + the wilaya transport
    directorate), Setif 5, and smaller sets in Ain Defla, Jijel and elsewhere.
  - **All 100 ETUSA relations carry drawable geometry**, 1,250 km of route in
    total; 99 are named, 99 carry `from`/`to`, 48 carry `via`, 53 carry an
    official line `colour`, and **78 carry stop or platform members**.

  So the deferral reason recorded in the coverage note no longer holds, and the
  package can go from attribute-only to geometry-bearing with real stops. That
  is a breaking change (records gain geometry, the id scheme changes from
  Wikipedia line numbers to OSM relation ids), hence 3.0.0.

  **What the data still cannot support, and must not be claimed:** there are
  **zero** `interval`, `duration` and `frequency` tags across the 100 ETUSA
  relations, and only 25 carry `opening_hours`. So the package can answer which
  lines exist, where they run and where they stop, but never how long a trip
  takes. Journey planning needs timetables Algeria does not publish openly (no
  GTFS), and deriving a duration from route length would put a fabricated
  number beside sourced ones, the same call already made for flight durations
  in the Aviation section.

  Demand signal: a user on Reddit (2026-08-09) describing exactly this gap,
  planning a move to an unfamiliar area with no way to see what serves it.
  _(logged 2026-08-09)_

  **Update 2026-09-04:** the breaking id-scheme change sketched above never
  shipped. Every ETUSA Line kept its Wikipedia registry id; OSM only supplies
  geometry and identifies additional Lines the registry omitted (the 6xx/7xx
  suburban network), so the release stayed additive and went out as **2.0.0**
  then **2.1.0**, not 3.0.0. The package has since grown well past the numbers
  above: **153 Lines across 14 Operators** (ETUSA plus ETUS Setif, Tiaret,
  ETUSTO Tizi Ouzou, Bejaia, M'Sila, Sidi Bel Abbes, Mostaganem, Ain Defla,
  Annaba, Tlemcen, Oum El Bouaghi, ETUL Laghouat and ETO Oran), **76 shapes,
  128 Directions, 1,603 Stations and 2,685 memberships**. Next levers: an ETO
  Oran numbered Line list (only one of six ETO drawings carries a ref today,
  the rest are evidence-only), the ETUSA network API probed 2026-09-03
  (validation-only, see `research/buses/ETUSA-API-PROBE.md`), and Constantine
  (ETUSC), whose page is login-walled.

  **Update 2026-09-27:** Constantine and Skikda are no longer gaps. 25 reviewed
  ETUS-C route identities landed from owner-supplied numbered route graphics,
  and 6 ETUS Skikda Lines from the Operator's own website page, both with no
  inferred geometry, taking the package to **184 Lines across 16 Operators**;
  shapes, Directions, Stations and memberships stay at **76, 128, 1,603 and
  2,685**. Released as `@geoalgeria/buses` **2.2.0**. Skikda is the first
  Operator to publish complete ordered stop sequences for every Line, so it is
  the best candidate for the next geometry pass: the stop names are committed as
  Source evidence and only need coordinates. The remaining directory levers are
  unchanged: an ETO Oran numbered Line list, and the validation-only ETUSA
  network API.

  **Update 2026-11-21:** every Direction and Membership now carries a
  `sequence_status` from a geometric check of stop order against the Line
  shape (OSM member order consistent for 36 Directions, inconsistent and
  flagged for 69, unvalidated for 23), with the evidence ladder in
  `docs/adr/0005-bus-sequence-evidence-ladder.md` (PR #357). Counts are
  unchanged at 184 Lines, 1,599 Stations and 2,682 memberships; ships as a
  `@geoalgeria/buses` minor in the batch 2026-17 data release.

- [ ] **Intercity bus schedules are a licence problem, not a scraping
  problem.** ETUSA is Algiers **urban** transport only, so the OSM re-extraction
  above cannot answer the question a person moving to another wilaya actually
  asks. The intercity network belongs to **SOGRAL**, the state operator of the
  gares routieres, whose own app **MAHATATI** (`com.sogral.mobile`) already
  carries departures, times, fares, operator names and itineraries, and since
  May 2026 sells tickets through it with CIB / EDAHABIA payment.

  Do **not package** it. SOGRAL's schedules carry no open licence, so shipping
  them as a package under MIT or ODbL would be a false licence claim, the same
  objection that ruled out Google Places for `cliniques`. The app now fronts a
  payment flow, which makes reverse-engineering its API a different risk class
  entirely. And a dataset built on a private app API rots silently when the API
  moves.

  Since 2026-08-13 the boundary is drawn one level finer, and the split is
  between the network and the schedule rather than between local and public.
  The **observed connection graph** is published on the app's `/departures` map
  as app-served data with attribution, an observation date and no licence claim
  (see `research/sogral/README.md`): which towns a public bus service connects,
  and roughly how long the journey takes, are observation-grade facts reported
  with attribution. The **timetable** is not published in any form and is not
  waiting on permission to be, because we are not asking for any. It cannot be
  kept true, and a stale departure time strands a traveller. This changes
  nothing for npm: no capture, and no derivation of one, becomes an
  `@geoalgeria` package.

  A local, gitignored **research capture** now exists in `research/sogral/`.
  It preserves the public station directory and live aggregate counters, can
  build the station-to-destination matrix, submits the public anti-forgery form
  sequentially for one declared service date, and enriches only the observed
  route variants from the unauthenticated route-detail endpoint. It never
  enters the booking or payment flow. It is the source of the published network
  graph and the home of everything that stays unpublished, not a product feed or
  an open dataset. The capture README records the source, observed endpoint
  schema, refresh limits and the distinction between departure time, SOGRAL's
  segment estimates and the page's separate Google driving estimate.

  Three fixes the research found shipped in `gares-routieres` 2.1.0: the
  per-station `refs.mahatati_agency` (the MAHATATI agency id observed for each
  departure station, so downstream joins stop depending on name normalization);
  documentation that the existing `refs.sogral` is a **town-level** place id
  shared by twin stations (Annaba and Sidi Brahim, the three Constantine
  gares), which consumers must never treat as a station key; and station
  `33-01 TINDOUF`, whose longitude had lost its sign (+8.125 instead of about
  -8.15 at latitude 27.667), landing it in the empty Illizi desert and deriving
  wilaya/commune 33/3301 instead of Tindouf's 37. It is now `37-01`, drawn in
  Tindouf, with the old id retired.

  A feed from SOGRAL, ideally GTFS, remains the only thing that would make the
  timetable publishable: publish once, every transit app consumes it, including
  MAHATATI's competitors and this atlas. **We are not asking for one**, by
  project decision, so this is recorded as the shape of a solution rather than
  as a plan. Nothing in this repo is blocked waiting on a reply.

  **The web surface is `mahatati.sogral.com`** (`live.sogral.com` refused
  connections on both HTTPS and HTTP; treat it as dead). It is a public page
  with no login, backed by an undocumented but unauthenticated JSON API:

  - `api/live/summary` and `api/live/summary/{agencyId}`: live counters
    (planned / open / completed / cancelled departures, reservations).
  - `api/live/destinations/{agencyId}`: destinations served from a station.
  - `api/live/departures/infos/route/{agencyId}/{headOfLineId}/{routeId}`: the
    itinerary, each stop's commune and wilaya plus the **fare in DA**.

  The 2026-08-12 matrix carries 73 departure stations and 9,077 station/
  destination pairs. The completed local receipt checked all 9,077 pairs,
  found 3,990 with at least one departure (25,959 returned rows), and enriched
  all 1,268 unique observed route variants with zero unresolved failures. Those
  figures are a dated collector receipt, not a lasting service-coverage claim.
  The results table carries departure time, operator, zone, seats available and
  status; seat availability stays private and is never exposed by the Atlas.

  So extraction is technically trivial, and that changes nothing about the
  answer: the footer reads "Copyright (c) 2021 EPE SOGRAL Spa, tous droits
  reserves", there is no licence under which this repo could restate the data,
  and every record here has to carry one. What it does change is the ask. SOGRAL
  has already built the API; the request is now to document it and licence it,
  or emit GTFS from it, rather than to build anything. That is a much cheaper
  yes. Contact is on the page: contact@sogral.dz, 021.77.00.77.

  Legitimate without any permission, and worth doing: cross-check the 74
  stations in `@geoalgeria/gares-routieres` against the 73 their page lists, to
  catch renames, closures and new stations. That is reference use of a public
  page on exactly the basis this repo already redistributes their station list.
  _(logged 2026-08-09)_

## Search

- [x] **Publish `@geoalgeria/normalize`.** Tickets #128 to #132 (PRs #211 to
  #214) landed the package at 1.0.0: seven exports, a fixtures subpath, 24
  reviewed Rules with a review gate, punctuation as a separator so tokens
  match SQLite FTS5 `unicode61`, and a Match class documented in the fixtures
  but not exported. The release script skips a package npm has never seen, so
  publish was a manual bootstrap (ticket #134, Owner action per RELEASING.md),
  gated on the Owner's native Arabic review of the Arabic rationales.
  **Published 2026-09-29**, with its Trusted Publisher entry created the same day,
  so it stages like every other package from here on.
  _(logged 2026-09-06, closed 2026-09-29)_

- [x] **Web adoption of `@geoalgeria/normalize`** (ticket #136), now that #134 has
  published, and after the core-extraction ticket #139. Replaces the live Web
  normalizer's three deviations (concatenated tokens, taa marbuta/alef
  maqsura folded into its only key, tatweel not stripped) with the package's
  keys. _(logged 2026-09-06, shipped 2026-10-03 in batch 2026-11)_

## Releases

- [x] **Releases were cut before the Version PR merged** (2026-09-26 and
  2026-09-13), fixed 2026-09-27. Root cause: `changesets/action` builds the
  Version PR in the runner's own workspace (`git checkout -b
  changeset-release/main`, then `changeset version`, commit, push) and never
  switches back, so the `GitHub Releases + data bundles` step read an
  already-bumped working tree on a push that released nothing. Run 36243800992
  shows it in sequence: branch created 13:02:48, `creating pull request`
  13:03:07, `releasing: geoalgeria@2.1.0` 13:03:09, while Version PR #223 only
  merged at 13:06. The tag landed on the pre-bump commit with the bot's raw
  `### Minor Changes` notes, and the tag-existence guard then blocked the real
  Release, so the Owner had to `gh release delete --cleanup-tag`. Run
  34766226083 did the same to seven tags on 2026-09-13, so this fired every
  cycle. Fixed with `scripts/release-guard.mjs` (logic in
  `scripts/lib/release-guard.mjs`): the loop now declines a release unless
  `$GITHUB_SHA` itself carries that version AND a `CHANGELOG.md` section for it,
  failing closed on anything it cannot read. `test/release-guard.test.mjs`
  pins the verdicts, including the 2.1.0 replay.

- [x] **Announce workflow failed for `geoalgeria` 2.1.0** (2026-09-26), fixed
  2026-09-27. Root cause, from run 36244148854: `createDiscussion` answered
  `Title is too long (maximum is 256 characters)` and the step exited 1. A
  changeset writes its brief as one bullet continued in indented paragraphs, and
  `highlights()` merged every indented line into the lead bullet, so the title
  was the whole 2,705-character brief. The earlier run succeeded because it ran
  before the Version PR merged: no CHANGELOG section existed for 2.1.0 yet, so
  the headline was the short fallback and the post step stood down on
  `announceWorthy: false`. Fixed by sharing the release-notes title clamp:
  `scripts/lib/release-copy.mjs` now holds section extraction,
  entry splitting (a blank line ends an entry, so each paragraph of a brief is
  its own body entry) and `clampTitle`, and the headline is the lead paragraph's
  first sentence clamped to 120 characters. `test/announce-copy.test.mjs` pins it
  on the real 2.1.0 section. Announce also gained a `dry_run` dispatch input
  (`GEOALGERIA_DRY_RUN` locally) that renders the Discussion into the job summary
  and posts nothing.

- [x] **Umbrella release tag for the current state.** Per-package releases have
  kept up; the project-level tag has not. Manual, and worth doing at the next
  meaningful group of bumps rather than on its own.
  _(logged 2026-07-22; 2026-08-09 is that group: a new package (cliniques) plus
  the app's health batch; resolved 2026-12-24: each batch now gets one project tag, first `2026.21`, ADR 0010)_

---

## Recently closed

- **Release batch 2026-21** (2026-12-24, Version PR #447, merge `83fbb7b6`):
  `@geoalgeria/roads` 1.0.0 (new), `@geoalgeria/aviation` 3.0.0 (Domestic
  Airlines and domestic routes), `transport` 2.1.0, `buses` 2.5.0, `ecoles`
  2.5.0, `pharmacies` 2.7.0, `tourisme` 2.3.0, `sante` 2.5.1, `banques` 2.2.1
  and `cliniques` 1.4.1.

- **Release batch 2026-20** (2026-12-16, Version PR #393; data
  main `61cb49b5` after #411 and #412): seven major bumps to 3.0.0
  (`geoalgeria`, `poste`, `mobilis`, `ooredoo`, `djezzy`, `emploi`,
  `gares-routieres`), because an address that only named a locality is now
  `null` (#605). Also: French and English names for 1,970 Arabic-only records
  (#611), Arabic names for the transport packages (#497, #609, #493), 147
  nameless records named (#604), road addresses (#606), military and police
  places retired (#603), outline centres counted as exact (ADR 0008), and
  aviation 2.12.0 with four planned destinations (#411).

- **Release batch 2026-19** (2026-12-06, Version PR #385, merge `53b789f0`):
  `geoalgeria` 2.8.0 (wilaya outlines dissolved from the commune coverage,
  #388) and `@geoalgeria/pharmacies` 2.5.0; PyPI `geoalgeria` 0.2.3 on
  2026-12-07 (#391). Its tooling upgrades (#386) and three languages phase 1
  (#387) merged on 2026-12-09 and were released with batch 2026-20 (Version PR
  #393, 2026-12-16).

- **Release batch 2026-18** (2026-12-01, Version PR #374, merge `3179d172`):
  `geoalgeria` 2.7.0, `@geoalgeria/poste` 2.4.0, `@geoalgeria/telecom` 3.1.1,
  `@geoalgeria/aviation` 2.11.0; PyPI 0.2.2.

- **Release batch 2026-17** (2026-11-21, Version PRs #350 and #367):
  `geoalgeria` 2.5.0 and 2.6.0, `@geoalgeria/aviation` 2.10.0 and 2.10.1,
  `@geoalgeria/buses` 2.3.0; PyPI 0.2.0 and 0.2.1.

- **Release batch 2026-16** (2026-11-15, data main `ab4f73d7`): PR #343
  merged, with CHU Béjaïa's three sites in `@geoalgeria/sante` 2.4.0 (the new
  `site_of` field), the Targa Ouzemour campus in
  `@geoalgeria/enseignement-superieur` 2.2.0 (the new `campuses` array) and
  `@geoalgeria/cliniques` 1.3.1, Version PR #344. The app ships with it
  (tracker geoalgeria.com#311, a Web UI/UX release).

- **Release batch 2026-15** (2026-10-31, data main `44031059`): release PR
  #326 with a merge commit, Version PR #327, 27 packages published. Aviation
  169 nonstop and 8 planned; universities 165 of 171 on campus. App
  production `bf2fdb7` the same day (tracker geoalgeria.com#303).

- **Release batch 2026-14, with 2026-13 folded in** (2026-10-21, data main
  `e07e029`): PRs #282 to #288 and #290 to #293 merged, Version PR #289.
  Sixteen packages published, among them `geoalgeria` 2.4.0, pharmacies 2.3.0,
  sante 2.2.0, banques 2.1.0 and poste 2.2.0. App release PR #302 merged to
  production as `ff8d72d` the same day (tracker #296).

- **Release batch 2026-12** (2026-10-09, data main `1b91ae9`): PRs #266,
  #268, #269, #270, #271, #272, #273, #274, #275 and #279 merged.
  `@geoalgeria/aviation` 2.8.0 published (157 nonstop + 20 planned),
  Version PR #277, GitHub Release and Discussion #278 auto, discussion
  #280. App release PR #270 merged to production as `c70ec58` the same
  day (tracker #269; tickets #257, #260, #266, #267, #268 closed).

- **Release batch 2026-10, the coordinate review and upstream links** (2026-10-03):
  `geoalgeria` 2.3.0 published with `osm_relation_id` and `wikidata` on every
  commune and wilaya (1,540 of 1,541 communes and all 69 wilayas carry a
  relation; 1,538 communes and all 69 wilayas carry a Wikidata item),
  `capital_commune_code` on every wilaya read from the chefs-lieux decrees
  (so a wilaya's own point is now its capital commune's centre, moving 66 of
  the 69), the coordinate review engine's first production run (data ADR
  0001) fixing 5 wilaya capital centres and 68 more commune centres by
  independent votes with 67 left on a review queue, 551 dairas with derived
  daira/commune counts, 23 commune `name_ar` kashida/article repairs, and
  `phone-code-provenance.json` recording why wilayas 59-69 carry no
  `phone_code`. `@geoalgeria/sante` 2.1.0 merged 28 French/Arabic twin posts
  into bilingual records (668 total, a `retired-ids.json` migrations map for
  the 28 retired ids). `@geoalgeria/cliniques` 1.2.0 moved 2 hospital records
  into `sante` (1,917, down from 1,919). `@geoalgeria/aviation` 2.7.0 added
  Tripoli (MJI) as a planned route from 28 October, moved Doha and Abuja to
  operating (129 operating, 19 planned). Reform-stale wilaya corrections
  landed as patches across `agriculture`, `emploi`, `ferroviaire`,
  `formation-professionnelle`, `industrie-pharmaceutique`, `jeunesse`,
  `mosquees`, `poste`, `sports`, `telecom` and `tourisme`; `jeunesse` and
  `sports` now cover all 69 wilayas, up from 58. Version PR #260.

- **Release batch 2026-10** (2026-09-30): `geoalgeria` 2.2.0 published with the
  551 dairas of decree 26-253 (#240, PR #243), a commune-centre audit that
  corrected 189 records and put 251 centres on OSM-derived coordinates (#237),
  a 2026 creation year for wilayas 59-69 (#238), and the licence-terms cleanup
  (`SEE LICENSE IN LICENSE`, `data/poste` carve-out, prose
  `conditionsOfAccess` for buses/transport) (#236). `w55`/`w47` boundaries were
  rebuilt from member communes with zero overlaps (#239). `@geoalgeria/sante`
  2.0.4 shipped a generator rebuild with 13 owner-verified hospital locations,
  and `@geoalgeria/cliniques` followed at 1.1.3. Version PR #244 landed
  `geoalgeria` 2.2.0 plus 16 patches; #246 put the `transport`/`pharma`
  umbrellas on the staged release path (`transport` 2.0.6 first, see
  RELEASING.md). Docs normalized across the batch (#235).

- **`geoalgeria` 2.1.0, the Official Journal corrections** (2026-09-26): issue
  #221 from @djamel2288 led to a full audit of the commune list of Law 26-06
  against both editions of the Journal. 2 wilaya and 178 commune names follow
  the law (wilaya 65 `Aïn Ouessara`, 28 `M'Sila`), six placeholder coordinates
  are replaced from each commune's own OSM boundary, `Deux Bassins` moved to
  daira Tablat, the 59 to 69 atlas and delivery labels are rebuilt, and the new
  `data/name-history.json` keeps all 210 replaced spellings searchable. Released
  as a minor (a new data file). `@geoalgeria/transport` 2.0.3 published the
  umbrella licence declaration by hand. PRs #222/#223; announced in Discussion
  #225. The web app took the same corrections the same day, with Former-address
  redirects.

- **Telecom 2.2.0, the September 5G refresh** (2026-09-08): the operator map
  now carries 3,598 coverage points: Mobilis 2,421, Djezzy 1,001 and Ooredoo
  176. Operator source captures are stored and ordered deterministically,
  retrieval metadata reflects the 8 September refresh, and stable Ooredoo IDs
  survive five source label corrections. The package was published and the app
  consumed it through the receipt-backed snapshot sync. PRs #209/#216.

- **The health batch, 2026-08-09**: `@geoalgeria/cliniques` 1.0.0 published,
  its first release, 1,894 care facilities across 66 wilayas from
  OpenStreetMap, with a GitHub Release; the Trusted Publisher entry was
  created with stage-publish and the first publish was done by hand per
  RELEASING.md's bootstrap step. `@geoalgeria/pharmacies` 2.1.0 published,
  3,797 pharmacies, `carryOverIds` now keyed on OSM id, with a GitHub Release.
  The release workflow's GitHub Release titles are now clamped to 120
  characters (PR #177); the cliniques changeset title had failed the run at
  256+. And the one overlapping pair among the 69 wilaya boundaries was
  corrected: El Aricha (63) subtracted from Tlemcen (13), area conserved
  (9,098 = 6,083 + 3,015 km2), guarded going forward by
  `test/wilaya-boundaries-disjoint.test.mjs` (PR #172,
  `scripts/fix-wilaya-overlap.mjs`); the correction is documented in the
  boundary metadata's provenance notes, and the upstream OSM edit (relation
  1280702) is still owed. The app-side health batch (care surface + pharmacies
  redesign) shipped the same day on geoalgeria.com.

- **Telecom 2.1.0, the August Mobilis re-survey** (2026-08-02): Mobilis
  rebuilt its published 5G map (1,621 -> 1,919 sites; first points in Beni
  Abbes and In Guezzam), taking the package to 3,096 coverage points. The new
  feed ships 77 exact duplicate rows and 4 out-of-Algeria points; the fetcher
  now dedupes with its own logged counter, all three agent-browser call sites
  share one 180s timeout, per-source `retrieved` dates track each fetch run,
  and `writePackageV2` fails the build if a source would ship with no
  retrieval date. Truncation of the exactly-2,000-row response was ruled out
  (the operator map's own JS does one unpaginated fetch; Alger, at the start
  of the contiguous id block, grew). PRs #152/#153.

- **The core package now ships all 1,541 communes** (was 1,528). The 13
  name-twin communes of the reform wilayas were added from the sourced records
  in `research/_communes-reconcile/communes-13-records.json`, field-identical to
  the app repo's repaired `algeria.json` rows, into every representation the
  package ships (three split files, `algeria.json`, CSV, GeoJSON, both SQL
  dumps, the e-commerce mirror); `dairas.json` gained the one daira the set
  needed, Zmalet El Emir Abdelkader (w64), taking it to 556 rows. Closed
  2026-07-29. Still open, deliberately: the `code_commune` forward-fill
  corruption and the 4 coordinate disagreements (both below); Bougara's postal
  code 14018 keeps the pre-reform Tiaret (14) prefix and one aggregator claims
  14190 instead, so the w14-prefixed column stays unadjudicated; and Menaa
  ships matching the app, under wilaya 68 with daira Medjedel, on the strength
  of `wilayas.json`'s decree-derived commune list for Bou Saâda plus a point
  inside the w68 polygon, but the transfer itself is still unconfirmed against
  the decree text, as the dossier records.

- **Foreign airport names, in every language**: shipped in the pending 2.3.0.
  Every route endpoint carries `name_en` / `name_ar` from Wikidata (IATA-matched,
  coordinate-checked, air-base homonyms excluded), and the foreign `name` field
  now carries the Wikidata French label instead of OurAirports English. Pipeline:
  `research/_flight-routes/localize_endpoint_names.py`. Closed 2026-07-29.
- **Dated-snapshot framing**: shipped in the pending 2.3.0 as
  `metadata.routes_as_of`, stamped from the research dataset's `as_of` (set only
  by a real verification pass, currently 2026-07-27). Closed 2026-07-29.

- **`gares-routieres` geo precision**: verified, nothing to fix. The 2 records
  behind the note (33-03 Illizi, 65-01 Ain Oussara) were already downgraded to
  `geo_precision: "approximate"` by the 409-record sweep (`99f6f27`,
  2026-07-20); `geo_method: "exact"` was kept on purpose per that commit
  (method records how the point was obtained; only the precision claim was
  wrong). The note predated the sweep. Verified 2026-07-29.

- **Em-dash sweep of the package READMEs**: done. Grepping every
  `packages/*/README*.md` for the character returns nothing, so the sweep tracked
  since 2026-07-23 has already landed. Verified 2026-07-28.
