**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/formation-professionnelle

**Every vocational training establishment in Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/formation-professionnelle)](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/formation-professionnelle)](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

1,963 vocational training establishments across Algeria, **CFPA**, **INSFP**, **IFEP**,
**IEP**, **DFEP** and private accredited centers, each with its official name (Arabic,
with French where available), establishment **type**, **capacity**, **boarding** info, rich
**contact details** (phone, fax, email, website, Facebook), and GPS coordinates. Sourced
from the **Ministere de la Formation et de l'Enseignement Professionnels (MFEP)** via
[takwin.dz](https://takwin.dz), shipped as JSON, CSV, and GeoJSON.
Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/formation-professionnelle
```

```js
import fp from "@geoalgeria/formation-professionnelle";

const all = fp.establishments();                    // 1,963
const byWilaya = fp.establishmentsByWilaya(16);     // establishments in wilaya 16
const cfpas = fp.establishmentsByType("cfpa");      // every CFPA
const one = fp.establishmentById("00001");          // single record by id

// 1,961 records have lat/lng: distance-sort, map, or nearest center in a few lines.
```

## What you can build

- **"Nearest training center" lookups**: 1,961 geocoded records, ready for distance sorting.
- **Vocational training directories**: bilingual names, type, capacity and full contact info on every record.
- **Maps**: drop-in GeoJSON point layer for the vocational training network (99.9% geocoded).
- **Capacity planning**: theoretical and realized capacities, boarding availability and surface area.
- **Sector analysis**: 1,209 public vs 754 private establishments across all 69 current wilayas.

## What's inside

| Type | Code | Count |
| --- | --- | --- |
| Vocational Training and Apprenticeship Centre | `cfpa` | 857 |
| Approved private establishment | `prive` | 754 |
| National Specialised Vocational Training Institute | `insfp` | 182 |
| Annex of a Vocational Training and Apprenticeship Centre | `annexe_cfpa` | 69 |
| Directorate of Vocational Training and Education | `dfep` | 58 |
| Vocational Education Institute | `iep` | 18 |
| Annex of the National Centre for Distance Vocational Training and Education | `annexe_cnfepd` | 9 |
| Annex of a National Specialised Vocational Training Institute | `annexe_insfp` | 9 |
| Vocational Training and Education Institute | `ifep` | 6 |
| National Institute of Vocational Training and Education | `infep` | 1 |
| **Total** | | **1,963** |

Spanning **all 69 current wilayas**. The source is keyed by the pre-reform 58-wilaya
scheme, so the generator matches source coordinates and communes to the current division. That
re-codes 67 establishments into a post-2026 daughter of the wilaya that filed them, the same
territory under the current scheme; a further 37 sit in a wilaya their own training directorate
does not cover at all, which is the coordinate and the filing disagreeing rather than the reform,
and the coordinate decides where those are published. 1,961 of 1,963 establishments are geocoded
(99.9%), `lat`/`lng` is `null` for the remaining 2. Of the geocoded records, 1,666 carry the
point takwin.dz publishes as `geo_precision` `"exact"`, and 14 carry a published point the
number itself disproves, fewer than three decimals or degrees and whole arcminutes with the
seconds dropped, so those keep `geo_method` `"takwin"` but read `"approximate"`; the portal
leaves the coordinate empty on the rest, so 250 sit on their commune's centroid and 31 on
their wilaya's, both `"approximate"` and labelled in `geo_method`.

**Casing.** Latin establishment names and addresses are written in normal case
("DFEP Adrar"); acronyms such as DFEP or INSFP stay in capitals, and Arabic
is kept exactly as the ministry writes it. A French ordinal in capitals takes its
French abbreviation ("1er", "1re", "4e").

## Formats

The npm package ships the **JSON** (importable directly):

```js
import establishments from "@geoalgeria/formation-professionnelle/data/establishments.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/formation-professionnelle/data/establishments.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import fp, { type Establishment } from "@geoalgeria/formation-professionnelle";
const all: Establishment[] = fp.establishments();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  establishments.json      # 1,963 establishments (array)
  metadata.json            # sources, counts, by_type, by_secteur, geocoded, license, updated
  csv/                     # CSV export (repo + Release bundle, not in npm tarball)
  geojson/                 # GeoJSON features (1,961 geocoded points)
```

## Record shape

```json
{
  "id": "00001",
  "name": "مديرية التكوين و التعليم المهنيين  أدرار",
  "name_fr": "DFEP Adrar",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": "أدرار",
  "lat": 27.871612,
  "lng": -0.276403,
  "geo_precision": "exact",
  "geo_method": "takwin",
  "source": "mfep",
  "type": "dfep",
  "type_label": "مديرية التكوين والتعليم المهنيين",
  "type_label_fr": "Direction de la formation et de l'enseignement professionnels",
  "type_label_fr_source": "translation",
  "type_label_en": "Directorate of Vocational Training and Education",
  "type_label_en_source": "translation",
  "abreviation": "DFEP ADRAR",
  "code": "0100",
  "secteur": "public",
  "adresse": "حي 103 مسكن أدرار",
  "adresse_fr": "Cité 103 logt Adrar",
  "telephone": "049364333",
  "fax": "049364332",
  "email": "dfpadrar@gmail.com",
  "site_web": null,
  "facebook": "www.facebook.com/profile.php?id=100057469388259",
  "capacite": null,
  "capacite_reelle": null,
  "surface_m2": 2443.42,
  "internat": false,
  "capacite_internat": null,
  "vocations": null
}
```

`id` is an opaque, zero-padded sequence string (e.g. `"00001"`), unique within
`establishments.json`, don't parse it. Names are bilingual, `name` is Arabic (always present),
`name_fr` is French (`null` on 2 records). `type` is a slug matching one of the ten establishment
types listed above. `secteur` is `"public"` or `"prive"`. `wilaya_code` is zero-padded to two
digits in the current 69-wilaya scheme, derived by matching the source commune; `commune_code`
is currently always `null` for this source (no ONS code published by takwin.dz). `lat`/`lng`, and `geo_precision`/`geo_method` with them, are
`null` for the 2 records that are not geocoded; where present, `geo_precision` is
`"exact"` or `"approximate"` and `geo_method` records how the coordinate was sourced:
`takwin` for a published point, `commune` or `wilaya` for a centroid standing in for one the
portal never filled in. `capacite` (theoretical) and `capacite_reelle` (realized) are seat counts; `internat`
flags boarding availability with an optional `capacite_internat`. `vocations` is an array of
specialization strings when available.

## Need the administrative divisions too?

If you also need wilayas, dairas, and communes to join against, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it ships the full
69-wilaya division dataset. Use `@geoalgeria/formation-professionnelle` when you *only*
need vocational training data.

**French and English names.** The 8 records named in Arabic only carry our reviewed translation in `name_fr` and `name_en`, marked `"translation"` in `name_fr_source` and `name_en_source` (ADR 0007). A name without a marker is the source's own.

**Type labels.** `type_label` is the Arabic label as MFEP publishes it. We add `type_label_fr` and `type_label_en`, marked `"translation"` in `type_label_fr_source` and `type_label_en_source`; each type has one wording across all records. The CSV has the new columns, so read columns by name, not by position.

## Source

Data comes from the **MFEP (Ministere de la Formation et de l'Enseignement Professionnels)**,
via [takwin.dz](https://takwin.dz). The source uses the pre-reform **58-wilaya scheme**.
The generator maps its commune names to GeoAlgeria's current 69-wilaya division. Run
`npm run fetch` to replay the committed source capture. Names, types, contacts, capacities
and coordinates are as published by the ministry.

## Licence & attribution

Code is [MIT](LICENSE). The underlying data is a factual public listing as **MFEP** publishes
it. GeoAlgeria claims no rights over these facts. Reuse them with credit to MFEP as the source
and to [GeoAlgeria](https://geoalgeria.com) for the compilation. MFEP states no open licence,
so none is granted here. Verify against the ministry for authoritative, real-time information.

[API docs & field reference →](https://geoalgeria.com/data/docs/formation-professionnelle) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
