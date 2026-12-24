[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/livraison

**Les transporteurs de livraison en Algérie et leurs bureaux de retrait, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/livraison)](https://www.npmjs.com/package/@geoalgeria/livraison)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/livraison)](https://www.npmjs.com/package/@geoalgeria/livraison)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

La couche livraison / e-commerce pour l'Algérie, en trois volets : un **registre** de
transporteurs, **650 bureaux de retrait géocodés** répartis sur 64 wilayas, et la
**couverture par transporteur**. Distribué en JSON, CSV et GeoJSON. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/livraison
```

```js
import livraison from "@geoalgeria/livraison";

const all = livraison.carriers();                    // 18 transporteurs
const yalidine = livraison.carrierById("yalidine");  // un transporteur
const inAlgiers = livraison.stopdesksByWilaya(16);    // bureaux de retrait dans la wilaya 16
const guepexDesks = livraison.stopdesksByCarrier("guepex");
const reach = livraison.coverageByCarrier("yalidine"); // wilayas desservies

// Chaque bureau de retrait a des coordonnées lat/lng : tri par distance, carte ou bureau le plus proche en quelques lignes.
```

## Ce que vous pouvez construire

- **Bureau de retrait le plus proche** : coordonnées sur chaque bureau, prêtes pour le tri par distance.
- **Sélecteur de point de dépôt au checkout** : lister les bureaux d'un transporteur dans la wilaya de l'acheteur.
- **Comparaison de transporteurs** : registre indiquant qui opère, leur modèle (bureau de retrait vs domicile) et le support du paiement à la livraison.
- **Cartes** : couche de points GeoJSON prête à l'emploi pour tout le réseau ouvert de bureaux de retrait.

## Contenu

| Jeu de données | Nombre | Géocodé | Notes |
| --- | --- | --- | --- |
| Transporteurs (`carriers.json`) | **18** | non | registre : nom, site web, modèle, paiement à la livraison, périmètre, ouverture des données, API |
| Bureaux de retrait (`stopdesks.json`) | **650** | ✅ tous | id, opérateur, nom, `name_ar`, adresse, commune, `wilaya_code`, lat/lng |
| Couverture (`coverage.json`) | **12** | non | présence par transporteur (wilaya/commune) |

Les bureaux de retrait couvrent **64 wilayas**, tous géocodés. `wilaya_code` se joint au
modèle 69 wilayas de [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

### Une note sur la couverture et la transparence

L'Algérie compte plus de 90 entreprises de livraison, mais seules quelques-unes publient
leurs emplacements d'agences ouvertement. Le **registre** couvre le paysage (les principaux
transporteurs et ce que chacun fait) ; la **couche géocodée** couvre les transporteurs qui
publient leurs emplacements de manière ouverte :

- l'**écosystème relais Yalidine + Guepex** : Yalidine, Guepex, et les opérateurs qui
  utilisent leur réseau partagé (EasyAndSpeed, WeCanServices, SpeedMail, Zimou Express) ;
- **Anderson**, **Noest**, **Maystro**, **ZR Express**, **Swift Express** et
  **HHD Express**, six réseaux indépendants, chacun géocodé à partir du lien Google Maps
  sur ses fiches d'agence, ses lignes de bureau ou sa liste d'agences publiée (les agences
  dont les liens sont manquants, irrésolvables ou pointent vers une wilaya différente de
  celle déclarée sur la fiche sont omises ; rien n'est géocodé à partir d'une adresse).

Les transporteurs comme DHD, DHL et Aramex gardent leurs listes d'agences
derrière des applications, des connexions ou des API sous licence, et apparaissent donc
dans le registre avec `open_agency_data: "none"` sans bureaux de retrait ici. La couverture
représente la *présence de bureaux de retrait* pour les transporteurs ayant des données
ouvertes, pas une affirmation sur la portée de la livraison à domicile.

## Formats

Le package npm distribue le **JSON** (importable directement) :

```js
import carriers from "@geoalgeria/livraison/data/carriers.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/livraison/data/stopdesks.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés** ; les définitions TypeScript sont incluses dans le package :

```ts
import livraison, { type StopDesk } from "@geoalgeria/livraison";
const desks: StopDesk[] = livraison.stopdesks();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  carriers.json             # 18 transporteurs (registre)
  stopdesks.json            # 650 bureaux de retrait géocodés (tableau)
  coverage.json             # 12 lignes de couverture par transporteur
  metadata.json             # sources, comptages, updated
  csv/                      # dépôt + bundle Release (pas dans le tarball npm)
    carriers.csv
    stopdesks.csv
    coverage.csv
  geojson/stopdesks.geojson # Entités Point (les 650 géocodées)
```

## Formes d'enregistrement

```json
// stopdesks.json
{
  "id": "160101",
  "name": "Agence Sacré-Cœur",
  "name_ar": null,
  "wilaya_code": "16",
  "commune_code": null,
  "commune": "Alger Centre",
  "lat": 36.7635831801555,
  "lng": 3.0471151913967005,
  "geo_precision": "exact",
  "geo_method": "carrier_relay",
  "source": "guepex",
  "operator": "guepex",
  "address": "116 Didouche Mourad, Sacré Cœur, Alger",
  "sources": ["guepex", "yalidine"]
}
```

`geo_precision` vaut `"exact"` pour 648 des 650 bureaux de retrait et `"approximate"` pour deux : ZR Express publie son centre de tri de Constantine et son bureau de Zouaghi sur une seule épingle, et une coordonnée partagée par deux bureaux n'est pas un point propre à chacun, donc les deux sont publiés comme approximatifs.

`name_ar` est rempli sur les 77 bureaux ZR Express, qui publient un nom arabe, et vaut `null` sur les 573 autres. `address` vaut `null` sur 120 bureaux de retrait : Maystro et ZR Express (115 bureaux) n'en publient aucune, 3 autres n'en ont pas à la source, et 2 ne nommaient que leur propre commune, ce que `commune` dit déjà (#605).

`metadata.json` porte aussi `carried_pins` : les bureaux qui publient une coordonnée non relue par le dernier rafraîchissement, chacun avec son identifiant, son nom et la date de l'exécution qui l'a réellement lue. `metadata.sources[].retrieved` date la liste du transporteur, ceci date l'épingle elle-même. La liste est vide quand tous les liens des transporteurs se résolvent, et se joint à `stopdesks.json` par l'identifiant.

```json
// carriers.json
{
  "id": "yalidine",
  "name": "Yalidine Express",
  "website": "https://yalidine-express.com.dz",
  "type": "both",
  "cod": true,
  "scope": "domestic",
  "open_agency_data": "geocoded",
  "api": "documented",
  "notes": "Largest COD network; publishes an open geocoded stop-desk table that also lists partner operators (federated relay). Documented developer API (centers/communes/wilayas) is merchant-key gated.",
  "in_stopdesks": true,
  "stopdesk_count": 105,
  "stopdesk_wilaya_count": 55
}
```

`operator` sur un bureau de retrait fait la jointure avec `carriers[].id`. `commune_code`
est toujours `null` : les flux relais des transporteurs ne publient qu'un nom de commune,
jamais un code ONS. `wilaya_code` fait la jointure avec les wilayas de GeoAlgeria.
`sources` liste les flux ouverts qui référencent le bureau : `["yalidine","guepex"]`
quand les cartes relais concordent, ou `["anderson"]` pour une agence Anderson.

## Besoin aussi des divisions administratives ?

Si vous avez également besoin des wilayas, daïras et communes pour effectuer des jointures,
utilisez le package principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : il fournit le jeu de données
complet des 69 wilayas auquel `wilaya_code` se rattache ici. Utilisez `@geoalgeria/livraison`
quand vous avez *uniquement* besoin des données de livraison.

**Casse.** Les noms et adresses des bureaux de retrait en caractères latins sont
écrits en casse normale : « RUE BAHLOUL BRAHIM » devient « Rue Bahloul Brahim ».
Les sigles comme APC, CNAS ou ONA restent en majuscules. Un ordinal français s'écrit collé à son nombre (« 1er », « 1re », « 4e »).

## Sources

Les bureaux de retrait proviennent des transporteurs qui publient des données d'agences ouvertes :

- **Yalidine** (<https://yalidine-express.com.dz/nos-agences/>) et **Guepex**
  (<https://www.guepex.dz/public/data/agences.json>) partagent un réseau relais fédéré et
  des identifiants de bureaux de retrait communs, leurs enregistrements sont donc fusionnés
  et dédupliqués par identifiant.
- **Anderson** (<https://anderson-ecommerce.com>), **Noest** (<https://noest-dz.com>) et
  **Maystro** (<https://maystro-delivery.com/Coverage.html>) listent chacun leurs agences
  avec un lien Google Maps par fiche ; le build résout chaque lien vers le point de
  l'agence (les agences dont les liens sont manquants, irrésolvables ou pointent vers une
  wilaya différente de celle déclarée sur la fiche sont omises).
- **ZR Express** (<https://www.zrexpress.net/en/offices>) liste ses bureaux avec le point
  déjà présent dans le lien Maps (`?api=1&query=<lat>,<lng>`), aucun lien n'a donc besoin
  d'être résolu. Ses numéros de ligne sont un index d'affichage et non des codes
  d'agence, les identifiants sont donc formés à partir de la wilaya et de la commune.
  Trois lignes renvoient vers une recherche par nom de lieu plutôt qu'une coordonnée et
  sont omises plutôt que géocodées.
- **Swift Express** (<https://www.swiftexpress.org/fr/offices>) rend sa liste d'agences
  côté serveur : une seule requête ordinaire renvoie tout le réseau en JSON dans la page.
  Chaque agence porte sa propre clé d'enregistrement, dont son identifiant est formé, avec
  son adresse, sa wilaya et un lien court Google Maps résolu comme ceux d'Anderson et de
  Noest.
- **HHD Express** (<https://hhd.dz/>) n'affiche que six agences sur la page et compile les
  80 dans le chunk client qui dessine la section : c'est le chunk nommé par la page qui est
  lu, pas l'aperçu. Une agence ne porte aucune clé d'enregistrement, les identifiants sont
  donc formés à partir de la wilaya et de la commune. Onze agences renvoient vers un lieu
  Maps qui ne publie aucune coordonnée, ou n'ont aucun lien, et sont omises plutôt que
  géocodées. HHD classe El Meniaa sous Ghardaïa, la wilaya dont elle a été détachée en
  2021 : son point tombe hors de la wilaya déclarée, mais le contrôle que reçoit chaque
  transporteur à fiches lit cette filiation dans le registre des wilayas, reconnaît la
  paire et conserve l'agence.

Le registre des transporteurs est compilé à partir de
[CourierDZ](https://github.com/PiteurStudio/CourierDZ), des sites web des transporteurs
et des recherches GeoAlgeria. Exécutez `npm run fetch` pour régénérer toutes les sorties
à partir des sources en ligne ; le build échoue bruyamment si le nombre d'une source
s'effondre ou si un transporteur inconnu apparaît. Chaque récupération est archivée dans le dépôt sous `sources/livraison/` : `node scripts/fetch.mjs --cache` reconstruit donc tout le paquet à partir de cette archive, sans réseau. `wilaya_code` est résolu par le
centroïde de commune le plus proche à partir du jeu de données `geoalgeria`.

## Licence et attribution

Le code est sous licence [MIT](LICENSE). Les données des bureaux de retrait sont
© les transporteurs respectifs ; le registre des transporteurs est compilé par GeoAlgeria.
Redistribué à titre de référence et pour alimenter
[GeoAlgeria](https://geoalgeria.com). Vérifiez auprès de chaque transporteur pour des
informations officielles et en temps réel.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/livraison) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
