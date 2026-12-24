**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/poste

**Every Algérie Poste office and ATM, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/poste)](https://www.npmjs.com/package/@geoalgeria/poste)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/poste)](https://www.npmjs.com/package/@geoalgeria/poste)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

3,907 post offices and 2,022 ATMs across Algeria, with **real postal codes**, bilingual (French / Arabic) names, GPS coordinates, and commune/wilaya linkage. Sourced from Algérie Poste, shipped as JSON, CSV, and GeoJSON. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/poste
```

```js
import poste from "@geoalgeria/poste";

const offices = poste.postOffices();   // 3,907
const atms = poste.atms();             // 2,022

// Post offices in a commune (joins GeoAlgeria's code_commune)
const inAdrar = offices.filter((o) => o.commune_code === "0101");

// Nearest ATM? Everything has lat/lng to compute against.
```

## What you can build

- **Postal-code validation & lookup**: every office carries its real `postal_code`.
- **Branch / ATM locators**: coordinates on (almost) every record, ready for distance sorting or a map.
- **Fintech & logistics**: match addresses to the nearest post office or GAB.
- **Maps**: drop-in GeoJSON point layers for the whole postal network.

## What's inside

| Dataset | Count | Notes |
| --- | --- | --- |
| Post offices | **3,907** | each with its own postal code (`postal_code`) |
| ATMs | **2,022** | Algérie Poste GAB network |

## Formats

The npm package ships the **JSON** (importable directly):

```js
import offices from "@geoalgeria/poste/data/postoffices.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/poste/data/postoffices.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import poste, { type PostOffice, type Atm } from "@geoalgeria/poste";
const offices: PostOffice[] = poste.postOffices();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  postoffices.json            # 3,907 offices (array)
  atms.json                   # 2,022 ATMs (array)
  metadata.json               # counts, sources, license, updated
  csv/postoffices.csv         # repo + Release bundle (not in npm tarball)
  csv/atms.csv
  geojson/postoffices.geojson # Point features (records with coordinates)
  geojson/atms.geojson
```

> GeoJSON includes only records that have coordinates, 13 offices and 1 ATM
> report no `lat`/`lng` and are omitted there (but remain in JSON/CSV, with
> `geo_precision`/`geo_method` both `null`). For 92 ATMs, GeoAlgeria supplies a
> `commune_code` only where the commune name, mother wilaya, and point agree.
> Three ATMs that BaridiMap lists with no point carry their host post office's
> own BaridiMap point, with `geo_method: "baridimap_host_office"`, and three
> offices with no point sit on their own OpenStreetMap node (`geo_method: "osm_node"`).

## Record shapes

**Post office**

```json
{
  "id": "1",
  "name": "Adrar RP",
  "name_ar": "أدرار م ر",
  "name_ar_source": "publisher",
  "wilaya_code": "01",
  "commune_code": "0101",
  "commune": "ADRAR",
  "commune_ar": "أدرار",
  "commune_ar_source": "publisher",
  "lat": 27.8708439,
  "lng": -0.2871417,
  "geo_precision": "exact",
  "geo_method": "baridimap",
  "source": "baridimap",
  "class": "CE",
  "postal_code": "01000",
  "postal_code_old": null,
  "address": "Adrar Centre Rue des Marytim",
  "address_ar": "مركز أدرار شارع الشهداء",
  "address_ar_source": "translation"
}
```

`class` is the office category (`CE`, `R1`–`R4`, `HC`, `GA`). `commune_code` is
the normalized 4-digit ONS code that joins to GeoAlgeria's `code_commune`.
When Algérie Poste publishes a different native value, the optional
`source_commune_code` preserves it unchanged.
`commune_ar_source` says where `commune_ar` comes from: `"publisher"` is
Algérie Poste's own Arabic, kept as written; `"derived"` is the national
commune registry's name for `commune_code`, used where Algérie Poste gives none.
`geo_precision` is `"exact"` (or `null` alongside `lat`/`lng` when the office
isn't geocoded); `geo_method` names how the point was obtained.
`name_ar_source` and `address_ar_source` say where each Arabic value comes from
(ADR 0007). `name_ar` is Algérie
Poste's own (`"publisher"`, 3,890 offices), or the Arabic commune when the name
only repeats the commune's (`"derived"`, 4). `address_ar` is `name_ar` or
`commune_ar` when `address` only repeats the office's name or its commune's
(`"derived"`, 458 offices). Every other office has our reviewed translation
(`"translation"`: 13 names, 2,896 addresses), so no office has a `null`
`name_ar`. An address that only gives the office's own commune is `null`
(`address` and `address_ar`, 553 offices). Streets named after a person use the published Arabic
form for national figures and our own spelling otherwise. Garbled text in
BaridiMap addresses ("CitÃ©") is repaired to what was meant ("Cité").
A record fixed by a reviewed correction (8 offices and 3 ATMs) also carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`; two offices in Blida, `1768` and `2386`, had swapped Arabic commune names and now carry the registry's name for their own commune (`"derived"`).

**ATM**: same shape, keyed by `id`/`name`/`wilaya_code`/`postal_code` with
`lat`/`lng`, plus a `status` field: Algérie Poste's own status code at the time of the
fetch, as published (`"OPEN"` for 1,672 of the 2,022 ATMs, then `"CLOSED (COMMS PROBLEM)"`, `"CLOSED (IN SUPERVISOR MODE)"`, `"CLOSED (BY ATNDNT)"`,
`"CLOSED (FATAL HARDWARE ERROR)"`, `"CLOSED (OFFLINE)"`, `"CLOSED (IN SOFTWARE DISTRIBUTION)"` and `"UNKNOWN"`; a new code can appear at any refresh). `commune_code` is populated for 92
corroborated records, which are also the only ATMs with `commune_ar_source`, and is otherwise `null`; `address` is always `null`.
An ATM whose name is only a Commune of its wilaya, with at most a number
("Kouba 2"), has that Commune's Arabic as `name_ar` (`name_ar_source`
`"derived"`, 678 ATMs); other ATMs have no `name_ar`, and none has `address_ar`.

## Need the administrative divisions too?

If you also need wilayas, dairas, and communes, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it mirrors
this postal data in and exposes `postOffices` / `atms` alongside the full
division dataset. Use `@geoalgeria/poste` when you *only* need postal/banking data.

## Source

Data comes from **Algérie Poste** via the public BaridiMap API
(<https://baridimap.poste.dz>). Run `npm run fetch` to regenerate every output
from the live API; the same run mirrors the data into the `geoalgeria` package so
the two never drift (this package is the canonical source). Re-fetch periodically.
BaridiMap still files some records under the 58-wilaya scheme. GeoAlgeria
reconciles each office through its canonical `commune_code`. It also reconciles
92 ATMs where the exact French or Arabic commune name, mother-wilaya relationship, and
sole polygon containment agree. `source_wilaya_code` preserves a differing
provider value.
`npm run fetch -- --cache` re-emits the committed records offline. Latin names
and addresses are written in normal case as they are read ("Cite 20 Aout");
acronyms such as APC or UPW stay in capitals, and Arabic is kept exactly as
Algérie Poste writes it.

## Licence & attribution

Code is [MIT](LICENSE). The underlying data is © **Algérie Poste**, redistributed
for reference and to power [GeoAlgeria](https://geoalgeria.com). Verify against
Algérie Poste for authoritative, real-time information.

[API docs & field reference →](https://geoalgeria.com/data/docs/poste) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
