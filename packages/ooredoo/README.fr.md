[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/ooredoo

**Le réseau de boutiques d'Ooredoo Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ooredoo)](https://www.npmjs.com/package/@geoalgeria/ooredoo)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Aperçu

572 points de vente Ooredoo répartis sur **63 wilayas**, Espaces Ooredoo (EO), City Shops (CSO) et Espaces Services (ESO), depuis l'API de localisation de l'opérateur, chacun avec des **coordonnées réelles** et un rattachement wilaya/commune. Complète le trio télécom avec [`@geoalgeria/mobilis`](https://www.npmjs.com/package/@geoalgeria/mobilis) et [`@geoalgeria/djezzy`](https://www.npmjs.com/package/@geoalgeria/djezzy).

## Installation

```bash
npm install @geoalgeria/ooredoo
```

## Démarrage rapide

```js
import {
  stores,
  storeById,
  storesByWilaya,
  storesByType,
  metadata,
} from "@geoalgeria/ooredoo";

stores().length; // 572

// Espaces Services uniquement
storesByType("ESO").length; // 436

// Tout Alger (code 16)
storesByWilaya(16).map((r) => r.name);

// Un enregistrement, et les métadonnées du jeu de données
storeById("16-001")?.type;
metadata().wilayas_covered; // 63
```

## Ce que vous pouvez construire

- Un localisateur ou une couche de carte des points de vente Ooredoo
- Une carte combinée de la distribution télécom (Ooredoo + Mobilis + Djezzy)
- Une analyse de couverture et d'implantation par wilaya et par type de point de vente

## Contenu

| Jeu de données | Nombre | Coordonnées | Notes |
| --- | --- | --- | --- |
| `stores` | 572 | les 572 (547 `exact`, 25 `approximate`) | API de localisation Ooredoo, rattachée aux wilayas et communes |

**Par type (`type`)**

| Type | Nombre | Signification |
| --- | --- | --- |
| `EO` | 100 | Espace Ooredoo |
| `ESO` | 436 | Espace Services Ooredoo |
| `CSO` | 36 | City Shop Ooredoo |

**Casse.** Les noms et adresses de points de vente en caractères latins sont
écrits en casse normale (« EO Tizi Ouzou 1 ») ; les codes de magasin (ESO001016)
et les sigles comme EO, ESO ou CSO restent en majuscules.

**Trois langues.** Le libellé du type existe en français, en arabe et en anglais
(`type_label_fr`, `type_label_ar`, `type_label_en`). Les libellés arabe et anglais
sont les nôtres, issus d'une table relue, et le disent dans `type_label_ar_source`
et `type_label_en_source` (`"translation"`). `commune_ar` est le nom arabe de la
commune tiré du registre national des communes, marqué `"derived"` dans
`commune_ar_source`.

**Adresses.** `address` reprend le texte de l'opérateur, ou vaut `null` quand il ne
nomme que la commune du point de vente (« Oran », « Centre Ville »), puisque le
champ `commune` le dit déjà. 40 des 572 points de vente ont `address: null`. Une
rue, un quartier ou le nom d'une autre commune est conservé.

## Formats

- `data/stores.json` : tableau complet (typé par `types/index.d.ts`)
- `data/csv/stores.csv` : CSV à plat
- `data/geojson/stores.geojson` : `FeatureCollection` (tous les enregistrements)
- `data/metadata.json` : comptes, sources, date de génération

```js
import data from "@geoalgeria/ooredoo/data/stores.json" with { type: "json" };
```

```ts
import type { OoredooStore } from "@geoalgeria/ooredoo";
```

## Comment les données sont construites

Récupérées depuis l'API publique de localisation *Trouvez-nous* d'Ooredoo Algérie (un point d'accès Liferay Headless « Objects » derrière `ooredoo.dz`), qui renvoie une vraie `latitude`/`longitude` par point de vente. L'API classant les points selon l'ancien découpage à 48 wilayas, la wilaya et la commune sont recalculées depuis les coordonnées, par rapprochement au centroïde le plus proche dans l'ensemble des communes geoalgeria (découpage actuel à 69 wilayas) ; la wilaya déclarée par l'opérateur est conservée dans `operator_wilaya`. Reconstruction avec `npm run fetch` (ou `--cache`). Voir `research/ooredoo/` dans le monorepo.

## Précision

> Noms, types et coordonnées proviennent de **l'opérateur** (`geo_method : "operator_api"`). Les coordonnées sont en `geo_precision : "exact"` pour 547 points de vente et en `"approximate"` pour 25 : 18 dont la coordonnée source a moins de 3 décimales, 2 (`16-059`, `44-003`) dont la coordonnée source est en degrés et minutes entières, les secondes tombées, soit une cellule d'environ 1,5 km et non le point du magasin, et 5 (`16-001`, `16-052`, `31-001`, `48-001`, `67-002`) dont le point de l'API contredit à la fois la wilaya déclarée par Ooredoo et le nom et l'adresse du point de vente, et qui sont ramenés au point de leur commune (`geo_method : "commune_centroid"`). Ces 5 conservent l'identifiant qui leur a été attribué en premier : le préfixe de l'`id` y désigne la wilaya où tombait le mauvais point, et non `wilaya_code` ; l'`id` est à traiter comme opaque. Un point de vente de plus (`46-006`) a été placé sur son propre point OpenStreetMap par une correction relue (`geo_method : "osm_node"`, `review_evidence` donne le lien). La wilaya est quasi exacte (issue du point relevé) ; la commune est un rapprochement au centroïde le plus proche. Quelques points de l'opérateur ont des coordonnées inexactes dans la source, si bien que leur wilaya ou commune déduite peut être fausse ; `operator_wilaya` conserve alors la wilaya déclarée par Ooredoo. C'est l'annuaire des points de vente d'Ooredoo tel que son localisateur l'expose : un point peut parfois être un partenaire et non un espace de l'entreprise.

## Source & licence

Données © **Ooredoo Algérie**, redistribuées à titre de référence (même statut que `@geoalgeria/mobilis` / `@geoalgeria/djezzy`). Le rattachement wilaya/commune utilise le jeu de données de base geoalgeria. Code du paquet sous licence MIT (voir [LICENSE](LICENSE)).

## Questions ?

Ouvrez une issue : https://github.com/yasserstudio/geoalgeria/issues
