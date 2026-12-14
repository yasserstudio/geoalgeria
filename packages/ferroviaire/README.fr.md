[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/ferroviaire

**Le transport ferroviaire et urbain d'Algérie, chaque station et arrêt, en données prêtes à installer.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

691 nœuds ferroviaires et de transport urbain en Algérie : **gares, arrêts de tramway,
stations de métro, téléphériques et télécabines** – avec noms bilingues FR/AR, exploitant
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

## Contenu

| Type | Nombre | Exploitant |
| --- | --- | --- |
| Rail (train) | **427** | SNTF |
| Tramway | **190** | SETRAM (7 réseaux) |
| Métro | **40** | SEMA, Métro d'Alger |
| Téléphérique | **24** | – |
| Télécabine | **10** | – |

Couvrant **50 wilayas**, tous géocodés. `wilaya_code` est lié au modèle à 69 wilayas de
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

> Note de couverture : univers de nœuds Wikidata + OSM. SETRAM exploite 172 stations de
> tram sur 7 réseaux ; le Métro d'Alger (SEMA) compte **19 stations en exploitation**
> (Wikidata liste davantage de nœuds métro : accès/extensions).

## Formats

```js
import stations from "@geoalgeria/ferroviaire/data/stations.json" with { type: "json" };
// via CDN : https://cdn.jsdelivr.net/npm/@geoalgeria/ferroviaire/data/stations.json
```

**CSV et GeoJSON** sont dans le dépôt sous [`data/`](data) et joints à chaque
[GitHub Release](https://github.com/yasserstudio/geoalgeria/releases).

**Casse.** Les noms des gares en caractères latins sont écrits en casse
normale : « Cité Universitaire CUBE 1 » devient « Cité Universitaire Cube 1 ».
Les sigles comme SNTF, IGMO ou USTO restent en majuscules.

**Corrections revues.** Un enregistrement peut recevoir une correction revue du registre de corrections du projet (`quality/overrides/ferroviaire.json` dans le monorepo), par exemple un nom ajouté dans OpenStreetMap après notre extraction. Un enregistrement corrigé porte aussi `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence` (les liens publics sur lesquels repose la correction), et le CSV contient ces quatre colonnes.

Noms en arabe. Une gare au nom latin sans arabe sur Wikidata ni OpenStreetMap porte notre traduction relue dans `name_ar`, marquée `"translation"` dans `name_ar_source` (ADR 0007).

Noms en français et en anglais. Un enregistrement nommé en arabe seulement porte notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007).

## Source & licence

Composite de **Wikidata** (CC0) et **OpenStreetMap** (© contributeurs OpenStreetMap,
ODbL 1.0), avec exploitants **SNTF**, **SETRAM**, **SEMA/EMA**. Le code est sous
[MIT](LICENSE) ; les données issues d'OSM restent sous ODbL – conservez l'attribution.
Vérifiez auprès des exploitants pour toute information officielle.

[Voir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
