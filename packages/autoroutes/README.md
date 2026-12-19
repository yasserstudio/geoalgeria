**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/autoroutes

**Algeria's numbered motorways, A1 to A102, as lines you can map.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/autoroutes)](https://www.npmjs.com/package/@geoalgeria/autoroutes)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Data: ODbL](https://img.shields.io/badge/Geometry-ODbL%201.0-blue.svg)](LICENSE)

</div>

The 8 motorways numbered by the Arrêté of 29 March 2022 (JORADP n° 36): the three
main axes A1, A2 and A3, and the five link motorways A20, A60, A62, A100 and A102.
Each one carries its official number, its name and end points in French, Arabic
and English, the wilayas it crosses, and its drawn path from OpenStreetMap:
1,421 km of motorway across 23 wilayas. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/autoroutes
```

```js
import autoroutes from "@geoalgeria/autoroutes";

const all = autoroutes.motorways();          // 8
const a2 = autoroutes.motorwayByRef("A2");   // Algiers - El Tarf, 604.2 km drawn
a2.wilaya_codes;                             // ["09", "10", "16", ...] 12 wilayas
a2.geometry;                                 // MultiLineString, ready for a map layer
```

## What you can build

- **Road maps**: one line layer per motorway, labelled by its official number.
- **Wilaya lookups**: tell a traveller which motorway serves a wilaya, and where it starts and ends.
- **Infrastructure views**: compare the length the Arrêté gives with the length drawn today.

## What's inside

| Ref | Name (Arrêté) | Arrêté km | Drawn km | Wilayas |
| --- | --- | ---: | ---: | ---: |
| A1 | Autoroute Nord-Sud Alger - Boughezoul | 173 | 167.8 | 4 |
| A2 | Autoroute Alger - El Tarf | 614 | 604.2 | 12 |
| A3 | Autoroute Blida - Tlemcen | 511 | 509.1 | 8 |
| A20 | Pénétrante de Béjaïa | 52 | 54.7 | 2 |
| A60 | Pénétrante de Mostaganem | 31 | 30.8 | 1 |
| A62 | Pénétrante d'Oran | 24 | 23.8 | 2 |
| A100 | Pénétrante de Zéralda | 20 | 18.3 | 1 |
| A102 | Pénétrante de Boudouaou | 13 | 12.7 | 1 |

`length_km` is the Arrêté's figure. `measured_km` is the length of the geometry this
package ships, measured as great-circle distance between its points (haversine), with a one-way pair counted once.
The line stops where the Arrêté's section stops: OSM ways past that point are left out
(35.2 km on the A20, 30.1 km on the A60). [`OSM-REPORT.md`](OSM-REPORT.md)
lists every cut and every mismatch found in the last pull.

## Formats

The npm package ships JSON, CSV and GeoJSON, with types:

```ts
import autoroutes, { type Motorway } from "@geoalgeria/autoroutes";
const all: Motorway[] = autoroutes.motorways();
```

```
data/
  motorways.json             # 8 motorways, geometry included
  metadata.json              # sources, counts, licence, OSM snapshot time
  csv/motorways.csv          # one row each, no geometry (osm_way_count instead)
  geojson/motorways.geojson  # MultiLineString features
```

No install needed for a quick look:
`https://cdn.jsdelivr.net/npm/@geoalgeria/autoroutes/data/geojson/motorways.geojson`

## Record shape

```json
{
  "id": "a2",
  "ref": "A2",
  "name": "Autoroute Alger - El Tarf",
  "name_ar": "الطريق السيار الجزائر - الطارف",
  "name_ar_source": "translation",
  "name_en": "Algiers - El Tarf Motorway",
  "name_en_source": "translation",
  "start": "jonction autoroute Nord-Sud, Birtouta (Alger)",
  "start_en": "Junction with the North-South Motorway, Bir Touta (Algiers)",
  "end": "limite Est wilaya d'El Tarf",
  "end_en": "Eastern boundary of El Tarf wilaya",
  "length_km": 614,
  "measured_km": 604.2,
  "wilaya_codes": ["09", "10", "16", "19", "21", "23", "24", "25", "34", "35", "36", "43"],
  "osm_ways": [39611998, 41770254],
  "osm_ref_mismatch": [],
  "sources": [{ "key": "joradp-2022-036", "title": "Arrêté du 29 mars 2022 …", "url": "http://www.joradp.dz/…" }],
  "geometry": { "type": "MultiLineString", "coordinates": [] }
}
```

Trimmed for reading: `start_ar`, `end_ar` and their `*_source` fields sit beside the
French and English ones, `osm_ways` lists every way (1,167 for the A2), and `sources`
lists all five. `ref` is the official number and the stable key. `wilaya_codes` uses
the current 69-wilaya codes of [`geoalgeria`](https://www.npmjs.com/package/geoalgeria);
it holds every wilaya the line crosses plus any the Arrêté names, so the A2 keeps
Blida (09) though under 0.5 km of the drawn motorway falls inside it.

**Names.** The French name and end points are the Arrêté's own wording. The Arrêté
publishes no Arabic or English, so `name_ar`, `name_en`, `start_ar`, `start_en`,
`end_ar` and `end_en` are our reviewed translations, marked `"translation"` in their
`*_source` field (ADR 0007).

## Sources

- **Numbering, names, end points and lengths:** Arrêté of 29 March 2022 fixing the
  numbering of motorways, JORADP n° 36 of 26 May 2022, annex p. 21, under executive
  decree 20-390 of 19 December 2020.
- **Numbering, confirmed:** Algérienne des Autoroutes (ADA), [ada.dz](https://ada.dz).
- **Geometry:** OpenStreetMap ways tagged with each `ref`, pulled on the date in
  `metadata.json` (`osm_base`). Run `npm run fetch` to pull again, or
  `npm run fetch -- --cache` to rebuild from the saved pull.

## Licence & attribution

Code is [MIT](LICENSE). Geometry is © OpenStreetMap contributors, under the
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/). The numbering facts come from
the Arrêté of 29 March 2022 (JORADP n° 36) and Algérienne des Autoroutes (ADA):
credit both when you reuse them. Full terms in [LICENSE](LICENSE).

[Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
