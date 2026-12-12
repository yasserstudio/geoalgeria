# 0008. The centre of a facility's own outline is an exact point

- Status: Accepted (Owner, 2026-12-12)
- Context: about 14,700 schools, mosques, clinics and pharmacies are mapped in
  OpenStreetMap as an outline (a way or relation), not a node. The writers took the
  outline's centre and labelled it `approximate`, the same label as a commune
  centre, so the map drew them as a Dot and the accuracy review queued every one.

The centre of a facility's own mapped outline is a per-facility point. It is
`exact` (a Pin), like an OSM node. `geo_method` keeps saying where it came from
(`osm_centroid`, `osm_way`, `osm_relation`), so a reader who needs the difference
still has it. One case differs: about 3,400 mosques merged from Wikidata keep
Wikidata's point and carry the id of the OSM outline it falls on. Their point is
measured against that outline like the others. `approximate` stays for points that name an area and not the
facility: a commune or wilaya centre, a shared point, a rounded placeholder.

Measured on the Geofabrik extract of 11 Dec 2026 (`research/_outline-precision/`):
outlines are small (median diagonal: schools 128 m, clinics 61 m, mosques 48 m,
pharmacies 30 m), and 14,528 of the 14,669 points lie inside their outline or
within 20 m of it. A commune centre can be kilometres off.

Not exact, then: a point more than 20 m outside its own outline (125 mosques, all of them Wikidata points matched to
an OSM outline up to 150 m away, and 1 school), and a point whose outline the
extract cannot build (15). They are listed in
`research/_outline-precision/off-outline.json` and stay `approximate` until that
list is measured again. The rounded
placeholder rule still applies on top.

## Consequences

- The writers map an outline centre to `exact` (`EXACT_OSM_METHODS` in
  `scripts/lib/v2-transforms.mjs`, and the mosque writer) and read the off-outline
  list (`isOffOutline`), so every later pull labels it the same way. A merged
  Wikidata point is never recomputed by a pull, so the list is the only thing
  that keeps it `approximate`: re-run `measure.py` after a pull that adds outlines.
- Overpass `out center` returns the centre of the bounding box, which can fall
  just outside an L-shaped building (68 schools, all within 30 m). We accept that.
- A large site (a school campus up to ~680 m across) still gets a Pin. The Pin
  lands on the facility's grounds, which is the claim `exact` makes.
- No new precision level, so the data contract and the app's Pin/Dot logic are
  unchanged.
