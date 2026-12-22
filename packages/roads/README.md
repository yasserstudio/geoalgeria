**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/roads

**Algeria's numbered motorways and National roads, as lines you can map.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/roads)](https://www.npmjs.com/package/@geoalgeria/roads)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Data: ODbL](https://img.shields.io/badge/Geometry-ODbL%201.0-blue.svg)](LICENSE)

</div>

The 8 motorways numbered by the Arrêté of 29 March 2022 (JORADP n° 36): the three
main axes A1, A2 and A3, and the five link motorways A20, A60, A62, A100 and A102.
Each one carries its official number, its name and end points in French, Arabic
and English, the wilayas it crosses, and its drawn path from OpenStreetMap:
1,421 km of motorway across 23 wilayas. The package also ships 198 National
roads (routes nationales), drawn the same way, and 10 roads under construction. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/roads
```

```js
import roads from "@geoalgeria/roads";

const all = roads.motorways();          // 8
const a2 = roads.motorwayByRef("A2");   // Algiers - El Tarf, 604.2 km drawn
a2.wilaya_codes;                             // ["09", "10", "16", ...] 12 wilayas
a2.geometry;                                 // MultiLineString, ready for a map layer

const rn = roads.nationalRoads();       // 198
roads.nationalRoadByRef("RN 5");        // Algiers - Constantine, 428.8 km

roads.roadWorks();                      // 10 roads under construction, with dated facts
```

## What you can build

- **Road maps**: one line layer per motorway, labelled by its official number.
- **Wilaya lookups**: tell a traveller which motorway serves a wilaya, and where it starts and ends.
- **Infrastructure views**: compare the length the Arrêté gives with the length drawn today.

## What's inside

| Ref | Name (Arrêté) | Arrêté km | Drawn km | Wilayas |
| --- | --- | ---: | ---: | ---: |
| A1 | Autoroute Nord-Sud Alger - Boughezoul | 173 | 167.5 | 4 |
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
(0.3 km on the A1, 35.2 km on the A20, 30.1 km on the A60, 45 m on the A62). [`OSM-REPORT.md`](OSM-REPORT.md)
lists every cut and every mismatch found in the last pull.

## National roads

198 National roads, RN 1 to RN 127, 32,067 km in all, across the 69 wilayas.
Each record has its number, its name in French, Arabic and English, the wilayas it
crosses, and its line from OpenStreetMap, simplified to 50 m so the whole network
fits in one 1.5 MB GeoJSON file. `measured_km` is taken before simplification.

A road ships only when its number is confirmed, by the décret that created it
(02-185, 11-21, 24-201 or 26-379, named in `classified_by`) or by our checked list
of numbers in use, [`scripts/national-roads-2026.json`](scripts/national-roads-2026.json).
An OSM number that nothing confirms, such as RN 9 bis, stays off the map. 14
confirmed numbers have no OSM line yet, RN 128 and RN 129 among them.
[`OSM-REPORT-NATIONAL.md`](OSM-REPORT-NATIONAL.md) lists both groups.

A few OSM ways carry a road's number far from the road itself: under 2 km in all and
more than 50 km from the rest of it, such as six short ways in Oran tagged RN 24. They
are left out of the line, `osm_ways` and `measured_km`; the report lists them too.

Some stretches carry no number in OSM, which used to cut the line. Where an unnumbered
main road directly joins the two ends of a cut, we draw it as part of the road: 1,512
ways, listed in the report. A cut stays open where the road between carries another
number, takes a long detour or crosses a military area.

Décret 26-379 also takes 33 stretches out of the network, most of them inside towns,
set by kilometre point. The lines still include them; the report lists each one.

```json
{
  "id": "rn-52a",
  "ref": "RN 52A",
  "number": "52A",
  "name": "Route nationale 52A",
  "name_ar": "الطريق الوطني رقم 52 أ",
  "name_en": "National Road 52A",
  "measured_km": 190.5,
  "wilaya_codes": ["01"],
  "classified_by": "decret-26-379",
  "osm_ways": [],
  "sources": [{ "key": "decret-26-379", "title": "Décret exécutif n° 26-379 …", "url": "https://www.joradp.dz/…" }],
  "geometry": { "type": "MultiLineString", "coordinates": [] }
}
```

The French name follows the official form. `name_ar` and `name_en` are ours, marked
`"translation"`.

## Roads under construction

10 motorway-class roads being built: nine link motorways and the first part of the
4th Algiers ring road. They count in neither the Motorway nor the National road total.
Do not add their lengths to the Motorways: the 100 km of the Béjaïa road include the 52 km of A20.

| Road | Whole road, km | Finished, km | Works | Works as of |
| --- | ---: | ---: | --- | --- |
| Pénétrante Djen Djen - El Eulma | 110 | 27 | In progress | 2026-04-18 |
| Pénétrante Batna - Chelghoum Laïd | 62 | 20.9 | In progress | 2026-09-09 |
| Pénétrante Tizi Ouzou - Djebahia | 48 | 15 | In progress | 2025-11-04 |
| Pénétrante Skikda - El Harrouch | 31 | 0 | Stopped | 2026-02-09 |
| Pénétrante de Guelma | 36 | 0 | Stopped | 2026-02-14 |
| Pénétrante Sig - Mascara | 43 | 22.7 | In progress | 2025-08-05 |
| 4e rocade d'Alger, Khemis Miliana - Berrouaghia | 67 | 27 | In progress | 2026-01-13 |
| Pénétrante de Béjaïa | 100 | 89 | In progress | 2026-03-12 |
| Pénétrante de Ghazaouet | 41 | 11.6 | In progress | 2026-08-16 |
| Pénétrante de Ténès, Bouzghaia - Oued Sly | 25 | 0 | Stopped | 2026-01-13 |

A road is listed only with both a line OpenStreetMap draws as under construction and an
official source: Algérienne des Autoroutes (ADA), or the Ministry of Public Works as the
press reported it. `length_km` is the official length of the whole road. The geometry
covers the part still drawn as under construction, `drawn_km` long. OpenStreetMap can lag
behind an opening, so the finished and drawn lengths do not always add up to the whole.

Every fact has its date; each finished section carries its own. `progress_pct` is null when no official figure is published, and
there is no expected opening date. Planned roads stay out. The list is checked again at each data release, and a road that has
fully opened leaves it. [`OSM-REPORT-WORKS.md`](OSM-REPORT-WORKS.md) lists what
OpenStreetMap draws as under construction and this list leaves out.

```json
{
  "id": "djen-djen-el-eulma",
  "name": "Pénétrante Djen Djen - El Eulma",
  "name_ar": "منفذ جن جن - العلمة",
  "name_en": "Djen Djen - El Eulma Link Motorway",
  "length_km": 110,
  "finished_sections": [
    { "km": 14, "as_of": "2025-01-21", "source": "mtp-2025-01-22" },
    { "km": 13, "as_of": "2025-01-21", "source": "mtp-2025-01-23" }
  ],
  "progress_pct": 68,
  "progress_date": "2026-11-12",
  "works_status": "in_progress",
  "works_status_date": "2026-04-18",
  "drawn_km": 85.2,
  "wilaya_codes": ["18", "19", "43"],
  "osm_ways": [],
  "sources": [{ "key": "aps-2026-11-12", "title": "APS, …", "url": "https://…" }],
  "geometry": { "type": "MultiLineString", "coordinates": [] }
}
```

The French names follow ADA's usage; `name_ar` and `name_en` are ours, marked `"translation"`.

## Formats

The npm package ships JSON, CSV and GeoJSON, with types:

```ts
import roads, { type Motorway } from "@geoalgeria/roads";
const all: Motorway[] = roads.motorways();
```

```
data/
  motorways.json                  # 8 motorways, geometry included
  national-roads.json             # 198 National roads, geometry included
  road-works.json                 # 10 roads under construction, geometry included
  metadata.json                   # sources, counts, licence, OSM snapshot times
  csv/motorways.csv               # one row each, no geometry (osm_way_count instead)
  csv/national-roads.csv          # one row each, no geometry
  csv/road-works.csv              # one row each, no geometry
  geojson/motorways.geojson       # MultiLineString features
  geojson/national-roads.geojson  # MultiLineString features, no osm_ways
  geojson/road-works.geojson      # MultiLineString features, no osm_ways
```

No install needed for a quick look:
`https://cdn.jsdelivr.net/npm/@geoalgeria/roads/data/geojson/motorways.geojson`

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
- **National road numbers:** décrets exécutifs 02-185 (JORADP n° 38 of 2002),
  11-21 (n° 6 of 2011), 24-201 (n° 45 of 2024) and 26-379 (n° 83 of 2026), and our
  checked number list.
- **National road lines:** OpenStreetMap ways whose `ref` carries an RN number,
  pulled on the date in `metadata.json` (`national_roads_osm_base`). Rebuild with
  `node scripts/fetch-national.mjs --cache`.
- **Roads under construction:** facts from ADA and the Ministry of Public Works, with a
  link on each record, kept in [`scripts/road-works-2026.json`](scripts/road-works-2026.json).
  Lines from OpenStreetMap ways tagged `highway=construction`, as of `road_works_osm_base`
  in `metadata.json`. Rebuild with `node scripts/fetch-works.mjs --cache`.

## Licence & attribution

Code is [MIT](LICENSE). Geometry is © OpenStreetMap contributors, under the
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/). The numbering facts come from
the Arrêté of 29 March 2022 (JORADP n° 36) and Algérienne des Autoroutes (ADA):
credit both when you reuse them. National road numbers come from the décrets listed
above: credit the Journal Officiel (JORADP). Facts on roads under construction come from
ADA and the Ministry of Public Works, some through the press: credit the source linked on
the record. Full terms in [LICENSE](LICENSE).

You can use the data in any project, commercial ones included. If you publish a modified
version of the database, keep it under the ODbL. A map or image made from it can have its
own licence, with the credit shown.

[Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
