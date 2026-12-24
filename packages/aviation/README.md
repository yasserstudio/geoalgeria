**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/aviation

**Every civil airport in Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/aviation)](https://www.npmjs.com/package/@geoalgeria/aviation)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/aviation)](https://www.npmjs.com/package/@geoalgeria/aviation)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

36 civil airports and the nonstop routes of the airlines serving Algeria. Official names, **ICAO (OACI) and IATA codes**,
postal addresses, phone numbers, websites, GPS coordinates, and wilaya linkage. Sourced
from ANAC (the Autorité Nationale de l'Aviation Civile), with IATA codes and three
airports ANAC's map omits from OurAirports. Shipped as JSON, CSV, and GeoJSON.
Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/aviation
```

```js
import aviation from "@geoalgeria/aviation";

const all = aviation.airports();                 // 36
const algiers = aviation.airportByIcao("DAAG");  // Houari Boumediene, iata "ALG"
const byIata = aviation.airportByIata("TLM");     // Tlemcen, from a flight feed
const inOran = aviation.airportsByWilaya(31);     // airports in wilaya 31

// Everything has lat/lng: distance-sort, map, or nearest-airport in a few lines.
```

## What you can build

- **Nearest-airport lookups**: coordinates on every record, ready for distance sorting.
- **ICAO/IATA ↔ airport resolution**: map either code from a flight feed, booking system, or
  timetable to a name, contacts, and a location.
- **Travel & logistics**: match a wilaya or a point to its serving airport.
- **Maps**: drop-in GeoJSON point layer for the whole civil-airport network.

## What's inside

| Dataset | Count | Notes |
| --- | --- | --- |
| Civil airports | **36** | official name, ICAO + IATA codes, address, phone, website, coordinates |
| Nonstop routes | **284** | directional legs with operator, status, evidence tier and a citation list |
| Planned routes | **21** | announced, not yet flying; a separate collection, never a status |
| Airlines | **2** | the Airlines that fly the routes, with IATA and ICAO codes, named in three languages |
| Route endpoints | **94** | both ends of every route (28 Algerian, 66 foreign airports), named in three languages |

Spanning **33 wilayas**, every airport geocoded and every one carrying an IATA code.
`wilaya_code` is linked against the
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria) 69-wilaya model.

Every route endpoint (both ends of every arc, foreign airports included) carries a
name in three languages: `name` (French; the Wikidata French label for foreign
airports, the ANAC house style for the Algerian ones), plus `name_en` and
`name_ar`, matched on Wikidata by IATA code and cross-checked against the
shipped coordinate. Routes
churn seasonally, so `metadata.routes_as_of` stamps the date the network was last
checked against schedules: treat it as a dated snapshot, not an evergreen fact.

Every route's `carrier` is the IATA code of an Airline in `airlines()`. Each Airline has its
ICAO code, its name in English, French and Arabic, and where each name comes from;
`airlineByIata("AH")` returns one. Routes are open to every Airline serving Algeria, domestic legs
included. This release holds Air Algérie's international and domestic routes and Domestic Airlines'
routes inside Algeria. Other Airlines are added as their routes are checked.

Every route ships its citations as plain urls. `source` is the primary one, and `sources`
is every link behind the row, because one row can rest on several documents: a launch
statement for the route and its dates, an earlier sale-inventory report for the flight
number, a programme report for the days.

| Field | Type | Notes |
| --- | --- | --- |
| `source` | `string` | the primary citation, and always `sources[0]` |
| `sources` | `string[]` | every url behind the row, ordered, never empty, no url twice, `sources[0]` being `source` itself |

In the CSV, `sources` is space-separated in one column next to `source`, the same encoding
the `days` column uses: a url carries no space, so the cell splits cleanly on one. In the
GeoJSON it is a real array in `properties`. Added in 2.9.0; `source` keeps its meaning and
its value.

33 of the 36 come from ANAC's own map. The other three, Hassi R'Mel (`HRM`), Mécheria
(`MZW`) and Laghouat (`LOO`), are absent from it and come from OurAirports, so they carry
`source: "ourairports"` and no contact fields.

## Formats

The npm package ships the **JSON** (importable directly):

```js
import airports from "@geoalgeria/aviation/data/airports.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/aviation/data/airports.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import aviation, { type Airport } from "@geoalgeria/aviation";
const airports: Airport[] = aviation.airports();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  airports.json            # 36 airports (array)
  airlines.json            # 2 Airlines (array)
  metadata.json            # sources, counts, license, updated
  csv/airports.csv         # repo + Release bundle (not in npm tarball)
  geojson/airports.geojson # Point features (all 36 are geocoded)
```

## Record shape

```json
{
  "id": "daag",
  "name": "Aéroport d’Alger - Houari Boumediene",
  "name_ar": "مطار الجزائر - هواري بومدين",
  "name_ar_source": "translation",
  "name_en": "Algiers - Houari Boumediene Airport",
  "name_en_source": "translation",
  "wilaya_code": "16",
  "commune_code": null,
  "commune": null,
  "lat": 36.69951171485545,
  "lng": 3.210846808533331,
  "geo_precision": "exact",
  "geo_method": "source_point",
  "source": "anac",
  "refs": { "icao": "DAAG", "iata": "ALG" },
  "icao": "DAAG",
  "iata": "ALG",
  "address": "Alger BP 164 Dar El Beida",
  "address_ar": "الجزائر صندوق بريد 164 الدار البيضاء",
  "address_ar_source": "translation",
  "phone": "+21323199230",
  "website": "https://www.aeroportalger.dz/"
}
```

`id` is the ICAO code lowercased. `icao` always matches `DA[A-Z]{2}`. `iata` carries the IATA
code, populated on all 36 records but typed nullable so an airport without one is never a
breaking change. `wilaya_code` is zero-padded to two digits and joins GeoAlgeria's wilayas;
this dataset is wilaya-level only, so `commune_code` and `commune` are always `null`. Every
point comes straight from a source's own published coordinate, so `geo_precision` is always
`"exact"` and `geo_method` is always `"source_point"`, nothing here is a fallback or a
downgrade. `source` is a short key resolved in `metadata.sources[]`, `"anac"` or
`"ourairports"`, and `refs` duplicates the top-level `icao` and `iata`. One ANAC record
(`dabs`, Tébessa) has a `null` `phone` where ANAC lists none; the three OurAirports records
have `null` for `address`, `phone` and `website`, which OurAirports does not publish.

## Need the administrative divisions too?

If you also need wilayas, dairas, and communes to join against, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it ships the full
69-wilaya division dataset that `wilaya_code` here links to. Use `@geoalgeria/aviation`
when you *only* need airport data.

**Casing.** Latin airport names and addresses are written in normal case:
"Aéroport de JIJEL/FERHAT ABBAS" becomes "Aéroport de Jijel/Ferhat Abbas", and
the route endpoint names follow. Acronyms such as ENNA or AVA stay in capitals.

**Arabic and English airport names.** ANAC publishes its 33 airports in French only, and the 3 OurAirports records are named in French here too, so `name_ar`, `name_en` and, for the 33 airports with an address, `address_ar` are our reviewed translation (`"translation"` in `name_ar_source`, `name_en_source` and `address_ar_source`, ADR 0007). In the CSV, read columns by name, not by position.

## Source

Data comes from **ANAC (Autorité Nationale de l'Aviation Civile)**, via the public
airports map (<https://www.anac.dz/en/carte-des-aeroports-3/>). Run `npm run fetch` to
regenerate every output from the live map; the build follows the map's iframe so an ANAC
version bump doesn't break it, and it fails loudly if the airport count or ICAO format
changes. `wilaya_code` is resolved by nearest commune centroid from the `geoalgeria`
dataset (the flagship ships centroids, not boundary polygons).

ANAC publishes only ICAO codes and omits three airports, so the same build also reads
**[OurAirports](https://ourairports.com/data/)**' public-domain `airports.csv`. IATA codes
are joined on ICAO, and because a matching code is not on its own evidence that two rows
describe the same place, every join is confirmed against ANAC's own coordinate and the
build fails on anything more than 5 km away. The observed spread is 0.31 to 2.15 km, the
far end being Ouargla (`DAUU`/`OGX`), whose OurAirports entry is named for the Ain Beida
aerodrome rather than the city.

Both upstreams are live documents, so each entry in `metadata.sources[]` carries a
`snapshot`: the URL actually fetched, the SHA-256 of its bytes, its size, and its
`Last-Modified` where the upstream publishes one. `retrieved` records when the build
asked; the snapshot records what it got. Check it yourself with
`curl -sL <snapshot.url> | shasum -a 256`. It attests rather than pins, so a changed
upstream never fails the build.

## Licence & attribution

Code is [MIT](LICENSE). The ANAC records are a factual public listing as **ANAC** publishes it.
GeoAlgeria claims no rights over these facts. Reuse them with credit to ANAC as the source and
to [GeoAlgeria](https://geoalgeria.com) for the compilation. ANAC states no open licence, so
none is granted here. The IATA codes and the three supplementary airports come from
OurAirports, which places its data in the public domain. Verify against ANAC for
authoritative, real-time information.

[API docs & field reference →](https://geoalgeria.com/data/docs/aviation) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
