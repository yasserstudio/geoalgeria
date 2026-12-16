**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/industrie-pharmaceutique

**Algeria's approved pharmaceutical manufacturers, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/industrie-pharmaceutique)](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/industrie-pharmaceutique)](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Overview

171 approved pharmaceutical **manufacturers** from the **Ministry of Pharmaceutical Industry (MIP)** fabrication register (`agrément de fabrication`, updated 28/06/2026), medicine makers (PP), medical-device makers (DM) and mixed producers, typed by nature with the label in French, Arabic and English, with wilaya/commune linkage and coordinates.

## Installation

```bash
npm install @geoalgeria/industrie-pharmaceutique
```

## Quick start

```js
import {
  manufacturers,
  manufacturerById,
  manufacturersByWilaya,
  manufacturersByNature,
  metadata,
} from "@geoalgeria/industrie-pharmaceutique";

manufacturers().length; // 171

// Medicine (PP) makers only
manufacturersByNature("pp").length; // 120

// Everything in Alger (code 16)
manufacturersByWilaya(16).map((r) => r.name);

// A single record, and dataset metadata
manufacturerById("16-pp-01")?.name;
metadata().wilayas_covered; // 25
```

## What you can build

- A map of Algeria's pharmaceutical industrial footprint by wilaya
- A directory of medicine and medical-device makers, filterable by nature
- A base layer for supply-chain, industry or investment analysis

## What's inside

| Dataset | Count | Coordinates | Notes |
| --- | --- | --- | --- |
| `industrie-pharmaceutique` | 171 | all 171 | MIP fabrication register, geocoded to commune/wilaya centroid |

**By nature (`nature`)**

| Nature | Count | Meaning |
| --- | --- | --- |
| `pp` | 120 | Produits Pharmaceutiques: medicine manufacturers |
| `dm` | 48 | Dispositifs Médicaux: medical-device manufacturers |
| `mixte` | 3 | Both (PP + DM) |

**By geocoding method** (`geo_method`). The register has no real coordinates, so 170 records sit on a
centroid (`geo_precision: "approximate"`); one reviewed correction places a maker on its own OpenStreetMap object (`"exact"`):

| Value | Count | Meaning |
| --- | --- | --- |
| `commune_centroid` | 125 | Commune resolved; centroid of that commune |
| `wilaya_centroid` | 45 | Only the wilaya is known; wilaya centroid |
| `osm_point` | 1 | Reviewed correction: the maker's own OpenStreetMap object |

**Casing.** Latin manufacturer names are written in normal case ("EPE SPA
Groupe Industriel Saidal Dar El Beida"); legal forms and acronyms such as SPA,
SARL, EURL or EPE stay in capitals. `operateur` keeps the register's own
spelling, as published.

**Labels and communes.** `nature_label_fr`, `nature_label_ar` and `nature_label_en`
give the nature in three languages. The Arabic and English labels are our reviewed
translation, marked `"translation"` in `nature_label_ar_source` and
`nature_label_en_source` (ADR 0007). 126 records carry `commune_code`, `commune` and
`commune_ar` (the Arabic name, `commune_ar_source: "derived"`). The other 45 sit on
their wilaya centroid, so `commune_code` and `commune` are `null` and `commune_ar` is
absent.

**Reviewed correction.** One record, `16-pp-36` (Linde Gas Algerie Reghaia), carries
four optional fields that no other record has: `review_status` (`"corrected"`),
`reviewed_at`, `reviewed_by` and `review_evidence` (a list of OpenStreetMap URLs). The
CSV has the same four columns, empty elsewhere.

## Formats

- `data/industrie-pharmaceutique.json`: full array (typed by `types/index.d.ts`)
- `data/csv/industrie-pharmaceutique.csv`: flat CSV
- `data/geojson/industrie-pharmaceutique.geojson`: `FeatureCollection` (all records)
- `data/metadata.json`: counts, sources, generated date

```js
import data from "@geoalgeria/industrie-pharmaceutique/data/industrie-pharmaceutique.json" with { type: "json" };
```

```ts
import type { PharmaManufacturer } from "@geoalgeria/industrie-pharmaceutique";
```

## How the data is built

The operator names and PP/DM nature come from the current MIP fabrication register (`miph.gov.dz`), which carries **no coordinates**. Each maker's wilaya/commune is resolved from the MIP register's earlier (2023) edition, which did carry a wilaya column, a place token in the operator name, or a per-company research pass (company websites, the CACI/El Mouchir directory, press) for makers absent from the 2023 edition. Locations are then placed at the commune (or wilaya) centroid. See `research/_pharma-landscape/` in the monorepo for the full pipeline (`build.py`).

## On accuracy

> Operator names and the PP/DM nature are **official** (the MIP register). The register carries **no coordinates**: each record is placed at the centroid of its resolved commune, or, when only the wilaya is known, at the wilaya centroid (see `geo_method`; `geo_precision` is `"approximate"`), except one maker a reviewed correction placed on its own OpenStreetMap object (`osm_point`, `"exact"`). These are approximate locations for the *wilaya/commune*, not surveyed factory points.
>
> **Coverage:** 171 of the ~186 approved manufacturing establishments are geocoded here. The rest are contract manufacturers listed as *sous-traitance* (no own site) or a few very small device makers with no locatable address, omitted rather than placed speculatively. **Importers, wholesalers, exploitation and promotion** are separate MIP registers, not part of this manufacturers layer.

## Source & licence

Data from the **Ministry of Pharmaceutical Industry (MIP)** fabrication register, a factual public register as the ministry publishes it. GeoAlgeria claims no rights over these facts. Reuse them with credit to MIP as the source and to [GeoAlgeria](https://geoalgeria.com) for the compilation. MIP states no open licence, so none is granted here. Wilaya/commune linkage uses the geoalgeria base dataset. Package code under MIT (see [LICENSE](LICENSE)).

## Questions?

Open an issue: https://github.com/yasserstudio/geoalgeria/issues
