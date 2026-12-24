[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/ecoles

**Les écoles d'Algérie, sous forme de données prêtes à installer.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ecoles)](https://www.npmjs.com/package/@geoalgeria/ecoles)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/ecoles)](https://www.npmjs.com/package/@geoalgeria/ecoles)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

**11 847 écoles géolocalisées** dans les **69 wilayas** d'Algérie, chacune avec
ses coordonnées, classée par **cycle** (primaire · moyen/CEM · secondaire/lycée ·
préscolaire), la plupart avec un nom en arabe et/ou en français, et un
rattachement commune/wilaya. Extraites d'**OpenStreetMap** et présentées
honnêtement face aux 29 702 établissements d'enseignement que le Ministère de
l'Éducation Nationale publie lui-même pour l'année scolaire 2024-2025. Livré en
JSON, CSV, GeoJSON et TypeScript. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/ecoles
```

```js
import ecoles from "@geoalgeria/ecoles";

const all = ecoles.ecoles();   // 11 847 écoles géolocalisées

// Lycées d'une wilaya (jointure sur wilaya_code de GeoAlgeria)
const lyceesSetif = all.filter((e) => e.wilaya_code === "19" && e.cycle === "secondaire");

// Uniquement les écoles nommées, avec un libellé français
const named = all.filter((e) => e.name_fr);
```

## Ce que vous pouvez construire

- **Cartes & annuaires d'écoles**, coordonnées sur les 11 847 enregistrements,
  prêtes pour une carte ou un tri par école la plus proche.
- **Répartitions par cycle**: filtrez primaire / moyen / secondaire /
  préscolaire, ou classez la densité scolaire par commune/wilaya.
- **Annuaires en trois langues**: des milliers de noms en arabe et en français côte à côte, 561 avec un nom anglais, et des libellés de cycle et de type en français, arabe et anglais.

## Contenu

| Jeu de données | Nombre | Coordonnées | Notes |
| --- | --- | --- | --- |
| Écoles | **11 847** | ✅ toutes | 8 256 nommées, 69 wilayas |

**Par cycle**

| Cycle | Nombre | Signification |
| --- | --- | --- |
| `primaire` | 3 782 | école primaire (CITE 1) |
| `moyen` | 2 370 | collège d'enseignement moyen / CEM (CITE 2) |
| `secondaire` | 1 502 | lycée (CITE 3) |
| `prescolaire` | 266 | préscolaire / maternelle / روضة (CITE 0) |
| `autre` | 3 927 | école de cycle indéterminé (non nommée, ou nom sans mot de cycle) |

> **Il s'agit d'un extrait OpenStreetMap, pas d'un registre officiel.** La
> couverture est partielle et inégale selon les wilayas, 11 847 écoles
> cartographiées face aux 29 702 établissements d'enseignement que le Ministère
> de l'Éducation Nationale publie sur
> [education.gov.dz](https://www.education.gov.dz) pour l'année scolaire
> 2024-2025, soit environ 40 %. Ce dénominateur est l'agrégat officiel du
> ministère, pas une estimation de notre part. Les nombres évoluent au fil des
> contributions à OpenStreetMap.

**Le cycle est déduit.** Il provient d'`isced:level` et du nom français/arabe :
un CEM se nomme toujours متوسطة/collège, un lycée ثانوية/lycée, une maternelle
روضة/préscolaire. Une simple « école »/« مدرسة » sans mot de cycle est classée
`primaire` par convention algérienne ; le reste est `autre`. 93 % des écoles
*nommées* obtiennent un cycle précis.

**Par type (`kind`)**: le `kind` est le type d'établissement, *orthogonal* au
cycle, pour filtrer (ou isoler) les lieux particuliers qu'OSM classe sous
`amenity=school` :

| Type | Nombre | Signification | Cycle |
| --- | --- | --- | --- |
| `regular` | 11 669 | école / CEM / lycée / maternelle ordinaire | son cycle réel |
| `formation` | 88 | centre de formation professionnelle | `autre` |
| `coranique` | 36 | école coranique | `autre` |
| `langues` | 20 | école / institut de langues | `autre` |
| `special` | 30 | école spécialisée (sourds, aveugles…) | garde son cycle |
| `conduite` | 4 | auto-école | `autre` |

Les quatre types hors K-12 (`formation`/`coranique`/`langues`/`conduite`) portent
le cycle `autre`, ce ne sont pas des écoles primaires même si leur nom contient
« école » ; le `kind` les rend repérables au lieu de les noyer dans `autre`.

**Aussi sur chaque enregistrement :** `isced_levels` (les niveaux `isced:level`
d'OSM, normalisés en liste triée comme `"1;2"`, sur 2 048 enregistrements),
`address` (depuis les tags OSM `addr:*`, sur 1 629, et une adresse de rue sur 556 autres) et `sector`
(`public`/`private` là où la carte le signale).

## Formats

Le paquet npm fournit le **JSON** (importable directement) :

```js
import ecoles from "@geoalgeria/ecoles/data/ecoles.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/ecoles/data/ecoles.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés**, les
définitions TypeScript sont incluses dans le paquet :

```ts
import ecoles, { type Ecole } from "@geoalgeria/ecoles";
const all: Ecole[] = ecoles.ecoles();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  ecoles.json              # 11 847 écoles (tableau)
  metadata.json            # sources, décomptes, couverture, updated
  csv/ecoles.csv           # dépôt + bundle Release (pas dans le tarball npm)
  geojson/ecoles.geojson   # entités Point
```

## Forme d'un enregistrement

```json
{
  "id": "16-00275",
  "name": "Lycée Semrouni 1",
  "name_fr": "Lycée Semrouni 1",
  "name_ar": null,
  "wilaya_code": "16",
  "commune_code": "1651",
  "commune": "Ouled Fayet",
  "commune_ar": "اولاد فايت",
  "commune_ar_source": "derived",
  "lat": 36.729359,
  "lng": 2.939451,
  "geo_precision": "exact",
  "geo_method": "osm_centroid",
  "source": "osm",
  "refs": {
    "osm": "way/1041517830"
  },
  "cycle": "secondaire",
  "cycle_label_fr": "Lycée",
  "cycle_label_ar": "ثانوية",
  "cycle_label_ar_source": "translation",
  "cycle_label_en": "Secondary school",
  "cycle_label_en_source": "translation",
  "kind": "regular",
  "kind_label_fr": "École ordinaire",
  "kind_label_ar": "مدرسة عادية",
  "kind_label_ar_source": "translation",
  "kind_label_en": "Regular school",
  "kind_label_en_source": "translation",
  "isced_levels": null,
  "sector": null,
  "address": null
}
```

`id` est une clé stable `{wilaya_code}-{seq}` synthétisée par GeoAlgeria, unique
dans ce jeu de données ; l'élément OSM correspondant est conservé dans
`refs.osm`. `name` est `null` pour les points non nommés. `cycle` est le niveau
et `kind` le type d'établissement (voir ci-dessus), chacun avec des libellés
en français, arabe et anglais. `isced_levels` et `address` proviennent directement d'OSM (`null` si
les tags sont absents, sauf adresse de rue). Une `address` qui ne nomme que la commune de l'école vaut aussi `null` (991 enregistrements), car une commune seule ne situe pas une école. `sector` vaut `"public"`/`"private"` uniquement en
présence d'un signal explicite, sinon `null`. `geo_precision` vaut `"exact"`
pour un point OSM relevé ou le centre du contour de l'école elle-même (ADR 0008),
et `"approximate"` pour les rares centres hors de leur contour ou arrondis ;
`geo_method` précise lequel (`osm_node`/`osm_centroid`).
`wilaya_code` se joint au `wilaya_code` de GeoAlgeria.

> **Le rattachement commune/wilaya est déduit, pas issu de la source.**
> OpenStreetMap ne porte pas les codes administratifs algériens. GeoAlgeria
> attache `wilaya_code`, `commune_code` et `commune` en localisant d'abord le
> polygone de wilaya contenant le point, puis le centroïde de commune le plus
> proche **dans cette wilaya**, depuis le jeu de communes
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria). La wilaya est issue
> de l'inclusion polygonale ; la commune reste une proximité de centroïde au
> sein de cette limite.

**Casse.** Les noms et adresses des écoles en caractères latins sont écrits en
casse normale (« CEM Hakkoumi Kaddour ») ; les sigles comme CEM, CFPA ou INSFP
restent en majuscules. Un ordinal français s'écrit collé à son nombre (« 1er », « 1re », « 4e »).

**Adresses de rue.** Un enregistrement sans adresse dont le point exact se trouve à 25 m au plus d'une rue nommée d'OpenStreetMap (de la desserte à la route principale, jamais une voie express ni une autoroute) porte cette rue et sa commune dans `address`, par exemple « Rue Didouche Mourad, Alger Centre », avec `address_source: "derived_osm_road"`. C'est notre déduction à partir de la carte, pas une adresse donnée par l'exploitant ou un contributeur, et 556 enregistrements en portent une. Toute autre `address` n'a pas d'`address_source`. La table correspondante est `quality/road-addresses/` dans le dépôt.

**Corrections revues.** Un enregistrement peut recevoir une correction revue du registre de corrections du projet (`quality/overrides/ecoles.json` dans le monorepo), par exemple un nom ajouté dans OpenStreetMap après notre extraction ou, faute de nom dans OpenStreetMap, le nom du lieu correspondant dans Overture Maps (version 2026-11-18.0, CDLA-Permissive-2.0 ; 28 enregistrements en décembre 2026). Un enregistrement corrigé porte aussi `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence` (les liens publics sur lesquels repose la correction), et le CSV contient ces quatre colonnes.

## Besoin aussi des divisions administratives ?

Pour les wilayas, daïras et communes, utilisez le paquet principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: c'est ainsi que
vous transformez le `commune_code` d'une école en polygone ou centroïde. Utilisez
`@geoalgeria/ecoles` lorsque vous ne voulez *que* les écoles.

**Noms en français et en anglais.** 561 enregistrements nommés en arabe seulement portent notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007). Un nom sans marque est celui de la source.

**Libellés en trois langues.** Chaque enregistrement porte `cycle_label_fr/ar/en` et `kind_label_fr/ar/en`. Les libellés arabes et anglais sont notre traduction, marquée `"translation"` dans `cycle_label_ar_source`, `cycle_label_en_source`, `kind_label_ar_source` et `kind_label_en_source`. Chaque enregistrement porte aussi `commune_ar`, le nom arabe de la commune, avec `commune_ar_source: "derived"`. Dans le CSV, lisez les colonnes par leur nom, pas par leur position.

**Identifiants retirés.** `data/retired-ids.json` réserve 18 identifiants qu'aucun enregistrement ne peut reprendre. Ils comprennent `16-00206` et `30-00088`, deux lieux de police retirés du paquet (le projet ne publie aucun lieu militaire ou de police).

## Source & méthode

Lancez `npm run fetch` pour régénérer toutes les sorties. Le script :

1. interroge **OpenStreetMap** (Overpass) pour `amenity=school` et
   `amenity=kindergarten` en Algérie ;
2. **classe le cycle** à partir d'`isced:level` et du nom français/arabe ;
3. déduplique la même école cartographiée à la fois comme nœud et comme bâtiment ;
4. localise le polygone de wilaya contenant le point, puis attache le centroïde
   de commune le plus proche dans cette wilaya.

L'extraction brute est conservée sous
[`sources/ecoles/`](https://github.com/yasserstudio/geoalgeria/tree/main/sources/ecoles).

## Licence & attribution

Le **code** du paquet est sous [MIT](LICENSE). Les **données** proviennent
d'**OpenStreetMap**, **© les contributeurs d'OpenStreetMap**, sous licence
**[ODbL 1.0](https://www.openstreetmap.org/copyright)**. Si vous utilisez ou
redistribuez ce jeu de données, vous devez **attribuer les contributeurs
d'OpenStreetMap** et conserver les bases dérivées sous une licence compatible.

Vérifiez auprès des sources officielles pour toute information faisant autorité.
Ce jeu de données est fourni à titre de référence et pour alimenter
[GeoAlgeria](https://geoalgeria.com).

[Docs API & champs →](https://geoalgeria.com/data/docs/ecoles) · [Voir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
