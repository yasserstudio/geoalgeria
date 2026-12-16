[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/buses

**Les réseaux de bus urbains d'Algérie, en données prêtes à installer.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/buses)](https://www.npmjs.com/package/@geoalgeria/buses)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/buses)](https://www.npmjs.com/package/@geoalgeria/buses)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

Les **lignes** de bus urbains et suburbains d'Algérie. Cette version livre **184 lignes**,
**76 tracés**, **128 directions** et **1 599 stations** pour 16 exploitants. En JSON,
CSV et GeoJSON. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> Pour les gares routières inter-wilayas voir
> [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) ;
> pour rail/tram/métro voir [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire).

```bash
npm install @geoalgeria/buses
```

```js
import buses from "@geoalgeria/buses";

const lines = buses.lines();                  // 184
const shape = buses.shapeForLine("etusa-1");
const stops = buses.stationsByLine("etusa-1");
const directions = buses.directionsByLine("etusa-1");
```

## Contenu

| Jeu de données | Nombre | Notes |
| --- | --- | --- |
| Lignes | **184** | 16 exploitants ; lignes officielles sans tracé conservées dans l'annuaire |
| Tracés OSM | **76** | 61 ETUSA + 15 lignes des autres exploitants |
| Directions | **128** | Relations OSM sources |
| Stations | **1 599** | Nœuds OSM, noms nuls conservés |

## Couverture

| Exploitant | Lignes | Tracés |
| --- | ---: | ---: |
| ETUSA (Alger) | 76 | 61 |
| ETUS-C Constantine | 25 | 0 |
| ETUS Aïn Defla | 16 | 1 |
| ETUS Tlemcen | 10 | 0 |
| ETUS Sidi Bel Abbès | 8 | 0 |
| ETUS Tiaret | 7 | 7 |
| ETUS Annaba | 6 | 0 |
| ETUS Skikda | 6 | 0 |
| ETUSTO (Tizi Ouzou) | 5 | 3 |
| ETUS Béjaïa | 5 | 0 |
| ETUS Setif | 5 | 3 |
| ETUS Oum El Bouaghi | 5 | 0 |
| ETUS M'Sila | 4 | 0 |
| ETUL Laghouat | 4 | 0 |
| ETUS Mostaganem | 1 | 1 |
| ETO Oran | 1 | 0 |

Les 50 identifiants ETUSA existants sont conservés (`etusa-1`, etc.). Les nouveaux suivent
`{operator-id}-{ref}`. Les lignes uniquement officielles restent interrogeables même sans
tracé réutilisable. Un tracé n'est rapproché que lorsqu'un candidat réutilisable correspond
à l'identité d'une ligne revue. La ligne 33 de Tiaret est exclue car la page officielle
actuelle liste les lignes 26 à 32. Les tracés non résolus, de taxi, inter-wilayas, de Sétif
sans correspondance, d'ETUAD et la géométrie officielle servant seulement à la validation ne
sont pas publiés.

## Fichiers

- `data/lines.json` et `data/csv/lines.csv` : 184 lignes
- `data/shapes.json` et `data/geojson/shapes.geojson` : 76 tracés MultiLineString
- `data/directions.json` : 128 relations de direction OSM sources
- `data/stations.json`, CSV et GeoJSON : 1 599 nœuds de station
- `data/station-memberships.json` : 2 682 appartenances ordonnées
- `data/operators.json` : 16 exploitants

L'ordre des 2 682 appartenances est l'ordre brut des membres OSM : il ne constitue pas
un ordre voyageurs validé et aucun terminus n'est déduit automatiquement. Chaque direction,
et chacune de ses appartenances, porte un `sequence_status` issu de contrôles géométriques
de cet ordre par rapport au tracé :

| `sequence_status` | Directions | Signification |
| --- | ---: | --- |
| `osm_member_order_consistent` | 36 | Les stations sont proches du tracé et se suivent dans son sens, la première et la dernière près de ses extrémités, et le tracé est continu |
| `osm_member_order_inconsistent` | 69 | Au moins un de ces contrôles échoue ; la direction est publiée avec ce signalement |
| `osm_member_order_unvalidated` | 23 | Moins de deux stations : l'ordre ne peut pas être contrôlé |

Cohérent signifie que l'ordre OSM concorde avec le tracé OSM, pas qu'un exploitant l'a
confirmé. D'autres valeurs peuvent s'ajouter dans une version mineure : prévoyez une branche
`default` dans tout `switch` sur `sequence_status`.

Une ligne n'a pas de statut propre : il se lit dans ses directions. Une ligne sans
direction n'a pas encore de tracé (108 sur 184 : aucune relation OSM trouvée, une relation
OSM qui correspond à la ligne mais n'est pas encore approuvée, ou seulement une liste
d'arrêts de l'exploitant, sans tracé). Une ligne qui a des directions vaut ce que valent
leurs statuts.

`last_confirmed`, sur chaque ligne et recopié sur son tracé, est la date de la source
officielle de l'exploitant qui cite la ligne : la date du document quand il en porte une,
sinon le jour où il a été lu ou fourni. Il vaut `null` pour les 77 lignes que seuls
Wikipédia ou OpenStreetMap nomment (celles d'ETUSA et de Mostaganem). Un `null` ne
signifie pas que la ligne a cessé de circuler, et une mise à jour OSM ne modifie jamais
la date.

Les stations OSM sans nom (81) gardent `name`, `name_fr` et `name_ar` à `null`. Douze nœuds de station ETUSA sans wilaya spatiale sont rattachés explicitement à la wilaya 16 par le périmètre revu de l'exploitant ETUSA et marqués `wilaya_method: "operator_scope"`.

**Casse.** Les noms des stations en caractères latins sont écrits en casse
normale : « DOMAINE SI BOUALEM » devient « Domaine Si Boualem ». Les sigles
d'opérateurs comme ETUSA ou ETUS et les codes de ligne comme « AD-1 » restent en
majuscules. Un ordinal français est collé à son nombre et écrit à la française : « 1ER » devient « 1er », « 1ERE » « 1re », « 4EME » « 4e ».

**Corrections revues.** Une station peut recevoir une correction revue du registre de corrections du projet (`quality/overrides/buses.json` dans le monorepo), par exemple un nom ajouté dans OpenStreetMap après notre extraction. Une station corrigée porte aussi `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence` (les liens publics sur lesquels repose la correction), et le CSV contient ces quatre colonnes.

**Noms en arabe.** Quand une ligne, un tracé, un terminus ou un arrêt a un nom latin sans arabe publié, `name_ar`, `terminus1_ar` et `terminus2_ar` portent notre traduction relue, marquée `"translation"` dans le champ `name_ar_source`, `terminus1_ar_source` ou `terminus2_ar_source` correspondant (ADR 0007). Cela couvre 889 noms de station, 291 noms de ligne et de terminus, et 68 noms de tracé avec 38 + 38 terminus. Un nom arabe de la source est `"publisher"` ou sans marque. Les stations sans nom gardent `name_ar` à `null`. Un exploitant qui ne publie aucun nom arabe porte, dans `name_ar`, notre traduction relue de son nom français `name_fr`, marquée `"translation"` dans `name_ar_source` (ADR 0007).

**Noms en français et en anglais.** 8 enregistrements (1 ligne, 1 station, 6 tracés) nommés en arabe seulement portent notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007). Un nom sans marque est celui de la source.

Dans les fichiers CSV, lisez les colonnes par leur nom et non par leur position : les nouvelles colonnes `_source` et `name_en` suivent le champ qu'elles décrivent.

## Source & licence

Les attributs ETUSA issus de **fr.wikipedia** sont sous **CC BY-SA 4.0**. Les tracés,
directions et stations OpenStreetMap sont sous **ODbL 1.0**, attribution
**© OpenStreetMap contributors**. Les faits de 14 exploitants cités dans
[NOTICE](NOTICE) sont extraits de sources officielles sans licence ouverte déclarée ; les cartes Google de
Béjaïa, les schémas de M'Sila, les images de tracé de Sidi Bel Abbès et les graphiques
ETUS-C Constantine servent uniquement
à la validation et leur géométrie n'est pas redistribuée. Les 25 lignes de Constantine
sont transcrites de deux graphiques de l'exploitant fournis par le propriétaire du
projet et restent en annuaire seul, sans tracé, sans arrêts intermédiaires et sans horaires.
Les identités, terminus arabes et séquences d'arrêts ordonnées de Skikda viennent du site
de l'exploitant, lu dans un navigateur par le propriétaire du projet car le certificat TLS
du site avait expiré : les six lignes partent toutes de la place ساحة الشهداء au centre-ville,
`stops` porte la longueur de la séquence publiée, et la plage de service 06:00 à 19:00,
qui vaut pour le réseau entier, n'est pas publiée comme horaires par ligne. Les départs complets de Sidi
Bel Abbès sont transcrits du HTML officiel fourni par le propriétaire du projet ; les
jours non indiqués restent explicitement inconnus.
Les données de lignes sont donc **© les exploitants respectifs, redistribuées à titre de
référence** ; aucune licence ouverte n'est revendiquée sur elles. Le code est sous
[MIT](LICENSE). Aucune expression SPDX ne couvre ce mélange : le manifeste déclare
`SEE LICENSE IN LICENSE` et les conditions sont énoncées en clair dans [LICENSE](LICENSE) ;
voir [NOTICE](NOTICE).

[Voir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
