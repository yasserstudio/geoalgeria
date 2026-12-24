**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/gares-routieres

**Every intercity bus station in Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/gares-routieres)](https://www.npmjs.com/package/@geoalgeria/gares-routieres)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/gares-routieres)](https://www.npmjs.com/package/@geoalgeria/gares-routieres)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

74 intercity bus stations (**gares routières**) across Algeria, with official names,
postal addresses, GPS coordinates, surface areas, and wilaya/commune linkage. Sourced
from **SOGRAL** (the state operator of Algeria's coach stations), shipped as JSON, CSV,
and GeoJSON. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **Also known as:** the SOGRAL network. SOGRAL is the *source*; the package is
> domain-named (`gares-routieres`) and discoverable via the `sogral` keyword.

```bash
npm install @geoalgeria/gares-routieres
```

```js
import gares from "@geoalgeria/gares-routieres";

const all = gares.stations();                 // 74
const alger = gares.stationById("16-01");      // Alger, Grands Invalides
const inSetif = gares.stationsByWilaya(19);    // stations in wilaya 19

// Every station has lat/lng: distance-sort, map, or nearest-station in a few lines.
```

## What you can build

- **Nearest-station lookups**: coordinates on every record, ready for distance sorting.
- **Travel & logistics**: match a wilaya or a point to its serving coach station.
- **Maps**: drop-in GeoJSON point layer for the national gare-routière network.
- **Capacity views**: total/built surface areas per station.

## What's inside

| Dataset | Count | Notes |
| --- | --- | --- |
| Intercity bus stations | **74** | official name, address, coordinates, surface areas |

Spanning **52 wilayas**, every station geocoded. `wilaya_code` is linked against the
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria) 69-wilaya model.

## Formats

The npm package ships the **JSON** (importable directly):

```js
import stations from "@geoalgeria/gares-routieres/data/stations.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/gares-routieres/data/stations.json
```

The loaders and record shapes are fully **typed**:

```ts
import gares, { type Station } from "@geoalgeria/gares-routieres";
const stations: Station[] = gares.stations();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  stations.json            # 74 stations (array)
  metadata.json            # sources, counts, license, updated
  csv/stations.csv
  geojson/stations.geojson # Point features (all 74 are geocoded)
```

## Record shape

```json
{
  "id": "16-01",
  "name": "Alger",
  "name_ar": "الجزائر",
  "name_ar_source": "translation",
  "wilaya_code": "16",
  "commune_code": "1617",
  "commune": "Hussein Dey",
  "commune_ar": "حسين داي",
  "commune_ar_source": "derived",
  "lat": 36.7425,
  "lng": 3.108,
  "geo_precision": "exact",
  "geo_method": "exact",
  "source": "sogral",
  "refs": {
    "sogral": "213-000016000",
    "mahatati_agency": "1"
  },
  "official_name": "La gare routière des Grands Invalides de la guerre de libération nationale",
  "address": "Avenue de l’ALN B.P n°412 - 16040 - Hussein Dey (Alger)",
  "address_ar": "شارع جيش التحرير الوطني صندوق بريد رقم 412 - 16040 - حسين داي (الجزائر)",
  "address_ar_source": "translation",
  "surface_total_m2": 13000,
  "surface_built_m2": 8000
}
```

`id` is an opaque string, `{wilaya_code}-{seq}`-shaped but unique within `stations.json`,
don't parse it. `wilaya_code`/`commune` come from a nearest-centroid join against
`geoalgeria` (which also reconciles SOGRAL's legacy 48-wilaya codes). 73 of 74 stations
are `geo_precision: "exact"`; 1 is `"approximate"` (Illizi). The
SOGRAL location code lives under `refs.sogral`; it is a **town-level** id shared by
twin stations of one town (Annaba and Sidi Brahim, the three Constantine gares), so
never treat it as a station key. `refs.mahatati_agency` is the per-station MAHATATI
departure-agency id (absent only for In Saleh, which is not a departure agency).
Retired ids are listed in `data/retired-ids.json` and are never reassigned. An id
encodes the wilaya, so correcting a station's coordinate can move it to a
different wilaya and therefore give it a new id; the one it vacates is retired
so no future station can inherit a join key that used to point elsewhere. Seven
so far, all from source longitudes that placed a station in the wrong wilaya:

| Retired | Station | Now |
| --- | --- | --- |
| `33-01` | Tindouf | `37-01` |
| `14-01` | Sebdou | `13-02` |
| `14-03` | Maghenia | `13-03` |
| `31-01` | Relizane | `48-01` |
| `32-02` | El Oued | `39-01` |
| `69-01` | Ain Sefra | `45-02` |
| `69-02` | Naama | `45-03` |

## Need the administrative divisions too?

For wilayas, dairas, and communes to join against, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it ships the full
69-wilaya division dataset that `wilaya_code` here links to.

**Casing.** Latin station names and addresses are written in normal case:
"CONSTANTINE - POLE D'ECHANGE" becomes "Constantine - Pole d'Echange". Acronyms
such as BBA or ALN stay in capitals.

**Addresses.** An `address` that names only the station's own commune is `null` (2 stations: Bouhadjar and Djanet), because it says nothing `commune` does not. The other 72 keep SOGRAL's address as written, street or quarter included.

**Arabic names and addresses.** SOGRAL publishes in French only, so `name_ar` (74 stations) and `address_ar` (72, present wherever `address` is) are our reviewed translation, marked `"translation"` in `name_ar_source` and `address_ar_source` (ADR 0007).

## Source

Data comes from **SOGRAL (EPE SOGRAL Spa)** (Société de Gestion des Gares Routières
d'Algérie). Station attributes come from the SOGRAL registry snapshot retrieved
from `live.sogral.com` on 2026-07-01; that host is now retired. The 73 populated
`refs.mahatati_agency` values were rechecked against the current public
[MAHATATI](https://mahatati.sogral.com/) departure-station list on 2026-08-28
with an exact match; In Saleh is the one station that is not a departure agency.
Run `npm run fetch` to regenerate from the committed research snapshot; it does
not make a live registry request. `wilaya_code`/`commune` are resolved by nearest
commune centroid from the `geoalgeria` dataset.

## Licence & attribution

Code is [MIT](LICENSE). The underlying data is © **SOGRAL**, redistributed for reference
and to power [GeoAlgeria](https://geoalgeria.com). Verify against SOGRAL for authoritative,
real-time information. Eight station coordinates that SOGRAL ships missing or broken
come from OpenStreetMap instead (`COORD_FIX` in `scripts/fetch.mjs`): © OpenStreetMap
contributors, available under the [ODbL 1.0](https://opendatacommons.org/licenses/odbl/).

[Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
