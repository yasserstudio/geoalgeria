# 0009. Flight routes cover every airline serving Algeria, domestic included

- Status: Accepted (Owner, 2026-12-18)
- Context: on 20 Jul 2026 the aviation scope was locked to Air Algérie (`AH`) and
  international legs only (`research/_flight-routes/collection-rules.md` section 2).
  On 18 Dec 2026 all 199 Routes were `AH`, and readers on r/algeria reported many
  flights missing (#644). The lock, not collection gaps, explained most of them.

`@geoalgeria/aviation` covers every Airline with a nonstop Route to, from or inside
Algeria: Air Algérie, Domestic Airlines (ex-Tassili) and every foreign Airline.
Domestic legs come back.

The rules that stay:

- One record per Route and operating Airline. Codeshare partners get none.
- Inclusion test unchanged: flown in about the last 24 months or a published forward
  schedule; otherwise removed. The 58 `unclear` legs go through it.
- Citations come from Airline and airport pages (timetables, route maps, destination
  lists). Wikipedia, Soar and AeroDataBox are leads, never a Route's `source`; the 22
  Routes that cite Wikipedia first are re-sourced.
- Guides show `verified` Routes only.

## Consequences

- Section 2 of the collection rules is superseded by this ADR; section 8's
  "out of scope" carriers become in scope.
- `routes()` changes meaning (no longer Air Algérie and international only), so the
  package takes a major version.
- The Web flights map and Guides must read well with several Airlines.

## Delivery (Owner, 2026-12-19)

The scope above ships in two steps. 3.0.0 holds Air Algérie and Domestic Airlines,
international and domestic legs. Foreign Airlines follow in a minor release
(#665, #666 and #667 move to batch 2026-22). Once 3.0.0 is out, `routes()` already
holds more than one Airline, so adding Airlines needs no new major version.
