[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/gares-routieres

**Toutes les gares routières d'Algérie, sous forme de données prêtes à installer.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/gares-routieres)](https://www.npmjs.com/package/@geoalgeria/gares-routieres)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/gares-routieres)](https://www.npmjs.com/package/@geoalgeria/gares-routieres)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

74 gares routières à travers l'Algérie, avec noms officiels, adresses, coordonnées GPS,
superficies et rattachement wilaya/commune. Données issues de **SOGRAL** (l'exploitant
public des gares routières), livrées en JSON, CSV et GeoJSON. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **Également connu sous le nom de :** réseau SOGRAL. SOGRAL est la *source* ; le paquet
> est nommé par domaine (`gares-routieres`) et repérable via le mot-clé `sogral`.

```bash
npm install @geoalgeria/gares-routieres
```

```js
import gares from "@geoalgeria/gares-routieres";

const tout = gares.stations();                 // 74
const alger = gares.stationById("16-01");      // Alger, Grands Invalides
const setif = gares.stationsByWilaya(19);      // gares de la wilaya 19
```

## Ce que vous pouvez construire

- **Recherche de la gare la plus proche** : coordonnées sur chaque enregistrement.
- **Voyage & logistique** : associer une wilaya ou un point à sa gare routière.
- **Cartes** : couche GeoJSON de points, prête à l'emploi.
- **Capacités** : superficies totale/bâtie par gare.

## Contenu

| Jeu de données | Nombre | Notes |
| --- | --- | --- |
| Gares routières | **74** | nom officiel, adresse, coordonnées, superficies |

Couvrant **52 wilayas**, toutes géocodées. `wilaya_code` est lié au modèle à 69 wilayas de
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

### Identifiants retirés

L'identifiant encode la wilaya : corriger la coordonnée d'une gare peut donc la
déplacer vers une autre wilaya et lui donner un nouvel identifiant. Celui qu'elle
libère est retiré dans `data/retired-ids.json` et n'est jamais réattribué, afin
qu'aucune gare future n'hérite d'une clé de jointure qui désignait autre chose.
Sept à ce jour, toutes dues à une longitude source qui plaçait la gare dans la
mauvaise wilaya :

| Retiré | Gare | Devenu |
| --- | --- | --- |
| `33-01` | Tindouf | `37-01` |
| `14-01` | Sebdou | `13-02` |
| `14-03` | Maghenia | `13-03` |
| `31-01` | Relizane | `48-01` |
| `32-02` | El Oued | `39-01` |
| `69-01` | Ain Sefra | `45-02` |
| `69-02` | Naama | `45-03` |

## Formats

Le paquet npm livre le **JSON** (importable directement) :

```js
import stations from "@geoalgeria/gares-routieres/data/stations.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/gares-routieres/data/stations.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés** :

```ts
import gares, { type Station } from "@geoalgeria/gares-routieres";
const stations: Station[] = gares.stations();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet.

```
data/
  stations.json            # 74 gares (tableau)
  metadata.json            # sources, décomptes, license, updated
  csv/stations.csv
  geojson/stations.geojson # entités Point (les 74 sont géocodées)
```

## Forme d'un enregistrement

```json
{
  "id": "16-01",
  "name": "Alger",
  "name_ar": "الجزائر",
  "name_ar_source": "translation",
  "wilaya_code": "16",
  "commune_code": "1617",
  "commune": "Hussein Dey",
  "commune_ar": "حسين داي",
  "commune_ar_source": "derived",
  "lat": 36.7425,
  "lng": 3.108,
  "geo_precision": "exact",
  "geo_method": "exact",
  "source": "sogral",
  "refs": {
    "sogral": "213-000016000",
    "mahatati_agency": "1"
  },
  "official_name": "La gare routière des Grands Invalides de la guerre de libération nationale",
  "address": "Avenue de l’ALN B.P n°412 - 16040 - Hussein Dey (Alger)",
  "address_ar": "شارع جيش التحرير الوطني صندوق بريد رقم 412 - 16040 - حسين داي (الجزائر)",
  "address_ar_source": "translation",
  "surface_total_m2": 13000,
  "surface_built_m2": 8000
}
```

`id` est une chaîne opaque, de forme `{wilaya_code}-{seq}` mais unique dans
`stations.json` : ne l'analysez pas. `wilaya_code` et `commune` viennent d'une
jointure au centroïde le plus proche dans `geoalgeria` (qui réconcilie aussi les
anciens codes à 48 wilayas de la SOGRAL). 73 gares sur 74 ont
`geo_precision: "exact"` ; 1 est `"approximate"` (Illizi). Le code de localisation
SOGRAL se trouve dans `refs.sogral` : c'est un identifiant **au niveau de la ville**,
partagé par les gares jumelles d'une même ville (Annaba et Sidi Brahim, les trois
gares de Constantine), donc ne le traitez jamais comme une clé de gare.
`refs.mahatati_agency` est l'identifiant MAHATATI de l'agence de départ de chaque gare
(absent uniquement pour In Saleh, qui n'est pas une agence de départ).

**Casse.** Les noms et adresses des gares routières en caractères latins
sont écrits en casse normale : « CONSTANTINE - POLE D'ECHANGE » devient
« Constantine - Pole d'Echange ». Les sigles comme BBA ou ALN restent en
majuscules.

**Adresses.** Une `address` qui ne nomme que la commune de la gare vaut `null` (2 gares : Bouhadjar et Djanet), car elle n'apprend rien que `commune` ne dise déjà. Les 72 autres gardent l'adresse de la SOGRAL telle quelle, rue ou quartier compris.

**Noms et adresses en arabe.** La SOGRAL publie en français uniquement : `name_ar` (74 gares) et `address_ar` (72, présent partout où `address` l'est) sont donc notre traduction relue, marquée `"translation"` dans `name_ar_source` et `address_ar_source` (ADR 0007).

## Besoin aussi des divisions administratives ?

Pour les wilayas, dairas et communes à joindre, utilisez le paquet principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : il livre le jeu complet
des 69 wilayas auquel `wilaya_code` renvoie ici.

## Source

Données de **SOGRAL (EPE SOGRAL Spa)** (Société de Gestion des Gares Routières d'Algérie),
issues de l'instantané du registre SOGRAL récupéré sur `live.sogral.com` le
01/07/2026 ; cet hôte est désormais retiré. Les 73 valeurs
`refs.mahatati_agency` renseignées ont été revérifiées le 28/08/2026 avec une
correspondance exacte dans la liste publique des gares de départ de
[MAHATATI](https://mahatati.sogral.com/) ; In Saleh est la seule gare qui n'y
figure pas comme gare de départ. `wilaya_code`/`commune` sont résolus par
centroïde de commune le plus proche à partir du jeu `geoalgeria`.

## Licence & attribution

Le code est sous [MIT](LICENSE). Les données sont © **SOGRAL**, redistribuées à titre de
référence pour [GeoAlgeria](https://geoalgeria.com). Vérifiez auprès de SOGRAL pour toute
information officielle et à jour. Huit coordonnées de gares que SOGRAL publie absentes
ou erronées viennent d'OpenStreetMap (`COORD_FIX` dans `scripts/fetch.mjs`) :
© contributeurs OpenStreetMap, sous licence [ODbL 1.0](https://opendatacommons.org/licenses/odbl/).

[Voir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
