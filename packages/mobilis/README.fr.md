[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/mobilis

**Le réseau commercial de Mobilis en Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/mobilis)](https://www.npmjs.com/package/@geoalgeria/mobilis)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/mobilis)](https://www.npmjs.com/package/@geoalgeria/mobilis)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

Les **164 agences commerciales** (*Agence Mobilis*) et les **12 180 points de
vente agréés** de **Mobilis** (ATM Mobilis), l'opérateur mobile public algérien.
Les agences disposent de noms et adresses bilingues FR/AR ainsi que de
coordonnées GPS ; les points de vente disposent du nom, de l'adresse et de la
commune. Livré en JSON, CSV et GeoJSON. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/mobilis
```

```js
import mobilis from "@geoalgeria/mobilis";

const agences = mobilis.agences();   // 164 agences Mobilis géocodées
const pdv = mobilis.pdv();           // 12 180 points de vente agréés
const all = mobilis.all();           // tout (agences en premier)

// Agences dans une wilaya (jointure sur wilaya_code de GeoAlgeria)
const inOran = agences.filter((a) => a.wilaya_code === "31");

// Points de vente dans une commune
const inBabEzzouar = pdv.filter((p) => p.commune === "BAB EZZOUAR");
```

## Ce que vous pouvez construire

- **Localisateurs d'agences** : coordonnées de chacune des 164 agences, prêtes
  pour un tri par distance ou un affichage sur carte.
- **Couverture par commune** : les points de vente sont associés à leur commune,
  ce qui permet de compter ou classer la présence de Mobilis par commune/wilaya.
- **Annuaires bilingues** : nom et adresse des agences en français et en arabe.

## Contenu

| Jeu de données | Nombre | Coordonnées | Notes |
| --- | --- | --- | --- |
| Agences (*Agence Mobilis*) | **164** | ✅ les 164 | bilingue FR/AR, 65/69 wilayas |
| Points de vente agréés | **12 180** | ❌ aucune | nom FR + adresse + commune |

> Les points de vente constituent un **annuaire au niveau communal** : Mobilis
> ne publie aucune coordonnée pour eux, ni sur son localisateur de magasins ni
> dans les données qui l'alimentent. Pour les cartographier, agrégez-les aux
> centroïdes des communes (jointure de `commune_code` avec les communes de
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria)). Géocoder les
> adresses ne les place pas : les cartes ouvertes ne contiennent presque aucune
> de ces adresses de rue, et la recherche des noms de boutiques n'en retrouve
> qu'une poignée sur les 12 180 (deux essais faits en 2026).

## Formats

Le package npm fournit le **JSON** (importable directement) :

```js
import agences from "@geoalgeria/mobilis/data/agences.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/mobilis/data/agences.json
```

Les chargeurs et les structures d'enregistrement sont entièrement **typés** ; les définitions TypeScript sont incluses dans le package :

```ts
import mobilis, { type Agence, type Pdv } from "@geoalgeria/mobilis";
const agences: Agence[] = mobilis.agences();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  agences.json              # 164 agences (tableau)
  pdv.json                  # 12 180 points de vente (tableau)
  metadata.json             # source, comptages, generated_at
  csv/agences.csv           # dépôt + bundle Release (pas dans le tarball npm)
  csv/pdv.csv
  geojson/agences.geojson   # Entités Point (agences uniquement)
```

> Seules les agences sont géocodées, donc seul `agences.geojson` existe. Les
> points de vente n'ont pas de `lat`/`lng` et ne sont pas exportés en GeoJSON.

## Structures d'enregistrement

**Agence (*Agence Mobilis*)**

```json
{
  "id": "ag-01-001",
  "code": "12237",
  "type": "agence",
  "name": "Agence Commerciale Adrar",
  "name_ar": "الوكالة التجارية أدرار",
  "address": "Rue de l'indépendance, Adrar",
  "address_ar": "شارع الإستقلال، أدرار.",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 27.877829,
  "lng": -0.274316,
  "geo_precision": "exact",
  "geo_method": "mobilis",
  "source": "mobilis"
}
```

**Point de vente agréé**

```json
{
  "id": "pdv-01-001",
  "code": "2955",
  "type": "pdv",
  "name": "PDV  Librairie Gafa Abderrahmane",
  "address": "Rue 17 Octobre Cite 20 Aout N 03",
  "commune": "ADRAR",
  "commune_code": "0101",
  "commune_ar": "أدرار",
  "commune_ar_source": "derived",
  "wilaya_code": "01",
  "lat": null,
  "lng": null,
  "geo_precision": null,
  "geo_method": null,
  "source": "mobilis"
}
```

`id` est une clé stable `{prefix}-{wilaya_code}-{seq}` générée par GeoAlgeria
(`ag-` pour les agences, `pdv-` pour les points de vente ; seq ordonnée par
l'identifiant source), afin qu'elle reste unique dans la collection fusionnée
`all()`. L'identifiant propre à Mobilis est conservé dans `code`. `wilaya_code`
permet la jointure avec le `wilaya_code` de GeoAlgeria.

Le `commune_code` d'un point de vente est celui de la seule commune que désigne son nom
de commune Mobilis dans sa wilaya, d'après le nom actuel, ancien (JORA) ou officiel ONS
2021, avec une petite différence d'orthographe admise seulement quand une seule commune
est aussi proche. 12 144 des 12 180 points de vente en ont un ; les 36 autres portent un
nom qui ne correspond à aucune commune et gardent `commune_code: null` en attendant une
revue (`quality/commune-by-name-review.json` dans le dépôt). `commune_ar` est le nom arabe
de cette commune dans nos Communes (`commune_ar_source: "derived"`). Mobilis classe encore
certaines communes sous leur wilaya d'avant 2026 : 503 points de vente dont la commune
relève désormais d'une des wilayas 59 à 69 portent cette wilaya dans `wilaya_code` et la
valeur de Mobilis dans `source_wilaya_code`.
`pdv.csv` gagne `source_wilaya_code`, `commune_ar` et `commune_ar_source`.

`address` vaut `null` sur 580 enregistrements (579 points de vente et 1 agence) : une adresse
qui ne nommait que la commune de l'enregistrement ne dit rien que `commune` ne dise déjà, elle
est donc omise (#605). Les agences sont `"exact"` pour 163 et `"approximate"` pour 1 : `ag-25-009`,
Proxishop Constantine, dont l'épingle Mobilis tombait dans une autre wilaya, repose désormais
sur le centroïde de la commune d'El Khroub (`geo_method: "commune_centroid"`) après une
correction relue. Elle porte les champs de revue facultatifs `review_status` (`"corrected"`),
`reviewed_at`, `reviewed_by` et `review_evidence` (une liste d'URL), et a un `commune_code`,
une `commune` et un `commune_ar` comme un point de vente. Les colonnes de `agences.csv`
incluent les quatre champs de revue, vides ailleurs.

## Besoin des divisions administratives ?

Pour les wilayas, daïras et communes, utilisez le package principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : c'est ainsi que
vous transformez la `commune` d'un point de vente en polygone ou centroïde.
Utilisez `@geoalgeria/mobilis` si vous avez *uniquement* besoin du réseau
Mobilis.

## Source

Les données proviennent du localisateur de magasins de **Mobilis**
(<https://mobilis.dz/mapagence>). Il n'existe pas d'API documentée : le
localisateur appelle quelques endpoints JSON derrière un en-tête
`X-Requested-With`, et le site est protégé par un WAF. Exécutez `npm run fetch`
pour régénérer toutes les sorties : il initialise une session, parcourt les 69
wilayas de la source pour les deux catégories, analyse les chaînes de coordonnées
`"lat, lng"` (en gérant les lignes avec virgule décimale) et rattache les noms
arabes des wilayas chez Mobilis aux codes canoniques de GeoAlgeria. Cette
jointure par le nom est nécessaire, car les identifiants numériques 59 à 69 de
Mobilis ne suivent pas l'ordre des codes officiels.
`npm run fetch -- --cache` régénère les mêmes sorties hors ligne à partir des
captures versionnées dans `sources/mobilis/`. Les noms et adresses en caractères
latins sont écrits en casse normale à la génération (« Cite 200 Logts ») ; les
sigles comme APC ou LPA restent en majuscules, et l'arabe reste tel que Mobilis
l'écrit.

## Licence et attribution

Le code est sous licence [MIT](LICENSE). Les données sous-jacentes sont
© **ATM Mobilis**, redistribuées à titre de référence et pour alimenter
[GeoAlgeria](https://geoalgeria.com). Vérifiez auprès de Mobilis pour des
informations officielles et en temps réel. La liste des points de vente évolue
au fil des arrivées et départs de revendeurs : chaque reconstruction reflète ce
que le localisateur affiche à ce moment-là.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/mobilis) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
