**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/agriculture

**Algeria's agriculture-sector institutions, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/agriculture)](https://www.npmjs.com/package/@geoalgeria/agriculture)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/agriculture)](https://www.npmjs.com/package/@geoalgeria/agriculture)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Overview

196 agriculture-sector institutions from the **Ministry of Agriculture, Rural Development and Fisheries (MADR)** institutional directory: agricultural-services directorates, forest conservations, technical & research institutes, training centres, chambers of agriculture, public offices and groups. Names and labels in Arabic, French and English, typed, with wilaya/commune linkage and coordinates.

## Installation

```bash
npm install @geoalgeria/agriculture
```

## Quick start

```js
import {
  agriculture,
  institutionById,
  institutionsByWilaya,
  institutionsByType,
  metadata,
} from "@geoalgeria/agriculture";

agriculture().length; // 196

// All agricultural-services directorates (one per wilaya)
institutionsByType("dsa").length; // 58

// Everything in Alger (code 16)
institutionsByWilaya(16).map((r) => r.name);

// A single record, and dataset metadata
institutionById("16-office_public-01")?.abbreviation; // "OAIC"
metadata().wilayas_covered; // 58
```

## What you can build

- A directory/locator for agricultural institutions by wilaya
- A contact book of the national institutes, offices and groups (phone/fax)
- A map layer of the agriculture sector's administrative footprint

## What's inside

| Dataset | Count | Coordinates | Notes |
| --- | --- | --- | --- |
| `agriculture` | 196 | all 196 | MADR directory, geocoded to commune/wilaya centroid |

**By network (`type`)**

| Type | Count | Meaning |
| --- | --- | --- |
| `dsa` | 58 | Directions des Services Agricoles (one per wilaya) |
| `conservation_forets` | 48 | Conservations des Forêts |
| `chambre_agriculture` | 49 | Chambres d'Agriculture (+ national chamber) |
| `institut_recherche` | 16 | Technical & research institutes (INRAA, INRF, ITGC, ITDAS…) |
| `centre_formation` | 11 | Training institutes & centres (ITMAS/CFATSF/CFVA) |
| `groupe_public` | 10 | Public groups (GVAPRO, AGROLOG, GIPLAIT…) |
| `office_public` | 4 | Public offices (OAIC, ONIL, ONILEV, ONTA) |

**By geocoding method** (`geo_method`)

| Value | Count | Meaning |
| --- | --- | --- |
| `commune_centroid` | 87 | Address matched a commune; centroid of that commune |
| `wilaya_centroid` | 103 | No commune in the address; centroid of the wilaya chief town |
| `osm_point` | 6 | Reviewed correction: the institution's own OpenStreetMap object (`geo_precision: "exact"`) |

> DSA covers all **58 wilayas**. Conservations des Forêts (48) and Chambres d'Agriculture (49) use the pre-2019 **48-wilaya** division, the southern wilayas fold into their parents there.

## Formats

- `data/agriculture.json`: full array (typed by `types/index.d.ts`)
- `data/csv/agriculture.csv`: flat CSV
- `data/geojson/agriculture.geojson`: `FeatureCollection` (all records)
- `data/metadata.json`: counts, sources, generated date

```js
import data from "@geoalgeria/agriculture/data/agriculture.json" with { type: "json" };
```

```ts
import type { AgricultureInstitution } from "@geoalgeria/agriculture";
```

**Casing.** Latin institution names are written in normal case ("Filiale
Sarbo"); acronyms such as GVAPRO, ANDI or AGF stay in capitals.

## How the data is built

Extracted from the MADR directory (`madr.gov.dz/contact/دليل-الهاتف/`, Arabic, the up-to-date side; `fr.madr.gov.dz/contact/annuaire/` for the bilingual category labels), normalized to official wilaya codes, then geocoded against the geoalgeria commune set. See `research/agriculture/` in the monorepo for the full pipeline (`parse.py` → `normalize.py` → `geocode.py`).

## On accuracy

> Names, wilaya, address and phone/fax are **official** (from the MADR directory). The directory carries **no coordinates**: each record is placed at the centroid of the commune named in its address, or, when the address has no recognizable commune, at the centroid of the wilaya chief town (see `geo_method`; `geo_precision` is `"approximate"`). These are approximate locations for the *wilaya/commune*, not surveyed building points. The exception: 6 institutions a reviewed correction placed on their own OpenStreetMap object (`geo_method: "osm_point"`, `geo_precision: "exact"`). Some source rows have minor typos that have been normalized.

**French and English names.** 38 records named in Arabic only carry our reviewed translation in `name_fr` and `name_en`, marked `"translation"` in `name_fr_source` and `name_en_source` (ADR 0007). An unmarked name is the source's own.

**Type labels and communes in three languages.** Each record has `type_label_fr`, `type_label_ar` and `type_label_en`. The Arabic and English labels are ours, from a reviewed table, and are marked `"translation"` in `type_label_ar_source` and `type_label_en_source`. The 93 records with a commune also carry `commune_ar`, the commune's Arabic name, and `commune_ar_source: "derived"` (the name comes from the national commune registry for `commune_code`).

**Reviewed corrections.** The 6 `osm_point` records also carry `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`.

In the CSV, read columns by name, not by position.

## Source & licence

Data from the **Ministry of Agriculture, Rural Development and Fisheries (MADR)**, a factual public listing as the ministry publishes it. GeoAlgeria claims no rights over these facts. Reuse them with credit to MADR as the source and to [GeoAlgeria](https://geoalgeria.com) for the compilation. MADR states no open licence, so none is granted here. Wilaya/commune linkage uses the geoalgeria base dataset. Package code under MIT (see [LICENSE](LICENSE)).

## Questions?

Open an issue: https://github.com/yasserstudio/geoalgeria/issues
