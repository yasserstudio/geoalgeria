[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/jeunesse

**Toutes les institutions de jeunesse en Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/jeunesse)](https://www.npmjs.com/package/@geoalgeria/jeunesse)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/jeunesse)](https://www.npmjs.com/package/@geoalgeria/jeunesse)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

2 334 institutions de jeunesse à travers l'Algérie, **maisons de jeunes**, complexes sportifs de
proximité, salles polyvalentes, auberges de jeunes, centres de sciences et centres culturels, camps de jeunes
et plus encore, chacune avec son nom, son **type**, son adresse, sa capacité, son statut opérationnel, l'accessibilité PMR,
la surface bâtie/terrain, commune / daïra / wilaya, et coordonnées GPS. Source : **Ministère de la Jeunesse et des Sports GIS (sig.mjs.gov.dz)**, le même
système officiel derrière le package sœur [`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports).
Distribué en JSON, CSV et GeoJSON. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/jeunesse
```

```js
import jeunesse from "@geoalgeria/jeunesse";

const all = jeunesse.institutions();                 // 2 334
const inAlgiers = jeunesse.institutionsByWilaya(16);  // institutions de la wilaya 16
const houses = jeunesse.institutionsByType("MJ");     // toutes les maisons de jeunes

// Chaque enregistrement a lat/lng : tri par distance, carte ou institution la plus proche en quelques lignes.
```

## Ce que vous pouvez construire

- **Recherche du centre jeunesse le plus proche** : coordonnées sur chaque enregistrement, prêtes pour le tri par distance.
- **Applications civiques et jeunesse** : cartographier les maisons de jeunes, complexes sportifs et centres culturels par wilaya, filtrés par capacité ou statut opérationnel.
- **Cartes** : couche de points GeoJSON prête à l'emploi pour tout le réseau des institutions de jeunesse.
- **Recherche et planification** : densité des institutions par type et wilaya, analyse de capacité, audits d'accessibilité PMR et statut opérationnel.

## Contenu

| Type | Code | Nombre |
| --- | --- | --- |
| Maison de jeunes | `MJ` | 960 |
| Complexe sportif de proximité | `CSP` | 694 |
| Salle polyvalente | `SPA` | 295 |
| Auberge de jeunes | `AJ` | 241 |
| Camp de jeunes | `CJ` | 54 |
| Centre de loisirs scientifiques | `CLS` | 46 |
| Foyer de jeunes | `FJ` | 22 |
| Centre culturel | `CC` | 19 |
| Bloc d'accueil | `BA` | 3 |
| **Total** | | **2 334** |

Couvrant **69 wilayas**, chaque institution est géocodée. `wilaya_code` est lié au modèle wilaya de
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

**Casse.** Les noms et adresses d'établissements en caractères latins sont écrits
en casse normale (« Auberge de Jeunes 19 Mars ») ; les sigles comme AJ ou ODEJ
restent en majuscules, et les noms arabes restent tels quels.

## Formats

Le package npm fournit le **JSON** (importable directement) :

```js
import institutions from "@geoalgeria/jeunesse/data/institutions.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/jeunesse/data/institutions.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés** ; les définitions TypeScript sont incluses dans le package :

```ts
import jeunesse, { type Institution } from "@geoalgeria/jeunesse";
const all: Institution[] = jeunesse.institutions();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  institutions.json            # 2 334 institutions (tableau)
  metadata.json                # sources, comptages, by_type, license, updated
  csv/institutions.csv         # dépôt + bundle Release (pas dans le tarball npm)
  geojson/institutions.geojson # Entités Point (toutes géocodées)
```

## Structure d'un enregistrement

```json
{
  "id": "00001",
  "name": "Auberge de jeunes El amir Abdelkader, Sbaa",
  "name_ar": null,
  "wilaya_code": "01",
  "commune_code": "0126",
  "commune": "SEBAA",
  "commune_ar": "السبع",
  "commune_ar_source": "derived",
  "lat": 28.2186,
  "lng": -0.173,
  "geo_precision": "exact",
  "geo_method": "sig_mjs",
  "source": "mjs",
  "type": "AJ",
  "type_label_fr": "Auberge de jeunes",
  "type_label_ar": "نزل الشباب",
  "type_label_ar_source": "translation",
  "type_label_en": "Youth hostel",
  "type_label_en_source": "translation",
  "daira": "TSABIT",
  "address": "sabaa, tsabit, adrar",
  "capacity": 50,
  "year": 2012,
  "operational": true,
  "pmr": true,
  "surface_built_m2": 3600,
  "surface_land_m2": 3600
}
```

`id` est une chaîne opaque à séquence complétée par des zéros, unique dans
`institutions.json` : ne la parsez pas. Le SIG publie les noms en **français** ; `name_ar`
est le nom arabe **complété** à partir de la carte publique historique du ministère par
appariement géographique au plus proche (≤ 200 m, et vérifié par type pour ne jamais greffer
le nom d'un bâtiment voisin), présent sur ~59 % des enregistrements, `null` où aucune
correspondance de confiance n'existe (comme ci-dessus). `name` est `null` sur 124 enregistrements
(environ 5 %) : la source en laisse la plupart vides, et un faux nom comme « / » est remplacé par `null`. `commune` et `daira` sont en français (majuscules, comme publiés), ou `null` sur les 21 et 3 enregistrements dont le référentiel du SIG est vide ;
`commune_code` est renseigné pour 2 235 enregistrements : 129 dont le libellé exact de commune actuel,
ancien (JORA) ou officiel ONS 2021 concorde avec le point, 14 corrections revues, et 2 092 autres dont
le libellé de commune désigne une seule commune de la wilaya (à une petite différence d'orthographe
près) et dont le point est dans le contour de cette commune. Les 99 autres gardent `null` : 18 n'ont
pas de libellé de commune, les autres ne désignent aucune commune ou une commune dont leur point est
hors du contour (listés avec un motif dans `quality/commune-by-name-review.json` dans le dépôt).
`commune_ar` est le nom arabe de cette commune dans nos Communes (`commune_ar_source: "derived"`). `refs.mjs` est l'UUID propre à chaque fiche du SIG du ministère (`properties.id` de la couche
`etablissements_de_jeunes`), présent sur chaque établissement depuis la mise à jour du 2026-10-27 :
`id` est reporté sur lui, de sorte qu'un établissement que le ministère renomme, réadresse ou déplace
garde son id. Le CSV porte `refs` en colonne JSON après `source`. Pour l'ensemble complet des divisions wilaya/commune en français, joignez
`wilaya_code` avec le jeu de données [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).
`wilaya_code` est complété avec un zéro sur deux chiffres et suit le modèle actuel à 69 wilayas.
Lorsqu'il diffère de la valeur ministérielle antérieure à la réforme, `source_wilaya_code`
conserve la valeur Source. `geo_precision` vaut `"exact"` pour 2 244 enregistrements et `"approximate"` pour
90 (le point du SIG est trop grossier, ou partagé avec un autre établissement, pour compter
comme un point propre à l'établissement) ; tous les enregistrements sont géocodés, donc
`null` n'apparaît pas ici.

`address` vaut `null` sur 641 enregistrements. 596 d'entre eux ne nommaient que la commune
de l'établissement, ce que `commune` dit déjà : l'adresse est donc omise.
`type_label_fr`, `type_label_ar` et `type_label_en` nomment le type en trois langues ;
les libellés arabes et anglais sont notre traduction relue, marquée `"translation"` dans
`type_label_ar_source` et `type_label_en_source` (ADR 0007). 18 enregistrements portent les
champs de revue facultatifs `review_status` (`"corrected"`), `reviewed_at`, `reviewed_by` et
`review_evidence` (une liste d'URL) : 14 corrections de commune ou de wilaya et 4 faux noms
remplacés par `null`. Le CSV a les mêmes quatre colonnes, vides ailleurs.

## Infrastructures sportives aussi ?

Pour les stades, piscines, pistes, terrains de jeu et autres installations **sportives** d'Algérie (du
même SIG du MJS), consultez le package sœur
**[`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports)**. Utilisez
`@geoalgeria/jeunesse` pour les institutions de jeunesse ; utilisez `@geoalgeria/sports` pour les
infrastructures sportives.

## Besoin des divisions administratives ?

Si vous avez aussi besoin des wilayas, daïras et communes pour les jointures, utilisez le package principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : il fournit le jeu de données complet
des divisions de wilayas auquel `wilaya_code` fait référence ici.

Noms en français et en anglais. 64 enregistrements nommés en arabe seulement portent notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007). Un `name` sans marque est celui de la source. Le CSV gagne `name_fr`, `name_fr_source`, `name_en` et `name_en_source` : lisez ses colonnes par nom, pas par position.

## Source

Les données proviennent du **Ministère de la Jeunesse et des Sports**, via son SIG public
(<https://sig.mjs.gov.dz/dashboard/viewer>). Exécutez `npm run fetch` pour régénérer
toutes les sorties depuis le système en ligne ; le build résout chaque nom de wilaya français au code wilaya officiel,
répare les enregistrements avec des coordonnées transposées, complète les noms arabes à partir de la carte historique, et
supprime les quelques enregistrements avec des coordonnées de remplissage/hors limites. Il échoue bruyamment
si le nombre d'institutions s'effondre ou si un type inconnu apparaît.

## Licence et attribution

Le code est sous licence [MIT](LICENSE). Les données sous-jacentes sont un listing public
factuel, tel que le **Ministère de la Jeunesse et des Sports** le publie. GeoAlgeria ne
revendique aucun droit sur ces faits. Réutilisez-les en citant le Ministère de la Jeunesse et
des Sports comme source et [GeoAlgeria](https://geoalgeria.com) pour la compilation. Le
ministère n'indique aucune licence ouverte, donc aucune n'est accordée ici. Vérifiez auprès du
ministère pour des informations officielles et en temps réel.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/jeunesse) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
