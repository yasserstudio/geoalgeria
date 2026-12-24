[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/sports

**Toutes les infrastructures sportives d'Algérie, en données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/sports)](https://www.npmjs.com/package/@geoalgeria/sports)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/sports)](https://www.npmjs.com/package/@geoalgeria/sports)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

5 229 infrastructures sportives à travers l'Algérie : **terrains de proximité**, stades,
piscines, salles spécialisées, pistes d'athlétisme, courts de tennis, centres équestres,
bases nautiques et plus, chacune avec son nom, **type** d'infrastructure, adresse,
commune / daïra / wilaya, capacité, état de fonctionnement, accessibilité PMR, surfaces
bâtie et foncière, année de réception et coordonnées géographiques. Source : le **SIG du Ministère de
la Jeunesse et des Sports (sig.mjs.gov.dz)**. Livré en JSON, CSV et GeoJSON. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/sports
```

```js
import sports from "@geoalgeria/sports";

const toutes = sports.facilities();                  // 5 229
const aOran = sports.facilitiesByWilaya(31);         // infrastructures de la wilaya 31
const piscines = sports.facilitiesByType("P25");     // toutes les piscines 25 m
```

## Ce que vous pouvez construire

- **Recherche « piscine / stade le plus proche »** : coordonnées sur chaque enregistrement.
- **Applications sportives et civiques** : cartographier les stades, piscines et terrains par wilaya.
- **Cartes** : couche GeoJSON de points prête à l'emploi pour tout le réseau sportif.
- **Recherche et planification** : densité par type, analyse de capacité, audits d'état opérationnel.

## Contenu

| Type | Code | Nombre |
| --- | --- | --- |
| Terrain sportif de proximité | `TSP` | 3 291 |
| Aire de jeux football | `AJF` | 436 |
| Salle OMS | `SOMS` | 340 |
| Salle spécialisée | `SS` | 203 |
| Piscine 25 m | `P25` | 159 |
| Bassin de natation | `BN` | 157 |
| Piscine de proximité | `PP` | 117 |
| Terrain de football | `TF` | 87 |
| Stade de football | `SF` | 81 |
| Stade OMS | `STOMS` | 77 |
| Piste d'athlétisme | `PA` | 56 |
| Boulodrome | `BL` | 42 |
| Aire de jeux de loisirs | `AJL` | 34 |
| Court de tennis | `CT` | 33 |
| Unité d'hébergement et de récupération | `UHR` | 27 |
| Piscine 50 m | `P50` | 23 |
| Stade d'athlétisme | `SA` | 15 |
| Centre équestre | `CE` | 12 |
| Base nautique | `BNA` | 8 |
| Complexe sportif | `CXS` | 8 |
| Terrain de réplique | `TR` | 7 |
| Champ de tir | `CDT` | 5 |
| Centre de regroupement et de préparation | `CRP` | 4 |
| École de jeunes talents | `EJT` | 2 |
| Grand stade | `GS` | 2 |
| Centre de formation régional | `CFR` | 1 |
| Établissement d'éducation physique et sportive | `EPS` | 1 |
| Parcours d'athlétisme | `PCA` | 1 |
| **Total** | | **5 229** |

Couvrant **69 wilayas**, chaque infrastructure géolocalisée : 5 101 sur un point
`exact`, les 128 restantes `approximate`. `wilaya_code` est relié au modèle de
wilayas de [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

**Casse.** Les noms et adresses d'infrastructures en caractères latins sont
écrits en casse normale (« Ain Sidi Ali ») ; les sigles comme APC ou OPOW restent
en majuscules, et l'arabe reste tel que le ministère l'écrit.

## Formats

Le package npm livre le **JSON** (importable directement) :

```js
import facilities from "@geoalgeria/sports/data/facilities.json" with { type: "json" };
// ou via CDN, sans installation
// https://cdn.jsdelivr.net/npm/@geoalgeria/sports/data/facilities.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés** : les définitions TypeScript sont livrées dans le package :

```ts
import sports, { type Facility } from "@geoalgeria/sports";
const toutes: Facility[] = sports.facilities();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  facilities.json            # 5 229 infrastructures (tableau)
  metadata.json              # sources, comptes, by_type, updated
  csv/facilities.csv         # dépôt et version GitHub (pas dans l'archive npm)
  geojson/facilities.geojson # entités Point (les 5 229 sont géolocalisées)
```

## Forme d'un enregistrement

```json
{
  "id": "00006",
  "name": "Bassin de natation T'sabit",
  "wilaya_code": "01",
  "commune_code": "0108",
  "commune": "TSABIT",
  "commune_ar": "تسابيت",
  "commune_ar_source": "derived",
  "lat": 28.3057,
  "lng": -0.2446,
  "geo_precision": "exact",
  "geo_method": "sig_mjs",
  "source": "mjs",
  "refs": { "mjs": "379177ee-6904-423b-95c8-6e8e388adbce" },
  "type": "BN",
  "type_label_fr": "Bassin de natation",
  "type_label_ar": "حوض سباحة",
  "type_label_ar_source": "translation",
  "type_label_en": "Swimming pool",
  "type_label_en_source": "translation",
  "daira": "TSABIT",
  "address": "Tsabit. Adrar",
  "capacity": 80,
  "year": 2005,
  "operational": false,
  "pmr": false,
  "surface_built_m2": 504,
  "surface_land_m2": 504
}
```

Les noms, communes et daïras sont en français (tels que publiés par le SIG du ministère).
`name` vaut `null` pour 1 649 infrastructures que le ministère liste sans nom (leur
`type_label_fr` les identifie quand même). Six infrastructures portent dans `name` un nom arabe
du ministère ; pour ces six, `name_fr` et `name_en` contiennent notre traduction relue, en
français et en anglais, marquée `"translation"` dans `name_fr_source` et `name_en_source`
(ADR 0007). Un nom sans marqueur est celui du ministère. `address` vaut `null` pour 1 662
infrastructures, dont toutes celles dont l'adresse du ministère ne nommait que leur propre
commune. `wilaya_code` est sur deux chiffres ; `commune_code` est renseigné sur 5 049
infrastructures : 270 dont le libellé exact de commune (actuel, ancien JORA ou officiel ONS 2021)
et le point concordent, 14 corrections relues, et 4 765 dont le libellé désigne une seule commune
de la wilaya (à une petite différence d'orthographe près) et dont le point est dans le contour de
cette commune. Les 180 autres gardent `null` : leur libellé ne correspond à aucune commune, ou
leur point est hors de la commune nommée (liste avec motif dans
`quality/commune-by-name-review.json` du dépôt).
`commune_ar` est le nom arabe de la commune pour ce code, sur les 5 049 enregistrements qui ont un `commune_code` (`commune_ar_source: "derived"`).
`type_label_ar` et `type_label_en` sont nos traductions du type (`_source: "translation"`), tirées de `translations/sports.json` dans le dépôt. Les enregistrements rapprochés prennent la wilaya actuelle et gardent la valeur différente du ministère dans `source_wilaya_code` (271 enregistrements ; par exemple l'infrastructure `02802`, El Aouinet, passe de la wilaya 26 à la 67).
`geo_precision` vaut `"exact"` ou `"approximate"` (toute infrastructure est géolocalisée, donc jamais `null` ici) ; `geo_method` vaut toujours `"sig_mjs"`. `source` vaut `"mjs"`, une clé de `metadata.sources[]` (voir *Source*, plus bas, pour l'URL du SIG en direct). Pour les noms arabes des wilayas et des communes, joignez `wilaya_code` au jeu de données [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

## Identifiants et UUID du SIG

`refs.mjs` est l'UUID propre à chaque fiche du SIG du ministère (`properties.id` de la
couche `infrastructures_sportives`), présent sur chaque infrastructure depuis l'actualisation
du 27 octobre 2026. L'`id` est reporté d'une version à l'autre sur cet UUID : une
infrastructure renommée, réadressée ou déplacée par le ministère garde son id. Un id n'est
jamais réutilisé : ceux qui ont quitté le package sont listés dans
[`data/retired-ids.json`](data/retired-ids.json), avec, pour une fiche saisie deux fois et
désormais unique, l'id qui porte ses données. Ce fichier réserve 192 ids. Cinq d'entre eux
appartiennent à des infrastructures situées dans un site de police ou de gendarmerie (`01531`,
`01976`, `02154`, `02666`, `03776`) : le projet ne publie aucun lieu militaire ni de police,
elles ont donc quitté le package, sans id de remplacement. Le CSV porte `refs` en colonne JSON après `source`.

## Besoin aussi des divisions administratives ?

Pour joindre aussi les wilayas, daïras et communes, utilisez le package principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : il livre le jeu complet des
wilayas auquel `wilaya_code` renvoie ici. Utilisez `@geoalgeria/sports` quand vous n'avez
besoin *que* des infrastructures sportives.

## Source

Données du **Ministère de la Jeunesse et des Sports**, via le SIG public
(<https://sig.mjs.gov.dz/dashboard/viewer>). Le ministère tient un GeoServer dont la couche
`infrastructures_sportives` est interrogeable publiquement en WMS. Exécutez `npm run fetch`
pour régénérer toutes les sorties depuis le SIG en direct. Le build résout les noms de wilaya
en codes à partir du jeu de données principal, ramène les types d'infrastructure à des codes
courts stables, et échoue si le nombre d'infrastructures s'effondre ou si un type inconnu apparaît.

La couche du ministère laisse beaucoup d'infrastructures sans nom. Trois d'entre elles reçoivent un nom revu, celui du lieu correspondant dans Overture Maps (version 2026-11-18.0, CDLA-Permissive-2.0), et sept autres le nom d'infrastructure qui ouvre leur propre adresse dans la couche du ministère, via le registre de corrections `quality/overrides/sports.json` du dépôt ; ces enregistrements portent `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence`. Deux autres enregistrements avaient un nom provisoire qui n'était pas un nom, désormais vidé. Au total, 26 enregistrements portent `review_status: "corrected"` : ces 12 décisions sur les noms et 14 placements de commune. Le CSV a les colonnes `name_fr`, `name_fr_source`, `name_en` et `name_en_source` : lisez les colonnes du CSV par leur nom, pas par leur position.

## Licence et attribution

Le code est [MIT](LICENSE). Les données sous-jacentes sont un listing public factuel, tel que
le **Ministère de la Jeunesse et des Sports** le publie. GeoAlgeria ne revendique aucun droit
sur ces faits. Réutilisez-les en citant le Ministère de la Jeunesse et des Sports comme source
et [GeoAlgeria](https://geoalgeria.com) pour la compilation. Le ministère n'indique aucune
licence ouverte, donc aucune n'est accordée ici. Certains noms d'infrastructures viennent
d'Overture Maps (version 2026-11-18.0) sous CDLA-Permissive-2.0 (attribution : Overture Maps
Foundation). Vérifiez auprès du ministère pour les informations officielles en temps réel.

[Documentation API →](https://geoalgeria.com/data/docs/sports) · [Tous les packages →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
