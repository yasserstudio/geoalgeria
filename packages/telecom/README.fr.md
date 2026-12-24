[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/telecom

**La couverture des réseaux mobiles en Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/telecom)](https://www.npmjs.com/package/@geoalgeria/telecom)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/telecom)](https://www.npmjs.com/package/@geoalgeria/telecom)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

**4 092 enregistrements de couverture 5G** à travers l'Algérie, publiés à partir des
cartes de couverture des opérateurs, **Djezzy (999)**, **Mobilis (2 917)** et
**Ooredoo (176)**, avec 4 068 coordonnées publiables et leur rattachement
wilaya/commune. Distribué en JSON, CSV, GeoJSON et TypeScript. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/telecom
```

```js
import telecom from "@geoalgeria/telecom";

const sites = telecom.coverage();                       // les 4 092 points
const djezzy = telecom.coverageByOperator("djezzy");    // 999
const mobilis = telecom.coverageByOperator("mobilis");  // 2 917
const ooredoo = telecom.coverageByOperator("ooredoo");  // 176

// Couverture 5G dans une wilaya (jointure sur wilaya_code de GeoAlgeria)
const inAlger = sites.filter((s) => s.wilaya_code === "16");
```

Les chargeurs et les structures d'enregistrements sont entièrement **typés** :

```ts
import telecom, { type CoverageSite } from "@geoalgeria/telecom";
const sites: CoverageSite[] = telecom.coverage("5G");
```

## Ce que vous pouvez construire

- **Vérificateurs de couverture 5G** : « y a-t-il de la 5G près de chez moi / dans ma wilaya ? »
- **Comparaison entre opérateurs** : empreinte Djezzy / Mobilis / Ooredoo par wilaya/commune.
- **Cartes** : couches de points GeoJSON prêtes à l'emploi pour le déploiement 5G.

## Contenu

| Opérateur | Points | Granularité | Carte source |
| --- | --- | --- | --- |
| Djezzy | **999** | site cellulaire | djezzy5g.dz |
| Mobilis | **2 917** | site cellulaire | mobilis.dz/map/5g |
| Ooredoo | **176** | commune couverte | ooredoo.dz |

Couvrant **67 wilayas actuelles**. Les cartes des opérateurs utilisent encore le
découpage à 58 wilayas ; 40 points Mobilis sont réaffectés de façon sûre à neuf
nouvelles wilayas, et huit portent une correction de wilaya revue avec la preuve
qui l'a tranchée.

> **Ce qu'est un point :** chaque enregistrement est un point publié sur la
> carte de couverture 5G de l'opérateur. Djezzy et Mobilis publient des
> emplacements de **sites cellulaires** ; Ooredoo publie des points au **niveau
> communal** dans les communes couvertes (quelques communes en comportent
> plusieurs). Les cercles affichés sur ces cartes ont un rayon fixe d'affichage,
> **pas une mesure de couverture RF**. Considérez-les comme des points de
> *présence* 5G, et non comme des polygones de couverture.

Dix-huit enregistrements Djezzy et six enregistrements Mobilis restent sans
coordonnées : la wilaya et la commune publiées par l'opérateur contredisent le
point affiché. Les justificatifs
de revue sont conservés, tandis que ces faux points sont retirés des champs
cartographiques et du GeoJSON jusqu'à vérification de coordonnées de remplacement. Au total,
33 enregistrements portent `review_status: "corrected"`, avec `reviewed_at`, `reviewed_by` et
`review_evidence` : ces 24 points retirés, les huit corrections de wilaya, et un nom Djezzy,
`djezzy-286cf94803`, rétabli en « Cité Houaoura » après la perte d'un octet en amont. Les
corrections sont listées dans `quality/overrides/telecom.json` du dépôt.

## Organisation (évolutive)

Les fichiers sont nommés par **technologie et opérateur**, de sorte que l'ajout
d'une nouvelle génération est purement additif, rien n'est renommé :

```
data/
  5g-djezzy.json  5g-mobilis.json  5g-ooredoo.json
  csv/5g-djezzy.csv  ...             # miroir CSV par fichier
  geojson/5g-djezzy.geojson  ...     # entités Point par fichier
  metadata.json                      # métadonnées v2 canoniques (schema_version, sources[], entities[], by_operator)
```

Le paquet npm contient le **JSON, le CSV et le GeoJSON**. Les mêmes fichiers sont dans
l'archive zip de la dernière [release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet.
`coverage()` concatène les fichiers par opérateur (les ids sont préfixés par
l'opérateur, l'union est donc sans collision).

## Structure d'un enregistrement

Les enregistrements suivent le contrat canonique GeoAlgeria v2 (`geo_precision`,
`geo_method`, `source` comme clé vers `metadata.sources[]`), plus les champs
propres à la couverture :

```json
{
  "id": "djezzy-ba5a8250cb",
  "name": "Ain benian ville",
  "wilaya_code": "16",
  "commune_code": null,
  "commune": null,
  "commune_ar": null,
  "lat": 36.7898,
  "lng": 2.91341,
  "geo_precision": "exact",
  "geo_method": "operator_map",
  "source": "djezzy",
  "operator": "djezzy",
  "technology": "5G",
  "address": "Ain Benian"
}
```

`id` est une clé déterministe `{operator}-{coordinate-hash}`, stable d'une
extraction à l'autre. `wilaya_code` permet la jointure avec le `wilaya_code`
actuel de GeoAlgeria. Pour 40 enregistrements Mobilis, `source_wilaya_code`
conserve la wilaya mère publiée et `commune_code` identifie la commune canonique
qui confirme la correction. `commune_ar` est le **nom arabe officiel du registre
national des communes** dès qu'un enregistrement se rattache à une commune
canonique, 3 013 sur 4 092 ; là où rien ne se rattache, l'étiquette arabe de
l'opérateur est publiée telle quelle. Les opérateurs traitent cette colonne comme
du texte libre et la réécrivent d'une extraction à l'autre, leur orthographe
n'est donc pas celle qui est publiée. `commune_ar_source` vaut `"derived"` pour un
nom du registre et est absent quand l'enregistrement n'a pas de commune canonique. Les champs qu'un opérateur donné ne fournit
pas sont `null` (Djezzy ne publie aucune commune ; Mobilis et Ooredoo publient un
nom de commune mais pas d'adresse). Pour Ooredoo, `name` est la commune couverte et les
points sont `approximate` (`operator_commune_point`) : un point par commune
couverte, pas un site cellulaire.
`name_ar` et `name_ar_source` (toujours `"derived"`, tirés de nos communes) donnent le nom arabe
d'un site dont le nom n'est qu'une commune de sa wilaya, avec au plus un numéro à la fin
(« Dar El Beida_1 » donne « الدار البيضاء 1 ») : 2 679 points Mobilis, 154 Ooredoo et 59 Djezzy,
soit 2 892 au total. Les autres enregistrements n'ont pas ces deux champs. `address` vaut `null`
quand elle ne nommait qu'un lieu où l'enregistrement se trouve déjà (268 enregistrements Djezzy,
par exemple « Oran » ou « Setif »). Neuf noms Djezzy que l'opérateur publie doublement encodés
(« CitÃ© Mimouni ») sont décodés en vrais caractères (« Cité Mimouni »), et le validateur refuse
toute chaîne publiée qui contient encore du texte corrompu. Les fichiers CSV portent les colonnes
`name_ar`, `name_ar_source`, `commune_ar_source` et les colonnes de revue : lisez les colonnes du
CSV par leur nom, pas par leur position.

**Casse.** Les noms et adresses de sites en caractères latins sont écrits en
casse normale (« Ain Benian ») ; les sigles comme AADL ou ZI restent en
majuscules, et les noms de commune restent tels que chaque opérateur les écrit.

## Besoin des divisions administratives ?

Pour les wilayas, dairas et communes, utilisez le paquet principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : c'est lui qui
vous permet de convertir un `wilaya_code` en polygone ou en nom.

## Source et régénération

Les données proviennent de la carte de couverture 5G publique de chaque
opérateur. Exécutez `npm run fetch` pour régénérer toutes les sorties : le
script décode le blob encodé de marqueurs de Djezzy, lit le point d'accès JSON
de Mobilis et lit le point d'accès des communes couvertes d'Ooredoo via une
session navigateur réelle (le site d'Ooredoo s'authentifie lui-même ; cette
étape nécessite le CLI
[`agent-browser`](https://www.npmjs.com/package/agent-browser) dans le `PATH`).
Tout est normalisé en un schéma unique avec `wilaya_code` résolu vers les codes
GeoAlgeria. Les opérateurs utilisent le schéma à 58 wilayas ; un point Mobilis
n'est affecté à une nouvelle wilaya que si une correspondance française ou arabe exacte, actuelle ou issue du registre ONS 2021
et le polygone concordent. Les écritures sont
tout-ou-rien : un opérateur en échec n'écrase jamais des données valides
commitées avec un jeu partiel. Deux sites Djezzy sont retirés et réservés dans
[`data/retired-ids.json`](data/retired-ids.json) : `djezzy-e5a11f8ee5` (un hôpital militaire) et
`djezzy-978cf32ab9` (un commandement de gendarmerie, El Khroub). Le projet ne publie aucun lieu
militaire ni de police : le script les écarte à chaque extraction. Un site dont le libellé ne nomme
qu'un quartier (« Cite Police Sahraoui_1 ») reste.

## Licence et attribution

Le code est sous [MIT](LICENSE). Les données sous-jacentes sont la propriété des
opérateurs respectifs (**Djezzy**, **Mobilis**, **Ooredoo**), redistribuées à
titre de référence et pour alimenter
[GeoAlgeria](https://geoalgeria.com). Le déploiement 5G est en cours, chaque
reconstruction reflète ce que les cartes des opérateurs montrent à ce moment ;
vérifiez auprès des opérateurs pour des informations officielles et en temps
réel.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/telecom) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
