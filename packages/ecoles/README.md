**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/ecoles

**The schools of Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ecoles)](https://www.npmjs.com/package/@geoalgeria/ecoles)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/ecoles)](https://www.npmjs.com/package/@geoalgeria/ecoles)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

**11,844 geocoded schools** across all **69 wilayas** of Algeria, every one with
coordinates, classified by **cycle** (primaire · moyen/CEM · secondaire/lycée ·
préscolaire), most with Arabic and/or French names, and commune/wilaya linkage.
Extracted from **OpenStreetMap** and framed honestly against the 29,702
educational institutions the Ministry of National Education itself publishes for
the 2024-2025 school year. Shipped as JSON, CSV, GeoJSON, and TypeScript. Part of
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/ecoles
```

```js
import ecoles from "@geoalgeria/ecoles";

const all = ecoles.ecoles();   // 11,844 geocoded schools

// Lycées in a wilaya (joins GeoAlgeria's wilaya_code)
const lyceesSetif = all.filter((e) => e.wilaya_code === "19" && e.cycle === "secondaire");

// Only the named ones, with a French label
const named = all.filter((e) => e.name_fr);
```

## What you can build

- **School maps & locators**, coordinates on all 11,844 records, ready for a map
  or nearest-school distance sorting.
- **Cycle breakdowns**: filter primaire / moyen / secondaire / préscolaire, or
  rank school density per commune/wilaya across the country.
- **Directories in three languages**: thousands of Arabic and French names side by side, 561 with an English name, and cycle and kind labels in French, Arabic and English.

## What's inside

| Dataset | Count | Coordinates | Notes |
| --- | --- | --- | --- |
| Schools | **11,844** | ✅ all | 8,256 named, 69 wilayas |

**By cycle**

| Cycle | Count | Meaning |
| --- | --- | --- |
| `primaire` | 3,782 | école primaire (ISCED 1) |
| `moyen` | 2,370 | collège d'enseignement moyen / CEM (ISCED 2) |
| `secondaire` | 1,502 | lycée (ISCED 3) |
| `prescolaire` | 266 | préscolaire / maternelle / روضة (ISCED 0) |
| `autre` | 3,924 | school of undetermined cycle (unnamed, or a name with no cycle word) |

> **This is an OpenStreetMap extract, not an official registry.** Coverage is
> partial and uneven by wilaya, 11,844 schools mapped against the 29,702
> educational institutions the Ministry of National Education publishes on
> [education.gov.dz](https://www.education.gov.dz) for the 2024-2025 school year,
> about 40%. That denominator is the ministry's own aggregate, not our estimate.
> Counts move as OpenStreetMap is edited; each rebuild reflects the current state
> of the map.

**Cycle is inferred.** It comes from `isced:level` and the French/Arabic name, a
CEM always names itself متوسطة/collège, a lycée ثانوية/lycée, a maternelle
روضة/préscolaire. A bare "école"/"مدرسة" with no cycle word is classified
`primaire` by Algerian convention (a standalone school is a primary school);
anything unresolved is `autre`. 93% of *named* schools resolve to a specific cycle.

**By kind**: `kind` is the establishment type, *orthogonal* to cycle, so you can
filter out (or in) the special-purpose places OSM files under `amenity=school`:

| Kind | Count | Meaning | Cycle |
| --- | --- | --- | --- |
| `regular` | 11,666 | a standard école / CEM / lycée / maternelle | its real cycle |
| `formation` | 88 | vocational / training centre | `autre` |
| `coranique` | 36 | Quranic school | `autre` |
| `langues` | 20 | language school / institute | `autre` |
| `special` | 30 | adapted / special-needs school (deaf, blind…) | keeps its cycle |
| `conduite` | 4 | driving school (auto-école) | `autre` |

The four non-K-12 kinds (`formation`/`coranique`/`langues`/`conduite`) carry
cycle `autre`, they're *not* primary schools even though their name contains
"école"; `kind` is what makes them findable instead of buried in `autre`.

**Also on each record:** `isced_levels` (the OSM `isced:level` served, normalized
to a sorted list like `"1;2"`, on 2,048 records), `address` (from OSM `addr:*`
tags, on 1,629, and a road address on 555 more), and `sector` (`public`/`private` where the map signals it).

## Formats

The npm package ships the **JSON** (importable directly):

```js
import ecoles from "@geoalgeria/ecoles/data/ecoles.json" with { type: "json" };
// or via CDN, no install:
// https://cdn.jsdelivr.net/npm/@geoalgeria/ecoles/data/ecoles.json
```

The loaders and record shapes are fully **typed**, TypeScript definitions ship in the package:

```ts
import ecoles, { type Ecole } from "@geoalgeria/ecoles";
const all: Ecole[] = ecoles.ecoles();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  ecoles.json              # 11,844 schools (array)
  metadata.json            # sources, counts, coverage, updated
  csv/ecoles.csv           # repo + Release bundle (not in npm tarball)
  geojson/ecoles.geojson   # Point features
```

## Record shape

```json
{
  "id": "16-00275",
  "name": "Lycée Semrouni 1",
  "name_fr": "Lycée Semrouni 1",
  "name_ar": null,
  "wilaya_code": "16",
  "commune_code": "1651",
  "commune": "Ouled Fayet",
  "commune_ar": "اولاد فايت",
  "commune_ar_source": "derived",
  "lat": 36.729359,
  "lng": 2.939451,
  "geo_precision": "exact",
  "geo_method": "osm_centroid",
  "source": "osm",
  "refs": {
    "osm": "way/1041517830"
  },
  "cycle": "secondaire",
  "cycle_label_fr": "Lycée",
  "cycle_label_ar": "ثانوية",
  "cycle_label_ar_source": "translation",
  "cycle_label_en": "Secondary school",
  "cycle_label_en_source": "translation",
  "kind": "regular",
  "kind_label_fr": "École ordinaire",
  "kind_label_ar": "مدرسة عادية",
  "kind_label_ar_source": "translation",
  "kind_label_en": "Regular school",
  "kind_label_en_source": "translation",
  "isced_levels": null,
  "sector": null,
  "address": null
}
```

`id` is a stable `{wilaya_code}-{seq}` key synthesized by GeoAlgeria, unique
within this dataset; the matched OSM element is kept as `refs.osm`. `name` is the
best available display name and is `null` for unnamed points. `cycle` is the
education level and `kind` the establishment type (see above), each with
labels in French, Arabic and English. `isced_levels` and `address` come straight from OSM (`null`
when the tags are absent, unless a road address fills it). An `address` that only names the school's own commune is `null` too (991 records), because a commune alone does not locate a school. `sector` is `"public"`/`"private"` only when the map
carries an explicit signal, else `null`. `geo_precision` is `"exact"` for a
surveyed OSM node or the centre of the school's own outline (ADR 0008), and
`"approximate"` for the few centres that sit off their outline or are rounded;
`geo_method` records which (`osm_node`/`osm_centroid`). `wilaya_code` joins to GeoAlgeria's
`wilaya_code`.

> **Commune/wilaya linkage is derived, not from the source.** OpenStreetMap does
> not carry Algerian administrative codes. GeoAlgeria attaches `wilaya_code`,
> `commune_code`, and `commune` by first locating the containing wilaya polygon,
> then choosing the nearest commune centroid **within that wilaya** from the
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) commune set. Wilaya
> assignment is polygon-based; commune is best-effort centroid proximity within
> that boundary.

**Casing.** Latin school names and addresses are written in normal case ("CEM
Hakkoumi Kaddour"); acronyms such as CEM, CFPA or INSFP stay in capitals. A French ordinal is written joined to its number ("1er", "1re", "4e").

**Road addresses.** A record with no address whose exact point lies within 25 m of a named OpenStreetMap street (residential to primary, never a trunk road or motorway) carries that street and its commune as `address`, such as "Rue Didouche Mourad, Alger Centre", marked `address_source: "derived_osm_road"`. It is our inference from the map, not an address the operator or a mapper gave, and 555 records carry one. Any other `address` has no `address_source`. The table behind it is `quality/road-addresses/` in the repository.

**Reviewed corrections.** A record can take a reviewed correction from the project's correction ledger (`quality/overrides/ecoles.json` in the monorepo), such as a name OpenStreetMap mappers added after our pull, or, where OpenStreetMap has none, the name of the matching place in Overture Maps (release 2026-11-18.0, CDLA-Permissive-2.0; 28 records in December 2026). A corrected record also carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence` (the public links the correction rests on), and the CSV has those four columns.

## Need the administrative divisions too?

For wilayas, dairas, and communes, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it's how
you turn a school's `commune_code` into a polygon or centroid. Use
`@geoalgeria/ecoles` when you *only* need the schools.

**French and English names.** 561 records named in Arabic only carry our reviewed translation in `name_fr` and `name_en`, marked `"translation"` in `name_fr_source` and `name_en_source` (ADR 0007). An unmarked name is the source's own.

**Labels in three languages.** Every record carries `cycle_label_fr/ar/en` and `kind_label_fr/ar/en`. The Arabic and English labels are our translation, marked `"translation"` in `cycle_label_ar_source`, `cycle_label_en_source`, `kind_label_ar_source` and `kind_label_en_source`. Every record also carries `commune_ar`, the commune's Arabic name, with `commune_ar_source: "derived"`. In the CSV, read columns by name, not by position.

**Retired ids.** `data/retired-ids.json` reserves 18 ids that no record may take again. They include `16-00206` and `30-00088`, two police places removed from the package (the project publishes no military or police location).

## Source & method

Run `npm run fetch` to regenerate every output. It:

1. queries **OpenStreetMap** (Overpass) for `amenity=school` and
   `amenity=kindergarten` inside Algeria;
2. **classifies the cycle** from `isced:level` and the French/Arabic name;
3. de-duplicates the same school mapped as both a node and a building;
4. locates the containing wilaya polygon, then attaches the nearest commune
   centroid within that wilaya.

The raw source pull is captured under
[`sources/ecoles/`](https://github.com/yasserstudio/geoalgeria/tree/main/sources/ecoles).

## Licence & attribution

Package **code** is [MIT](LICENSE). The **data** is from **OpenStreetMap**:
**© OpenStreetMap contributors**, licensed under the
**[ODbL 1.0](https://www.openstreetmap.org/copyright)**. If you use or
redistribute this dataset, you must **attribute OpenStreetMap contributors** and
keep derived databases under a compatible licence.

Verify against official sources for authoritative information. This dataset is
provided for reference and to power [GeoAlgeria](https://geoalgeria.com).

[API docs & field reference →](https://geoalgeria.com/data/docs/ecoles) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
