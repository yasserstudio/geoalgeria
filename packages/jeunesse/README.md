**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/jeunesse

**Every youth establishment in Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/jeunesse)](https://www.npmjs.com/package/@geoalgeria/jeunesse)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/jeunesse)](https://www.npmjs.com/package/@geoalgeria/jeunesse)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

2,334 youth establishments across Algeria, **youth centres**, local sports
complexes, multi-purpose halls, youth hostels, science and cultural centres, youth camps
and more, each with its name, **type**, address, capacity, operational status, PMR
accessibility, built/land area, commune / daïra / wilaya, and GPS coordinates. Sourced from
the **Ministry of Youth and Sports GIS (sig.mjs.gov.dz)**, the same official
system behind [`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports).
Shipped as JSON, CSV, and GeoJSON. Part of
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/jeunesse
```

```js
import jeunesse from "@geoalgeria/jeunesse";

const all = jeunesse.institutions();                 // 2,334
const inAlgiers = jeunesse.institutionsByWilaya(16);  // establishments in wilaya 16
const houses = jeunesse.institutionsByType("MJ");     // every maison de jeunes

// Everything has lat/lng: distance-sort, map, or nearest-establishment in a few lines.
```

## What you can build

- **"Nearest youth center" lookups**: coordinates on every record, ready for distance sorting.
- **Civic & youth apps**: map youth centres, sports complexes and cultural centers per wilaya, filtered by capacity or operational status.
- **Maps**: drop-in GeoJSON point layer for the whole youth-establishment network.
- **Research & planning**: establishment density by type and wilaya, capacity analysis, PMR-accessibility and operational-status audits.

## What's inside

| Type | Code | Count |
| --- | --- | --- |
| Youth centre | `MJ` | 960 |
| Local sports complex | `CSP` | 694 |
| Multi-purpose hall | `SPA` | 295 |
| Youth hostel | `AJ` | 241 |
| Youth camp | `CJ` | 54 |
| Science leisure centre | `CLS` | 46 |
| Youth club | `FJ` | 22 |
| Cultural centre | `CC` | 19 |
| Reception block | `BA` | 3 |
| **Total** | | **2,334** |

Spanning **69 wilayas**, every establishment geocoded. `wilaya_code` is linked against the
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria) wilaya model.

**Casing.** Latin establishment names and addresses are written in normal case
("Auberge de Jeunes 19 Mars"); acronyms such as AJ or ODEJ stay in capitals, and
Arabic names are kept exactly as they are.

## Formats

The npm package ships the **JSON** (importable directly):

```js
import institutions from "@geoalgeria/jeunesse/data/institutions.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/jeunesse/data/institutions.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import jeunesse, { type Institution } from "@geoalgeria/jeunesse";
const all: Institution[] = jeunesse.institutions();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  institutions.json            # 2,334 establishments (array)
  metadata.json                # sources, counts, by_type, license, updated
  csv/institutions.csv         # repo + Release bundle (not in npm tarball)
  geojson/institutions.geojson # Point features (all geocoded)
```

## Record shape

```json
{
  "id": "00001",
  "name": "Auberge de jeunes El amir Abdelkader, Sbaa",
  "name_ar": null,
  "wilaya_code": "01",
  "commune_code": "0126",
  "commune": "SEBAA",
  "commune_ar": "السبع",
  "commune_ar_source": "derived",
  "lat": 28.2186,
  "lng": -0.173,
  "geo_precision": "exact",
  "geo_method": "sig_mjs",
  "source": "mjs",
  "type": "AJ",
  "type_label_fr": "Auberge de jeunes",
  "type_label_ar": "نزل الشباب",
  "type_label_ar_source": "translation",
  "type_label_en": "Youth hostel",
  "type_label_en_source": "translation",
  "daira": "TSABIT",
  "address": "sabaa, tsabit, adrar",
  "capacity": 50,
  "year": 2012,
  "operational": true,
  "pmr": true,
  "surface_built_m2": 3600,
  "surface_land_m2": 3600
}
```

`id` is an opaque, zero-padded sequence string, unique within `institutions.json`, don't
parse it. The GIS publishes names in **French**; `name_ar` is the Arabic name **backfilled**
from the ministry's legacy public map by nearest-neighbour geo-match (≤ 200 m, and
type-checked so a different kind of facility's name is never grafted on), present on ~59% of
records, `null` where no confident match exists (as above). `name` is `null` on 124 records
(about 5%): the source leaves most blank, and a placeholder such as "/" is cleared to `null`. `commune` and `daira` are French (uppercase, as published), or `null` on the 21 and 3 records whose SIG referential is unset. `commune_code`
is populated for 2,235 records: 129 whose exact current, former (JORA) or official 2021 ONS commune
label and point agree, 14 reviewed corrections, and 2,092 more where the commune label names
exactly one commune in the wilaya (allowing a small spelling difference) and the point is inside
that commune's outline. The other 99 keep `null`: 18 have no commune label, and the rest name no
commune or one their point is outside (listed with a reason in
`quality/commune-by-name-review.json` in the repository). `commune_ar` is our Communes' Arabic
name for the code (`commune_ar_source: "derived"`). `refs.mjs` is the
ministry GIS's own per-record UUID (`properties.id` of the `etablissements_de_jeunes` layer),
on every establishment since the 2026-10-27 refresh: `id` is carried on it, so an establishment
the ministry renames, re-addresses or re-places keeps its id. The CSV carries `refs` as a JSON
column after `source`. For the full French
wilaya/commune divisions, join `wilaya_code` against the
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria) dataset. `wilaya_code` is zero-padded
to two digits and uses the current 69-Wilaya model. Where it differs from the ministry's
pre-reform value, `source_wilaya_code` preserves the Source value. `geo_precision` is `"exact"` for 2,244 records and `"approximate"`
for 90 (the GIS point is rounded too coarse, or shared with another establishment, to count as
a per-facility point); every record is geocoded, so `null` doesn't occur here.

`address` is `null` on 641 records. 596 of them named only the establishment's own
commune, which `commune` already says, so the address is left out.
`type_label_fr`, `type_label_ar` and `type_label_en` name the type in three languages;
the Arabic and English labels are our reviewed translation, marked `"translation"` in
`type_label_ar_source` and `type_label_en_source` (ADR 0007). 18 records carry the
optional review fields `review_status` (`"corrected"`), `reviewed_at`, `reviewed_by` and
`review_evidence` (a list of URLs): 14 commune or wilaya corrections and 4 placeholder
names cleared. The CSV has the same four columns, empty elsewhere.

## Sports infrastructure too?

For stadiums, pools, tracks, courts and the rest of Algeria's **sports** facilities (from the
same MJS GIS), see the sister package
**[`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports)**. Use
`@geoalgeria/jeunesse` for youth establishments; use `@geoalgeria/sports` for sports
infrastructure.

## Need the administrative divisions too?

If you also need wilayas, dairas, and communes to join against, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it ships the full
wilaya division dataset that `wilaya_code` here links to.

French and English names. 64 records named in Arabic only carry our reviewed translation in `name_fr` and `name_en`, marked `"translation"` in `name_fr_source` and `name_en_source` (ADR 0007). An unmarked `name` is the source's own. The CSV gains `name_fr`, `name_fr_source`, `name_en` and `name_en_source`, so read its columns by name, not position.

## Source

Data comes from the **Ministry of Youth and Sports**, via its public GIS
(<https://sig.mjs.gov.dz/dashboard/viewer>). Run `npm run fetch` to regenerate every output
from the live system; the build resolves each French wilaya name to the flagship wilaya code,
repairs records with transposed coordinates, backfills Arabic names from the legacy map, and
drops the few with placeholder/out-of-country coordinates. It fails
loudly if the establishment count collapses or an unknown type appears.

## Licence & attribution

Code is [MIT](LICENSE). The underlying data is a factual public listing as the **Ministry of
Youth and Sports** publishes it. GeoAlgeria claims no rights over these facts. Reuse them with
credit to the Ministry of Youth and Sports as the source and to
[GeoAlgeria](https://geoalgeria.com) for the compilation. The ministry states no open licence,
so none is granted here. Verify against the ministry for authoritative, real-time information.

[API docs & field reference →](https://geoalgeria.com/data/docs/jeunesse) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
