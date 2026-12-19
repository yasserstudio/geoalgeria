# Collection rules: Air Algérie nonstop international routes

The procedure that turns "which pairs does Air Algérie fly nonstop" into the records
`@geoalgeria/aviation`'s `routes()` and `plannedRoutes()` will ship. Written 2026-07-27,
rewritten from scratch after the first version was lost with the session scratchpad.

Read this before collecting anything. Its whole purpose is that a second run reaches the
same answers as the first, and that a reviewer can see why each arc is on the map.

## 1. What is being collected

One record per **directional nonstop leg**, not per city pair. `ALG->BUD` and `BUD->ALG`
are two records, and the Budapest triangle is the reason: Air Algérie flies nonstop
`ALG->BUD` on Saturdays and nonstop `BUD->ALG` on Wednesdays, and never a same-day
nonstop round trip. A pair-shaped dataset cannot express that, and a renderer that draws
one arc per pair will draw a line that nobody can fly on any given day.

Two collections, kept apart:

- **`routes()`** - legs that are flying, seasonal, suspended, or unclear. Solid arcs.
- **`plannedRoutes()`** - announced but not yet operating. Dashed arcs. A **separate
  collection, never a `status` value**, and never counted toward the headline
  destination figure.

## 2. Scope, locked 2026-07-20. Do not re-litigate

- **Air Algérie (`AH`) only** for v1. An all-carriers version is deferred, not rejected.
- **International only.** Algeria-to-Algeria legs are out: 199 pairs down to 122.
- **Airport level, not city level.** `CDG` and `ORY` are separate endpoints and a route
  to one is not a route to the other. Basel-Mulhouse is the exception that proves it:
  dual-coded `BSL`/`MLH`, Air Algérie uses `MLH`, so keep `MLH`, resolve its coordinate
  via `BSL`, and record the alias so nobody later "fixes" it into a duplicate.
- **The map is structural, not a departure board.** It shows the network as it stands
  over time, so a suspension **dims** an arc, it does not delete it. Inclusion test:
  operated within roughly the last 24 months, **or** has a published forward schedule.
  Permanently discontinued routes are excluded.
- Published schedules first. Live ADS-B observation is a later phase and is gated on the
  OpenSky licence check, which has never been run.

## 3. Where files go

**Nothing lands in the session scratchpad.** That is what destroyed the 2026-07-20
collection: 199 pairs, a 33/33 IATA backfill, 60 foreign endpoint coordinates and the
first copy of this file, all written to a session-scoped path that gets cleaned.

| Destination | What goes there |
| --- | --- |
| `data/research/_flight-routes/` (tracked) | Verification tables, this file, probe scripts, method notes |
| `data/.agents/flight-arcs/` (untracked, `.gitignore:72`) | Raw Soar/Duffel query output, working JSON, anything third-party-shaped |

Commit anything that reaches package quality **immediately**, not at the end of a batch.

## 4. The pair list

Start from Air Algérie's own destination list at
<https://airalgerie.dz/decouvrir/nos-destinations/>, which gives the network size and
the destination cities but **not** discrete city pairs, so it establishes candidates and
never confirms one. Cross the Algerian endpoints (the 36 airports in
`packages/aviation/data/airports.json`) against the foreign ones, drop domestic, and the
result is the ~122-pair candidate list. Each pair is then worked through sections 5 to 7
independently in both directions.

## 5. Soar: what it is for, and what it is never for

**Soar is a hypothesis generator and a frequency source. Nothing else.** It never appears
in a `source_url`, and a leg whose only evidence is a Soar query does not ship.

Which pairs an airline flies is a fact and facts are not copyrightable, so no attribution
is owed. The reason to cite elsewhere is that GeoAlgeria's provenance layer *is* the
product: a `source_url` has to point at something a reader can open and use to check the
claim. This is a provenance decision, not a licensing one.

What Soar is genuinely good for, and what nothing else does as cheaply: **reading the
carrier code straight off the leg.** Operator attribution that official pages leave
ambiguous (Toulouse publishes "Vol direct Toulouse to Constantine" with a fare and never
names the airline) is settled by `carrier_iata` on the segment rather than inferred from
an absence of contrary press.

### The query

The server is `soar_flights`, connected over HTTP transport, and its tools register
natively in a new session. Call `soar_search_flights` directly. Do **not** shell out to
`soar.py`; that is a leftover fallback for the one session that added the server.

```jsonc
{
  "origin": "ORN", "destination": "ETZ", "date": "2026-08-12", "passengers": 1,
  "max_connections": 0,        // provider-side nonstop, not post-filtering
  "stops": 0,                  // belt and braces
  "require_origin": ["ORN"],   // mandatory: stops metro expansion answering "Paris" with CDG+ORY
  "require_destination": ["ETZ"],
  "limit": 50
}
```

Keep only slices with `stops == 0` **and exactly one segment**. Read `carrier_iata`,
`flight_number`, `departure` and `duration` off that segment.

`require_origin` / `require_destination` are not optional. Without them, metro expansion
answers "Paris" with CDG and ORY together, which silently destroys the airport-level
distinction section 2 locks in.

Do not lean on the `airlines` filter. Its own description says it is "applied after
search before limit", so it cannot surface an offer the underlying search did not return.

**Authenticate first.** The anonymous tier caps out around 190 queries and then returns
`HTTP 429 Anonymous Soar search hourly limit exceeded` for well over half an hour, so the
window is long or the counter is not a rolling hour. A 122-pair sweep across a calendar
week in both directions is comfortably over a thousand queries. Sign in via `/mcp`.

## 6. The two filters that actually matter

### `stops: 0` does not mean nonstop

It means zero *connections*. A "direct" flight keeps one flight number straight through a
technical or traffic stop, so it comes back as a single segment with `stops: 0` and sails
through the segment filter.

The proof: on Wednesday 2026-08-12, `AH 2028` ALG->BUD reports one segment, `stops: 0`,
and a duration of **4h40** against a ~1,500 km great circle that flies in about 3h. It is
the ALG->VIE->BUD routing. The same flight number BUD->ALG that day is 3h00 and genuinely
nonstop.

**So duration-check every candidate leg:**

```
expected_minutes = great_circle_km / 800 + 30
flag if observed > 1.35 * expected
```

Anything past 1.35x is a probable technical stop until shown otherwise. `probe_week.py`
implements this; `probe_routes.py` does not, which is why it is superseded and kept
rather than deleted.

### Sweep a full calendar week, never two arbitrary dates

Much of this network is 1-2x weekly. The first attempt sampled 2026-08-12 and 2026-11-18,
which are **both Wednesdays**, so a Thu/Sat route was invisible on both dates and every
"no nonstop" line was uninformative rather than negative.

Sweep Monday to Sunday. Then add a second week in the opposite season so seasonal
separates from year-round: a summer week and a winter week. ALG-SXB is the cautionary
case: silent across the whole August week, and confirmed by `AH 1453` on 8 Dec. It is
winter seasonal, and the August silence meant out-of-season, not discontinued.

## 7. Silence is never a negative

A Soar silence justifies leaving a pair `unclear`. It **never** justifies recording a
negative, and never justifies deleting a leg a citable source supports.

Four independent reasons, all observed:

- **Charters are invisible.** ALG-HRG flew its first rotation in late July 2026 and the
  probe returned nothing all week. Charters are not normally sold through the GDS.
- **Coverage has gaps.** ORN-ETZ has an official published 2026 schedule on Lorraine
  airport's own site and the probe is silent in that direction.
- **Offers are volatile.** Run 1 found the Wednesday BUD-ALG nonstop at 180 minutes. Run
  2, about thirty minutes later and covering the same date, did not return it at all.
  Nothing about the schedule changed in between.
- **A full-week sweep can still miss a real weekly route.** This is the one that should
  change how you read a negative. The first probe swept Mon 10 to Sun 16 Aug 2026 and
  found CZL-TLS silent on every day, which was written up as a coverage gap. It was not:
  CZL-TLS runs `AH 1052` on **Tuesdays**, and that week contained Tuesday 11 August. The
  sweep covered the operating day and returned nothing anyway.

So the week sweep raises confidence, it does not make a silence conclusive. Treat "swept
a full week, found nothing" as **`unclear`**, never as a negative. Only a citable source
saying a route ended, or a published forward schedule that omits it, is a negative.

**The `raw_offer_count` vs `result_count` split is the signal to read instead.** A day
with raw offers but zero after filtering is a day the pair *is* sold, just with a
connection: positive evidence the city pair is served and simply has no nonstop that day.
A day with zero raw offers at all is much weaker and may mean nothing. CZL-TLS showed
exactly this shape, connecting offers on the non-operating days and one nonstop on the
Tuesday.

## 8. Carrier codes

| Code | Carrier | Scope |
| --- | --- | --- |
| `AH` | Air Algérie | **in scope** |
| `SF` | Domestic Airlines (ex-Tassili, codes carried over unchanged) | out of scope for v1 |
| `5O` | ASL Airlines France | out, operates nonstop ALG-CDG, an easy false positive |
| `TO` | Transavia France | out, operates TLM-ORY and appears on TLM-LYS |
| `V7` | Volotea | out, operates TLM-MRS alongside Air Algérie |

A pair being flown is not the same fact as Air Algérie flying it. TLM-MRS is flown by
both `AH 1092` and `V7 2679`; TLM-ORY is Transavia only and is excluded despite being a
real nonstop.

## 9. Evidence tiers

Every shipped leg carries an independently citable `source_url`. Tier it:

| Tier | What counts | Ships? |
| --- | --- | --- |
| **Official** | The airline, an airport operator, or a regulator, naming the operator and ideally the schedule. Lorraine airport's 2026 Oran page is the model. | Yes |
| **Reported** | Credible press or trade schedule-filing aggregation, cross-checked across independent outlets. Aeroroutes on the Budapest triangle; three Algerian outlets on ALG-HRG. | Yes, tier recorded |
| **Insufficient** | A single promotional post, one aggregator, a travel agency's own ad. ALG-SSH rests on exactly this and does not ship. | No. Leave `unclear` |

On conflict between a citable source and a Soar observation, **the citable source wins**;
persistent disagreement means `unclear`, not a coin toss.

## 10. Status, direction, and the planned split

`status` is one of `active`, `seasonal`, `suspended`, `unclear`, recorded per directional
leg. Because the map is structural, `suspended` dims and stays; it never deletes.

Direction is not optional and is not symmetric. Record each leg on its own evidence.

Planned routes go in `plannedRoutes()`. The bar is an announcement from the airline or a
regulator with a stated intent to operate. **Rumour and aggregator speculation are out**,
and so is French conditional framing: "devrait" and "pourrait" describe a plan somebody
is imagining, not a route. Advocacy by a local official or a chamber of commerce is not
an announcement.

## 11. Traps that have already produced real errors

- A route in a **booking list is not a nonstop route.** This is how Budapest got in, then
  got wrongly thrown out entirely, before the triangle resolved it.
- A **fare-sale window is not a route-operating window.**
- An **aircraft sighting is not a route** unless it is in revenue service.
- **Triangle rotations yield one-directional nonstops.** Record direction.
- **A carrier rebrand does not transfer every route.** The "11 doubtful ex-Tassili pairs"
  framing was wrong: the documented 2025 Tassili France network was ALG-LYS, BJA-CDG and
  ORN-CDG, and nothing ties Tlemcen, CZL-TLS or BLJ-CDG to the rebrand. The doubt was
  real, its stated cause was not. Check what a source actually says before inheriting its
  framing.
- **A stale airport code is usually an internal artifact.** No external source uses the
  closed-Atatürk `ISL` code for Air Algérie's Istanbul service; everything current says
  `IST`. Suspect the dataset before suspecting the world.

## 12. Working protocol

1. Take a batch of pairs. Sweep a full week per direction, then the opposite-season week
   for anything that came back empty.
2. Write raw output to `data/.agents/flight-arcs/`. Never the scratchpad.
3. Duration-check every surviving leg. Flag anything past 1.35x expected.
4. For each leg that looks real, find the citable source before writing a record. No
   source, no ship: the leg stays `unclear` in the verification table.
5. Append to the verification table in `data/research/_flight-routes/` with pair,
   direction, operator, status, tier, `source_url`, frequency, and a note.
6. **Commit the batch.** Do not accumulate uncommitted work.

## 13. Endpoint coordinates

Algerian endpoints come from `packages/aviation` (36 airports, every one carrying an IATA
code as of 2026-07-27). Foreign endpoints need their own coordinate set, roughly 60 of
them, from OurAirports' public-domain `airports.csv` - the same source the aviation
package already uses, joined on IATA and confirmed by name and country rather than on the
code alone.

`LOO` (Laghouat) was the one Algerian endpoint missing entirely and blocked the JED-LOO
arc. It shipped 2026-07-27 alongside `HRM` and `MZW`.

## 14. How big is "done"? (established 2026-07-27)

**The target is 44 to 57 international routes, not 122.** The 122 figure was a
candidate cross-product of Algerian airports against destination cities. It was
never a claim about how many routes exist, and treating it as the denominator
badly understated progress.

Air Algérie states the network size itself, and **contradicts itself on a single
page**: `airalgerie.dz/decouvrir/nos-destinations/` carries "44 dessertes
internationales et 33 domestiques" in the page body, and "**57** dessertes
internationales et 33 domestiques" in the site-wide nav blurb on the same page.
Both are first-party. Treat the target as a **range, 44 to 57**, and do not quote
either number as exact without saying which part of the page it came from.

This matters because it is the only completeness check available: when the
collection reaches the low forties, the map can honestly claim to be near
complete. An all-carriers dataset would have no such denominator, since nobody
publishes how many carriers fly nonstop from Algeria, which is a strong argument
for keeping v1 to one airline.

**The destination city list is not a route list.** The ~62 foreign cities behind
`nos-destinations` come from the booking form's city picker, which includes every
city sellable with a connection. That is why it lists more cities than the airline
has routes. It is a candidate set only, exactly as section 4 says; it is never
evidence that a nonstop leg exists. `foreign-endpoints.json` is derived from it and
inherits the same caveat: an endpoint in that file has a coordinate, not a route.

**There is no published timetable to shortcut the collection.**
`airalgerie.dz/planifier-et-reserver/programme-des-vols/` is a JavaScript booking
widget: no PDF, no downloadable schedule, no API endpoint in the markup. Checked
2026-07-27. So the network has to be established pair by pair, and the per-airport
destination pages of foreign airports (Lyon, Toulouse, Marseille, Lorraine) remain
the best citable sources, since each names the carriers serving it.

## 15. The airline's own timetable: reachable by hand, defended against automation

Investigated 2026-07-27 with agent-browser, recorded to HAR. Written up so nobody
spends another evening rediscovering it.

`airalgerie.dz/en/plan-your-trip/flight-schedule/` is the right source in
principle. It is first-party and therefore **citable**, unlike Soar, and its own
description promises "the national and international flight schedule (frequency
of flights per week, time) available in real time" - weekly frequency is exactly
what a route record needs, and it would mean **one query per direction instead of
seven**.

The form itself is fully understood, and all four gates below have to be passed
in order or the submit silently does nothing:

1. **Cookie consent must be accepted.** Without it the results area renders
   "Vos paramètres peuvent vous empêcher de voir ce contenu".
2. **`fill` does not work on the airport fields**, which are jQuery UI
   autocompletes. Real keystrokes do (`agent-browser type`), then ArrowDown +
   Enter to take the suggestion. The form keeps hidden inputs `depart` and
   `arrivee` holding plain IATA codes, so state is readable and settable.
   Note it resolves to **metro codes** by default: typing "Paris" gives
   `PAR` / "All Paris Airports", not CDG. Type the airport code explicitly.
3. **The date cannot be set by assigning `.value`.** The picker is easepick,
   living in a **shadow DOM**, and it ignores an input whose value changed
   underneath it. A day element inside `shadowRoot` has to receive a real click
   (`composed: true`).
4. **The trip type must be switched to one-way.** The form defaults to
   `aller-Retour`, which requires an `endDate` nobody filled, so validation
   aborts with no message and no request. This was the actual blocker.

Pass all four and it submits, and that is where it ends:

- It hands off to **Amadeus** at
  `fly.airalgerie.dz/plnext/AirAlgerie/Override.action?EMBEDDED_TRANSACTION=TimeTable&ENC=...`
  where `ENC` is a **~2 KB server-generated encrypted blob** carrying the search.
  There is no URL to construct, so every query must replay the whole form.
- That host is behind **Akamai bot protection** (an obfuscated sensor endpoint
  posting alongside the page load), and the result renders **blank**: zero-length
  body, empty title, no tables.

**Decision: do not automate this.** Reading a public page is one thing;
working around bot protection deployed on an airline's live booking
infrastructure is another, and it is not something this project should build. The
facts are not the problem, the circumvention is. It is also fragile: an encrypted
parameter and an active bot-detection vendor will break any scraper on their
schedule, not ours.

**Use foreign airport destination pages instead.** They are public, unprotected,
official, and each names the carriers serving that airport, so one fetch yields
every Air Algérie route into it. Lorraine and Lyon already produced `official`
tier confirmations this way (ORN-ETZ, TLM-LYS). Roughly 40 airports covers most
of the European network, which is most of the network. Per-airport sourcing also
scales better than per-leg: the citation is the airport's own page.

## 16. Codeshares are tickets, not routes (found 2026-07-27)

Soar's authenticated responses expose a **`codeshare`** object on an offer:

```jsonc
{"carrier_iata": "AH", "flight_number": "3016",
 "codeshare": {"host_iata": "AH", "partner_iatas": ["TK"]}}
```

That changes what a carrier code on a leg proves. `ALG-IST` returns `AH 3016`,
`AH 3014` and `AH 3018` sitting beside Turkish Airlines' own `TK 652`, `TK 654`
and `TK 656` on the same routing and the same duration. An `AH` flight number on
that leg does **not** mean Air Algérie flies it; it can mean Air Algérie sells a
seat on Turkish metal.

**A codeshare must never be drawn as an operated route.** The map claims "Air
Algérie flies this", and a ticket is not a flight. Every leg therefore needs its
`codeshare` field read before it ships, and where the object is present the leg is
either dropped or recorded with the operating carrier rather than the marketing
one.

> **CORRECTION, 2026-07-28. `host_iata` is the OPERATING carrier**, and
> `partner_iatas` are the airlines selling seats on it. This section originally
> read it the other way round and excluded two real Air Algérie routes.
>
> `CZL-IST` returns `carrier_iata: "TK"`, `flight_number: "8666"`, with
> `codeshare: {host_iata: "AH", partner_iatas: ["TK"]}`. That is **Turkish
> marketing an Air Algérie flight**, not Air Algérie selling a Turkish one, and
> TK's 8xxx range is exactly where marketing numbers live. `ALG-IST` likewise:
> `AH 3014` carries no codeshare object at all, and `AH 3016`/`3018` are hosted
> by AH.
>
> A country probe settled it: Air Algérie flies Istanbul **four times a day in
> each direction** at 3h30/3h35, against Turkish's own 3h45/3h50 on the same
> pair, plus `IST-CZL` at 3h00.
>
> So: **read the host, never the flight number.** The exclusions that survive are
> the ones where the host is another airline (`ALG-DOH`, host `QR`) or where no
> Air Algérie leg appears at all (`ALG-JED`, `ALG-AMM`, `ALG-FCO`). The lesson
> that a carrier code does not prove operation still stands; what changed is
> which field answers the question.

This retro-justifies the caution in section 8: reading a carrier code off a leg
settles the *marketing* carrier, which is what a booking system knows. It is
strong evidence but not proof of operation, and the codeshare field is the thing
that tells the two apart. Where it is absent, as on `AH 1002` ALG-CDG or
`AH 1020` ALG-MRS, the leg is Air Algérie's own.

## 17. First authenticated sweep results (2026-07-27)

Soar authenticated: six queries in one burst with no 429, well past the anonymous
five-per-minute ceiling.

| Pair | Finding | Duration check |
| --- | --- | --- |
| `ALG-CDG` | **Air Algérie, many daily**: AH 1002, 1000, 1214, 1534, 1542, 1012, 1230. Air France flies it too (AF 1055/1555/1655/1755/1855), one AF leg codeshared with AH | 150 min vs 133 expected, ratio 1.13 |
| `CDG-ALG` | **Confirmed both directions**: AH 1013, 1233, 1003, 1001, 1215, 1543, 1231, 1535 | 135 min vs 133, ratio 1.02 |
| `ALG-MRS` | **Three carriers**: AH 1020/1024, Transavia TO 7323, Volotea V7 2115/2041 | 90 min vs 88, ratio 1.03 |
| `ALG-IST` | **Codeshare trap**: AH 3014/3016/3018 alongside TK 652/654/656, two of the AH numbers explicitly flagged codeshare with TK | 215 min vs 199, ratio 1.08 |
| `ALG-FRA` | Empty across six consecutive days, zero raw offers, though Wikipedia lists Frankfurt | - |
| `ALG-YUL`, `ALG-DXB` | Empty, zero raw offers, though both are listed | - |

The three empties are exactly why two independent sources exist. Per section 7 a
silence is `unclear`, never a negative, and Montreal and Dubai are both long-haul
routes a booking API might simply not be selling on the sampled date. They stay
`unclear` pending a citable source.

**Cost note for planning.** A full 60-pair sweep across both directions and a
calendar week is ~840 MCP calls, and MCP tool calls cannot be scripted. Use the
adaptive shape instead: two dates per direction first, escalating to a full week
only where both come back empty. That concentrates effort on the pairs where the
answer is actually in doubt.

## 18. Codeshare screening results, first pass (2026-07-28)

Twelve of the highest-risk `listed` routes screened, chosen by great-circle
distance on the reasoning that Air Algérie's own metal realistically covers
Europe, the Maghreb, the Sahel and the near Middle East, so the far ones are where
another airline is likely to be flying.

**Five of twelve should not be drawn as Air Algérie routes.** That is a high
enough error rate that no long-haul `listed` route should reach the map unscreened.

| Pair | Probe | Verdict |
| --- | --- | --- |
| `ALG-JNB` | `AH 5360`, 9h20, no codeshare object | **verified**, ratio 0.95 |
| `ALG-DLA` | `AH 5350`, 5h05, no codeshare object | **verified**, ratio 0.99 |
| `ALG-DOH` | `QR 1380` on Qatar metal, AH as marketing carrier | **codeshare, excluded** |
| `ALG-JED` | `SV 0340` / `SV 0342`, Saudia, no AH leg at all | **flown by another airline, excluded** |
| `ALG-JED` **(2nd date)** | 14 Aug, independently: two flights, both Saudia, still no AH leg | exclusion **corroborated** |
| `ALG-AMM` | `RJ 0518`, Royal Jordanian, no AH leg at all | **flown by another airline, excluded** |
| `ALG-ABJ`, `ALG-BEY`, `ALG-DXB`, `ALG-NBJ`, `ALG-ABV`, `ALG-BKO`, `ALG-NIM` | empty | unresolved, stay `listed` |

Note the third category, which the codeshare rule did not anticipate. `ALG-JED`
and `ALG-AMM` return **no Air Algérie leg whatsoever**, only Saudia and Royal
Jordanian. A published table listing Air Algérie on those pairs is not enough to
draw them. They may be seasonal, Hajj-period, or simply a table error; whichever
it is, an arc would assert something the evidence does not support. So there are
now two exclusion sets, not one: `CODESHARE_ONLY` and `OPERATED_BY_OTHERS`.

Air Algérie's own long-haul African flights appear in an `AH 53xx` block
(`5350` Douala, `5360` Johannesburg), which is a useful smell test but not a rule:
confirm each leg rather than inferring from the number.

**41 `listed` routes remain unscreened**, mostly short-haul France, Spain and the
Maghreb where Air Algérie's own operation is far more likely. They are not
risk-free, though: `ALG-CDG` returned an Air France leg codeshared with AH
alongside Air Algérie's own metal, so European pairs carry codeshares too. The
difference is that there the codeshare sits beside a genuine AH flight rather
than replacing it.

## 19. Wikipedia under-reports Air Algérie on North Africa (found 2026-07-28)

Two independent spot-checks against a live booking screen, two misses, and both
the same shape.

| Pair | What Wikipedia's Algiers table lists | What actually flies |
| --- | --- | --- |
| `ALG-TUN` | Nouvelair, Tunisair | **`AH 4002` out, `AH 4001`/`AH 4003` back**, no codeshare |
| `ALG-CAI` | EgyptAir | **`AH 4039`** CAI-ALG, no codeshare, plus the outbound on a booking screen |

Neither route was in the dataset at all. Both are Air Algérie's own metal, in
both directions, on a `AH 40xx` block that looks like the North Africa network.

**So the `listed` tier is a floor, not a ceiling.** The sweep finds routes
Wikipedia records; it cannot find routes Wikipedia omits, and it omits Air
Algérie on at least two neighbouring-country pairs where a competitor is listed
instead. Any claim that the collection is "most of the network" has to be read
against that, and the honest framing is that the count is a lower bound.

Worth checking next, on the same suspicion: Casablanca, Tripoli, Nouakchott and
the other Maghreb and Sahel pairs, where the same competitor-listed-instead
pattern is most likely.

**Second bug this exposed.** `Tunis Airport` is a Wikipedia **redirect** with no
infobox of its own, so the IATA resolver returned `None` and every Tunis row was
dropped without a word, including the Nouvelair and Tunisair ones. The resolver
now follows `#REDIRECT` before reading the infobox. A destination silently
vanishing is worse than one that fails loudly, and this one vanished.

## 20. Search country to country, not airport to airport (found 2026-07-28)

Soar resolves a country as an origin or destination: `Algeria (any)` to
`Qatar (any)` returns every nonstop between the two, from any Algerian airport.

That is a much better screening probe than a pair query, and it was in front of me
the whole time:

- **One query replaces many.** Screening whether Air Algérie flies anywhere in a
  country takes one call instead of one per Algerian origin. The 41 unscreened
  `listed` routes collapse to roughly 25 country probes.
- **It answers a stronger question.** A pair query says "not on this pair"; a
  country query says "not from anywhere in Algeria". `ALG-DOH` came back Qatar
  Airways only on both, but the country form rules out every other Algerian
  origin at the same time.
- **It cannot be defeated by picking the wrong airport.** Metro codes and
  multi-airport cities stop mattering, which is where `PAR` versus `CDG`
  repeatedly caused trouble.

Corroborations obtained this way, both on 14 August and both independent of the
earlier pair probes:

| Probe | Result | Effect |
| --- | --- | --- |
| Algeria to Qatar | Two flights, **both Qatar Airways**, no Air Algérie | `ALG-DOH` exclusion **corroborated** |
| Algiers to Saudi Arabia | Two flights, **both Saudia**, no Air Algérie | `ALG-JED` exclusion **corroborated** |

Both had been excluded on a single pair probe. Section 7 says one empty result is
weak evidence, so a second independent probe, in a form that also widens the
question, is what makes those exclusions safe rather than presumptuous.

Use the country form first when screening, and fall back to the pair form only to
pin down which airport and which direction.

## 21. The redirect fix was incomplete: a cache is state, not just a speed-up

Section 19 recorded that `Tunis Airport` is a Wikipedia redirect with no infobox,
so the IATA resolver returned `None` and every Tunis row was dropped. The
resolver was fixed to follow `#REDIRECT`.

**That fix did nothing, and the reason is worth writing down.** The resolver
caches its answers to disk, and the cache still held the `None` values from the
run before the fix. A cached wrong answer is indistinguishable from a cached
right one, so the corrected code was never consulted: **49 of 109 destination
articles were still `None`, and every route through them stayed invisible.**

It surfaced because a booking screen showed Air Algérie flying `ALG-ALC` and
`ALG-BCN`, neither of which was in the dataset, and both had been dropped exactly
this way:

```
Alicante–Elche Airport                    -> None   (redirect, poisoned)
Alicante–Elche Miguel Hernández Airport   -> ALC    (real article)
Barcelona–El Prat Airport                 -> None   (redirect, poisoned)
```

Clearing the `None` entries and re-running took resolution from **60/109 to
106/109** and the dataset from 70 routes to 89 in one step.

**Rule: when a resolver is fixed, invalidate the entries it got wrong.** A cache
that only ever adds is a cache that preserves every bug it saw. Cache negative
results with more suspicion than positive ones, or do not cache them at all: a
`None` here means "not found", which is exactly the answer most likely to be the
code's fault rather than the data's.

## 22. Screening results, country-form probes (2026-07-28)

| Probe | Air Algérie legs seen | Effect |
| --- | --- | --- |
| Algeria to Spain | `ORN-ALC` x2, `ALG-ALC` x2, `ALG-BCN` | 5 legs **verified** |
| Spain to Algeria | `ALC-ORN` x2, `ALC-ALG` x2, `BCN-ALG` | return legs **verified** |
| United Kingdom to Algeria | `STN-ALG`, `LHR-ALG` | 2 legs **verified** |
| Algeria to Italy | none: one flight, ITA Airways | `ALG-FCO` **excluded** |
| Algeria to Qatar | none: both Qatar Airways | `ALG-DOH` exclusion corroborated |
| Algiers to Saudi Arabia | none: both Saudia | `ALG-JED` exclusion corroborated |

Every verified leg duration-checked between 0.94 and 1.16 against its great
circle. Vueling flies the Spanish pairs and BA Euroflyer flies Gatwick, neither of
which changes what Air Algérie itself operates.

Rome is the third case of a route a published table lists and no probe supports,
after Jeddah and Amman. The pattern is now clear enough to state: **a `listed`
route to a country with a strong national carrier deserves a country-form probe
before it is drawn.**

## 23. Six empty days did not mean the route was not there

The strongest case yet for section 7, and it is worth stating on its own because
it is more extreme than anything before it.

`ALG-FRA` was probed on **six consecutive days**, 3 to 8 August. Every one came
back with zero offers and zero raw offers. Written up at the time as "unresolved,
stays listed", which was the right call and only just.

A booking screen then showed **Air Algérie flying `FRA-ALG` nonstop in 2h50**,
ratio 1.17. The route is real, Lufthansa flies it too, and six consecutive empty
days said nothing about any of it.

Earlier evidence for this rule was a single week sweep missing a Tuesday-only
route (section 15). This is six days of silence over a route that exists, so:

- **A booking-API silence carries almost no information.** Not "weak evidence",
  close to none. Six samples did not distinguish a real route from a nonexistent
  one.
- **Never convert silence into a negative**, no matter how many empty days
  accumulate. What justifies excluding a route is a probe that returns ANOTHER
  AIRLINE flying it, as with Jeddah, Amman, Doha and Rome, not a probe that
  returns nothing.
- **Direction is established per leg.** `FRA-ALG` is verified and `ALG-FRA`
  stays `listed`, because the evidence is for one direction only. The Budapest
  triangle is the standing reminder that the reverse does not follow.

## 24. ORN-BRU, closed at last (2026-07-28)

The first unresolved question on this track, open since the first session: does
Air Algérie fly Oran to Brussels? It could not be settled because
`brusselsairport.be` returns Access Denied to tooling and to a real browser
alike, and the aggregators claimed TUI Fly had taken the route over.

A country probe answers it, and not by finding the route:

- **Belgium to Algeria returned exactly ONE flight**, `BRU-ALG` on Air Algérie,
  2h35, ratio 1.04.
- **Algeria to Belgium returned exactly ONE flight**, `ALG-BRU` on Air Algérie,
  2h45, ratio 1.11.

Air Algérie is the only carrier on either, so the TUI Fly claim is wrong for
Brussels-Algiers. And **no Belgium-Oran flight exists on any carrier**, which is
what settles the original question. `ORN-BRU` stays out, now on positive evidence
about the whole country rather than on absence.

This is the difference the country form makes, as section 20 argued: an
airport-pair probe returning nothing for `ORN-BRU` would have been another
uninformative silence. A country probe returning a complete list that does not
contain Oran is a fact about the network.

`ALG-BRU` is verified in both directions and enters the dataset for the first
time. Brussels was never a doubtful route; the doubt was always about which
Algerian city.

## 25. Three kinds of absence, and only two are negatives

Country probes for Morocco, Libya, Mali and Niger returned nothing, and the four
do not mean the same thing. This section exists because treating them alike would
be wrong in both directions.

**1. Another airline flies it. A negative.**
`ALG-DOH` (Qatar), `ALG-JED` (Saudia), `ALG-AMM` (Royal Jordanian), `ALG-FCO`
(ITA). The probe returns a complete answer that simply does not include Air
Algérie. Excluded, and the exclusion is evidence-backed.

**2. The route cannot exist, for a reason outside aviation. A negative.**
**Morocco.** There are no direct Algeria-Morocco flights, and the cause is the
closure of Algerian airspace to Moroccan aircraft in September 2021, not a gap in
anyone's data. No Morocco pair is in the dataset and none should be added; if one
ever appears in a published table, that table is out of date rather than ahead of
us. This is the only structural negative on the track, and it needs a citable
source attached before it is ever used to remove something.

**3. Nothing came back, and nothing is known. NOT a negative.**
**Libya, Mali, Niger.** Wikipedia lists Air Algérie on Bamako and Niamey, with
citations, and the probes return nothing at all. Per section 23 that says almost
nothing: six empty days did not disprove Frankfurt, and `ALG-YUL` returned zero
offers on a route flying twice daily. These are also exactly the markets where a
booking API's coverage is thinnest, the same reason the `ALG-HRG` charter was
invisible.

`ALG-BKO` and `ALG-NIM` therefore stay **`listed`**, which is what the tier is
for: a published source says the carrier serves the pair, and nothing has
confirmed or refuted it. Recording them as negatives would be inventing a fact;
promoting them would be inventing a different one.

The distinction in one line: **a negative needs a positive finding behind it**,
either another airline flying the route or a reason it cannot be flown. Silence
is not a finding.

## 26. The Budapest triangle, confirmed on the right days (2026-07-28)

The most contested finding on this track, and now the best supported.

It entered the dataset wrongly, was thrown out entirely, then was reconstructed
from a trade schedule filing as a two-rotation triangle: Wednesday flies
`ALG-VIE-BUD-ALG`, Saturday flies `ALG-BUD-VIE-ALG`. That is why nonstop
`ALG-BUD` exists **only on Saturdays** and nonstop `BUD-ALG` **only on
Wednesdays**, and it is the reason every route in this dataset is directional
rather than pair-shaped.

All of that was inference from a filing. Two independent booking-screen
observations now confirm it:

| Observation | Predicted by the triangle | Match |
| --- | --- | --- |
| `ALG-VIE` nonstop, 2h45 | The Wednesday rotation's first leg must exist | yes |
| `BUD-ALG` nonstop on **Wed 16 Sep 2026**, 3h00 | Wednesday-only, and 180 min was the recorded duration | yes, on both day and duration |

The duration figure had been carried since the first probe and was never
re-measured; it came back identical. And the day is the sharp test: a
Saturday sighting of `BUD-ALG` would have broken the model outright.

Worth stating plainly because it cuts against the caution elsewhere in this file:
**a schedule filing, read carefully, predicted observations months ahead of
seeing them.** Trade filings are `Reported` tier rather than `Official`, but they
model the network better than any booking probe, which only ever answers about
one day at a time.

## 27. The duration heuristic is biased short-haul, and that is fine

`great_circle_km / 800 kph + 30 min` was chosen to catch a technical stop
masquerading as a nonstop, which it does: the Budapest trap showed up at 1.72x.
Worth writing down what it does NOT do, now that the network reaches Kuala
Lumpur.

**Long-haul legs score below 1.0 by construction.** The fixed 30-minute allowance
is a large share of a 90-minute hop and a rounding error on a 12-hour one, and
real cruise exceeds 800 kph. So:

| Leg | km | Observed | Ratio | Implied ground speed |
| --- | --- | --- | --- | --- |
| `ALG-KUL` | 10,580 | 12h35 | **0.92** | 841 kph |
| `ALG-JNB` | 7,463 | 9h20 | 0.95 | 800 kph |
| `ALG-CAN` | 10,106 | 12h50 | 0.98 | 787 kph |
| `MRS-CZL` | 805 | 1h30 | 1.00 | 537 kph |
| `MRS-ALG` | 768 | 1h40 | 1.14 | 461 kph |

A short hop spends proportionally far longer climbing and descending, so its
implied ground speed looks slow and its ratio runs high; a long haul is almost
all cruise. Nothing here is wrong, and no threshold needs adjusting: the test is
one-sided, and only a ratio far ABOVE 1.35 means anything.

The practical rule: **do not read a low ratio as suspicious.** A 12-hour flight
scoring 0.92 is a 12-hour flight, not a data error. And do not tighten the
threshold to catch short-haul anomalies, because `MRS-ALG` at 1.14 is a perfectly
ordinary 768 km flight.

## 28. Probed and not found: an audit trail, not a downgrade

A growing set of `listed` routes have now had a country-form probe run against
them and returned no Air Algérie leg, without any other airline appearing either.
Under section 25 that is category 3, so they stay `listed`. This section records
which, because "nobody has checked" and "checked twice, found nothing" are
different states even when they carry the same tier.

Probed, nothing found, still `listed`:

| Route | Probe |
| --- | --- |
| `ALG-BEY` | Lebanon, and an earlier pair probe |
| `ALG-DXB` | UAE, and two earlier pair probes |
| `ALG-OPO` | Portugal |
| `CZL-MED` | Medina |
| `ALG-ABJ`, `ALG-ABV`, `ALG-BKO`, `ALG-NIM`, `ALG-NBJ` | pair probes |
| `AAE-IST` | pair probe |
| Switzerland (`GVA`, `ZRH`) | country probe; nothing in the dataset either way |
| Côte d'Ivoire (`ALG-ABJ`) | country probe, plus an earlier pair probe |

**Why none of these is demoted.** Two routes on this exact list turned out to be
real: `ALG-FRA` survived six consecutive empty days and `ALG-YUL` returned nothing
on a route flying twice daily, both later confirmed inbound. A booking API not
selling a seat today is not the airline not flying the route, and the Hurghada
charter showed the same thing from the other end.

**Why it is still worth recording.** Effort spent is information. Without this, a
later session re-probes the same pairs and re-learns the same nothing. And if one
of these ever DOES surface, the fact that it was invisible across several probes
is itself worth knowing about the source.

The honest reading of a route on this list: a published table says Air Algérie
serves it, no probe has yet seen it, and neither statement outranks the other.

## 29. Berlin is bookable in both directions, but still planned (2026-08-21)

Air Algérie's own booking results now expose both legs of the new Berlin
rotation for Monday 14 September 2026:

| Route | Flight | Local schedule | Block time |
| --- | --- | --- | --- |
| `ALG-BER` | `AH 2072` | 14:00–18:00 | 3h00 |
| `BER-ALG` | `AH 2073` | 19:00–21:05 | 3h05 |

The booking results name Air Algérie, label both as direct, and show fares for
the launch date. A public schedule report independently says reservations opened
on 20 August, with one Monday rotation per week from 14 September through at
least 19 October. The two legs therefore enter `plannedRoutes()` separately at
the `verified` evidence tier: carrier, direction, flight number and duration are
confirmed, while `planned` remains true because neither leg was operating on the
21 August snapshot date. See `verification-2026-08-21.md` for the receipts and
the decision record.

An independent production search through the official Soar Flights MCP matched
both legs exactly on the same date. Use that search as a live confirmation, not
as the published `source`: offer IDs, fares and expiries are transient, so a
stable public report still belongs in each route record.

## 30. Korea has traffic rights, not a filed schedule (2026-08-21)

The Korea–Algeria bilateral announcement permits up to four weekly passenger and
cargo flights. Contemporary coverage describes an Algiers–Incheon link, but the
agreement itself permits any airport in either country and publishes no launch
date, flight number or operating day.

The map therefore carries `ALG-ICN` and `ICN-ALG` only in `plannedRoutes()` so
they render as dashed arcs. Both stay `listed` / `unclear`, with null flight and
days, until an operator schedule or booking result resolves the remaining
details. Do not promote them to operating routes from traffic rights alone.

## 31. New inventory can retire an old codeshare exclusion (2026-08-21)

Doha was previously excluded because every probe returned only Qatar Airways
metal with Air Algérie marketing. New Air Algérie inventory now exposes
`AH4078` and `AH4079` from 29 September, so the old codeshare finding remains
historically true but no longer describes the forward schedule. Both directions
move into `plannedRoutes()` until the resumption date.

The same pass confirms new October inventory for Shanghai, Brazzaville, Conakry
and the Lagos/Abuja triangles. Record only Algeria-touching nonstop legs of a
triangle, and record each direction separately: `AH5354` produces different
direct legs on the Monday and Thursday rotations.

Delhi demonstrates the lower boundary. A diplomatic confirmation and filed
directional schedule are enough for `listed` planned rows, but an empty booking
probe is not enough to upgrade them. Tripoli remains below the inclusion bar
because the current report states only an objective and supplies no filed
schedule or sale inventory.

## 32. What leaves the dataset, and on whose word (2026-09-27)

Three durable rules from the Delhi, Batna and Dubai changes. Detail in
`verification-2026-09-27.md`.

**A withdrawal removes planned rows; a suspension never removes anything.** Both
are negatives and they are not interchangeable. `plannedRoutes()` is a claim that a
route is coming, so "Air Algérie a retiré la demande d'autorisation" for Delhi
deletes `alg-del` and `del-alg` outright (reversed for Delhi on 2026-11-21 by an
Owner decision, section 37; the rule itself stands). A suspension is a route that exists and
is not running, so Dubai keeps its row, keeps its evidence tier, and only changes
`status`. The asymmetry follows from section 2: the map is structural, but a plan
that was called off was never structure.

Both still need a citable source. Section 7 is usually read as protecting a route
from an empty probe, and it protects a removal the same way: what takes a row out
is a source saying so, never a silence.

**A removal needs a guard, or the Wikipedia pass undoes it.** `alg-del` and
`blj-cdg` would both have walked straight back in as `listed` rows on the table's
own citation. `WITHDRAWN` and `AIRPORT_CORRECTED` exist for that, alongside
`CODESHARE_ONLY` and `OPERATED_BY_OTHERS`, and each carries the reason inline
rather than in a commit message nobody will find. The same applies in reverse:
`SUSPENDED` fails the build if it names a leg the dataset does not carry, so a
stale override cannot sit there looking effective.

**An exclusion is about a leg, not about an endpoint.** `ALG-AMM` was excluded
because the probe returned Royal Jordanian metal and no Air Algérie leg. The
announced Algiers-Kuwait-Amman-Algiers triangle then made `AMM-ALG` an Air Algérie
leg, and both statements are true at once: nonstop Algiers to Amman is still not an
Air Algérie route, and Amman to Algiers is a planned one. A triangle is exactly the
shape that produces this, which is why section 1's directional record is the unit
and an "Amman: in or out" question has no answer.

## 33. A triangle's middle leg is in scope (amended 2026-10-02)

Scope was locked on 2026-07-20 and section 2 says not to re-litigate it. This is an
Owner amendment to it, dated, written here rather than left in a commit message,
because the next pass would otherwise delete the rows as out of scope.

**Old rule, as applied on 2026-09-27.** Only Algeria-touching legs ship. The
Algiers-Kuwait-Amman-Algiers triangle therefore produced two rows and explicitly
"nothing for the Kuwait to Amman leg, which touches Algeria at neither end".

**New rule.** Every **nonstop leg of an Air Algérie rotation that touches Algeria**
is in scope, including the legs between two foreign airports. So the Gulf triangle
ships three rows and each Nigeria triangle ships three.

**Why the old rule was the wrong cut.** Section 1 makes the directional nonstop leg
the unit of the dataset, and the reason given is that a pair-shaped record "will
draw a line that nobody can fly on any given day". Dropping a triangle's middle leg
has the same defect one level up: it draws a rotation with a hole in it, where an
aircraft leaves Algiers, reappears at a third airport, and the leg that carried it
there is missing. `ALG-KWI` and `AMM-ALG` without `KWI-AMM` is not a smaller truth,
it is a broken one.

**What has NOT changed, and must not drift.**

- **International only.** Section 2's actual lock. Algeria-to-Algeria legs stay out,
  and nothing here touches that.
- **Air Algérie only.** A foreign-to-foreign leg qualifies because Air Algérie flies
  it on a rotation out of Algeria, never because two foreign airports are connected.
- **The candidate list is unchanged.** Section 4's Algerian-airports-by-foreign-
  airports cross-product is still how pairs are found. A foreign-to-foreign leg
  enters only through a rotation already in the dataset, never through a sweep: no
  probe of Lagos to Abuja, no page of Kuwait's airport, nothing that would turn this
  into a world airline dataset.
- **Evidence per leg.** Unchanged, and it is what keeps this honest. `ABV-LOS` ships
  on the trade filing that states the routing `Algiers - Abuja - Lagos - Algiers`,
  not on an assumption that a triangle must have a middle.
- **`days` per leg.** Also unchanged. Where only the Algiers departure day is
  published, the middle leg takes the day the filing gives the rotation and the
  inbound leg stays null. `KWI-AMM` is null for exactly that reason.

**Rows added under this rule on 2026-10-02:** `KWI-AMM`, `ABV-LOS`, `LOS-ABV`. All
planned. See `verification-2026-10-02.md` sections 4 and 5.

## 34. A country probe cannot widen a silence (amended 2026-10-09)

Section 22 drew a conclusion this file now withdraws. Its Italy row reads
"Algeria to Italy | none: one flight, ITA Airways | `ALG-FCO` **excluded**", and
the paragraph under the table generalised it: "a `listed` route to a country with
a strong national carrier deserves a country-form probe before it is drawn."

**What was wrong.** Rome was flying the whole time. AeroRoutes' post of 6 July
2026 (`/eng/260706-ahns26320`) lists Rome Fiumicino among 23 routes Air Algérie
flew with a wet-leased A320 between 1 July and 24 October 2026, and the full 2026
tag archive, 23 posts read on 8 October, contains no Rome launch or resumption
post at all. The route pre-dates the exclusion that removed it.

**The rule, restated.** Section 7 says a silence is never a negative. **Widening a
silence does not change what it is.** A country-form probe that comes back with
one foreign carrier's flight and none of Air Algérie's has told you about the
probe's coverage, not about the country. The country form is a better *search*
than the pair form, which is what section 20 actually established, and that stands;
what does not stand is reading its empty result as evidence.

**What a `listed` route to a strong-carrier country really deserves** is the thing
that settled this one: the airline's or an airport operator's own page, or a trade
schedule filing. Not a probe.

**What survives of section 22.** Every positive row. A probe returning another
carrier's metal on a pair is still good evidence about *that* pair on *that* date,
which is why `ALG-AMM` and `ALG-JED` remain in `OPERATED_BY_OTHERS`: those entries
rest on repeated probes that each saw a different airline actually flying the
pair, which is a finding, not a silence. Rome's did too, and the difference is
that a readable published source now contradicts it. That is the order of
precedence section 9 already sets: on conflict, the citable source wins.

**Rows changed under this amendment on 2026-10-09:** `ALG-FCO` and `FCO-ALG`,
both now `listed` and operating. See `verification-2026-10-09.md` section 3.

## 35. An Official source can only support `listed`, and now has somewhere to sit

`build_route_dataset.py` had two curated collections, and `VERIFIED` stamps
`evidence: "verified"` on everything in it by construction. So an Official-tier
source that names the operator but publishes no per-direction day, time or flight
number, which is exactly what an airport's own carrier page is, had no way into
`routes()`. The only `listed` rows were the Wikipedia pass's.

The effect was perverse. Lyon airport publishes the nine Algerian cities Air
Algérie serves from Lyon, on its own site. Five of those legs shipped citing a
Wikipedia article because that is what the merge produced, and four could not ship
at all.

**The third collection, `LISTED`, fixes it**, and the tiers themselves are
unchanged: section 9 still governs which tier a source earns, and `verified` still
means operator, direction and duration confirmed end to end. What changed is only
that a curated row can now declare `listed`, the way a `PLANNED` row already
could. A duplicate guard came with it, because three collections can name one leg
and two rows with one id fail in the emitter rather than at the cause.

`status` on these rows is `active`, not `unclear`: an airport operator's current
carrier page is a present-tense statement that the service runs, and `unclear`
would be under-claiming it. `days` and `flight` stay null, because that is what
the page does not support.

## 36. A flight tracker's own history counts as first-flight evidence (new 2026-10-30)

**Owner decision, 30 October 2026.** A flight tracker's **flight history**, a dated
leg the tracker records as "Landed", is accepted as evidence that the leg flew, and
is therefore enough to move a row out of `plannedRoutes()`. This is a narrowing of
the background-only line section 2's "published schedules first" and
`confirmation-2026-07-29.md` both drew around trackers, and the narrowing is exactly
one claim wide: the history says the aircraft went from A to B on a date, which is
the single question a promotion asks.

**What still does not count.** Everything on a tracker that is not an observed
operation. A scheduled-only row, a route map, an airline page's destination list and
booking inventory are all announcements, and section 11's rule stands: a launch date
arriving is not an operation, and a schedule for next Tuesday is not a flight. A
tracker's non-history pages also remain non-citable for a route's schedule, days,
times or flight number, unless the leg is observed flown and those fields are read
off the observations themselves.

**The seven-day problem, and what it obliges.** The free history window on
Flightradar24 covers roughly seven days, so the cited url stops showing what was read
off it, which no other citation in this dataset does. **Every promotion made on a
tracker history therefore writes the observations out in the dated verification note:
the dates, the landing times and the aircraft registrations.** The note is what a
reviewer reads a year from now; the url is only where it was read. A promotion that
records the url and not the observations is not reviewable and is not allowed.

**Why the registration.** Two independent observations of the same leg on different
tails are much harder to mistake for a scheduled row the tracker greyed out, and the
registration is the one field that proves a real airframe was on it.

**Amendment, 2026-12-18 (Owner decision, #672): a tracker that shows no
registrations.** trip.com's flight-status histories give each row's date, actual
departure and landing times and an aircraft type code, but no registration. A leg
read off such a page counts under this section when the dated note records at least
three `Arrived` rows for it, each with its own departure and landing times. Those
times differ from day to day and from the schedule, which a greyed scheduled row
would not do, so they answer the question the registration answers above. One or two
rows without a registration are not enough. Where a tracker does show registrations,
the note still records them. First applied in `verification-2026-12-18-july-test.md`
("Tracker receipts").

**What the other row shapes mean.** A history page carries more than Landed rows, and
each of the rest is read as nothing: a **scheduled** row is an announcement, a
**CANCELED** row is not a statement that the leg does not operate, and a row whose
status is **Unknown** with no times and no airframe is not an operation. An **empty
page**, a flight number with no history and no schedule at all, is a silence under
section 7 and never evidence that a filed rotation is not flying.

**A sector's `days` is its own local departure day.** Section 1 already says the
directional leg is the unit, but a tracker history is the first source that regularly
contradicts a filing on this, so it is worth stating here: where a filing gives one
day for a whole rotation, a sector that departs after midnight departs on the NEXT
day, and the observation governs.

**Rows promoted under this rule on 2026-10-30:** `PVG-ALG`, `CKY-ALG`, `MJI-ALG`,
`ALG-BZV`, `BZV-ALG`, `ABV-LOS`, `LOS-ALG`, `ALG-LOS`, `LOS-ABV`. Four of them gained
a `days` value or correction no publisher supplied: `CKY-ALG` and `BZV-ALG` had null
`days`, read off observed nights and NOT mirrored from their outbounds, which they
each contradict by a day; `ABV-LOS` moved from mon to tue and `LOS-ABV` from thu to
fri, off the rotation day a filing gave them onto their own departure day. Those two
also gained the rotation's flight number, `AH 5354`, which no filing states per
sector. See `verification-2026-10-30.md` sections 1 to 3.

## 37. Delhi is planned on a tentative filing with no bookings open (Owner decision, 2026-11-21)

An Owner exception, dated and written here so the next pass does not delete the
rows again under section 32. It knowingly bends section 10, and it covers Delhi
only.

**What happened.** Air Algérie filed three weekly Algiers-Delhi rotations for 25 Oct
2026 (AeroRoutes, 19 Jun), and India's ambassador announced the route at a press
conference on 7 Jul. In the week of 11 Sep the filing was withdrawn, tickets having
never gone on sale, and section 32 removed `alg-del` and `del-alg`. On 19 Nov 2026
AeroRoutes reported a tentative relaunch: no earlier than 28 Mar 2027, listed until
8 Jun 2027, three weekly on the A330-900neo as `AH 3104` (ALG 10:00, DEL 00:15 next
day; tue, thu, sun) and `AH 3105` (DEL 01:45, ALG 07:35; mon, wed, fri), with
reservations still unavailable.

**The decision.** Both legs ship in `plannedRoutes()` again, on that filing. A
schedule filing is the Reported tier of section 9, so this is not a rumour; what
bends section 10 is that the airline has already called off this route once and
has opened no bookings for the new dates.

**How the rows are graded and cited.**

- `evidence` is `listed`, never `verified`, under section 31's lower boundary for
  Delhi. A diplomatic statement does not raise a tentative filing.
- `status` is `unclear`, the value for every planned row.
- `source` is the 19 Nov 2026 AeroRoutes post, because it is the current plan and
  the only page stating the flight numbers and days. Then come the ambassador's
  7 Jul statement and the three withdrawal reports (AeroRoutes 11 Sep, Observ
  Algérie 12 Sep, Algérie360 13 Sep). The withdrawal stays in `sources` so a
  reader sees it; the schema has no note field to carry it.
- The start window is not a field. It goes in the changeset and here.

**What would undo it.** A second withdrawal of the filing removes the rows again
under section 32, with `WITHDRAWN` re-armed. A first operated flight promotes them
under section 36. Nothing here lowers the bar for any other planned row.

## 38. Kuwait-Amman stays planned on an unmet filing (Owner decision, 2026-11-21)

**What happened.** The 29 Jun 2026 AeroRoutes filing put `AH 4064` on one weekly
rotation, Algiers - Kuwait - Amman - Algiers, from 26 Oct 2026, and section 33
brought its middle leg in. The start did not happen: AH 4064 and AH 4065 had no
data on Flightradar24 on 30 Oct, and on 5 Nov Observ'Algérie quoted Algeria's
ambassador in Kuwait saying preparations are in their "final phase", with no
launch date and no schedule. On 11 Nov Algérie360 reported that Air Algérie
suspended Amman in March 2026 and resumes Algiers-Amman only from 1 Jan 2027,
which the filing's Amman legs did not foresee.

**The decision.** All three legs stay in `plannedRoutes()`. The route is still
announced by an official voice and no source says it was withdrawn, so section 32
does not remove it, and section 7 keeps the tracker's silence from counting as a
negative. What no longer stands is the filing's detail:

- `evidence` is `listed`, not `verified`: the dated plan behind `verified` is
  demonstrably unmet.
- `days` is null on all three legs: the filed Monday and Tuesday belonged to a
  start date that passed.
- `flight` keeps `AH 4064`, the only number any source gives.
- `alg-kwi` adds the 5 Nov Observ'Algérie report; `kwi-amm` and `amm-alg` add the
  11 Nov Algérie360 report on the Amman suspension.

**What would undo it.** A withdrawal removes the rows under section 32. A new
dated schedule with bookings open restores `days`, and `verified` if it is a
filing. A first operated flight promotes them under section 36.

## 39. One Landed rotation retires an `OPERATED_BY_OTHERS` entry (Owner decision, 2026-11-28)

**What happened.** `ALG-JED` sat in `OPERATED_BY_OTHERS` on two August probes that
returned only Saudia. On 21 Nov `AH 486`, whose regular sector is Annaba to
Jeddah (`aae-jed`), showed an Algiers to Jeddah sector for Sat 21 Nov that was
only Scheduled, so nothing changed. The 28 Nov read of the same history shows it
**Landed**: 7T-VKJ, off 21:20, Landed 04:07. No other Algiers row appears before
or after it.

**The decision.** One Landed row of Air Algérie metal on an excluded pair is
enough to retire the exclusion and ship the leg. The exclusion was a finding that
another airline flew the pair and Air Algérie did not; an observed Air Algérie
landing contradicts the second half of it, which is the half that kept the arc
off the map. Section 36 already accepts a single Landed row as proof that a leg
flew.

- `alg-jed` ships with `flight` `AH 486`, `evidence` `verified` and the history as
  `source`.
- `status` is `unclear` and `days` is null: one rotation is no weekly pattern,
  and nothing says whether it was a one-off, a Hajj or Umrah-period extra, or the
  start of a service.

**What would change it.** A second Landed rotation on a repeating weekday gives
`days` and `active`. A dated report that the flight was a one-off charter moves the
row out under section 32.

## 40. Bamako resumes, and a resumption is planned until it flies (2026-12-11)

**What happened.** Air Algérie stopped serving Algiers-Bamako in October 2024. On
8 Dec 2026 the airline announced its return on its own Facebook page, with fares,
and bookings opened from 2 Jan 2027 (TSA, 9 Dec). The AeroRoutes filing of 2 Dec
gives the NS27 schedule from 28 Mar 2027: `AH 5326` ALG 21:00, BKO 00:35 next day,
x25; `AH 5327` BKO 01:35, ALG 06:50, x36; five weekly on 737s.

**The decision.** Both legs ship in `plannedRoutes()` as `verified` / `unclear`.
The bar of section 10 is met by the airline's own announcement with bookings open,
and the filing carries operator, legs, times and numbers, the Kuwait-Amman reading
of `verified`. The old `alg-bko` row from the Wikipedia pass leaves `routes()`: its
last flight is outside section 2's 24-month window, and a curated row now names the
pair.

**Why `days` is the NS27 filing although service starts on 2 Jan.** It is the only
published schedule. If the January flights run on other days, `days` goes null on
both rows until a tracker history shows the pattern (section 38's reasoning).

**What would change it.** The first Landed rotation promotes both rows to `routes()`
under section 36. A withdrawal removes them under section 32.

**Not recorded on the same pass, and why.**

- Doha-Seoul `QR858/AH4916` and `QR859/AH4917`, from 5 Dec 2026 (AeroRoutes, 8 Dec):
  a codeshare on Qatar metal that does not touch Algeria. Section 16: a codeshare
  is never drawn. `ALG-ICN` stays planned on traffic rights alone (section 30).
- Algiers-Muscat-Doha-Algiers and the reverse, `AH4080`: held here for want of an
  announcement, then planned the same day on the Owner's decision (section 41).

## 41. Muscat, Athens and Warsaw are planned on filings alone (Owner decision, 2026-12-11)

An Owner decision that bends section 10 the way section 37 did for Delhi, and for
the same reason: an AeroRoutes schedule filing is the Reported tier of section 9,
not a rumour, but no airline announcement was found for any of the three.

| Route | Filing | Rows |
| --- | --- | --- |
| Athens | 18 Nov 2026: `AH3040` ALG 16:05, ATH 20:00; `AH3041` ATH 21:00, ALG 23:15; Thursday, 737-800, from 24 Dec 2026 | `alg-ath`, `ath-alg` |
| Muscat | 8 Dec 2026, reservations not yet open: `AH4080` ALG-MCT-DOH-ALG Thursday from 17 Jun 2027 and ALG-DOH-MCT-ALG Saturday from 19 Jun 2027, A330-200 | `alg-mct` thu, `mct-doh` fri, `doh-mct` sun, `mct-alg` sun |
| Warsaw | 27 Nov 2026: `AH2080` ALG-BUD-WAW-ALG Sunday from 28 Mar 2027 (737-700) and ALG-WAW-BUD-ALG Tuesday from 30 Mar 2027 (737-600) | `bud-waw` sun, `waw-alg` sun, `alg-waw` tue, `waw-bud` tue |

**How the rows are graded.** `listed` and `unclear`, never `verified`: a filing
with no announcement and, for Muscat, no bookings is not "confirmed end to end".
`days` and `flight` are as the filing prints them; a night departure's next-day
legs carry the next day. Each triangle prints one flight number for both
directions, and that one number is what ships (section 33).

**Legs that get no row.** A triangle's Algeria-touching legs on a pair that already
operates (`alg-doh`, `doh-alg`, `alg-bud`, `bud-alg`) are extra frequencies on an
existing route, and section 35's duplicate guard refuses a second row for a pair.

**What would change it.** An airline announcement or open bookings raise a row to
`verified`. The first Landed rotation promotes it under section 36. A withdrawal
removes it under section 32.

## 42. Wikipedia, Soar and AeroDataBox are never a Route's `source` (2026-12-18)

They are leads (sections 9 and 15). `validate-packages` refuses a Route whose
`source` is on wikipedia.org, flysoar.ai or aerodatabox (`leadSourceProblems` in
`scripts/lib/aviation-gate.mjs`); a lead may still sit lower in `sources`. The
Wikipedia merge ships a row only when its table cites a page of its own; a row
with no citation is reported as `lead_only` and dropped, and a citation about
another carrier goes in `MISCITED` (section 8). Suspended legs still ship on
their suspension page. The legs this first removed are in
`verification-2026-12-18.md`, handed to the July test (#663).


## 43. The July test settles every table row (2026-12-18)

A Wikipedia table row that is not suspended reaches `routes()` or
`plannedRoutes()` only through a curated record. Every other row ends in one of
these outcomes:

- suspended (`SUSPENDED`), and ships with that status;
- carried by another Airline (`OPERATED_BY_OTHERS`) or sold only as a codeshare
  (`CODESHARE_ONLY`);
- withdrawn (`WITHDRAWN`) or moved to another airport (`AIRPORT_CORRECTED`);
- failed (`FAILED_JULY_TEST`, with its reason);
- left out as a lead only, when the table cites nothing for it (section 42).

The build fails if a table row would ship on its own in either collection,
whatever status or note the table gives it (`unclear`, `seasonal`, "resumes"),
so a new table row must go
through the section 2 test before it ships. A failed entry that no table row
reaches also fails the build. A flight number that alternates airports (AH 1286
Tlemcen to CDG or Orly), or a leg served by two numbers, ships with null `days`.
Planned routes keep `unclear` until they fly (section 10). The first pass is in
`verification-2026-12-18-july-test.md`.

This section is about table rows only. It does not change section 9 or section
39: a curated record may still ship `unclear` on its own evidence, and the guard
does not check curated records. Amended 2026-12-18 (#672): the guard first fired
only on `unclear` rows in `routes()`, and ALG-VLC shipped `seasonal` on an
article about Budapest via Vienna. Curated on its own sources, it then failed
the test: two announcements made before the first flight, and no report that
it flew (section 40).

## 44. Domestic legs ship on an airport board or three nonstop landings (2026-12-19)

Section 2 kept the dataset international. ADR 0009 opened it to every Airline
and to legs with both ends in Algeria, and #664 collects them for Air Algérie
(AH) and Domestic Airlines (SF). Domestic legs live in `domestic-legs.json`
beside the build script, in the shape of `LISTED`, with a `basis` per record.
They ship `listed`, never `verified`, until a later pass reads them on boards.

A domestic leg ships on one of two grounds:

- **An Algerian airport's own board** (Official tier, section 35): the leg is on
  the airport's weekly programme under one city, and the FlightStats lead shows
  the same number flying that sector nonstop. A board city that names two stops
  settles nothing on its own.
- **Three nonstop landings** (section 36): three or more `Arrived` rows on the
  flight's trip.com history, on different dates, with at least three different
  time pairs, since templated pages repeat one pair. trip.com prints a
  multi-stop flight's whole journey as one row, so a row counts only when its
  block time fits a nonstop flight: 0.6 to 1.45 times (the great-circle time at
  450 km/h for an ATR, or 700 km/h for any other type, plus 25 minutes).

A leg flown under two or more numbers, on the board or in the lead, ships with
null `days`, as section 43 has it, and null `flight` too; the note lists its
numbers. FlightStats is a lead only: it chose which pages to read and settled
stop order, and nothing ships on it. The build refuses a `DOMESTIC` record with
an end outside Algeria, an unknown airport, a `basis` other than `czl-board` or
`trip.com`, or `evidence` other than `listed`.

Left out: Rhourde Nouss and TFT have no IATA code. Domestic Airlines' SF 1xxx
numbers to the oil sites are on no public schedule and no tracker, so they read
as charters, not Routes. Legs seen but not proved wait for the next schedule
check, as silence is not a negative (section 7). The first pass is
`verification-2026-12-19-domestic.md`.
