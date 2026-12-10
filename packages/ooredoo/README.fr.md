[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/ooredoo

**Le réseau de boutiques d'Ooredoo Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ooredoo)](https://www.npmjs.com/package/@geoalgeria/ooredoo)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Aperçu

572 points de vente Ooredoo répartis sur **63 wilayas** – Espaces Ooredoo (EO), City Shops (CSO) et Espaces Services (ESO) – depuis l'API de localisation de l'opérateur, chacun avec des **coordonnées réelles** et un rattachement wilaya/commune. Complète le trio télécom avec [`@geoalgeria/mobilis`](https://www.npmjs.com/package/@geoalgeria/mobilis) et [`@geoalgeria/djezzy`](https://www.npmjs.com/package/@geoalgeria/djezzy).

## Installation

```bash
npm install @geoalgeria/ooredoo
```

## Démarrage rapide

```js
import { stores, storesByType, storesByWilaya, metadata } from "@geoalgeria/ooredoo";

stores().length; // 572
storesByType("ESO").length; // 436
storesByWilaya(16).map((r) => r.name); // Alger
metadata().wilayas_covered; // 63
```

## Contenu

| Type | Nombre | Signification |
| --- | --- | --- |
| `EO` | 100 | Espace Ooredoo |
| `ESO` | 436 | Espace Services Ooredoo |
| `CSO` | 36 | City Shop Ooredoo |

Coordonnées : les 572 géocodées (546 en `exact`, 26 en `approximate`).

**Casse.** Les noms et adresses de points de vente en caractères latins sont
écrits en casse normale (« EO Tizi Ouzou 1 ») ; les codes de magasin (ESO001016)
et les sigles comme EO, ESO ou CSO restent en majuscules.

## Formats

- `data/stores.json` – tableau complet (typé par `types/index.d.ts`)
- `data/csv/stores.csv` – CSV à plat
- `data/geojson/stores.geojson` – `FeatureCollection`
- `data/metadata.json` – comptes, sources, date de génération

## Précision

> Noms, types et coordonnées proviennent de **l'opérateur** (`geo_method : "operator_api"`). Les coordonnées sont en `geo_precision : "exact"` pour 546 points de vente et en `"approximate"` pour 26 : 19 dont la coordonnée source a moins de 3 décimales, 2 (`16-059`, `44-003`) dont la coordonnée source est en degrés et minutes entières, les secondes tombées, soit une cellule d'environ 1,5 km et non le point du magasin, et 5 (`16-001`, `16-052`, `31-001`, `48-001`, `67-002`) dont le point de l'API contredit à la fois la wilaya déclarée par Ooredoo et le nom et l'adresse du point de vente, et qui sont ramenés au point de leur commune (`geo_method : "commune_centroid"`). Ces 5 conservent l'identifiant qui leur a été attribué en premier : le préfixe de l'`id` y désigne la wilaya où tombait le mauvais point, et non `wilaya_code` ; l'`id` est à traiter comme opaque. La wilaya est quasi exacte (issue du point relevé) ; la commune est un rapprochement au centroïde le plus proche. L'API classant les points selon l'ancien découpage à 48 wilayas, la wilaya/commune est recalculée depuis les coordonnées vers le découpage actuel à 69 wilayas ; la wilaya déclarée par l'opérateur est conservée dans `operator_wilaya`.

## Source & licence

Données © **Ooredoo Algérie**, redistribuées à titre de référence (même statut que `@geoalgeria/mobilis` / `@geoalgeria/djezzy`). Le rattachement wilaya/commune utilise le jeu de données de base geoalgeria. Code du paquet sous licence MIT (voir [LICENSE](LICENSE)).

## Questions ?

Ouvrez une issue : https://github.com/yasserstudio/geoalgeria/issues
