**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/ferroviaire

**Algeria's rail & urban transit, every station and stop, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

691 rail and urban-transit nodes across Algeria, **train stations, tram stops, metro
stations, aerial tramways and gondolas**, with bilingual FR/AR names, operator
(SNTF / SETRAM / SEMA), line membership, GPS coordinates, and wilaya/commune linkage.
A Wikidata + OpenStreetMap composite, shipped as JSON, CSV, and GeoJSON. Part of
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **Operators (sources):** SNTF (rail), SETRAM (tramways), SEMA/EMA (Métro d'Alger).
> Intercity **bus stations** live in [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres).

```bash
npm install @geoalgeria/ferroviaire
```

```js
import ferroviaire from "@geoalgeria/ferroviaire";

const all = ferroviaire.stations();               // 691
const trams = ferroviaire.stationsByType("tram");  // 190 tram stops
const inAlger = ferroviaire.stationsByWilaya(16);  // rail + metro + tram in Algiers
```

## What you can build

- **Multimodal maps**: one GeoJSON layer with train, tram, metro, and cable-transit nodes.
- **Nearest-station lookups**: coordinates on every record.
- **Network views**: filter by `type`, `operator`, or `network` (tram cities, Métro d'Alger).
- **Bilingual UIs**: French and Arabic names on most records.

## What's inside

| Type | Count | Operator |
| --- | --- | --- |
| Rail (train) | **427** | SNTF |
| Tram | **190** | SETRAM (7 city networks) |
| Metro | **40** | SEMA, Métro d'Alger |
| Aerial tramway | **24** | none |
| Gondola | **10** | none |

Spanning **52 wilayas**, every node geocoded. `wilaya_code` is linked against the
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria) 69-wilaya model.

> Coverage note: this is the **node universe** from Wikidata + OSM. SETRAM operates
> 172 tram stations across 7 networks; SEMA's Métro d'Alger has **19 operational**
> stations (Wikidata lists more metro nodes, incl. entrances/extensions). Heavy-rail
> per-line status (SNTF) is not yet modelled.

## Formats

```js
import stations from "@geoalgeria/ferroviaire/data/stations.json" with { type: "json" };
// or via CDN: https://cdn.jsdelivr.net/npm/@geoalgeria/ferroviaire/data/stations.json
```

```ts
import ferroviaire, { type Station } from "@geoalgeria/ferroviaire";
const stations: Station[] = ferroviaire.stations();
```

The npm package includes **CSV and GeoJSON** under [`data/`](data). To download them
without npm, take the zip from the latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases)
that changed this package:

```
data/
  stations.json            # 691 nodes (array)
  metadata.json            # sources, counts, license, updated
  csv/stations.csv
  geojson/stations.geojson # Point features (all geocoded)
```

## Record shape

```json
{
  "id": "16-062",
  "name": "Place des Martyrs",
  "name_fr": "Place des Martyrs",
  "name_ar": "محطة مترو ساحة الشهداء",
  "name_ar_source": "publisher",
  "wilaya_code": "16",
  "commune_code": "1607",
  "commune": "Casbah",
  "commune_ar": "القصبة",
  "commune_ar_source": "derived",
  "lat": 36.785556,
  "lng": 3.062222,
  "geo_precision": "exact",
  "geo_method": "osm_node",
  "source": "wikidata+osm",
  "refs": {
    "wikidata": "Q52230167",
    "osm": "node/966535035"
  },
  "type": "metro",
  "line": "ligne 1",
  "operator": "SEMA",
  "network": "Métro d'Alger"
}
```

`type` is one of `rail | tram | metro | aerial_tram | gondola`. `source`
is `wikidata`, `osm`, or `wikidata+osm` (matched within ~150 m). `name` may be `null`
for a few OSM-only stops (22 records). `wilaya_code`/`commune` come from a
nearest-centroid join against `geoalgeria`. `id` is an opaque string, unique within
`stations.json`, don't parse it. `geo_precision` is `exact` or `approximate` (all 691
records are geocoded, so `null` doesn't occur here); `geo_method` records how the
coordinate was sourced (e.g. `osm_node`, `wikidata`). External ids live under `refs`.
`operator` is `null` on the 34 aerial tramway and gondola stations, and `line` and `network` are `null` where unknown.

**Casing.** Latin station names are written in normal case: "Cité Universitaire
CUBE 1" becomes "Cité Universitaire Cube 1". Acronyms such as SNTF, IGMO or USTO
stay in capitals.

**Reviewed corrections.** A record can take a reviewed correction from the project's correction ledger (`quality/overrides/ferroviaire.json` in the monorepo), such as a name OpenStreetMap mappers added after our pull. A corrected record also carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence` (the public links the correction rests on), and the CSV has those four columns.

**Arabic names.** An Arabic name from Wikidata or OpenStreetMap is marked `"publisher"` in `name_ar_source` (556 records). A station with a Latin name and no Arabic there carries our reviewed translation in `name_ar`, marked `"translation"` (109 records, ADR 0007). Where `name` itself is Arabic, `name_ar_source` is absent and the value is the source's own (4 records).

**French and English names.** A record named in Arabic only carries our reviewed translation in `name_fr` and `name_en`, marked `"translation"` in `name_fr_source` and `name_en_source` (4 records, ADR 0007). An unmarked name is the source's own.

## Source & licence

A composite of **Wikidata** (CC0) and **OpenStreetMap** (© OpenStreetMap contributors,
ODbL 1.0), with operators from **SNTF**, **SETRAM**, and **SEMA/EMA**. Code is
[MIT](LICENSE); OSM-derived data remains under ODbL, keep attribution. Run
`npm run fetch` to regenerate. For authoritative, real-time information, verify with the
operators.

[Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
