**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/emploi

**Every public employment agency in Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/emploi)](https://www.npmjs.com/package/@geoalgeria/emploi)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/emploi)](https://www.npmjs.com/package/@geoalgeria/emploi)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

The **58 AWEM** (wilaya employment agencies) and **273 ALEM** (local employment
agencies) of Algeria's national employment agency, **ANEM**, each with address,
phone, fax, email, manager, and GPS coordinates. Shipped
as JSON, CSV, and GeoJSON. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/emploi
```

```js
import emploi from "@geoalgeria/emploi";

const awem = emploi.awem();         // 58 wilaya-level agencies
const alem = emploi.alem();         // 273 local agencies
const all = emploi.agencies();      // all 331 (AWEM first)

// Agencies in a wilaya (joins GeoAlgeria's wilaya_code)
const inAlger = all.filter((a) => a.wilaya_code === "16");

// Find a local agency by name
const reggane = alem.filter((a) => a.name.includes("Reggane"));
```

## What you can build

- **Agency locators**: coordinates on (almost) every record, ready for distance sorting or a map.
- **Contact directories**: phone, fax, email, and manager per agency.
- **Maps**: drop-in GeoJSON point layers for the whole employment network.

## What's inside

| Dataset | Count | Notes |
| --- | --- | --- |
| AWEM (wilaya agencies) | **58** | one per wilaya |
| ALEM (local agencies) | **273** | sub-wilaya offices, named by locality |

**Casing.** Latin agency names and addresses are written in normal case
("ALEM Reggane"); acronyms such as ALEM or AWEM stay in capitals, and manager
names and served communes are kept exactly as ANEM writes them. A French ordinal is written joined to its number ("1er").

## Formats

The npm package ships the **JSON** (importable directly):

```js
import alem from "@geoalgeria/emploi/data/alem.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/emploi/data/alem.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import emploi, { type Awem, type Alem } from "@geoalgeria/emploi";
const local: Alem[] = emploi.alem();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  awem.json               # 58 wilaya agencies (array)
  alem.json               # 273 local agencies (array)
  metadata.json           # sources, counts, updated
  csv/awem.csv            # repo + Release bundle (not in npm tarball)
  csv/alem.csv
  geojson/awem.geojson    # Point features (records with coordinates)
  geojson/alem.geojson
```

> GeoJSON includes only records that have coordinates, 2 ALEM report no
> `lat`/`lng` and are omitted there (but remain in JSON/CSV).

## Record shapes

**ALEM (local agency)**

```json
{
  "id": "01-02",
  "name": "ALEM Reggane",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 26.71627,
  "lng": 0.17441,
  "geo_precision": "exact",
  "geo_method": "anem",
  "source": "anem",
  "type": "ALEM",
  "code": "0102",
  "address": "Hai Saada - Reggane",
  "phone": "(049) 320 - 373",
  "fax": "(049) 320 - 372",
  "email": "alem.reggane@anem.dz",
  "manager": "BELHADJ ABBELKADER",
  "communes": "REGGANE,SALI"
}
```

`id` is a stable `{wilaya_code}-{seq}` key synthesized by GeoAlgeria, unique
across the merged `agencies()` set (AWEM ids never contain a dash, ALEM ids
always do), ANEM's own `code` is kept too but is missing on some records and
not unique, so prefer `id`. `commune` is `null` on every record: ANEM's source
resolves to wilaya only, not commune. `commune_code` is `null` too, except on the 17 ALEM that a reviewed correction moved to a new wilaya (see Source). `wilaya_code`
joins to GeoAlgeria's `wilaya_code`.

**AWEM (wilaya agency)**: same shape, `id` = the 2-digit `wilaya_code`, keyed by
`name` / `address` / `phone` / `manager` with `lat`/`lng`.

**Address, Arabic commune and review fields.** `address` is `null` on 5 records (2 AWEM, 3 ALEM): it was either missing at ANEM or only named the agency's own commune. The 17 ALEM with a `commune_code` also carry `commune_ar`, the commune's Arabic name, with `commune_ar_source: "derived"`. The 19 ALEM that took a reviewed correction (17 moved to a new wilaya, 2 with a corrected point) carry `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`. `geo_method` is `"anem"` for the 327 agencies placed by ANEM's own coordinate, `"osm_node"` or `"osm_way"` for the 2 corrected points, and `null` for the 2 ALEM with no coordinate. `geo_precision` is `"exact"` for 312 agencies and `"approximate"` for 17. In the CSV, read columns by name, not by position.

## Need the administrative divisions too?

For wilayas, dairas, and communes (and postal data), use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package. Use
`@geoalgeria/emploi` when you *only* need the employment-agency network.

## Source

Data comes from **ANEM** (National Employment Agency) via its cartographic
portal (<https://www.anem.dz/#/portail-carto>). There is no public API, the
agencies are embedded in the portal's JavaScript bundle. Run `npm run fetch` to
regenerate every output: it rediscovers the current bundle, extracts both
datasets, fixes the source's `X`=lat / `Y`=lng inversion, and normalizes wilaya
codes. ANEM files agencies under the **58-wilaya scheme**. Where an agency's own address
and coordinate both place it in a commune the 2026 reform moved, a reviewed correction in
`quality/overrides/emploi.json` publishes the current wilaya (59-69) and the commune it was
derived from; the regeneration reapplies it, and stops if ANEM's own value has moved. 17 ALEM
agencies are corrected this way; the rest still appear under their mother wilaya.

## Licence & attribution

Code is [MIT](LICENSE). The underlying data is a factual public listing as **ANEM** publishes
it. GeoAlgeria claims no rights over these facts. Reuse them with credit to ANEM as the source
and to [GeoAlgeria](https://geoalgeria.com) for the compilation. ANEM states no open licence,
so none is granted here. Verify against ANEM for authoritative, real-time information.

The `manager` field is the agency head's name as published, verbatim, on ANEM's
own public portal, it is not private data. Each rebuild reflects whatever ANEM
currently shows; if they remove it, it drops out here too.

[API docs & field reference →](https://geoalgeria.com/data/docs/emploi) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
