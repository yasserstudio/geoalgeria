**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/pharmacies

**Algeria's pharmacies, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/pharmacies)](https://www.npmjs.com/package/@geoalgeria/pharmacies)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/pharmacies)](https://www.npmjs.com/package/@geoalgeria/pharmacies)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

# Overview

3,807 pharmacies (officines) across **67 wilayas**, from **OpenStreetMap**, every record geocoded, bilingual (FR/AR) where named, with phone, opening hours and a `dispensing` flag where OSM has them, plus wilaya/commune linkage.

## Installation

```bash
npm install @geoalgeria/pharmacies
```

## Quick start

```js
import {
  pharmacies,
  pharmacyById,
  pharmaciesByWilaya,
  metadata,
} from "@geoalgeria/pharmacies";

pharmacies().length; // 3807

// Everything in Alger (code 16)
pharmaciesByWilaya(16).length;

// A single record, and dataset metadata
pharmacyById("16-00001")?.commune;
metadata().wilayas_covered; // 67
```

## What you can build

- A pharmacy locator / map layer for Algeria
- A "pharmacie de garde" base layer (join with opening hours)
- Health-access analysis by wilaya/commune

## What's inside

| Dataset | Count | Coordinates | Notes |
| --- | --- | --- | --- |
| `pharmacies` | 3,807 | all 3,807 | OpenStreetMap, geocoded, wilaya/commune-linked |

- **Named:** 2,540 · **with phone:** 146 · **with opening hours:** 258 · **with address:** 1,778 · **with `dispensing`:** 536

**Casing.** Latin pharmacy names and addresses are written in normal case
("pharmacie Kazi"); acronyms such as CNAS stay in capitals.

**Road addresses.** A record with no address whose exact point lies within 25 m of a named OpenStreetMap street (residential to primary, never a trunk road or motorway) carries that street and its commune as `address`, such as "Rue Didouche Mourad, Alger Centre", marked `address_source: "derived_osm_road"`. It is our inference from the map, not an address the operator or a mapper gave, and 1,159 records carry one. Any other `address` has no `address_source`. The table behind it is `quality/road-addresses/` in the repository.

**No locality-only addresses.** An `address` that only names the pharmacy's own commune ("Oran", "Centre Ville") says nothing the `commune` field does not, so it is `null`. 2,029 records have `address: null`. A street, a quarter or another commune's name stays.

**Three languages.** `commune_ar` is the commune's Arabic name from the national commune registry, marked `"derived"` in `commune_ar_source` on all 3,807 records.

## Formats

- `data/pharmacies.json`: full array (typed by `types/index.d.ts`)
- `data/csv/pharmacies.csv`: flat CSV, with the four `review_*` columns at the end (empty unless a record was corrected)
- `data/geojson/pharmacies.geojson`: `FeatureCollection` (all records)
- `data/metadata.json`: counts, sources, generated date
- `data/retired-ids.json`: the 37 ids no record may hold again. An id retired by a merge is forwarded to the id that carries the pharmacy now, citing the OpenStreetMap elements the merge stood for; an id retired because the place left the package (see below) has no forward

```js
import data from "@geoalgeria/pharmacies/data/pharmacies.json" with { type: "json" };
```

```ts
import type { Pharmacy } from "@geoalgeria/pharmacies";
```

## How the data is built

Extracted from OpenStreetMap via Overpass (`amenity=pharmacy` across Algeria), then linked to wilaya/commune by nearest-centroid join against the geoalgeria commune set. Each name is kept as the tag writes it, with three exceptions: repeated spaces become one, spaces at either end are trimmed, and combining marks at the very start are dropped. No letter is added, deleted, reordered or transliterated. Names are then routed strictly by script so `name_ar` holds Arabic only and `name_fr` Latin only, even when OSM mis-tags them. A tag holding more than one language at once ("Pharmacie bouchekouf صيدلية بوشقوف") is cut at each script boundary, so each field keeps its own half and neither gains a word the source does not have. Tifinagh is one of the three scripts and belongs to neither field, so a Tamazight name stays on `name` rather than being dropped or filed as Arabic.

One exception to all of this: a reviewed correction in the project's correction ledger (`quality/overrides/pharmacies.json` in the monorepo) can replace a wrong name or fill a missing one (68 names in December 2026 come from Overture Maps places, release 2026-11-18.0, CDLA-Permissive-2.0, and 1 from a name OpenStreetMap mappers added after our pull). A corrected record also carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence` (the public links the correction rests on), and the CSV has those four columns. Where the ledger gives an Arabic name the source does not have, that name is our own spelling, and the ledger says so.

Where OpenStreetMap holds one pharmacy as two elements (a node and a building outline, or two spellings), the elements are merged into one record. Two elements are one pharmacy when they stand within 40 m and their names share a **Loose name key**: each half from the script split, folded through [`@geoalgeria/normalize`](../normalize) and compared as keys rather than as display text, with the words that only say "pharmacy" dropped. That is how "Pharmacie bouchekouf صيدلية بوشقوف" and plain "بوشقوف" six metres away are read as one record. The kept element absorbs every field it lacks from the one it replaces, so no phone, address, opening hours or `dispensing` flag is lost in the merge; its own value stands wherever both state one, and no two values are ever joined into one. A bulk-import artifact, 1,769 unnamed, consecutive-id pharmacy *ways* dumped into one small area near Attatba (Tipaza), is detected and excluded (it is not real officines). A military pharmacy, a National Gendarmerie brigade mapped as a pharmacy, the Ministry of National Defence office "MDN" and a police pharmacy are excluded by their OSM ids too, and their ids are retired with no forward: no military or police location appears anywhere in the project (project decisions, 2026-10-29 and 2026-11-17). Rebuild with `npm run fetch` (or `--cache` to rebuild from the cached pull). See `research/pharmacies/` in the monorepo.

## On accuracy & coverage

> **Coverage is partial.** 3,807 pharmacies are mapped in OpenStreetMap against an estimated **~11,000 officines** nationally (an order-of-magnitude reference, there is no open official registry; the Ordre National des Pharmaciens portal is down). Coverage is uneven by wilaya and denser in the north, this is a community-maintained extract, **not an official registry**.
>
> Coordinates are OSM node points (surveyed) or building-outline centroids (`geo_method`: `osm_node` 3,504, `osm_centroid` 303). A point at the centre of the pharmacy's own OpenStreetMap outline counts as exact (ADR 0008), so all 3,807 are `geo_precision: "exact"`; `geo_method` still tells an outline from a surveyed node. Commune is a nearest-centroid best-effort; wilaya is effectively exact. Names, phones and hours are only present where an OSM contributor tagged them.

## Source & licence

Data © **OpenStreetMap contributors**, licensed **ODbL 1.0**. Any distribution of this data (or derived DB) must credit OpenStreetMap and keep it under ODbL. 68 names come from Overture Maps places (release 2026-11-18.0) under the Community Data License Agreement Permissive 2.0; each carries its Overture Maps link in `review_evidence`. Wilaya/commune linkage uses the geoalgeria base dataset. Package code under MIT (see [LICENSE](LICENSE)).

## Questions?

Open an issue: https://github.com/yasserstudio/geoalgeria/issues
