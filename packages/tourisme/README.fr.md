[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/tourisme

**L'infrastructure touristique de l'Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/tourisme)](https://www.npmjs.com/package/@geoalgeria/tourisme)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/tourisme)](https://www.npmjs.com/package/@geoalgeria/tourisme)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

4 258 sites touristiques géocodés à travers les 69 wilayas d'Algérie, **hôtels**, attractions,
sites historiques, sources thermales et espaces protégés, chacun avec coordonnées, rattachement
à la wilaya et attribution de la source. Sources : **ASAL Geoportail** (sources thermales),
**OpenStreetMap** (hôtels, attractions, sites historiques, parcs) et **Wikidata** (sites
patrimoniaux, musées, parcs). Distribué en JSON, CSV et GeoJSON.
Fait partie de [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/tourisme
```

```js
import tourisme from "@geoalgeria/tourisme";

const everything = tourisme.all();               // 4 258
const hotels = tourisme.lodging();               // 1 571
const springs = tourisme.thermalSprings();        // 282
const inTipaza = tourisme.byWilaya(42);           // tous les sites touristiques de la wilaya 42
const ruins = tourisme.byLayer("historic");       // 1 178 sites historiques

// Chaque enregistrement a lat/lng, tri par distance, carte ou site le plus proche en quelques lignes.
```

## Ce que vous pouvez construire

- **Applications touristiques** : annuaire consultable d'hôtels, d'attractions et de sites historiques par wilaya.
- **Recherche du site le plus proche** : coordonnées sur chaque enregistrement, prêtes pour le tri par distance.
- **Cartes** : couches de points GeoJSON prêtes à l'emploi pour tout le réseau touristique.
- **Guides thermaux** : température, débit, altitude et composition minérale pour 282 sources.
- **Patrimoine et culture** : sites historiques, monuments et sites archéologiques liés à Wikipedia/Wikidata.

## Contenu

| Couche | Fonction | Nombre | Notes |
| --- | --- | --- | --- |
| Hébergement | `lodging()` | **1 571** | hôtels, auberges, maisons d'hôtes, chalets, refuges |
| Attractions | `attractions()` | **1 200** | musées, points de vue, grottes, cascades, zoos |
| Historique | `historic()` | **1 178** | sites archéologiques, ruines, monuments, forts, châteaux |
| Sources thermales | `thermalSprings()` | **282** | température, débit, altitude, minéralité |
| Parcs | `parks()` | **27** | parcs nationaux, réserves naturelles, espaces protégés |
| **Total** | `all()` | **4 258** | |

Couvrant **69 wilayas**. `wilaya_code` est lié au modèle 69 wilayas de
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

**Les sites militaires sont hors périmètre.** 22 installations militaires et de
gendarmerie en service ont été retirées le 2026-10-29 : 15 sur la couche hébergement
(hôtels militaires, un centre de repos de l'armée, le cercle national de l'armée, des
logements militaires), quatre sur la couche historique (une cité militaire, un
commandement naval, une brigade de gendarmerie, une base de l'armée nommée) et trois
unités de gendarmerie que la couche attractions avait reprises. Les lieux de police ont
suivi le 2026-12-12 : sept hôtels, auberges et centres de repos de la police et une cité de
logements de la police sur la couche hébergement, et une brigade de police judiciaire que
la couche attractions avait reprise. Une installation de la 3e Région militaire en service,
balisée comme parc à thème sur la couche attractions, a suivi le même jour, avec le fort de Mers el-Kébir,
situé dans la base navale en service. Leurs identifiants sont réservés définitivement dans [`data/retired-ids.json`](data/retired-ids.json), qui compte 90 identifiants réservés au total. Le
patrimoine militaire de l'époque coloniale reste publié : vieux forts, remparts, casernes,
anciens camps de l'armée française et pas de tir du CIEES (1952 à 1967) figurent au titre du patrimoine.

**Les points sans vrai nom sont retirés aussi.** 22 points OpenStreetMap, 20 à Alger et 2 à Boumerdès,
21 œuvres d'art et un appartement, ont été retirés le 2026-12-10 : leur seul nom était un
code d'inventaire (« 112PA123456,87,IN,INV ») ou un simple nombre (« 213406 »), et aucune
autre balise ne nommait le lieu. Leurs identifiants sont réservés dans le même fichier.
Huit autres ont suivi le 2026-12-12 : trois parcelles de palmiers à Ouargla numérotées
« 2-10 » à « 2-12 », un hôtel nommé « 2015 » et quatre cités étiquetées comme œuvres d'art
ou attractions (« 435 logts », « Cité 96 logts », « Cite 800 log chahmi »,
« logement lpp -chantier- »). Vingt-deux autres sont partis le même jour, nommés seulement
par une étiquette de bloc, de parcelle ou de relevé comme « A1 », « CS2 », « D1 », « HR001 »
ou « Îlot 616 ».

Un identifiant d'élément Wikidata n'est pas un nom non plus. La grotte de Dahredj à Guelma
(`attraction-847`) portait pour nom son identifiant brut, « Q138820394 » ; elle s'appelle
désormais « Dahredj », d'après la seule étiquette de l'élément. Le mémorial « 1954-1962 »
(`historic-667`) garde son nom, car les années de la guerre d'indépendance en sont le nom.

## Formats

Le package npm fournit le **JSON** (importable directement) :

```js
import lodging from "@geoalgeria/tourisme/data/lodging.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/tourisme/data/lodging.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés**, les définitions TypeScript sont incluses dans le package :

```ts
import tourisme, { type Lodging, type ThermalSpring } from "@geoalgeria/tourisme";
const hotels: Lodging[] = tourisme.lodging();
const springs: ThermalSpring[] = tourisme.thermalSprings();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  lodging.json            # 1 571 hébergements
  attractions.json        # 1 200 attractions
  historic.json           # 1 178 sites historiques
  thermal-springs.json    # 282 sources thermales
  parks.json              # 27 parcs
  metadata.json           # sources, comptages, couverture
  retired-ids.json        # identifiants qu'aucun enregistrement ne reprendra
  csv/                    # Exports CSV (dépôt + bundle Release, pas dans le tarball npm)
  geojson/                # Entités GeoJSON
```

## Structure d'un enregistrement

**Hébergement** (hôtels, auberges, maisons d'hôtes) :

```json
{
  "id": "lodging-1",
  "name": "عريان الراس",
  "name_ar": "عريان الراس تسابيت",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 28.4162728,
  "lng": -0.2620846,
  "geo_precision": "exact",
  "geo_method": "osm",
  "source": "osm",
  "refs": { "osm": "8107956617" },
  "type": "alpine_hut"
}
```

`type` est l'un des suivants : `hotel`, `hostel`, `guest_house`, `apartment`, `chalet`, `motel`,
`alpine_hut`. `name_fr` et `name_ar` ne sont présents que lorsque OpenStreetMap porte cette
langue. `source` est une clé courte résolue dans `metadata.sources[]`, et les identifiants
externes vivent dans `refs` (`refs.osm` est l'identifiant OSM sous forme de chaîne,
`refs.wikidata` un QID, `refs.wikipedia` un lien interlangue `"<langue>:<titre>"`). Les quatre
couches OSM ne portent aucun rattachement communal : `commune_code` et `commune` y sont nuls,
sauf sur les quatre sites qu'une correction revue a replacés dans la wilaya qu'une réforme a
donnée à leur commune (quality/overrides/tourisme.json), qui portent le `commune_code` dont
la correction est tirée.

Cinq enregistrements portent un nom arabe de commune, `commune_ar`, avec
`commune_ar_source: "derived"` (tiré de nos communes, voir l'ADR 0007) : deux hébergements, deux
attractions et une source thermale. Un hébergement ou une attraction peut avoir un `commune_ar`
alors que sa `commune` est nulle. Les autres enregistrements n'ont pas ces deux champs.

Les champs de contact et de classification optionnels sont présents lorsque la source les
publie, et absents sinon, jamais nuls. Sur l'hébergement : `address` (206 enregistrements),
`phone` (203, plusieurs numéros séparés par `;` comme OSM les balise), `website` (84), `stars`
(60) et `rooms` (24). Sur les attractions : `description` (23). Sur les sites historiques :
`heritage_status` (17, par exemple `"part of UNESCO World Heritage Site"`) et `heritage`
(12, le niveau de protection OSM). `address` est omise quand elle ne nommait qu'un lieu-dit
(un hébergement, « Centre ville »).

La plupart des enregistrements de ces quatre couches proviennent d'OpenStreetMap, mais 110
proviennent de Wikidata (32 attractions, 75 sites historiques, 3 parcs). Ceux-là portent une
`source` à `"wikidata"` et un QID `refs.wikidata` sans `refs.osm`. Leur `geo_method` vaut aussi
`"wikidata"`, sauf sur `attraction-842`, dont une revue a déplacé le point sur un nœud
OpenStreetMap. Ils sont en CC0 et non en ODbL : filtrez donc sur `source` si la distinction
compte pour votre attribution. Au total, 236 enregistrements portent un QID Wikidata et 100 un
lien Wikipedia.

**Corrections revues.** Neuf enregistrements portent `review_status: "corrected"`, avec
`reviewed_at`, `reviewed_by` et `review_evidence` (une liste d'URL). Cinq ont été replacés dans
la wilaya qu'une réforme a donnée à leur commune : deux hébergements, deux attractions et une
source thermale. Trois ont vu leur point remplacé par un nœud OpenStreetMap et indiquent
désormais `geo_method: "osm"` : `attraction-842` (une grotte qui garde `source: "wikidata"`) et
deux sources thermales, `thermal-spring-61` et `thermal-spring-64`, qui gardent
`source: "asal"`. Un, `attraction-847`, a été nommé d'après son élément Wikidata. Les décisions
sont dans `quality/overrides/tourisme.json` du dépôt, qui consigne aussi deux candidats à la
revue clos sans modification. Les fichiers CSV portent `commune_ar`, `commune_ar_source` et les
colonnes de revue : lisez les colonnes du CSV par leur nom, pas par leur position.

**Source thermale** (source ASAL Geoportail, avec propriétés physiques) :

```json
{
  "id": "thermal-spring-1",
  "name": "Forage Dar Ouad",
  "wilaya_code": "43",
  "commune_code": null,
  "commune": "BENI H'MIDENE",
  "lat": 36.4625,
  "lng": 6.4827778,
  "geo_precision": "exact",
  "geo_method": "asal",
  "source": "asal",
  "type": "forage",
  "temperature_c": 32,
  "debit_l_s": 15,
  "altitude_m": 423,
  "minerality": "BICARBONATEE CALCIQUE"
}
```

`type` est l'un des suivants : `hammam`, `ain`, `source`, `forage`. Les propriétés physiques
(`temperature_c`, `debit_l_s`, `altitude_m`, `minerality`) proviennent directement du jeu de
données ASAL ; `minerality` est la seule optionnelle. C'est la seule couche qui nomme une
commune, via `commune`, un nom et non un `commune_code` ONS, qui reste nul sauf sur la
source qu'une correction revue a replacée dans sa wilaya actuelle.

`wilaya_code` est complété à deux chiffres avec un zéro dans toutes les couches et rejoint les
wilayas de GeoAlgeria.

**Casse.** Les noms et adresses des lieux en caractères latins sont écrits en
casse normale (« Hôtel Nakhil ») ; les sigles comme APC, CPIE ou SNVI restent en
majuscules.

## Besoin aussi des divisions administratives ?

Si vous avez également besoin des wilayas, daïras et communes pour des jointures, utilisez
le package principal **[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : il fournit
le jeu de données complet des 69 wilayas auquel `wilaya_code` fait référence ici. Utilisez
`@geoalgeria/tourisme` quand vous avez *uniquement* besoin des données touristiques.

## Seuil de qualité

La suite de tests du dépôt protège cet instantané contre les régressions
silencieuses : la couverture bilingue français + arabe doit rester au moins à
28,76 %, chaque enregistrement géocodé doit conserver `geo_precision` et
`geo_method`, les champs de contact et de détail d'hébergement déjà sourcés ne
peuvent pas diminuer, et les références OpenStreetMap présentes dans plusieurs
catégories restent explicitement bornées. Ce sont des seuils de régression, pas
des affirmations d'exhaustivité ; une actualisation vérifiée peut les relever.

## Source

Les données proviennent de trois sources :

- **ASAL Geoportail** : sources thermales (température, débit, altitude, composition minérale).
  Données gouvernementales publiques.
- **OpenStreetMap** : hôtels, attractions, sites historiques et parcs. Sous licence
  [ODbL](https://opendatacommons.org/licenses/odbl/).
- **Wikidata** : sites patrimoniaux, musées et métadonnées des parcs. Sous licence
  [CC0](https://creativecommons.org/publicdomain/zero/1.0/).

## Licence et attribution

Le code est sous licence [MIT](LICENSE). Les données sont sous licence
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) dans leur ensemble, car la base est
dérivée d'OpenStreetMap. Ses parties :

- Couches issues d'OSM (attractions, sites historiques, hébergements et parcs) : © contributeurs OpenStreetMap, [ODbL](https://opendatacommons.org/licenses/odbl/).
- Enregistrements issus de Wikidata : [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- Sources thermales : un listing public factuel, tel que l'ASAL le publie. L'ASAL n'indique
  aucune licence ouverte : l'ODbL couvre donc cette compilation, pas les enregistrements de
  l'ASAL. Citez l'ASAL comme source.

Vérifiez auprès des sources originales pour des informations officielles et en temps réel.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/tourisme) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
