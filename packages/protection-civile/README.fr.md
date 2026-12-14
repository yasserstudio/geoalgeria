[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/protection-civile

**Les unités de la Protection Civile d'Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/protection-civile)](https://www.npmjs.com/package/@geoalgeria/protection-civile)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/protection-civile)](https://www.npmjs.com/package/@geoalgeria/protection-civile)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Aperçu

**880 unités de la Protection Civile** réparties sur toutes les wilayas, directement issues du **jeu de données de la DGPC** (dgpc.dz), chaque unité avec un nom arabe, une adresse, téléphone et fax, un palier de statut (`statut`) et une coordonnée DGPC réelle. C'est une source **officielle primaire** : la DGPC est la source d'autorité « cette unité existe ici ».

## Installation

```bash
npm install @geoalgeria/protection-civile
```

## Démarrage rapide

```js
import {
  units,
  unitById,
  unitsByWilaya,
  unitsByStatut,
  metadata,
} from "@geoalgeria/protection-civile";

units().length; // 880
unitsByWilaya(16).length; // Alger
unitsByStatut("UNITE PRINCIPALE").length;
unitById("16-001")?.commune;
metadata().wilayas_covered; // 69
```

## Ce que vous pouvez construire

- Un localisateur ou une couche cartographique de protection civile / secours & incendie pour l'Algérie
- Une analyse de la couverture des secours par wilaya
- Une couche de base à joindre aux bulletins DGPC en temps réel

## Contenu

| Jeu de données | Nombre | Coordonnées | Notes |
| --- | --- | --- | --- |
| `protection-civile` | 880 | les 880 | DGPC (dgpc.dz), géocodé, rattachement wilaya post-réforme 2026 |

**Par palier de statut (`statut`) :** UNITE SECONDAIRE 444 · POSTE AVANCE 146 · UNITE DE SECTEUR 132 · UNITE PRINCIPALE 62 · SIEGE DE DIRECTION WILAYA 58 · POSTE DE SECOURS ROUTIER 20 · UNITE MARINE 15 · U.N D'INSTRUCTION ET D'INTERVENTION 1 · DIRECTION GENERALE 1 · CELLULE DE SECURITE 1

`tel` est renseigné sur **817** unités et `fax` sur **773** (null quand la DGPC ne publie aucun numéro composable), et toutes sauf **26** portent une `address` (ces 26 ne donnaient que le nom de leur propre commune, publié à null). Chaque unité a un `commune_ar`, avec `commune_ar_source` à `"derived"` (le nom arabe de la commune vient de la commune rapprochée, pas du texte de la DGPC) ; **867** communes rattachées par le nom publié par la DGPC (**782** exactement, **85** à une différence d'orthographe de deux éditions au plus) et **13** par le contour communal qui contient le point ; l'une d'elles, `23-017`, est ensuite replacée par une décision de révision.

**Casse.** Les adresses en caractères latins sont écrites en casse normale
(« Zone Industrielle, Oued Smar ») ; les numéros de route comme RN06 restent en majuscules,
et `statut` garde les libellés de la DGPC tels qu'elle les publie.

## Formats

- `data/protection-civile.json`, tableau complet (typé par `types/index.d.ts`)
- `data/csv/protection-civile.csv`, CSV à plat
- `data/geojson/protection-civile.geojson`, `FeatureCollection`
- `data/metadata.json`, comptes, sources, date de génération

## Comment les données sont construites

Téléchargé depuis le GeoJSON de la DGPC (`dgpc.dz/dgpc2/unite.geojson`). Les coordonnées partent du `x`/`y` décimal de chaque entité ; un registre de révision protégé remplace huit points grossiers par des coordonnées d'unité étayées par OpenStreetMap (six `exact`, deux centres de contour qui restent `approximate`), replace `23-017` dans sa bonne commune, marque `approximate` deux unités qui partagent un point avec une autre unité, et inscrit les liens de preuve publics sur les 11 lignes corrigées (`review_status: "corrected"`, `reviewed_at`, `reviewed_by`, `review_evidence`). `geo_method` vaut `dgpc_map` sur 872 unités, `osm_node_review` sur 5 et `osm_centroid_review` sur 3. Le `wilaya_code` est dérivé par point-dans-polygone contre les 69 limites de wilayas post-réforme 2026, puis **réconcilié avec le `cod_wilaya` propre à la DGPC** (pré-réforme, codes `"01".."58"`) : les unités désormais dans les 11 nouvelles wilayas 2026 portent leur nouveau code correct (géométrie `59..69`), mais lorsque la géométrie et le code DGPC divergent entre codes pré-réforme, une unité frontalière mal classée par un contour simplifié à `~150 m`, le code officiel de la DGPC l'emporte et la commune est re-rapprochée là. Le code DGPC est conservé tel quel dans `refs.dgpc_wilaya` comme reçu. La commune est au mieux : le nom arabe `commune_1` est rapproché du jeu de communes geoalgeria dans la wilaya résolue, exactement puis à deux éditions près lorsqu'une seule commune de la wilaya est aussi proche, puis la commune dont le contour OpenStreetMap contient le point, puis le centre communal le plus proche. Reconstruire avec `npm run fetch` (ou `--cache` depuis `sources/protection-civile/dgpc-units.json`), puis lancer `npm run review`.

> **Risque connu, clés de report.** Les ids publics stables sont reportés d'une reconstruction à l'autre via l'`objectid` de la DGPC (`refs.dgpc`), un identifiant de substitution de type ArcGIS que la DGPC pourrait renuméroter de son côté. La reconstruction journalise un décompte de reports ; une chute soudaine sous ~880 signifie que le substitut a été renuméroté, comparez les ids avant de committer plutôt que de les laisser se régénérer.

## Précision & couverture

> **C'est le réseau complet publié par la DGPC, 880 unités.** Huit points DGPC grossiers disposent désormais de coordonnées d'unité étayées ; 21 points coïncidents, issus d'un centroïde de polygone ou encore grossiers restent honnêtement `approximate`, et 859 sont `exact`. La commune est un rapprochement par nom (exact, puis à deux éditions près) puis par contour (au mieux) ; **la wilaya est dérivée de la géométrie puis recoupée avec le code propre à la DGPC**: les conflits entre codes pré-réforme (une unité frontalière mal classée par un contour simplifié) se résolvent au code officiel de la DGPC.
>
> Le `cod_wilaya` d'origine de la DGPC est pré-réforme 2026 et n'est conservé que dans `refs.dgpc_wilaya`. Utilisez `wilaya_code` (le code post-réforme dérivé de la géométrie) pour tout rattachement wilaya.

**Noms en français et en anglais.** La DGPC ne publie que des noms arabes. 875 unités portent notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007). Cinq unités n'ont aucun des deux noms (`01-008`, `16-043`, `16-049`, `16-051`, `50-002`). Le CSV a les quatre colonnes `name_fr`, `name_fr_source`, `name_en`, `name_en_source` : lisez les colonnes du CSV par leur nom, pas par leur position.

## Source & licence

Enregistrements DGPC © **Direction Générale de la Protection Civile (DGPC)** : contenu officiel public, redistribué ici pour référence, sans licence ouverte déclarée. Preuves de coordonnées révisées © **contributeurs OpenStreetMap**, ODbL 1.0. Le rattachement wilaya/commune utilise le jeu de données de base geoalgeria. Code du paquet sous licence MIT (voir [LICENSE](LICENSE)).

## Questions ?

Ouvrez une issue : https://github.com/yasserstudio/geoalgeria/issues
