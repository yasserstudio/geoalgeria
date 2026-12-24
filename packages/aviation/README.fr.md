[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/aviation

**Tous les aéroports civils d'Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/aviation)](https://www.npmjs.com/package/@geoalgeria/aviation)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/aviation)](https://www.npmjs.com/package/@geoalgeria/aviation)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

36 aéroports civils à travers l'Algérie, avec les noms officiels, les **codes OACI (ICAO)
et IATA**, les adresses postales, numéros de téléphone, sites web, coordonnées GPS et
rattachement à la wilaya. Source : ANAC (Autorité Nationale de l'Aviation Civile), avec les
codes IATA et trois aéroports absents de la carte de l'ANAC repris d'OurAirports. Distribué
en JSON, CSV et GeoJSON. Fait partie de [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/aviation
```

```js
import aviation from "@geoalgeria/aviation";

const all = aviation.airports();                 // 36
const algiers = aviation.airportByIcao("DAAG");  // Houari Boumediene, iata "ALG"
const byIata = aviation.airportByIata("TLM");     // Tlemcen, depuis un flux de vols
const inOran = aviation.airportsByWilaya(31);     // aéroports de la wilaya 31

// Chaque enregistrement a lat/lng : tri par distance, carte ou aéroport le plus proche en quelques lignes.
```

## Ce que vous pouvez construire

- **Recherche de l'aéroport le plus proche**: coordonnées sur chaque enregistrement, prêtes pour le tri par distance.
- **Résolution OACI/IATA ↔ aéroport** : associer l'un ou l'autre code, venu d'un flux de vols, d'un système de réservation ou d'un horaire, à un nom, des contacts et une localisation.
- **Voyage et logistique**: associer une wilaya ou un point à son aéroport desservant.
- **Cartes**: couche de points GeoJSON prête à l'emploi pour tout le réseau d'aéroports civils.

## Contenu

| Jeu de données | Nombre | Notes |
| --- | --- | --- |
| Aéroports civils | **36** | nom officiel, codes OACI et IATA, adresse, téléphone, site web, coordonnées |
| Liaisons sans escale | **284** | liaisons directionnelles avec exploitant, statut, niveau de preuve et liste de citations |
| Liaisons planifiées | **21** | annoncées, pas encore exploitées ; une collection distincte, jamais un statut |
| Compagnies aériennes | **2** | les compagnies aériennes qui exploitent les liaisons, avec leurs codes IATA et OACI, nommées en trois langues |
| Extrémités de liaison | **94** | les deux extrémités de chaque liaison (28 aéroports algériens, 66 étrangers), nommées en trois langues |

Couvrant **33 wilayas**, chaque aéroport est géocodé et porte un code IATA. `wilaya_code`
est lié au modèle 69 wilayas de [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

Les liaisons planifiées viennent de dépôts d'horaires d'Air Algérie. Alger-Bamako, dans les deux sens, est `verified` : la compagnie a annoncé la reprise le 8 décembre 2026, avec cinq vols par semaine à partir du 28 mars 2027. Athènes, Mascate (via Doha) et Varsovie (via Budapest) sont `listed`. Les liaisons Doha et Budapest qui touchent l'Algérie sont déjà exploitées, elles n'ont donc pas de ligne planifiée.

Chaque extrémité de route (les deux bouts de chaque arc, aéroports étrangers compris)
porte un nom en trois langues : `name` (français ; le libellé français de Wikidata pour
les aéroports étrangers, le style ANAC pour les algériens), plus `name_en` et `name_ar`,
appariés sur Wikidata par code IATA et vérifiés contre la coordonnée livrée. Les routes changent au fil
des saisons, donc `metadata.routes_as_of` date la dernière vérification du réseau contre
les horaires : un instantané daté, pas un fait permanent.

Le `carrier` de chaque liaison est le code IATA d'une compagnie aérienne de `airlines()`. Chaque
compagnie aérienne a son code OACI, son nom en anglais, en français et en arabe, et l'origine
de chaque nom ; `airlineByIata("AH")` en renvoie une. Les liaisons sont ouvertes à toutes les compagnies aériennes
qui desservent l'Algérie, liaisons intérieures comprises. Cette version contient les liaisons
internationales et intérieures d'Air Algérie et les liaisons intérieures de Domestic Airlines ; les autres compagnies aériennes sont ajoutées au fur et à mesure
que leurs liaisons sont vérifiées.

Chaque liaison livre ses citations sous forme de simples liens. `source` est la citation
principale et `sources` réunit tous les liens derrière la ligne, car une même ligne peut
reposer sur plusieurs documents : un communiqué de lancement pour la liaison et ses
dates, un rapport d'ouverture des ventes plus ancien pour le numéro de vol, un rapport de
programme pour les jours.

| Champ | Type | Notes |
| --- | --- | --- |
| `source` | `string` | la citation principale, toujours égale à `sources[0]` |
| `sources` | `string[]` | tous les liens derrière la ligne, dans une liste ordonnée, jamais vide, sans doublon, `sources[0]` étant `source` lui-même |

Dans le CSV, `sources` tient dans une colonne à côté de `source`, les liens séparés par une
espace, comme la colonne `days` : une URL ne contient pas d'espace, la cellule se
découpe donc proprement. Dans le GeoJSON, c'est un vrai tableau dans `properties`. Ajouté
en 2.9.0 ; `source` garde son sens et sa valeur.

33 des 36 viennent de la carte de l'ANAC. Les trois autres, Hassi R'Mel (`HRM`), Mécheria
(`MZW`) et Laghouat (`LOO`), en sont absents et viennent d'OurAirports : ils portent
`source: "ourairports"` et aucun champ de contact.

## Formats

Le package npm fournit le **JSON** (importable directement) :

```js
import airports from "@geoalgeria/aviation/data/airports.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/aviation/data/airports.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés** : les définitions TypeScript sont incluses dans le package :

```ts
import aviation, { type Airport } from "@geoalgeria/aviation";
const airports: Airport[] = aviation.airports();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  airports.json            # 36 aéroports (tableau)
  airlines.json            # 2 compagnies aériennes (tableau)
  metadata.json            # sources, comptages, licence, updated
  csv/airports.csv         # dépôt + bundle Release (pas dans le tarball npm)
  geojson/airports.geojson # Entités Point (les 36 sont géocodés)
```

## Structure d'un enregistrement

```json
{
  "id": "daag",
  "name": "Aéroport d’Alger - Houari Boumediene",
  "name_ar": "مطار الجزائر - هواري بومدين",
  "name_ar_source": "translation",
  "name_en": "Algiers - Houari Boumediene Airport",
  "name_en_source": "translation",
  "wilaya_code": "16",
  "commune_code": null,
  "commune": null,
  "lat": 36.69951171485545,
  "lng": 3.210846808533331,
  "geo_precision": "exact",
  "geo_method": "source_point",
  "source": "anac",
  "refs": { "icao": "DAAG", "iata": "ALG" },
  "icao": "DAAG",
  "iata": "ALG",
  "address": "Alger BP 164 Dar El Beida",
  "address_ar": "الجزائر صندوق بريد 164 الدار البيضاء",
  "address_ar_source": "translation",
  "phone": "+21323199230",
  "website": "https://www.aeroportalger.dz/"
}
```

`id` est le code OACI en minuscules. `icao` correspond toujours au format `DA[A-Z]{2}`. `iata`
porte le code IATA, renseigné sur les 36 enregistrements mais typé nullable pour qu'un aéroport
sans code assigné ne soit jamais une rupture de contrat. `wilaya_code` est complété à deux
chiffres avec un zéro et rejoint les wilayas de GeoAlgeria ; ce jeu de données ne couvre que le
niveau wilaya, donc `commune_code` et `commune` sont toujours `null`. Chaque point provient
directement de la coordonnée publiée par sa source, donc `geo_precision` vaut toujours
`"exact"` et `geo_method` vaut toujours `"source_point"` : rien ici n'est une valeur de repli
ou une dégradation. `source` est une clé courte résolue dans `metadata.sources[]`, `"anac"` ou
`"ourairports"`, et `refs` duplique les `icao` et `iata` de premier niveau. Un enregistrement
ANAC (`dabs`, Tébessa) a un `phone` à `null` lorsque l'ANAC n'en indique pas ; les trois
enregistrements OurAirports ont `address`, `phone` et `website` à `null`, qu'OurAirports ne
publie pas.

## Besoin aussi des divisions administratives ?

Si vous avez également besoin des wilayas, dairas et communes pour des jointures, utilisez
le package principal **[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**, il fournit
le jeu de données complet des 69 wilayas auquel `wilaya_code` fait référence ici. Utilisez
`@geoalgeria/aviation` quand vous avez *uniquement* besoin des données aéroportuaires.

**Casse.** Les noms et adresses des aéroports en caractères latins sont écrits
en casse normale : « Aéroport de JIJEL/FERHAT ABBAS » devient « Aéroport de
Jijel/Ferhat Abbas », et les noms des extrémités des liaisons suivent. Les
sigles comme ENNA ou AVA restent en majuscules.

**Noms d'aéroports en arabe et en anglais.** L'ANAC publie ses 33 aéroports en français uniquement, et les 3 fiches OurAirports sont nommées ici en français : `name_ar`, `name_en` et, pour les 33 aéroports qui ont une adresse, `address_ar` sont donc notre traduction relue (`"translation"` dans `name_ar_source`, `name_en_source` et `address_ar_source`, ADR 0007). Dans le CSV, lisez les colonnes par leur nom, pas par leur position.

## Source

Les données proviennent de l'**ANAC (Autorité Nationale de l'Aviation Civile)**, via la carte
publique des aéroports (<https://www.anac.dz/en/carte-des-aeroports-3/>). Exécutez `npm run fetch`
pour régénérer toutes les sorties à partir de la carte en direct ; le build suit l'iframe de la
carte, donc une mise à jour de version par l'ANAC ne le casse pas, et il échoue bruyamment si le
nombre d'aéroports ou le format OACI change. `wilaya_code` est résolu par le centroïde de commune
le plus proche à partir du jeu de données `geoalgeria` (le package principal fournit des
centroïdes, pas des polygones de limites).

L'ANAC ne publie que les codes OACI et omet trois aéroports, donc le même build lit aussi le
fichier `airports.csv` du domaine public d'**[OurAirports](https://ourairports.com/data/)**. Les
codes IATA sont joints sur l'OACI et, puisqu'un code identique ne prouve pas à lui seul que deux
lignes décrivent le même lieu, chaque jointure est confirmée par rapport à la coordonnée de
l'ANAC et le build échoue au-delà de 5 km. L'écart observé va de 0,31 à 2,15 km, le maximum
étant Ouargla (`DAUU`/`OGX`), dont l'entrée OurAirports porte le nom de l'aérodrome d'Ain Beida
plutôt que celui de la ville.

Les deux sources sont des documents vivants, donc chaque entrée de `metadata.sources[]`
porte un `snapshot` : l'URL réellement récupérée, le SHA-256 de ses octets, sa taille et
son `Last-Modified` lorsque la source en publie un. `retrieved` indique quand le build a
demandé ; le snapshot indique ce qu'il a obtenu. Vérifiez-le vous-même avec
`curl -sL <snapshot.url> | shasum -a 256`. Il atteste, il n'épingle pas : une source
modifiée ne fait jamais échouer le build.

## Licence et attribution

Le code est sous licence [MIT](LICENSE). Les enregistrements ANAC sont un listing public
factuel, tel que l'**ANAC** le publie. GeoAlgeria ne revendique aucun droit sur ces faits.
Réutilisez-les en citant l'ANAC comme source et [GeoAlgeria](https://geoalgeria.com) pour la
compilation. L'ANAC n'indique aucune licence ouverte, donc aucune n'est accordée ici. Les codes
IATA et les trois aéroports supplémentaires viennent d'OurAirports, qui place ses données dans
le domaine public. Vérifiez auprès de l'ANAC pour des informations officielles et en temps réel.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/aviation) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
