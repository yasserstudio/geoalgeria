**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/mobilis

**The Mobilis sales network in Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/mobilis)](https://www.npmjs.com/package/@geoalgeria/mobilis)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/mobilis)](https://www.npmjs.com/package/@geoalgeria/mobilis)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

The **164 commercial agencies** (*Agence Mobilis*) and **12,180 approved points
of sale** (*points de vente agréés*) of **Mobilis** (ATM Mobilis), Algeria's
state-owned mobile operator. Agencies come with bilingual FR/AR name and
address and GPS coordinates; points of sale come with name, address, and the
commune they sit in. Shipped as JSON, CSV, and GeoJSON. Part of
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/mobilis
```

```js
import mobilis from "@geoalgeria/mobilis";

const agences = mobilis.agences();   // 164 geocoded Mobilis agencies
const pdv = mobilis.pdv();           // 12,180 approved points of sale
const all = mobilis.all();           // everything (agencies first)

// Agencies in a wilaya (joins GeoAlgeria's wilaya_code)
const inOran = agences.filter((a) => a.wilaya_code === "31");

// Points of sale in a commune
const inBabEzzouar = pdv.filter((p) => p.commune === "BAB EZZOUAR");
```

## What you can build

- **Agency locators**: coordinates on every one of the 164 agencies, ready for
  distance sorting or a map.
- **Coverage by commune**: the points of sale are tagged with their commune, so
  you can count or rank Mobilis presence per commune/wilaya.
- **Bilingual directories**: agency name and address in both French and Arabic.

## What's inside

| Dataset | Count | Coordinates | Notes |
| --- | --- | --- | --- |
| Agencies (*Agence Mobilis*) | **164** | ✅ all 164 | bilingual FR/AR, 65/69 wilayas |
| Approved points of sale | **12,180** | ❌ none | FR name + address + commune |

> The points of sale are a **commune-level directory**: Mobilis publishes no
> coordinates for them, neither on its store locator nor in the data behind it.
> To map them, aggregate to commune centroids (join `commune_code` to the
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) communes). Geocoding
> the addresses does not place them: open maps hold almost none of these street
> addresses, and searching the shop names finds only a handful of the 12,180
> (both tested in 2026).

## Formats

The npm package ships the **JSON** (importable directly):

```js
import agences from "@geoalgeria/mobilis/data/agences.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/mobilis/data/agences.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import mobilis, { type Agence, type Pdv } from "@geoalgeria/mobilis";
const agences: Agence[] = mobilis.agences();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  agences.json              # 164 agencies (array)
  pdv.json                  # 12,180 points of sale (array)
  metadata.json             # source, counts, generated_at
  csv/agences.csv           # repo + Release bundle (not in npm tarball)
  csv/pdv.csv
  geojson/agences.geojson   # Point features (agencies only)
```

> Only the agencies are geocoded, so only `agences.geojson` exists. The points
> of sale have no `lat`/`lng` and are not emitted as GeoJSON.

## Record shapes

**Agency (*Agence Mobilis*)**

```json
{
  "id": "ag-01-001",
  "code": "12237",
  "type": "agence",
  "name": "Agence Commerciale Adrar",
  "name_ar": "الوكالة التجارية أدرار",
  "address": "Rue de l'indépendance, Adrar",
  "address_ar": "شارع الإستقلال، أدرار.",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 27.877829,
  "lng": -0.274316,
  "geo_precision": "exact",
  "geo_method": "mobilis",
  "source": "mobilis"
}
```

**Approved point of sale**

```json
{
  "id": "pdv-01-001",
  "code": "2955",
  "type": "pdv",
  "name": "PDV  Librairie Gafa Abderrahmane",
  "address": "Rue 17 Octobre Cite 20 Aout N 03",
  "commune": "ADRAR",
  "commune_code": "0101",
  "commune_ar": "أدرار",
  "commune_ar_source": "derived",
  "wilaya_code": "01",
  "lat": null,
  "lng": null,
  "geo_precision": null,
  "geo_method": null,
  "source": "mobilis"
}
```

`id` is a stable `{prefix}-{wilaya_code}-{seq}` key synthesized by GeoAlgeria
(`ag-` for agencies, `pdv-` for points of sale; seq ordered by the source id), so
it stays unique across the merged `all()` collection. Mobilis' own id is kept as
`code`. `wilaya_code` joins to GeoAlgeria's `wilaya_code`.

A point of sale's `commune_code` is the one commune its Mobilis commune name names in
its wilaya, matched on the current, former (JORA) or official 2021 ONS name, allowing a
small spelling difference only when exactly one commune is that close. 12,144 of 12,180
points of sale have one; the other 36 carry a name that matches no commune and keep
`commune_code: null` until reviewed (`quality/commune-by-name-review.json` in the
repository). `commune_ar` is our Communes' Arabic name for that code
(`commune_ar_source: "derived"`). Mobilis still lists some communes under their
pre-2026 wilaya: 503 points of sale whose commune is now in one of wilayas 59 to 69
carry that wilaya in `wilaya_code` and the Mobilis value in `source_wilaya_code`.
`pdv.csv` gains `source_wilaya_code`, `commune_ar` and `commune_ar_source`.

`address` is `null` on 580 records (579 points of sale and 1 agency): an address that
named only the record's own commune says nothing `commune` does not, so it is left out
(#605). Agencies are `"exact"` on 163 and `"approximate"` on 1: `ag-25-009`, Proxishop
Constantine, whose Mobilis pin fell in another wilaya, now sits on the El Khroub commune
centroid (`geo_method: "commune_centroid"`) after a reviewed correction. It carries the
optional review fields `review_status` (`"corrected"`), `reviewed_at`, `reviewed_by` and
`review_evidence` (a list of URLs), and has a `commune_code`, `commune` and `commune_ar`
like a point of sale. The `agences.csv` columns include the four review fields, empty
elsewhere.

## Need the administrative divisions too?

For wilayas, dairas, and communes, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it's how
you turn a point of sale's `commune` into a polygon or centroid. Use
`@geoalgeria/mobilis` when you *only* need the Mobilis network.

## Source

Data comes from the **Mobilis** store locator
(<https://mobilis.dz/mapagence>). There is no documented API, the locator calls
a handful of JSON endpoints behind an `X-Requested-With` header, and the site
sits behind a WAF. Run `npm run fetch` to regenerate every output: it primes a
session, walks all 69 source wilayas for both categories, parses the
`"lat, lng"` coordinate strings (handling the comma-decimal rows), and joins
Mobilis's Arabic wilaya labels to GeoAlgeria's canonical codes. That name join
is required because Mobilis's numeric ids 59 to 69 use a different ordering from
the official codes.
`npm run fetch -- --cache` rebuilds the same outputs offline from the committed
captures in `sources/mobilis/`. Latin names and addresses are written in normal
case as they are emitted ("Cite 200 Logts"); acronyms such as APC or LPA stay in
capitals, and Arabic is kept exactly as Mobilis writes it.

## Licence & attribution

Code is [MIT](LICENSE). The underlying data is © **ATM Mobilis**, redistributed
for reference and to power [GeoAlgeria](https://geoalgeria.com). Verify against
Mobilis for authoritative, real-time information. The points-of-sale list churns
as resellers come and go, each rebuild reflects whatever the locator currently
shows.

[API docs & field reference →](https://geoalgeria.com/data/docs/mobilis) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
