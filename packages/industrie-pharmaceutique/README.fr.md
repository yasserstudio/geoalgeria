[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/industrie-pharmaceutique

**Les fabricants pharmaceutiques agréés d'Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/industrie-pharmaceutique)](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Aperçu

171 **fabricants** pharmaceutiques agréés issus du registre de fabrication du **Ministère de l'Industrie Pharmaceutique (MIP)** (`agrément de fabrication`, mis à jour le 28/06/2026) : fabricants de médicaments (PP), de dispositifs médicaux (DM) et producteurs mixtes, typés par nature avec le libellé en français, en arabe et en anglais, avec rattachement wilaya/commune et coordonnées.

## Installation

```bash
npm install @geoalgeria/industrie-pharmaceutique
```

## Démarrage rapide

```js
import {
  manufacturers,
  manufacturersByNature,
  manufacturersByWilaya,
  metadata,
} from "@geoalgeria/industrie-pharmaceutique";

manufacturers().length; // 171
manufacturersByNature("pp").length; // 120 (médicaments)
manufacturersByWilaya(16).map((r) => r.name); // Alger
metadata().wilayas_covered; // 25
```

## Contenu

| Nature | Nombre | Signification |
| --- | --- | --- |
| `pp` | 120 | Produits Pharmaceutiques : fabricants de médicaments |
| `dm` | 48 | Dispositifs Médicaux : fabricants de dispositifs |
| `mixte` | 3 | Les deux (PP + DM) |

**Méthode de géocodage** (`geo_method`) : `commune_centroid` (125) · `wilaya_centroid` (45) · `osm_point` (1).
Le registre n'a pas de coordonnées réelles : 170 enregistrements sont placés sur un centroïde
(`geo_precision: "approximate"`) ; une correction vérifiée place un fabricant sur son propre objet OpenStreetMap (`"exact"`).

**Casse.** Les noms de fabricants en caractères latins sont écrits en casse
normale (« EPE SPA Groupe Industriel Saidal Dar El Beida ») ; les formes
juridiques et sigles comme SPA, SARL, EURL ou EPE restent en majuscules. `operateur` garde l'orthographe du registre, telle que publiée.

**Libellés et communes.** `nature_label_fr`, `nature_label_ar` et `nature_label_en`
donnent la nature en trois langues. Les libellés arabes et anglais sont notre
traduction relue, marquée `"translation"` dans `nature_label_ar_source` et
`nature_label_en_source` (ADR 0007). 126 enregistrements portent `commune_code`,
`commune` et `commune_ar` (le nom arabe, `commune_ar_source: "derived"`). Les 45
autres sont placés sur le centroïde de leur wilaya : `commune_code` et `commune`
valent `null` et `commune_ar` est absent.

**Correction vérifiée.** Un enregistrement, `16-pp-36` (Linde Gas Algerie Reghaia),
porte quatre champs facultatifs que les autres n'ont pas : `review_status`
(`"corrected"`), `reviewed_at`, `reviewed_by` et `review_evidence` (une liste d'URL
OpenStreetMap). Le CSV a les mêmes quatre colonnes, vides ailleurs.

## Formats

- `data/industrie-pharmaceutique.json` : tableau complet (typé par `types/index.d.ts`)
- `data/csv/industrie-pharmaceutique.csv` : CSV à plat
- `data/geojson/industrie-pharmaceutique.geojson` : `FeatureCollection` (tous les enregistrements)
- `data/metadata.json` : comptes, sources, date de génération

## Sur la précision

> Les noms d'opérateurs et la nature PP/DM sont **officiels** (registre MIP). Le registre ne comporte **aucune coordonnée** : chaque enregistrement est placé au centroïde de sa commune résolue, ou, lorsque seule la wilaya est connue, au centroïde de la wilaya (voir `geo_method` ; `geo_precision` vaut `"approximate"`),
sauf un fabricant placé par une correction vérifiée sur son propre objet OpenStreetMap (`osm_point`, `"exact"`). Ce sont des emplacements approximatifs de la *wilaya/commune*, non des points d'usine relevés.
>
> **Couverture :** 171 des ~186 établissements de fabrication agréés sont géocodés ici. Les autres sont des sous-traitants (sans site propre) ou de très petits fabricants de dispositifs sans adresse localisable, omis plutôt que placés arbitrairement. Les importateurs, grossistes, établissements d'exploitation et de promotion sont des registres MIP distincts, non inclus.

## Source & licence

Données du registre de fabrication du **Ministère de l'Industrie Pharmaceutique (MIP)** : un registre public factuel, tel que le ministère le publie. GeoAlgeria ne revendique aucun droit sur ces faits. Réutilisez-les en citant le MIP comme source et [GeoAlgeria](https://geoalgeria.com) pour la compilation. Le MIP n'indique aucune licence ouverte, donc aucune n'est accordée ici. Rattachement wilaya/commune via le jeu de données de base geoalgeria. Code du paquet sous licence MIT (voir [LICENSE](LICENSE)).

## Questions ?

Ouvrez une issue : https://github.com/yasserstudio/geoalgeria/issues
