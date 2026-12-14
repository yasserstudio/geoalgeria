[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/agriculture

**Les institutions du secteur agricole en Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/agriculture)](https://www.npmjs.com/package/@geoalgeria/agriculture)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/agriculture)](https://www.npmjs.com/package/@geoalgeria/agriculture)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Aperçu

196 institutions du secteur agricole issues de l'annuaire du **Ministère de l'Agriculture et du Développement Rural (MADR)** : directions des services agricoles, conservations des forêts, instituts techniques et de recherche, centres de formation, chambres d'agriculture, offices et groupes publics. Noms et libellés en arabe, français et anglais, typés, avec rattachement wilaya/commune et coordonnées.

## Installation

```bash
npm install @geoalgeria/agriculture
```

## Démarrage rapide

```js
import {
  agriculture,
  institutionById,
  institutionsByWilaya,
  institutionsByType,
  metadata,
} from "@geoalgeria/agriculture";

agriculture().length; // 196

// Toutes les directions des services agricoles (une par wilaya)
institutionsByType("dsa").length; // 58

// Tout dans Alger (code 16)
institutionsByWilaya(16).map((r) => r.name);

// Un enregistrement, et les métadonnées du jeu de données
institutionById("16-office_public-01")?.abbreviation; // "OAIC"
metadata().wilayas_covered; // 58
```

## Ce que vous pouvez construire

- Un annuaire/localisateur des institutions agricoles par wilaya
- Un carnet de contacts des instituts, offices et groupes nationaux (tél./fax)
- Une couche cartographique de l'empreinte administrative du secteur agricole

## Contenu

| Jeu de données | Nombre | Coordonnées | Notes |
| --- | --- | --- | --- |
| `agriculture` | 196 | les 196 | Annuaire MADR, géocodé au centroïde commune/wilaya |

**Par réseau (`type`)**

| Type | Nombre | Signification |
| --- | --- | --- |
| `dsa` | 58 | Directions des Services Agricoles (une par wilaya) |
| `conservation_forets` | 48 | Conservations des Forêts |
| `chambre_agriculture` | 49 | Chambres d'Agriculture (+ chambre nationale) |
| `institut_recherche` | 16 | Instituts techniques et de recherche (INRAA, INRF, ITGC, ITDAS…) |
| `centre_formation` | 11 | Instituts et centres de formation (ITMAS/CFATSF/CFVA) |
| `groupe_public` | 10 | Groupes publics (GVAPRO, AGROLOG, GIPLAIT…) |
| `office_public` | 4 | Offices publics (OAIC, ONIL, ONILEV, ONTA) |

**Par méthode de géocodage** (`geo_method`)

| Valeur | Nombre | Signification |
| --- | --- | --- |
| `commune_centroid` | 87 | L'adresse correspond à une commune ; centroïde de cette commune |
| `wilaya_centroid` | 103 | Pas de commune dans l'adresse ; centroïde du chef-lieu de wilaya |
| `osm_point` | 6 | Correction vérifiée : l'objet OpenStreetMap de l'institution elle-même (`geo_precision: "exact"`) |

> Les DSA couvrent les **58 wilayas**. Les Conservations des Forêts (48) et les Chambres d'Agriculture (49) utilisent le découpage **48 wilayas** d'avant 2019, où les wilayas du Sud sont rattachées à leurs wilayas mères.

## Formats

- `data/agriculture.json`: tableau complet (typé par `types/index.d.ts`)
- `data/csv/agriculture.csv`: CSV plat
- `data/geojson/agriculture.geojson`: `FeatureCollection` (tous les enregistrements)
- `data/metadata.json`: comptes, sources, date de génération

**Casse.** Les noms des institutions en caractères latins sont écrits en casse
normale (« Filiale Sarbo ») ; les sigles comme GVAPRO, ANDI ou AGF restent en
majuscules.

## Comment les données sont construites

Extraites de l'annuaire du MADR (`madr.gov.dz/contact/دليل-الهاتف/`, arabe, la version à jour ; `fr.madr.gov.dz/contact/annuaire/` pour les libellés bilingues des catégories), normalisées vers les codes wilaya officiels, puis géocodées sur l'ensemble des communes de geoalgeria. Voir `research/agriculture/` dans le monorepo.

## Sur la précision

> Les noms, la wilaya, l'adresse et le tél./fax sont **officiels** (annuaire du MADR). L'annuaire ne contient **aucune coordonnée** : chaque enregistrement est placé au centroïde de la commune nommée dans son adresse, ou, à défaut, au centroïde du chef-lieu de wilaya (voir `geo_method`; `geo_precision` vaut `"approximate"`). Ce sont des emplacements approximatifs de la *wilaya/commune*, pas des points de bâtiments relevés. Exception : 6 institutions placées par une correction vérifiée sur leur propre objet OpenStreetMap (`geo_method: "osm_point"`, `geo_precision: "exact"`).

**Noms en français et en anglais.** 38 enregistrements nommés en arabe seulement portent notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007). Un nom sans marque est celui de la source.

**Libellés de type et communes en trois langues.** Chaque enregistrement a `type_label_fr`, `type_label_ar` et `type_label_en`. Les libellés arabes et anglais sont les nôtres, issus d'une table relue, et sont marqués `"translation"` dans `type_label_ar_source` et `type_label_en_source`. Les 93 enregistrements qui ont une commune portent aussi `commune_ar`, le nom arabe de la commune, et `commune_ar_source: "derived"` (le nom vient du registre national des communes pour `commune_code`).

**Corrections relues.** Les 6 enregistrements `osm_point` portent aussi `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence`.

Dans le CSV, lisez les colonnes par leur nom, pas par leur position.

## Source & licence

Données du **Ministère de l'Agriculture et du Développement Rural (MADR)** : un listing public factuel, tel que le ministère le publie. GeoAlgeria ne revendique aucun droit sur ces faits. Réutilisez-les en citant le MADR comme source et [GeoAlgeria](https://geoalgeria.com) pour la compilation. Le MADR n'indique aucune licence ouverte, donc aucune n'est accordée ici. Le rattachement wilaya/commune utilise le jeu de données de base geoalgeria. Code du paquet sous MIT (voir [LICENSE](LICENSE)).

## Questions ?

Ouvrez une issue : https://github.com/yasserstudio/geoalgeria/issues
