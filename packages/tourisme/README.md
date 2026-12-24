**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/tourisme

**Algeria's tourism infrastructure, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/tourisme)](https://www.npmjs.com/package/@geoalgeria/tourisme)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/tourisme)](https://www.npmjs.com/package/@geoalgeria/tourisme)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

4,258 geocoded tourism sites across Algeria's 69 wilayas, **hotels**, attractions, historic
sites, thermal springs and protected areas, each with coordinates, wilaya linkage and source
attribution. Sourced from **ASAL Geoportail** (thermal springs), **OpenStreetMap** (hotels,
attractions, historic sites, parks) and **Wikidata** (heritage sites, museums, parks). Shipped
as JSON, CSV, and GeoJSON. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/tourisme
```

```js
import tourisme from "@geoalgeria/tourisme";

const everything = tourisme.all();               // 4,258
const hotels = tourisme.lodging();               // 1,571
const springs = tourisme.thermalSprings();        // 282
const inTipaza = tourisme.byWilaya(42);           // all tourism sites in wilaya 42
const ruins = tourisme.byLayer("historic");       // 1,178 historic sites

// Everything has lat/lng, distance-sort, map, or nearest-site in a few lines.
```

## What you can build

- **Tourism apps**: searchable directory of hotels, attractions and historic sites by wilaya.
- **Nearest-site lookups**: coordinates on every record, ready for distance sorting.
- **Maps**: drop-in GeoJSON point layers for the full tourism network.
- **Thermal-spring guides**: temperature, flow rate, altitude and mineral composition data for 282 springs.
- **Heritage & culture**: Wikipedia/Wikidata-linked historic sites, monuments and archaeological sites.

## What's inside

| Layer | Function | Count | Notes |
| --- | --- | --- | --- |
| Lodging | `lodging()` | **1,571** | hotels, hostels, guest houses, chalets, alpine huts |
| Attractions | `attractions()` | **1,200** | museums, viewpoints, caves, waterfalls, zoos |
| Historic | `historic()` | **1,178** | archaeological sites, ruins, monuments, forts, castles |
| Thermal springs | `thermalSprings()` | **282** | temperature, flow rate, altitude, minerality |
| Parks | `parks()` | **27** | national parks, nature reserves, protected areas |
| **Total** | `all()` | **4,258** | |

Spanning **69 wilayas**. `wilaya_code` is linked against the
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria) wilaya model (69-wilaya scheme).

**Military places are out of scope.** 22 military and gendarmerie facilities in service
were removed on 2026-10-29: 15 on the lodging layer (military hotels, an army rest centre,
the national army club, military housing), four on the historic layer (military housing, a
naval command, a gendarmerie brigade, a named army base) and three gendarmerie units the
attractions layer had picked up. Police places followed on 2026-12-12: seven police hotels,
hostels and rest centres and one police housing block on the lodging layer, and a judicial
police brigade the attractions layer had picked up. A 3rd Military Region facility in service,
tagged as a theme park on the attractions layer, followed the same day, with the Mers el-Kébir fort,
which stands inside the naval base in service. Their ids are reserved for good in
[`data/retired-ids.json`](data/retired-ids.json), which holds 90 reserved ids in all. Colonial-era military heritage stays:
old forts, city walls, barracks, former French army camps and the CIEES launch pads used from
1952 to 1967 are published as heritage.

**Points with no real name are out too.** 22 OpenStreetMap points, 20 in Algiers and 2 in Boumerdès, 21
artworks and one apartment, were removed on 2026-12-10: their only name was an inventory
code ("112PA123456,87,IN,INV") or a bare number ("213406"), and no other tag named the
place. Their ids are reserved in the same file. Eight more followed on 2026-12-12: three palm
plots in Ouargla numbered "2-10" to "2-12", a hotel named "2015" and four housing estates
tagged as artworks or attractions ("435 logts", "Cité 96 logts", "Cite 800 log chahmi",
"logement lpp -chantier-"). Twenty-two more left the same day, named only by a block, plot
or survey label such as "A1", "CS2", "D1", "HR001" or "Îlot 616".

A Wikidata item id is not a name either. The Dahredj cave in Guelma (`attraction-847`) was named
by its bare item id, "Q138820394"; it is now "Dahredj", from the item's only label. The memorial
"1954-1962" (`historic-667`) keeps its name, because the years of the War of Independence are
its name.

## Formats

The npm package ships the **JSON** (importable directly):

```js
import lodging from "@geoalgeria/tourisme/data/lodging.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/tourisme/data/lodging.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import tourisme, { type Lodging, type ThermalSpring } from "@geoalgeria/tourisme";
const hotels: Lodging[] = tourisme.lodging();
const springs: ThermalSpring[] = tourisme.thermalSprings();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  lodging.json            # 1,571 lodging entries
  attractions.json        # 1,200 attractions
  historic.json           # 1,178 historic sites
  thermal-springs.json    # 282 thermal springs
  parks.json              # 27 parks
  metadata.json           # sources, counts, coverage
  retired-ids.json        # ids no record may hold again
  csv/                    # CSV exports (repo + Release bundle, not in npm tarball)
  geojson/                # GeoJSON features
```

## Record shape

**Lodging** (hotels, hostels, guest houses):

```json
{
  "id": "lodging-1",
  "name": "عريان الراس",
  "name_ar": "عريان الراس تسابيت",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 28.4162728,
  "lng": -0.2620846,
  "geo_precision": "exact",
  "geo_method": "osm",
  "source": "osm",
  "refs": { "osm": "8107956617" },
  "type": "alpine_hut"
}
```

`type` is one of `hotel`, `hostel`, `guest_house`, `apartment`, `chalet`, `motel`, `alpine_hut`.
`name_fr` and `name_ar` are present only where OpenStreetMap carries that language.
`source` is a short key resolved in `metadata.sources[]`, and external ids live in `refs`
(`refs.osm` is the OSM id as a string; `refs.wikidata` a QID; `refs.wikipedia` a
`"<lang>:<title>"` sitelink). The four OSM layers carry no commune linkage, so
`commune_code` and `commune` are null throughout, except on the four sites a reviewed
correction moved into the wilaya a reform gave their commune (quality/overrides/tourisme.json),
which carry the `commune_code` the correction was derived from.

Five records carry an Arabic commune name, `commune_ar`, with `commune_ar_source: "derived"`
(taken from our communes, see ADR 0007): two lodging, two attractions and one thermal spring. A
lodging or attraction can have a `commune_ar` while its `commune` is null. Every other record
leaves both fields out.

Optional contact and classification fields are present where the source publishes them, and
absent otherwise, never null. On lodging: `address` (206 records), `phone` (203, several
numbers `;`-separated as OSM tags them), `website` (84), `stars` (60) and `rooms` (24). On
attractions: `description` (23). On historic sites: `heritage_status` (17, e.g.
`"part of UNESCO World Heritage Site"`) and `heritage` (12, the OSM protection level). `address` is left out when it only named a locality
(one lodging, "Centre ville").

Most records on these four layers come from OpenStreetMap, but 110 come from Wikidata instead
(32 attractions, 75 historic sites, 3 parks). Those carry a `source` of `"wikidata"` and a
`refs.wikidata` QID with no `refs.osm`. Their `geo_method` is `"wikidata"` too, except on
`attraction-842`, whose point a review moved to an OpenStreetMap node. They are CC0, not ODbL,
so filter on `source` if the distinction matters for your attribution. In all, 236 records carry
a Wikidata QID and 100 a Wikipedia sitelink.

**Reviewed corrections.** Nine records carry `review_status: "corrected"`, with `reviewed_at`,
`reviewed_by` and `review_evidence` (a list of URLs). Five were moved into the wilaya a reform
gave their commune: two lodging, two attractions and one thermal spring. Three had their point
replaced by an OpenStreetMap node and now read `geo_method: "osm"`: `attraction-842` (a cave
that keeps `source: "wikidata"`) and two thermal springs, `thermal-spring-61` and
`thermal-spring-64`, which keep `source: "asal"`. One, `attraction-847`, was named from its
Wikidata item. The decisions are in `quality/overrides/tourisme.json` in the repository, which
also records two review candidates closed without a change. The CSV files carry `commune_ar`,
`commune_ar_source` and the review columns, so read CSV columns by name, not position.

**Thermal spring** (ASAL Geoportail sourced, with physical properties):

```json
{
  "id": "thermal-spring-1",
  "name": "Forage Dar Ouad",
  "wilaya_code": "43",
  "commune_code": null,
  "commune": "BENI H'MIDENE",
  "lat": 36.4625,
  "lng": 6.4827778,
  "geo_precision": "exact",
  "geo_method": "asal",
  "source": "asal",
  "type": "forage",
  "temperature_c": 32,
  "debit_l_s": 15,
  "altitude_m": 423,
  "minerality": "BICARBONATEE CALCIQUE"
}
```

`type` is one of `hammam`, `ain`, `source`, `forage`. Physical properties (`temperature_c`,
`debit_l_s`, `altitude_m`, `minerality`) come directly from the ASAL dataset; `minerality`
is the only optional one. This is the one layer that names a commune, as `commune`, a name
rather than an ONS `commune_code`, which stays null except on the one spring a reviewed
correction moved into its current wilaya.

`wilaya_code` is zero-padded to two digits across all layers and joins GeoAlgeria's wilayas.

**Casing.** Latin place names and addresses are written in normal case ("Hôtel
Nakhil"); acronyms such as APC, CPIE or SNVI stay in capitals.

## Need the administrative divisions too?

If you also need wilayas, dairas, and communes to join against, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it ships the full
69-wilaya division dataset that `wilaya_code` here links to. Use `@geoalgeria/tourisme`
when you *only* need tourism data.

## Quality floor

The repository test suite guards this snapshot against silent regressions:
bilingual French + Arabic naming must stay at or above 28.76%, every geocoded
record must keep `geo_precision` and `geo_method`, the currently sourced lodging
contact/detail fields cannot shrink, and cross-category OpenStreetMap references
stay explicitly bounded. These are regression floors, not completeness claims;
a larger verified refresh may raise them.

## Source

Data comes from three sources:

- **ASAL Geoportail**: thermal springs (temperature, flow rate, altitude, mineral composition).
  Public government data.
- **OpenStreetMap**: hotels, attractions, historic sites, and parks. Licensed under
  [ODbL](https://opendatacommons.org/licenses/odbl/).
- **Wikidata**: heritage sites, museums, and park metadata. Licensed under
  [CC0](https://creativecommons.org/publicdomain/zero/1.0/).

## Licence & attribution

Code is [MIT](LICENSE). The data is licensed under the
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) as a whole, because the database is a
derivative of OpenStreetMap. Its parts:

- OSM-sourced layers (attractions, historic sites, lodging and parks): © OpenStreetMap contributors, [ODbL](https://opendatacommons.org/licenses/odbl/).
- Wikidata-sourced records: [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- Thermal springs: a factual public listing as ASAL publishes it. ASAL states no open licence,
  so the ODbL covers this compilation, not ASAL's own records. Credit ASAL as the source.

Verify against original sources for authoritative, real-time information.

[API docs & field reference →](https://geoalgeria.com/data/docs/tourisme) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
