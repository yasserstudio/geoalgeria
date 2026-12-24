[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/ferroviaire

**Le transport ferroviaire et urbain d'Algérie, chaque station et arrêt, en données prêtes à installer.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

691 nœuds ferroviaires et de transport urbain en Algérie : **gares, arrêts de tramway,
stations de métro, téléphériques et télécabines**, avec noms bilingues FR/AR, exploitant
(SNTF / SETRAM / SEMA), ligne, coordonnées GPS et rattachement wilaya/commune. Composite
Wikidata + OpenStreetMap, en JSON, CSV et GeoJSON. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **Exploitants (sources) :** SNTF (rail), SETRAM (tramways), SEMA/EMA (Métro d'Alger).
> Les **gares routières** sont dans [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres).

```bash
npm install @geoalgeria/ferroviaire
```

```js
import ferroviaire from "@geoalgeria/ferroviaire";

const tout = ferroviaire.stations();               // 691
const trams = ferroviaire.stationsByType("tram");  // 190 arrêts de tram
const alger = ferroviaire.stationsByWilaya(16);    // rail + métro + tram à Alger
```

## Ce que vous pouvez construire

- **Cartes multimodales** : une seule couche GeoJSON avec les nœuds de train, de tram, de métro et de transport par câble.
- **Recherche de la station la plus proche** : des coordonnées sur chaque enregistrement.
- **Vues par réseau** : filtrez par `type`, `operator` ou `network` (villes de tram, Métro d'Alger).
- **Interfaces bilingues** : noms en français et en arabe sur la plupart des enregistrements.

## Contenu

| Type | Nombre | Exploitant |
| --- | --- | --- |
| Rail (train) | **427** | SNTF |
| Tramway | **190** | SETRAM (7 réseaux) |
| Métro | **40** | SEMA, Métro d'Alger |
| Téléphérique | **24** | aucun |
| Télécabine | **10** | aucun |

Couvrant **52 wilayas**, tous géocodés. `wilaya_code` est lié au modèle à 69 wilayas de
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

> Note de couverture : c'est l'**univers de nœuds** Wikidata + OSM. SETRAM exploite
> 172 stations de tram sur 7 réseaux ; le Métro d'Alger (SEMA) compte **19 stations en
> exploitation** (Wikidata liste davantage de nœuds métro, dont les accès et les
> extensions). Le statut par ligne du rail lourd (SNTF) n'est pas encore modélisé.

## Formats

```js
import stations from "@geoalgeria/ferroviaire/data/stations.json" with { type: "json" };
// ou via CDN : https://cdn.jsdelivr.net/npm/@geoalgeria/ferroviaire/data/stations.json
```

```ts
import ferroviaire, { type Station } from "@geoalgeria/ferroviaire";
const stations: Station[] = ferroviaire.stations();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  stations.json            # 691 nœuds (tableau)
  metadata.json            # sources, comptes, licence, mise à jour
  csv/stations.csv
  geojson/stations.geojson # entités Point (toutes géocodées)
```

## Forme d'un enregistrement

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

`type` vaut `rail | tram | metro | aerial_tram | gondola`. `source` vaut `wikidata`,
`osm` ou `wikidata+osm` (appariés à environ 150 m). `name` peut être `null` pour quelques
arrêts présents seulement dans OSM (22 enregistrements). `wilaya_code` et `commune`
viennent d'une jointure au centroïde le plus proche dans `geoalgeria`. `id` est une
chaîne opaque, unique dans `stations.json` : ne l'analysez pas. `geo_precision` vaut
`exact` ou `approximate` (les 691 enregistrements sont géocodés, donc `null` n'apparaît
pas ici) ; `geo_method` indique comment la coordonnée a été obtenue (par exemple
`osm_node`, `wikidata`). Les identifiants externes sont sous `refs`. `operator` est
`null` sur les 34 stations de téléphérique et de télécabine, et `line` et `network` sont
`null` quand ils sont inconnus.

**Casse.** Les noms des gares en caractères latins sont écrits en casse
normale : « Cité Universitaire CUBE 1 » devient « Cité Universitaire Cube 1 ».
Les sigles comme SNTF, IGMO ou USTO restent en majuscules.

**Corrections revues.** Un enregistrement peut recevoir une correction revue du registre de corrections du projet (`quality/overrides/ferroviaire.json` dans le monorepo), par exemple un nom ajouté dans OpenStreetMap après notre extraction. Un enregistrement corrigé porte aussi `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence` (les liens publics sur lesquels repose la correction), et le CSV contient ces quatre colonnes.

**Noms en arabe.** Un nom arabe venant de Wikidata ou d'OpenStreetMap est marqué `"publisher"` dans `name_ar_source` (556 enregistrements). Une gare au nom latin sans arabe à ces endroits porte notre traduction relue dans `name_ar`, marquée `"translation"` (109 enregistrements, ADR 0007). Quand `name` est lui-même en arabe, `name_ar_source` est absent et la valeur est celle de la source (4 enregistrements).

**Noms en français et en anglais.** Un enregistrement nommé en arabe seulement porte notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (4 enregistrements, ADR 0007). Un nom sans marque est celui de la source.

## Source & licence

Composite de **Wikidata** (CC0) et **OpenStreetMap** (© contributeurs OpenStreetMap,
ODbL 1.0), avec exploitants **SNTF**, **SETRAM**, **SEMA/EMA**. Le code est sous
[MIT](LICENSE) ; les données issues d'OSM restent sous ODbL, conservez l'attribution.
Lancez `npm run fetch` pour régénérer. Pour une information officielle et en temps
réel, vérifiez auprès des exploitants.

[Voir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
