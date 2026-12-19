[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/autoroutes

**Les autoroutes numérotées d'Algérie, de l'A1 à l'A102, sous forme de lignes cartographiables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/autoroutes)](https://www.npmjs.com/package/@geoalgeria/autoroutes)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Data: ODbL](https://img.shields.io/badge/Geometry-ODbL%201.0-blue.svg)](LICENSE)

</div>

Les 8 autoroutes numérotées par l'arrêté du 29 mars 2022 (JORADP n° 36) : les trois
axes principaux A1, A2 et A3, et les cinq pénétrantes A20, A60, A62, A100 et A102.
Chacune porte son numéro officiel, son nom et ses extrémités en français, en arabe
et en anglais, les wilayas qu'elle traverse et son tracé dessiné d'après OpenStreetMap :
1 421 km d'autoroute répartis sur 23 wilayas. Fait partie de [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/autoroutes
```

```js
import autoroutes from "@geoalgeria/autoroutes";

const all = autoroutes.motorways();          // 8
const a2 = autoroutes.motorwayByRef("A2");   // Alger - El Tarf, 604,2 km dessinés
a2.wilaya_codes;                             // ["09", "10", "16", ...] 12 wilayas
a2.geometry;                                 // MultiLineString, prête pour une couche de carte
```

## Ce que vous pouvez construire

- **Cartes routières** : une couche de lignes par autoroute, étiquetée de son numéro officiel.
- **Recherche par wilaya** : indiquer à un voyageur quelle autoroute dessert une wilaya, et où elle commence et finit.
- **Vues d'infrastructure** : comparer la longueur donnée par l'arrêté à la longueur dessinée aujourd'hui.

## Contenu

| Réf. | Nom (arrêté) | km arrêté | km dessinés | Wilayas |
| --- | --- | ---: | ---: | ---: |
| A1 | Autoroute Nord-Sud Alger - Boughezoul | 173 | 167.8 | 4 |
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
(35,2 km sur l'A20, 30,1 km sur l'A60). [`OSM-REPORT.md`](OSM-REPORT.md)
liste chaque coupe et chaque écart relevé lors de la dernière extraction.

## Formats

Le paquet npm livre du JSON, du CSV et du GeoJSON, avec les types :

```ts
import autoroutes, { type Motorway } from "@geoalgeria/autoroutes";
const all: Motorway[] = autoroutes.motorways();
```

```
data/
  motorways.json             # 8 autoroutes, géométrie incluse
  metadata.json              # sources, décomptes, licence, date de l'instantané OSM
  csv/motorways.csv          # une ligne chacune, sans géométrie (osm_way_count à la place)
  geojson/motorways.geojson  # entités MultiLineString
```

Aucune installation nécessaire pour un aperçu rapide :
`https://cdn.jsdelivr.net/npm/@geoalgeria/autoroutes/data/geojson/motorways.geojson`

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

## Licence & attribution

Le code est sous [MIT](LICENSE). La géométrie est © contributeurs OpenStreetMap, sous
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/). Les faits de numérotation viennent de
l'arrêté du 29 mars 2022 (JORADP n° 36) et d'Algérienne des Autoroutes (ADA) :
citez les deux en cas de réutilisation. Conditions complètes dans [LICENSE](LICENSE).

[Voir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
