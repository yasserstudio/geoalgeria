[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/pharmacies

**Les pharmacies d'Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/pharmacies)](https://www.npmjs.com/package/@geoalgeria/pharmacies)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

# Aperçu

3 808 pharmacies (officines) réparties sur **67 wilayas**, issues d'**OpenStreetMap**, chaque enregistrement géocodé, bilingue (FR/AR) lorsque nommé, avec téléphone, horaires et un indicateur `dispensing` là où OSM les renseigne, plus le rattachement wilaya/commune.

## Installation

```bash
npm install @geoalgeria/pharmacies
```

## Démarrage rapide

```js
import {
  pharmacies,
  pharmacyById,
  pharmaciesByWilaya,
  metadata,
} from "@geoalgeria/pharmacies";

pharmacies().length; // 3808
pharmaciesByWilaya(16).length; // Alger
pharmacyById("16-00001")?.commune;
metadata().wilayas_covered; // 67
```

## Contenu

| Jeu de données | Nombre | Coordonnées | Notes |
| --- | --- | --- | --- |
| `pharmacies` | 3 808 | les 3 808 | OpenStreetMap, géocodé, rattaché wilaya/commune |

- **Nommées :** 2 540 · **avec téléphone :** 146 · **avec horaires :** 258 · **avec adresse :** 1 779 · **avec `dispensing` :** 536

**Casse.** Les noms et adresses de pharmacies en caractères latins sont écrits
en casse normale (« pharmacie Kazi ») ; les sigles comme CNAS restent en
majuscules.

**Adresses de rue.** Un enregistrement sans adresse dont le point exact se trouve à 25 m au plus d'une rue nommée d'OpenStreetMap (de la desserte à la route principale, jamais une voie express ni une autoroute) porte cette rue et sa commune dans `address`, par exemple « Rue Didouche Mourad, Alger Centre », avec `address_source: "derived_osm_road"`. C'est notre déduction à partir de la carte, pas une adresse donnée par l'exploitant ou un contributeur, et 1 160 enregistrements en portent une. Toute autre `address` n'a pas d'`address_source`. La table correspondante est `quality/road-addresses/` dans le dépôt.

## Formats

- `data/pharmacies.json` – tableau complet (typé par `types/index.d.ts`)
- `data/csv/pharmacies.csv` – CSV à plat, avec les quatre colonnes `review_*` à la fin (vides sauf pour un enregistrement corrigé)
- `data/geojson/pharmacies.geojson` – `FeatureCollection`
- `data/metadata.json` – comptes, sources, date de génération
- `data/retired-ids.json` – identifiants qu'aucun enregistrement ne peut reprendre, chacun redirigé vers celui qui porte désormais la pharmacie, avec les éléments OpenStreetMap que la fusion a réunis

## Comment les données sont construites

Chaque nom est gardé tel que l'étiquette l'écrit, à trois exceptions près : plusieurs espaces de suite deviennent un seul, les espaces au début et à la fin sont retirés, et les signes combinants placés tout au début sont supprimés. Aucune lettre n'est ajoutée, supprimée, déplacée ni translittérée. Les noms sont ensuite répartis strictement par écriture : `name_ar` ne contient que de l'arabe et `name_fr` que du latin, même quand OSM les étiquette mal. Une étiquette qui porte plusieurs langues à la fois (« Pharmacie bouchekouf صيدلية بوشقوف ») est coupée à chaque frontière d'écriture, donc chaque champ garde sa propre moitié et aucun ne gagne un mot absent de la source. Le tifinagh est la troisième écriture et n'appartient à aucun des deux champs : un nom en tamazight reste sur `name` plutôt que d'être supprimé ou classé comme arabe.

Une exception à tout cela : une correction revue dans le registre de corrections du projet (`quality/overrides/pharmacies.json` dans le monorepo) peut remplacer un nom erroné ou combler un nom manquant (68 noms en décembre 2026 viennent des lieux Overture Maps, version 2026-11-18.0, CDLA-Permissive-2.0). Un enregistrement corrigé porte aussi `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence` (les liens publics sur lesquels repose la correction), et le CSV contient ces quatre colonnes. Quand le registre donne un nom arabe que la source n'a pas, ce nom est notre propre écriture, et le registre le dit.

Là où OpenStreetMap tient une même pharmacie pour deux éléments (un nœud et le contour d'un bâtiment, ou deux orthographes), les éléments sont fusionnés en un seul enregistrement. Deux éléments sont une même pharmacie lorsqu'ils se trouvent à moins de 40 m et que leurs noms partagent une **clé de nom souple** : chaque moitié issue de la coupure par écriture, repliée par [`@geoalgeria/normalize`](../normalize) et comparée comme clé et non comme texte affiché, les mots qui ne disent que « pharmacie » étant écartés. C'est ainsi que « Pharmacie bouchekouf صيدلية بوشقوف » et le simple « بوشقوف » à six mètres sont lus comme un seul enregistrement. L'élément conservé reprend tout champ qui lui manque de celui qu'il remplace, donc une fusion ne perd ni téléphone, ni adresse, ni horaires, ni indicateur `dispensing` ; sa propre valeur prime partout où les deux en donnent une, et deux valeurs ne sont jamais collées en une seule. Une pharmacie militaire et une brigade de la Gendarmerie nationale cartographiée comme pharmacie sont par ailleurs exclues par leur identifiant OSM : aucun emplacement militaire ne figure dans le projet (décision du projet, 2026-10-29).

## Précision & couverture

> **Couverture partielle.** 3 808 pharmacies sont cartographiées dans OpenStreetMap face à un estimé de **~11 000 officines** à l'échelle nationale (ordre de grandeur, aucun registre officiel ouvert ; le portail de l'Ordre National des Pharmaciens est hors service). La couverture est inégale selon la wilaya et plus dense au nord, c'est un extrait communautaire, **pas un registre officiel**.
>
> Les coordonnées sont des points OSM (relevés) ou des centroïdes de bâtiment (`geo_method`). La commune est un rapprochement au centroïde le plus proche (au mieux) ; la wilaya est quasi exacte. Noms, téléphones et horaires ne figurent que là où un contributeur OSM les a renseignés.

## Source & licence

Données © **contributeurs d'OpenStreetMap**, sous licence **ODbL 1.0**. Toute redistribution doit créditer OpenStreetMap et rester sous ODbL. Le rattachement wilaya/commune utilise le jeu de données de base geoalgeria. Code du paquet sous licence MIT (voir [LICENSE](LICENSE)).

## Questions ?

Ouvrez une issue : https://github.com/yasserstudio/geoalgeria/issues
