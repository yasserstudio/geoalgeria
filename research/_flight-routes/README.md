# Flight routes research

Working material for `@geoalgeria/aviation`'s planned `routes()` / `plannedRoutes()`
exports: a nonstop **international** route network for Air Algérie, which becomes the
arcs globe on the app side.

## What is here

| File | What it is |
| --- | --- |
| `collection-rules.md` | **Read this first.** The reproducible procedure: scope, query recipe, the two filters that matter, evidence tiers, and the working protocol. |
| `verification-2026-07-27.md` | Per-pair evidence: tier, source URL, operator, direction and frequency. **Opens with a CURRENT STATUS table that supersedes everything below it**; the tables under it are the historical record, kept because two of them were wrong in instructive ways. |
| `verification-<date>.md` | One file per later verification pass, each recording only what it changed and why. Newest first: `2026-12-19-czl-mlh` (#646: Constantine-Mulhouse both ways, `verified` on the Constantine and EuroAirport boards); `2026-12-19-domestic` (#664: 105 domestic legs for Air Algérie and Domestic Airlines, section 44); `2026-12-18` (#661: no Route cites Wikipedia, Soar or AeroDataBox; 21 legs handed to the July test #663; nine legs added from Paris Aéroport's departures board and Bordeaux airport's carrier page), then `2026-11-21` (the Owner's Flightradar24 pass: `alg-ndj` operating, five new legs, five promoted from `listed`, both Strasbourg legs on tue/sat; landing times and registrations recorded for four flights, owed for eight), then `2026-10-30` (the winter-launch pass: nine legs promoted to operating on their flights' own observed Flightradar24 histories, under the Owner's rule of 30 Oct that a tracker's history is first-flight evidence (`collection-rules.md` section 36). The Shanghai, Conakry, Tripoli and Brazzaville returns and all four remaining Nigeria sectors; `cky-alg` and `bzv-alg` gained the days the published record never carried and `abv-los` / `los-abv` were corrected from the rotation's day to their own; the Kuwait numbers have no tracker data at all, Moscow's AH 3000 schedule was recorded without moving a row, `alg-ndj` flagged as possibly stale for batch 2026-16, `as_of` deliberately held), then `2026-10-28` (the re-check of the legs left planned on 26 Oct: Tripoli outbound promoted to operating on AH 4006, Moscow kept planned with the ambassador's early-2027 interview cited, every other leg left planned with a 30 Oct re-check; Berlin's day, Doha and the Douala/Libreville numbers held for the 30 Oct `as_of` move), then `2026-10-26` (the first-flight pass on the six lines announced for the 25-29 Oct window: Conakry and Shanghai outbound promoted to operating, the Kuwait triangle's filed flight number and days added, everything else left planned with a re-check date), then `2026-10-09` (the widest pass since July: 29 legs re-cited to airport operators' own pages and trade filings, Rome's exclusion reversed, Beirut suspended, Budapest re-dated), then `2026-10-02` (Tripoli and the triangles' middle legs planned, Doha and Abuja promoted to operating, Moscow held), `2026-09-27` (Delhi withdrawn, Batna corrected to Orly, Berlin now operating, the Kuwait/Amman triangle planned, Dubai suspended), `2026-08-21`, `2026-07-29`. |
| `build_route_dataset.py` | **The generator.** Five curated collections (`VERIFIED`, `LISTED`, `DOMESTIC` read from `domestic-legs.json`, `PLANNED`, and the override sets `WITHDRAWN` / `AIRPORT_CORRECTED` / `SUSPENDED` / `CODESHARE_ONLY` / `OPERATED_BY_OTHERS`) merged with the Wikipedia pass, each row's reasoning inline as a comment. Carries `AS_OF`, the validity stamp the package ships as `routes_as_of`. |
| `route-dataset.json` | Its output, and the only input `packages/aviation/scripts/build-routes.mjs` reads: 284 operating legs, 21 planned, 94 endpoints, as of 2026-10-09 (Delhi added on 2026-11-21, collection-rules section 37; the Flightradar24 pass of the same day in `verification-2026-11-21.md`; Bamako planned on 2026-12-11, section 40; Muscat, Athens and Warsaw the same day, section 41; re-sourced on 2026-12-18, `verification-2026-12-18.md`; 22 legs verified on airport boards and pages the same day, `verification-2026-12-18-boards.md`; the July test the same day, section 43, `verification-2026-12-18-july-test.md`; domestic legs for Air Algérie and Domestic Airlines on 2026-12-19, section 44, `verification-2026-12-19-domestic.md`, records in `domestic-legs.json`; Constantine-Mulhouse the same day, `verification-2026-12-19-czl-mlh.md`). |
| `collect_wikipedia_routes.py`, `routes-wikipedia.json`, `destination-iata-cache.json` | The Wikipedia pass: the airport articles' route tables, and the article-to-IATA resolution they need. A floor on coverage, never a ceiling: it has both missed real routes and named wrong airports. |
| `opensky-licence.md` | Why the "observe later" phase is blocked: OpenSky's terms bar commercial use, operational API use, and redistribution. |
| `resolve_endpoints.py` | Resolves Air Algérie's foreign destination cities to specific airports and coordinates. The city-to-airport decision is pinned in the script, one IATA per row, so it is reviewable; OurAirports supplies only the coordinate. `IATA_ALIAS` is where Basel-Mulhouse's `MLH`/`BSL` split lives. |
| `foreign-endpoints.json` | Its output: 75 foreign endpoints across 43 countries. A **candidate** set, not a route list. |
| `localize_endpoint_names.py`, `endpoint-names.json` | Per-language endpoint names (fr/en/ar) from Wikidata, matched by IATA and cross-checked against the shipped coordinate. 111 entries. The generator **fails** on an endpoint with no entry rather than shipping a single-language name. |
| `soar.py` | Minimal MCP client for the Soar flight-search server (HTTP transport). |
| `probe_routes.py` | First probe. Superseded, kept because its flaws are instructive (see below). |
| `probe_week.py` | Full calendar-week probe with the great-circle duration check. |

## What is deliberately NOT here

Raw Soar/Duffel query responses. Those stay untracked in `.agents/flight-arcs/`.

Soar is a **hypothesis generator and frequency source only**. It is never written into
a record's `source_url`, and a route whose only evidence is a Soar query does not ship.
Which airport pairs an airline flies is a fact and not copyrightable, so no attribution
is owed, but a `source_url` has to point at something that actually verifies the claim,
and the provenance layer is this project's whole product. Committing a third party's
raw query output into a public repo is a different act from recording a fact we
verified elsewhere.

Every shipped arc therefore carries an independently citable source: the airline, an
airport operator, a regulator, or credible press.

## Method notes, learned the hard way

**`stops: 0` does not mean nonstop.** It means zero *connections*. A "direct" flight
keeps one flight number straight through a technical stop and arrives as a single
segment with `stops: 0`. On Wednesday 2026-08-12, `AH 2028` ALG→BUD reported one
segment, zero stops, and a duration of **4h40** against a ~1,500 km great circle that
flies in about 3h: it is the ALG→VIE→BUD routing. The same flight number BUD→ALG that
day is 3h00 and genuinely nonstop.

So every candidate leg gets a duration sanity check against
`great_circle_km / 800 kph + 30 min`, and anything past ~1.35× is treated as a probable
technical stop until shown otherwise. `probe_week.py` does this; `probe_routes.py` does
not, which is why it is superseded rather than deleted.

**Sweep a full calendar week.** The first probe used 2026-08-12 and 2026-11-18, which
are both Wednesdays. Much of this network is 1-2x weekly, so a Thu/Sat route was
invisible on both dates and every "no nonstop" result was uninformative rather than
negative.

**And a full week still is not conclusive.** A later sweep of Mon 10 to Sun 16 Aug found
`CZL-TLS` silent every day. The route runs `AH 1052` on Tuesdays and that week contained
Tuesday 11 August, so the sweep covered the operating day and returned nothing anyway.
`ORN-ETZ` behaves the same way: confirmed by Lorraine airport's own published 2026
schedule, silent to the probe. Read a silence as `unclear`, never as a negative.

**Other traps that have produced real errors:** a booking list is not a route; a
fare-sale window is not a route-operating window; an aircraft sighting is not a route
unless in revenue service; triangle rotations yield one-directional nonstops, so record
direction; French conditional framing ("devrait", "pourrait") is a plan and not an
operating route; advocacy by a local official is not a plan.

## Carrier codes

| Code | Carrier | Scope |
| --- | --- | --- |
| `AH` | Air Algérie | in scope |
| `SF` | Domestic Airlines (ex-Tassili, codes carried over unchanged) | out of scope for v1 |
| `5O` | ASL Airlines France | out of scope, operates nonstop ALG-CDG |
| `TO` | Transavia France | out of scope, operates TLM-ORY |
| `V7` | Volotea | out of scope, operates TLM-MRS |

Reading the carrier code off the leg is what settles operator attribution, rather than
inferring it from the absence of contrary press.
