[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/roads

**Les autoroutes numérotées et les routes nationales d'Algérie, sous forme de lignes cartographiables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/roads)](https://www.npmjs.com/package/@geoalgeria/roads)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Data: ODbL](https://img.shields.io/badge/Geometry-ODbL%201.0-blue.svg)](LICENSE)

</div>

Les 8 autoroutes numérotées par l'arrêté du 29 mars 2022 (JORADP n° 36) : les trois
axes principaux A1, A2 et A3, et les cinq pénétrantes A20, A60, A62, A100 et A102.
Chacune porte son numéro officiel, son nom et ses extrémités en français, en arabe
et en anglais, les wilayas qu'elle traverse et son tracé dessiné d'après OpenStreetMap :
1 421 km d'autoroute répartis sur 23 wilayas. Le paquet livre aussi 198 routes
nationales, dessinées de la même façon, et 10 routes en travaux. Fait partie de [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/roads
```

```js
import roads from "@geoalgeria/roads";

const all = roads.motorways();          // 8
const a2 = roads.motorwayByRef("A2");   // Alger - El Tarf, 604,2 km dessinés
a2.wilaya_codes;                             // ["09", "10", "16", ...] 12 wilayas
a2.geometry;                                 // MultiLineString, prête pour une couche de carte

const rn = roads.nationalRoads();       // 198
roads.nationalRoadByRef("RN 5");        // Alger - Constantine, 428,8 km

roads.roadWorks();                      // 10 routes en travaux, avec des faits datés
```

## Ce que vous pouvez construire

- **Cartes routières** : une couche de lignes par autoroute, étiquetée de son numéro officiel.
- **Recherche par wilaya** : indiquer à un voyageur quelle autoroute dessert une wilaya, et où elle commence et finit.
- **Vues d'infrastructure** : comparer la longueur donnée par l'arrêté à la longueur dessinée aujourd'hui.

## Contenu

| Réf. | Nom (arrêté) | km arrêté | km dessinés | Wilayas |
| --- | --- | ---: | ---: | ---: |
| A1 | Autoroute Nord-Sud Alger - Boughezoul | 173 | 167.5 | 4 |
| A2 | Autoroute Alger - El Tarf | 614 | 604.2 | 12 |
| A3 | Autoroute Blida - Tlemcen | 511 | 509.1 | 8 |
| A20 | Pénétrante de Béjaïa | 52 | 54.7 | 2 |
| A60 | Pénétrante de Mostaganem | 31 | 30.8 | 1 |
| A62 | Pénétrante d'Oran | 24 | 23.8 | 2 |
| A100 | Pénétrante de Zéralda | 20 | 18.3 | 1 |
| A102 | Pénétrante de Boudouaou | 13 | 12.7 | 1 |

`length_km` est la valeur de l'arrêté. `measured_km` est la longueur de la géométrie livrée
par ce paquet, mesurée en distance orthodromique entre ses points (haversine), une paire de sens uniques comptée une fois.
Le tracé s'arrête là où s'arrête le tronçon de l'arrêté : les ways OSM au-delà sont écartés
(0,3 km sur l'A1, 35,2 km sur l'A20, 30,1 km sur l'A60, 45 m sur l'A62). [`OSM-REPORT.md`](OSM-REPORT.md)
liste chaque coupe et chaque écart relevé lors de la dernière extraction.

## Routes nationales

198 routes nationales, de la RN 1 à la RN 127, 32 067 km au total, réparties sur les 69 wilayas.
Chaque route a son numéro, son nom en français, en arabe et en anglais, les wilayas qu'elle
traverse et son tracé d'après OpenStreetMap, simplifié à 50 m pour que tout le réseau
tienne dans un seul fichier GeoJSON de 1,5 Mo. `measured_km` est calculé avant la simplification.

Une route n'est livrée que si son numéro est confirmé, soit par le décret exécutif qui l'a créée
(02-185, 11-21, 24-201 ou 26-379, nommé dans `classified_by`), soit par notre liste vérifiée
des numéros en usage, [`scripts/national-roads-2026.json`](scripts/national-roads-2026.json).
Un numéro OSM que rien ne confirme, comme la RN 9 bis, reste hors de la carte. 14 numéros
confirmés n'ont pas encore de ligne OSM, dont la RN 128 et la RN 129.
[`OSM-REPORT-NATIONAL.md`](OSM-REPORT-NATIONAL.md) liste les deux groupes.

Quelques ways OSM portent le numéro d'une route loin de la route elle-même : moins de 2 km
au total et à plus de 50 km du reste du tracé, comme six courts ways à Oran étiquetés RN 24.
Ils sont écartés du tracé, de `osm_ways` et de `measured_km` ; le rapport les liste aussi.

Certains tronçons ne portent aucun numéro dans OSM, ce qui coupait le tracé. Quand une route
principale sans numéro relie directement les deux bouts d'une coupure, nous la dessinons
comme partie de la route : 1 512 ways, listés dans le rapport. La coupure reste ouverte quand
la route intermédiaire porte un autre numéro, fait un long détour ou traverse une zone militaire.

Le décret exécutif 26-379 retire aussi 33 tronçons du réseau, pour la plupart en traversée de ville,
définis par point kilométrique. Les tracés les contiennent encore ; le rapport les liste un par un.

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

Le nom français suit la forme officielle. `name_ar` et `name_en` sont les nôtres, marqués
`"translation"`.

## Routes en travaux

10 routes de type autoroutier en construction : neuf pénétrantes et la première partie de
la 4e rocade d'Alger. Ni le total des autoroutes ni celui des routes nationales ne les
compte. N'ajoutez pas leurs longueurs à celles des autoroutes : les 100 km de la pénétrante de
Béjaïa comprennent les 52 km de l'A20.

| Route | Route entière, km | Terminés, km | Travaux | Travaux au |
| --- | ---: | ---: | --- | --- |
| Pénétrante Djen Djen - El Eulma | 110 | 27 | En cours | 2026-04-18 |
| Pénétrante Batna - Chelghoum Laïd | 62 | 20.9 | En cours | 2026-09-09 |
| Pénétrante Tizi Ouzou - Djebahia | 48 | 15 | En cours | 2025-11-04 |
| Pénétrante Skikda - El Harrouch | 31 | 0 | À l'arrêt | 2026-02-09 |
| Pénétrante de Guelma | 36 | 0 | À l'arrêt | 2026-02-14 |
| Pénétrante Sig - Mascara | 43 | 22.7 | En cours | 2025-08-05 |
| 4e rocade d'Alger, Khemis Miliana - Berrouaghia | 67 | 27 | En cours | 2026-01-13 |
| Pénétrante de Béjaïa | 100 | 89 | En cours | 2026-03-12 |
| Pénétrante de Ghazaouet | 41 | 11.6 | En cours | 2026-08-16 |
| Pénétrante de Ténès, Bouzghaia - Oued Sly | 25 | 0 | À l'arrêt | 2026-01-13 |

Une route n'est listée qu'avec deux preuves : une ligne qu'OpenStreetMap dessine en
construction, et une source officielle, l'Algérienne des Autoroutes (ADA) ou le ministère
des Travaux publics cité par la presse. `length_km` est la longueur officielle de la route
entière. La géométrie couvre la partie encore dessinée en construction, longue de
`drawn_km`. OpenStreetMap peut être en retard sur une mise en service : les longueurs
terminée et dessinée ne donnent donc pas toujours le total.

Chaque fait porte sa date, et chaque section terminée la sienne. `progress_pct` est nul quand aucun chiffre officiel n'est publié, et aucune date
d'ouverture prévue n'est donnée. Les routes seulement projetées restent en dehors. La liste
est revérifiée à chaque publication des données, et une route entièrement ouverte en sort.
[`OSM-REPORT-WORKS.md`](OSM-REPORT-WORKS.md) donne ce qu'OpenStreetMap dessine en
construction et que cette liste écarte.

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

Les noms français suivent l'usage de l'ADA ; `name_ar` et `name_en` sont les nôtres, marqués `"translation"`.

## Formats

Le paquet npm livre du JSON, du CSV et du GeoJSON, avec les types :

```ts
import roads, { type Motorway } from "@geoalgeria/roads";
const all: Motorway[] = roads.motorways();
```

```
data/
  motorways.json                  # 8 autoroutes, géométrie incluse
  national-roads.json             # 198 routes nationales, géométrie incluse
  road-works.json                 # 10 routes en travaux, géométrie incluse
  metadata.json                   # sources, décomptes, licence, dates des instantanés OSM
  csv/motorways.csv               # une ligne chacune, sans géométrie (osm_way_count à la place)
  csv/national-roads.csv          # une ligne chacune, sans géométrie
  csv/road-works.csv              # une ligne chacune, sans géométrie
  geojson/motorways.geojson       # entités MultiLineString
  geojson/national-roads.geojson  # entités MultiLineString, sans osm_ways
  geojson/road-works.geojson      # entités MultiLineString, sans osm_ways
```

Aucune installation nécessaire pour un aperçu rapide :
`https://cdn.jsdelivr.net/npm/@geoalgeria/roads/data/geojson/motorways.geojson`

## Forme d'un enregistrement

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

Abrégé pour la lecture : `start_ar`, `end_ar` et leurs champs `*_source` figurent à côté
des champs français et anglais, `osm_ways` liste chaque way (1 167 pour l'A2) et `sources`
en liste cinq. `ref` est le numéro officiel et la clé stable. `wilaya_codes` utilise
les codes actuels à 69 wilayas de [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) ;
il contient chaque wilaya que la ligne traverse, plus celles que l'arrêté nomme, si bien que l'A2 garde
Blida (09) alors que moins de 0,5 km de l'autoroute dessinée s'y trouve.

**Noms.** Le nom français et les extrémités reprennent la formulation de l'arrêté. L'arrêté
ne publie ni arabe ni anglais : `name_ar`, `name_en`, `start_ar`, `start_en`,
`end_ar` et `end_en` sont donc nos traductions relues, marquées `"translation"` dans leur
champ `*_source` (ADR 0007).

## Sources

- **Numérotation, noms, extrémités et longueurs :** arrêté du 29 mars 2022 fixant la
  numérotation des autoroutes, JORADP n° 36 du 26 mai 2022, annexe p. 21, pris en application du décret
  exécutif 20-390 du 19 décembre 2020.
- **Numérotation, confirmée :** Algérienne des Autoroutes (ADA), [ada.dz](https://ada.dz).
- **Géométrie :** ways OpenStreetMap portant chaque `ref`, extraits à la date indiquée dans
  `metadata.json` (`osm_base`). Lancez `npm run fetch` pour extraire à nouveau, ou
  `npm run fetch -- --cache` pour reconstruire à partir de l'extraction enregistrée.
- **Numéros des routes nationales :** décrets exécutifs 02-185 (JORADP n° 38 de 2002),
  11-21 (n° 6 de 2011), 24-201 (n° 45 de 2024) et 26-379 (n° 83 de 2026), et notre
  liste vérifiée des numéros.
- **Tracés des routes nationales :** ways OpenStreetMap dont la `ref` porte un numéro RN,
  extraits à la date indiquée dans `metadata.json` (`national_roads_osm_base`). Reconstruisez avec
  `node scripts/fetch-national.mjs --cache`.
- **Routes en travaux :** faits de l'ADA et du ministère des Travaux publics, avec un lien sur
  chaque enregistrement, tenus dans [`scripts/road-works-2026.json`](scripts/road-works-2026.json).
  Tracés des ways OpenStreetMap `highway=construction`, à la date `road_works_osm_base` de
  `metadata.json`. Reconstruisez avec `node scripts/fetch-works.mjs --cache`.

## Licence & attribution

Le code est sous [MIT](LICENSE). La géométrie est © contributeurs OpenStreetMap, sous
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/). Les faits de numérotation viennent de
l'arrêté du 29 mars 2022 (JORADP n° 36) et d'Algérienne des Autoroutes (ADA) :
citez les deux en cas de réutilisation. Les numéros des routes nationales viennent des décrets
cités plus haut : citez le Journal officiel (JORADP). Les faits sur les routes en travaux
viennent de l'ADA et du ministère des Travaux publics, parfois par la presse : citez la source
liée à l'enregistrement. Conditions complètes dans [LICENSE](LICENSE).

Vous pouvez utiliser les données dans tout projet, même commercial. Si vous publiez une version
modifiée de la base de données, gardez-la sous ODbL. Une carte ou une image produite à partir
des données peut avoir sa propre licence, à condition d'afficher les crédits.

[Voir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
