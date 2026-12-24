<div align="center">

[English](README.md) | **Français** | [العربية](README.ar.md)

<a href="https://geoalgeria.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/brand/logo/geoalgeria-logo-horizontal-white.png"><img src="./assets/brand/logo/geoalgeria-logo-horizontal.png" alt="GeoAlgeria" width="280"></picture></a>

<sub>par</sub><br>
<a href="https://yasser.studio"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/yasser-studio-logo-white.svg"><img src="./assets/yasser-studio-logo.svg" alt="Yasser's studio" height="28"></picture></a>

**Le jeu de données ouvert pour l'Algérie, installez-le, ne le scrapez pas.**

[![CI](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml/badge.svg)](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![npm downloads](https://img.shields.io/npm/dm/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![jsDelivr hits](https://img.shields.io/jsdelivr/npm/hm/geoalgeria)](https://www.jsdelivr.com/package/npm/geoalgeria)
[![GitHub stars](https://img.shields.io/github/stars/yasserstudio/geoalgeria?style=flat)](https://github.com/yasserstudio/geoalgeria)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

GeoAlgeria est un jeu de données ouvert et une carte interactive de l'Algérie. Il couvre les 69 wilayas, les 1 541 communes et plus de 80 000 enregistrements : bureaux de poste, écoles, mosquées, hôpitaux, etc. Vous pouvez explorer les données sur la carte de [geoalgeria.com](https://geoalgeria.com), ou les installer depuis npm sous forme de 27 paquets de données, chacun avec ses sources et ses conditions. Le projet est développé et maintenu par [Yasser's studio](https://yasser.studio).

## L'atlas

<a href="https://geoalgeria.com"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/atlas-home-dark.jpg">
  <img src="assets/screenshots/atlas-home-light.jpg" alt="L'atlas GeoAlgeria sur geoalgeria.com">
</picture></a>

**[geoalgeria.com](https://geoalgeria.com)** réunit plus de 70 000 lieux sur une seule carte interactive, redessinée pour les 69 wilayas.

- **[Atlas multisectoriel](https://geoalgeria.com) :** tous les secteurs sur une même carte, des bureaux de poste aux mosquées et aux hôpitaux, avec une vue de densité par wilaya.
- **[Carte des feux en direct](https://geoalgeria.com/fires) :** les points chauds satellite NASA FIRMS aux côtés des bulletins officiels de la Protection Civile, mis à jour tout au long de la saison des feux (lancée le 23 juillet 2026).
- **[Globe des lignes aériennes](https://geoalgeria.com/flights) :** toutes les lignes sans escale d'Air Algérie et de Domestic Airlines sur un globe, marquées vérifiées, répertoriées ou annoncées.
- **[Carte routière](https://geoalgeria.com/roads) :** les 8 autoroutes numérotées, 198 routes nationales et 10 routes en travaux. Cherchez par numéro ou par nom pour voir les wilayas traversées.
- **[Pages par wilaya et par commune](https://geoalgeria.com/wilaya) :** une pour chacune des 69 wilayas et des 1 541 communes, et plus de 1 400 pages qui présentent un secteur dans une wilaya.
- **[Superposition de couches](https://geoalgeria.com/explore) :** activez et désactivez les secteurs et lisez-les ensemble sur la même carte.
- **Recherche Command-K :** accédez à n'importe quelle wilaya ou commune directement au clavier.
- **Arabe, français et anglais :** toute l'interface, entièrement en écriture de droite à gauche en arabe.
- **[Provenance sur chaque enregistrement](https://geoalgeria.com/sources) :** chaque point indique d'où il provient et quand il a changé pour la dernière fois. Voir les [sources](https://geoalgeria.com/sources) et le [journal des modifications](https://geoalgeria.com/changelog).

<p align="center">
  <a href="https://geoalgeria.com/flights"><img src="assets/screenshots/phone-flights-light.jpg" alt="Le globe des lignes aériennes sur mobile" width="32%"></a>
  <a href="https://geoalgeria.com/pharmacies"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/phone-pharmacies-dark.jpg">
    <img src="assets/screenshots/phone-pharmacies-light.jpg" alt="La carte des pharmacies sur mobile" width="32%">
  </picture></a>
  <a href="https://geoalgeria.com/ar/commune/16-casbah"><img src="assets/screenshots/phone-commune-casbah.jpg" alt="La page de la commune de la Casbah en arabe sur mobile" width="32%"></a>
</p>

## Les données

L'Algérie compte **69 wilayas depuis avril 2026**, quand la loi n° 26-06 en a ajouté 11 aux 58 précédentes. Les listes établies avant cette date s'arrêtent à 58, ou à 48 si elles sont antérieures à la réforme de 2019.

Le paquet `geoalgeria` couvre les 69 wilayas, avec les codes postaux d'Algérie Poste, les coordonnées, les noms en arabe et en français, les bureaux de poste et les DAB. Il est livré en JSON, CSV, GeoJSON et SQL, avec les types TypeScript. Le code est sous licence MIT, chaque paquet indique ses propres conditions de données et la CI valide chaque commit.

```bash
npm install geoalgeria
```

```js
const dz = require("geoalgeria");
// ou, dans une application ESM ou avec un bundler : import dz from "geoalgeria";

dz.wilayas;                       // les 69 wilayas
dz.getCommunesByWilaya(16);       // 57 communes à Alger
dz.findByPostalCode("16000");     // → commune, daïra, wilaya
dz.getPostOfficesByCommune(1731); // vrais bureaux d'Algérie Poste
```

Dans un bundle (Next.js, Vite, webpack), les douze fichiers JSON sont inclus, les miroirs des bureaux de poste et des DAB compris. Si vous n'avez besoin que d'une partie, importez son fichier seul : `import communes from "geoalgeria/data/ecommerce/communes.json"` dans un bundler, ou avec `with { type: "json" }` sous Node sans bundler. En TypeScript, l'import par défaut demande `esModuleInterop` ; `import dz = require("geoalgeria")` non.

### Recherche, filiation des wilayas et daïras

```js
// Recherche : wilayas, puis daïras, puis communes, en français ou en arabe (Node 20.19+ ou un bundler)
dz.search("ورقلة");
// [{ type: "wilaya", code: 30, name_fr: "Ouargla", name_ar: "ورقلة", wilaya_code: 30, match: "exact" },
//  { type: "daira", code: 335, ... }, { type: "commune", code: 3001, ... }]
dz.search("bejaia", { types: ["commune"], limit: 5 });
// [{ type: "commune", code: 601, name_fr: "Bejaia", name_ar: "بجاية", wilaya_code: 6, match: "exact" }]

// Filiation des wilayas : la wilaya de chaque commune sur les cartes à 58 et à 48 wilayas
const touggourt = dz.communes.find((c) => c.code_commune === 5501);
touggourt.wilaya_code;     // 55
touggourt.wilaya_code_58;  // 55
touggourt.wilaya_code_48;  // 30, Ouargla avant 2019
dz.wilayaLineage.wilayas;  // les deux anciens codes de chaque wilaya, avec l'article de loi qui les fixe
dz.burnedArea.wilayas;     // hectares brûlés par wilaya et par mois depuis 2001

// Daïras : nom arabe, niveau de vérification de la liste des communes, et ses communes
const daira = dz.dairas.find((d) => d.id === 515);
daira.name_ar;         // "تقرت"
daira.audit.status;    // "decree_table", "agrees_1991", ou null si pas encore classée
daira.audit.citation;  // décret 21-198 de 2021 : article, page et PDF du Journal officiel
daira.communes;        // [5501, 5503, 5504, 5505] : Touggourt, Nezla, Tebesbest, Zaouia El Abidia
daira.seat_commune_code; // 5501, la commune de Touggourt
daira.kind;            // "daira" ("circonscription" à Alger)
```

Les accents, la casse et les formes de la hamza n'empêchent jamais une correspondance. Le champ `match` de chaque résultat vaut `exact`, `prefix` (le début d'un nom) ou `loose` (ى lu comme ي, ة comme ه), et un ancien nom trouve aussi la fiche, avec `matched: "former"`. Les listes des daïras viennent des décrets du *Journal officiel* ([ADR 0006](docs/adr/0006-dairas-from-the-decrees.md)).

En Python, les mêmes wilayas, daïras et communes, sans dépendance :

```bash
pip install geoalgeria
```

```python
import geoalgeria

geoalgeria.search("ورقلة")[0]["name_fr"]   # 'Ouargla', harakat optional
geoalgeria.communes(16)                   # communes of Algiers
geoalgeria.commune(101)["postal_code"]    # '01000'
```

## Contenu

| | Nombre | |
|---|---|---|
| **Wilayas** | 69 | provinces (réformes 2019 + 2026), chacune avec la commune chef-lieu |
| **Daïras** | 551 | chacune avec son nom arabe, ses communes et sa commune siège ; les 13 d'Alger sont des circonscriptions administratives |
| **Communes** | 1 541 | bilingues FR/AR, codes postaux, coordonnées, liens OpenStreetMap + Wikidata |
| **Limites des communes** | 1 541 | un polygone par commune, aussi en un fichier par wilaya (OpenStreetMap, ODbL) |
| **Bureaux de poste** | 3 907 | vrais codes Algérie Poste, coordonnées |
| **DAB** | 2 022 | réseau GAB d'Algérie Poste |
| **Agences d'emploi** | 331 | ANEM : 58 AWEM + 273 ALEM. [`@geoalgeria/emploi`](packages/emploi) |
| **Réseau Mobilis** | 12 344 | 164 agences + 12 180 points de vente. [`@geoalgeria/mobilis`](packages/mobilis) |
| **Couverture 5G** | 4 092 | sites 5G Djezzy + Mobilis + Ooredoo. [`@geoalgeria/telecom`](packages/telecom) |
| **Aéroports civils** | 36 | ANAC + OurAirports : noms, codes OACI + IATA, contacts, coordonnées. [`@geoalgeria/aviation`](packages/aviation) |
| **Liaisons directes** | 284 | Le réseau international et intérieur d'Air Algérie et les liaisons intérieures de Domestic Airlines, en trajets directionnels, chacun avec un exploitant, un niveau de preuve et une liste de citations. [`@geoalgeria/aviation`](packages/aviation) |
| **Banques et agences** | 1 704 | les 21 banques agréées + 8 institutions ; agences avec codes RIB/SWIFT, propriété, coordonnées. [`@geoalgeria/banques`](packages/banques) |
| **Transporteurs de livraison** | 650 | 18 transporteurs + 650 bureaux de retrait géocodés dans 64 wilayas (Yalidine, Guepex, Anderson, Noest, Maystro, ZR Express, Swift Express, HHD Express et 4 autres). [`@geoalgeria/livraison`](packages/livraison) |
| **Établissements de jeunesse** | 2 334 | maisons de jeunes, complexes sportifs de proximité, salles polyvalentes, auberges, centres culturels et plus dans 69 wilayas (Ministère de la Jeunesse et des Sports). [`@geoalgeria/jeunesse`](packages/jeunesse) |
| **Installations sportives** | 5 229 | stades, piscines, terrains de proximité, pistes d'athlétisme, terrains de sport et plus (28 types) dans 69 wilayas (Ministère de la Jeunesse et des Sports). [`@geoalgeria/sports`](packages/sports) |
| **Enseignement supérieur** | 171 | universités, grandes écoles, ENS, centres + 19 établissements privés et 34 relevant d'autres ministères dans 51 wilayas, avec sites web officiels (MESRS). [`@geoalgeria/enseignement-superieur`](packages/enseignement-superieur) |
| **Tourisme** | 4 241 | 1 564 hôtels, 1 192 attractions, 1 176 sites historiques, 282 sources thermales (ASAL), 27 parcs nationaux. [`@geoalgeria/tourisme`](packages/tourisme) |
| **Formation professionnelle** | 1 963 | 857 CFPA + 182 INSFP + 754 établissements privés agréés + 58 DFEP + plus dans les 69 wilayas actuelles (MFEP / takwin.dz). [`@geoalgeria/formation-professionnelle`](packages/formation-professionnelle) |
| **Mosquées** | 20 759 | composite Wikidata + OpenStreetMap, noms arabes & français, dénomination, les 69 wilayas. [`@geoalgeria/mosquees`](packages/mosquees) |
| **Boutiques Djezzy** | 128 | points de vente géolocalisés avec catégorie, horaires et rattachement commune/wilaya (djezzy.dz). [`@geoalgeria/djezzy`](packages/djezzy) |
| **Établissements de santé** | 657 | EPH · EPSP · EHS · CHU du Ministère de la Santé, bilingues, 587 géolocalisés via OSM + Wikidata, plus 2 enregistrements de site pour les autres emplacements du CHU de Béjaïa. [`@geoalgeria/sante`](packages/sante) |
| **Cliniques et structures de soins** | 1 902 | Polycliniques, salles de soins, centres de santé, maternités et cliniques privées depuis OpenStreetMap, classées par type, bilingues, 66 wilayas. Le volet communautaire à côté du registre `sante`, jamais additionné avec lui. [`@geoalgeria/cliniques`](packages/cliniques) |
| **Unités de la Protection Civile** | 880 | Unités de secours (incendie & secours) de la DGPC sur tout le territoire, nommées en arabe, adresse/téléphone/fax, palier de statut, toutes géolocalisées, source officielle primaire (dgpc.dz), rattachement wilaya post-réforme 2026. [`@geoalgeria/protection-civile`](packages/protection-civile) |
| **Lieux culturels** | 1 081 | Sites protégés, musées, théâtres, bibliothèques + établissements culturels du Ministère de la Culture, bilingues, tous géolocalisés, 66 wilayas. [`@geoalgeria/culture`](packages/culture) |
| **Institutions agricoles** | 196 | Directions des services agricoles (DSA), conservations des forêts, instituts de recherche/formation, chambres d'agriculture, offices et groupes publics du Ministère de l'Agriculture, bilingues, géolocalisées, 58 wilayas. [`@geoalgeria/agriculture`](packages/agriculture) |
| **Écoles** | 11 844 | Écoles primaires, CEM, lycées et préscolaires classées par cycle depuis OpenStreetMap, bilingues, les 69 wilayas. [`@geoalgeria/ecoles`](packages/ecoles) |
| **Gares routières** | 74 | Gares routières SOGRAL sur 52 wilayas, noms, adresses, superficies, coordonnées. [`@geoalgeria/gares-routieres`](packages/gares-routieres) |
| **Rail & transport urbain** | 691 | nœuds train, tram, métro, téléphérique & télécabine (SNTF / SETRAM / SEMA), composite Wikidata + OSM, bilingue, 52 wilayas. [`@geoalgeria/ferroviaire`](packages/ferroviaire) |
| **Lignes de bus urbaines/suburbaines** | 184 | 16 exploitants, 76 tracés, 128 directions, 1 599 stations. [`@geoalgeria/buses`](packages/buses) |
| **Autoroutes** | 8 | autoroutes numérotées A1 à A102 de l'arrêté du 29 mars 2022, tracées en lignes depuis OpenStreetMap, 1 421 km sur 23 wilayas, noms en fr/ar/en. [`@geoalgeria/roads`](packages/roads) |
| **Routes nationales** | 198 | de la RN 1 à la RN 127, tracées en lignes depuis OpenStreetMap, 32 067 km sur les 69 wilayas, 21 avec le décret qui les a classées, noms en fr/ar/en. [`@geoalgeria/roads`](packages/roads) |
| **Routes en travaux** | 10 | routes de type autoroutier en construction, avec longueur officielle, sections achevées et état des travaux, chaque fait daté et sourcé. [`@geoalgeria/roads`](packages/roads) |
| **Pharmacies** | 3 807 | officines géolocalisées depuis OpenStreetMap, bilingues si nommées, rattachées commune/wilaya. [`@geoalgeria/pharmacies`](packages/pharmacies) |
| **Fabricants pharmaceutiques** | 171 | fabricants agréés de médicaments & dispositifs médicaux du registre du Ministère de l'Industrie Pharmaceutique, géolocalisés. [`@geoalgeria/industrie-pharmaceutique`](packages/industrie-pharmaceutique) |
| **Points de vente Ooredoo** | 572 | Espaces Ooredoo, City Shops & Espaces Services avec coordonnées réelles, rattachés commune/wilaya (ooredoo.dz). [`@geoalgeria/ooredoo`](packages/ooredoo) |

Formats : **JSON · CSV · GeoJSON · SQL · TypeScript**. Le paquet npm contient tous les formats (JSON, CSV, GeoJSON, SQL), et chaque [release GitHub](https://github.com/yasserstudio/geoalgeria/releases) contient un zip de chaque paquet qu'elle modifie.

> À jour avec la **Loi n° 26-06** (nouvelle organisation territoriale), [*Journal Officiel* n° 25 du 5 avril 2026](https://www.joradp.dz/FTP/jo-francais/2026/F2026025.pdf), ainsi que la réforme de 2019 (Loi 19-12).

## GeoAlgeria comparé à leblad et algeria-cities

leblad et algeria-cities sont deux autres jeux de données ouverts sur les wilayas et les communes d'Algérie. Nous avons vérifié les deux dépôts le 24 décembre 2026.

| | geoalgeria | [leblad](https://github.com/dzcode-io/leblad) | [algeria-cities](https://github.com/othmanus/algeria-cities) |
|---|:---:|:---:|:---:|
| Wilayas couvertes | **69** (réforme 2026) | 48 | 58 |
| Daïras avec leurs propres enregistrements | ✅ | ✅ | ❌ (nom seul) |
| Codes postaux | ✅ | ✅ | ✅ |
| Coordonnées par commune | ✅ | ❌ | ❌ |
| Bureaux de poste et DAB | ✅ | ❌ | ❌ |
| Paquet npm | ✅ | ✅ | ❌ |
| Types TypeScript | ✅ | ❌ | ❌ |
| Formats | JSON, CSV, GeoJSON, SQL | JSON | JSON, CSV, SQL, PHP, XLSX, Dart |
| Contrôles automatiques en CI | ✅ | ✅ | ❌ |
| Dernier commit | décembre 2026 | mars 2022 | avril 2021 |

[Voir la comparaison complète →](https://geoalgeria.com/compare)

## À qui ça s'adresse

- **E-commerce / COD**: cascades d'adresses wilaya → daïra → commune, validation des codes postaux et configuration des zones de livraison correspondant à ce que les transporteurs utilisent réellement.
- **Cartes et SIG**: GeoJSON prêt à l'emploi avec un point et un contour pour chacune des 1 541 communes, modélisé correctement à travers les deux réformes.
- **Recherche, données publiques et projets civiques**: données de référence propres, structurées, sourcées et versionnées au lieu de PDF.
- **Tout projet utilisant des données algériennes**: un seul install, types inclus.

## Paquets

| Paquet | npm | Description |
| --- | --- | --- |
| [`packages/dataset`](packages/dataset) | [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) | Wilayas, daïras, communes + données postales consolidées |
| [`packages/poste`](packages/poste) | [`@geoalgeria/poste`](https://www.npmjs.com/package/@geoalgeria/poste) | Bureaux de poste et DAB d'Algérie Poste |
| [`packages/emploi`](packages/emploi) | [`@geoalgeria/emploi`](https://www.npmjs.com/package/@geoalgeria/emploi) | Agences d'emploi (AWEM + ALEM) de l'ANEM |
| [`packages/mobilis`](packages/mobilis) | [`@geoalgeria/mobilis`](https://www.npmjs.com/package/@geoalgeria/mobilis) | Agences Mobilis et points de vente agréés |
| [`packages/telecom`](packages/telecom) | [`@geoalgeria/telecom`](https://www.npmjs.com/package/@geoalgeria/telecom) | Couverture 5G multi-opérateurs (Djezzy, Mobilis, Ooredoo) |
| [`packages/aviation`](packages/aviation) | [`@geoalgeria/aviation`](https://www.npmjs.com/package/@geoalgeria/aviation) | Aéroports civils de l'ANAC + OurAirports, noms, codes OACI + IATA, coordonnées, plus le réseau des lignes directes, internationales et intérieures |
| [`packages/banques`](packages/banques) | [`@geoalgeria/banques`](https://www.npmjs.com/package/@geoalgeria/banques) | Les 21 banques agréées + institutions financières et 1 704 agences (RIB, SWIFT, propriété, coordonnées) |
| [`packages/livraison`](packages/livraison) | [`@geoalgeria/livraison`](https://www.npmjs.com/package/@geoalgeria/livraison) | Registre des transporteurs + 650 bureaux de retrait géocodés et couverture par transporteur (Yalidine, Guepex, Anderson, Noest, Maystro, ZR Express, Swift Express, HHD Express et 4 autres) |
| [`packages/jeunesse`](packages/jeunesse) | [`@geoalgeria/jeunesse`](https://www.npmjs.com/package/@geoalgeria/jeunesse) | Établissements de jeunesse du Ministère de la Jeunesse et des Sports (2 334 dans 69 wilayas) |
| [`packages/sports`](packages/sports) | [`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports) | Installations sportives du Ministère de la Jeunesse et des Sports, 5 229 dans 69 wilayas, 28 types, avec capacité, accessibilité PMR et coordonnées |
| [`packages/enseignement-superieur`](packages/enseignement-superieur) | [`@geoalgeria/enseignement-superieur`](https://www.npmjs.com/package/@geoalgeria/enseignement-superieur) | Réseau de l'enseignement supérieur du MESRS, universités, grandes écoles, ENS et centres + 19 établissements privés et 34 relevant d'autres ministères (171), avec sites web officiels et coordonnées |
| [`packages/tourisme`](packages/tourisme) | [`@geoalgeria/tourisme`](https://www.npmjs.com/package/@geoalgeria/tourisme) | Infrastructure touristique, 4 241 hôtels, attractions, sites historiques, sources thermales et parcs géocodés (ASAL, OSM, Wikidata) |
| [`packages/formation-professionnelle`](packages/formation-professionnelle) | [`@geoalgeria/formation-professionnelle`](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle) | Formation professionnelle, 1 963 CFPA, INSFP, IFEP, IEP, DFEP et centres privés du MFEP (takwin.dz), avec capacité, internat et coordonnées |
| [`packages/djezzy`](packages/djezzy) | [`@geoalgeria/djezzy`](https://www.npmjs.com/package/@geoalgeria/djezzy) | Boutiques Djezzy, 128 points de vente géolocalisés de djezzy.dz, avec catégorie, horaires et rattachement commune/wilaya |
| [`packages/mosquees`](packages/mosquees) | [`@geoalgeria/mosquees`](https://www.npmjs.com/package/@geoalgeria/mosquees) | Mosquées d'Algérie, 20 759 géolocalisées, un composite Wikidata + OpenStreetMap avec noms arabes & français, dénomination et rattachement commune/wilaya |
| [`packages/sante`](packages/sante) | [`@geoalgeria/sante`](https://www.npmjs.com/package/@geoalgeria/sante) | Établissements de santé publics, 657 du Ministère de la Santé (EPH, EPSP, EHS, CHU), bilingues, géolocalisés via OSM + Wikidata avec rattachement commune/wilaya |
| [`packages/cliniques`](packages/cliniques) | [`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques) | Cliniques et structures de soins, 1 902 géolocalisées depuis OpenStreetMap sur 66 wilayas, classées par type (polyclinique/salle de soins/centre de santé/maternité/clinique), bilingues, avec secteur, spécialité, téléphone & horaires si renseignés ; le volet communautaire du secteur santé, dont tout élément OSM référencé par `sante` est exclu |
| [`packages/culture`](packages/culture) | [`@geoalgeria/culture`](https://www.npmjs.com/package/@geoalgeria/culture) | Atlas culturel, 1 081 lieux du Ministère de la Culture (sites protégés, musées, théâtres, bibliothèques, établissements culturels), bilingues, entièrement géolocalisés avec rattachement commune/wilaya |
| [`packages/agriculture`](packages/agriculture) | [`@geoalgeria/agriculture`](https://www.npmjs.com/package/@geoalgeria/agriculture) | Institutions du secteur agricole, 196 du Ministère de l'Agriculture réparties en 7 réseaux (DSA, conservations des forêts, instituts de recherche/formation, chambres d'agriculture, offices et groupes publics), bilingues, géolocalisées avec rattachement commune/wilaya |
| [`packages/ecoles`](packages/ecoles) | [`@geoalgeria/ecoles`](https://www.npmjs.com/package/@geoalgeria/ecoles) | Écoles, 11 844 écoles et préscolaires depuis OpenStreetMap, classées par cycle (primaire/moyen/secondaire/préscolaire), bilingues, les 69 wilayas, avec rattachement commune/wilaya |
| [`packages/gares-routieres`](packages/gares-routieres) | [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) | Gares routières, 74 gares SOGRAL sur 52 wilayas, géolocalisées avec superficies et rattachement commune/wilaya |
| [`packages/ferroviaire`](packages/ferroviaire) | [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire) | Rail & transport urbain, 691 nœuds train/tram/métro/téléphérique/télécabine (SNTF/SETRAM/SEMA), composite Wikidata + OSM, bilingue FR/AR |
| [`packages/buses`](packages/buses) | [`@geoalgeria/buses`](https://www.npmjs.com/package/@geoalgeria/buses) | 184 lignes urbaines/suburbaines, 76 tracés et 1 599 stations pour 16 exploitants |
| [`packages/roads`](packages/roads) | [`@geoalgeria/roads`](https://www.npmjs.com/package/@geoalgeria/roads) | Les routes en lignes : les 8 autoroutes numérotées (1 421 km), 198 routes nationales (32 067 km) et 10 routes en travaux |
| [`packages/industrie-pharmaceutique`](packages/industrie-pharmaceutique) | [`@geoalgeria/industrie-pharmaceutique`](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique) | Fabricants pharmaceutiques, 171 fabricants agréés de médicaments (PP) & dispositifs médicaux (DM) du registre du Ministère de l'Industrie Pharmaceutique, bilingues, géolocalisés au centroïde commune/wilaya |
| [`packages/pharmacies`](packages/pharmacies) | [`@geoalgeria/pharmacies`](https://www.npmjs.com/package/@geoalgeria/pharmacies) | Pharmacies (officines), 3 807 géolocalisées sur 67 wilayas depuis OpenStreetMap, bilingues si nommées, avec téléphone/horaires/dispensing si renseignés & rattachement commune/wilaya |
| [`packages/protection-civile`](packages/protection-civile) | [`@geoalgeria/protection-civile`](https://www.npmjs.com/package/@geoalgeria/protection-civile) | Unités de la Protection Civile (incendie & secours), 880 unités de la DGPC sur tout le territoire, nommées en arabe, avec adresse/téléphone/fax & un palier de statut, toutes géolocalisées, source officielle primaire (dgpc.dz) ; wilaya recalculée sur les 69 limites post-réforme 2026 |
| [`packages/ooredoo`](packages/ooredoo) | [`@geoalgeria/ooredoo`](https://www.npmjs.com/package/@geoalgeria/ooredoo) | Points de vente Ooredoo, 572 EO / City Shop / Espace Services avec coordonnées réelles & rattachement commune/wilaya (ooredoo.dz) ; complète le trio télécom |
| [`packages/transport`](packages/transport) | [`@geoalgeria/transport`](https://www.npmjs.com/package/@geoalgeria/transport) | Parapluie, installe aviation + ferroviaire + gares-routieres + buses + roads en une fois |
| [`packages/pharma`](packages/pharma) | [`@geoalgeria/pharma`](https://www.npmjs.com/package/@geoalgeria/pharma) | Parapluie, installe industrie-pharmaceutique + pharmacies en une fois |
| [`packages/normalize`](packages/normalize) | [`@geoalgeria/normalize`](https://www.npmjs.com/package/@geoalgeria/normalize) | Clés de recherche des noms de lieux algériens, la clé conservatrice, la clé souple, le découpage en mots et leur corpus de référence ; code seul, sans dépendances, pour que tous les index plient un nom de la même façon |

[Parcourir tous les paquets →](https://geoalgeria.com/data) · [Documentation API et référence des champs →](https://geoalgeria.com/data/docs)

## Contrat de données

Depuis la **v2.0.0**, tous les paquets sectoriels partagent un même contrat d'enregistrement canonique, défini par le paquet interne [`@geoalgeria/schema`](packages/schema), une dépendance de développement utilisée par chaque générateur, jamais publiée sur npm.

Chaque enregistrement suit la même forme :

- `wilaya_code` est une **chaîne** complétée par des zéros (`"16"`) ; le rattachement à la commune se fait via `commune_code` + `commune` ; les coordonnées sont `lat` / `lng` (deux nombres, ou deux `null`).
- Les identifiants externes sont regroupés sous `refs` (`osm`, `wikidata`, …).
- `geo_precision` vaut strictement `exact | approximate | null`, `null` exactement lorsqu'il n'y a pas de coordonnée, avec la méthode de géocodage dans `geo_method`.

Des artefacts lisibles par machine les accompagnent : un catalogue racine [`index.json`](index.json), un descripteur `schema.org/Dataset` (`dataset-metadata.json`) dans chaque paquet porteur de données (le paquet `@geoalgeria/normalize`, code seul, n'en porte pas), et les 69 polygones de limites des wilayas dans le paquet principal, sous [`data/geojson/wilaya-boundaries.geojson`](packages/dataset/data/geojson/wilaya-boundaries.geojson) (qualité d'affichage), ainsi que ces 69 wilayas reconstituées à partir des communes sous [`wilaya-boundaries-detailed.geojson`](packages/dataset/data/geojson/wilaya-boundaries-detailed.geojson) et les limites des 1 541 communes sous [`data/geojson/commune-boundaries.geojson`](packages/dataset/data/geojson/commune-boundaries.geojson), avec un fichier par wilaya dans `commune-boundaries/<wilaya_code>.geojson` (OpenStreetMap, ODbL).

Un identifiant publié est une clé de jointure : il n'est jamais réutilisé. Un
enregistrement qui quitte un paquet laisse son identifiant dans le
`data/retired-ids.json` de ce paquet, réservé définitivement, et lorsque deux
enregistrements sont fusionnés en un seul, la table `migrations` du registre
indique aussi où sont passées les données de l'identifiant absorbé :
`merged_into` nomme l'enregistrement qui les porte désormais, avec une note et,
quand la source en fournit, les identifiants d'origine que la paire représentait.
Un consommateur qui détient un ancien identifiant peut le suivre au lieu de
simplement le voir disparaître.

Un paquet est antérieur au contrat, le jeu de données principal `geoalgeria` (divisions administratives, pas des GeoRecords ; marqué `schema_version: null` dans le catalogue).

Vous migrez un paquet ? Voir [`packages/schema/MIGRATING.md`](packages/schema/MIGRATING.md).

## Utilisation sans npm

```html
<!-- via le CDN jsDelivr, sans installation -->
<script>
  fetch("https://cdn.jsdelivr.net/npm/geoalgeria/data/ecommerce/communes.json")
    .then((r) => r.json())
    .then((communes) => { /* construisez votre menu déroulant */ });
</script>
```

Vous préférez les fichiers ? Téléchargez les **CSV / GeoJSON / SQL** dans le zip du paquet, sur la dernière [release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui l'a modifié, ou parcourez [`packages/dataset/data/`](packages/dataset/data).

## La suite

L'objectif est de devenir la référence ouverte la plus complète pour les données de l'Algérie, tenue à jour à chaque réforme administrative. Les divisions administratives et les données postales sont venues en premier. D'autres types de données s'ajoutent à mesure que des sources deviennent disponibles.

Suivez ou mettez une ⭐ au repo, et [ouvrez une discussion](https://github.com/yasserstudio/geoalgeria/discussions) pour demander un jeu de données.

## Contribuer

Les corrections et ajouts sont les bienvenus, voir [CONTRIBUTING.md](CONTRIBUTING.md) et notre [code de conduite](CODE_OF_CONDUCT.md). Les bonnes premières contributions nécessitent généralement juste un lien source ou une coordonnée de commune manquante. Des données incorrectes ? [Ouvrez une issue](https://github.com/yasserstudio/geoalgeria/issues/new/choose).

## Versionnage et releases

GeoAlgeria est publié par lots, pour le site et les données ensemble. Le numéro indique l'année et le lot : `2026.21`. Chaque [release](https://github.com/yasserstudio/geoalgeria/releases) explique ce qui a changé et si vous avez quelque chose à faire.

Chaque paquet npm garde sa propre version sémantique, gérée automatiquement avec [Changesets](https://github.com/changesets/changesets). Voir [`RELEASING.md`](RELEASING.md) et le `CHANGELOG.md` de chaque paquet.

## Sponsoriser

GeoAlgeria est gratuit. Le code est sous licence MIT et chaque paquet indique ses propres conditions de données. Si ça vous fait gagner du temps, [**sponsorisez sa maintenance**](https://github.com/sponsors/yasserstudio), ça finance la mise à jour des données et l'extension de la couverture.

## Licence et avertissement

**Code :** [MIT](LICENSE). **Données :** trois classes. Données ouvertes sous ODbL, pour les paquets construits sur OpenStreetMap. Listes publiques factuelles de ministères et d'organismes, que vous réutilisez en citant la source (aucune licence ouverte n'est accordée). Enregistrements appartenant aux opérateurs (Algérie Poste, SOGRAL, opérateurs télécoms, banques, sociétés de livraison, DGPC), redistribués pour référence selon les conditions de l'opérateur.

Le `package.json` de chaque paquet déclare ses conditions exactes (une expression SPDX, ou `SEE LICENSE IN LICENSE`) et son propre fichier `LICENSE` porte les conditions de données en entier.

GeoAlgeria est un **projet indépendant, non affilié ni soutenu par** aucun organisme gouvernemental, régulateur, opérateur ou institution qu'il référence ; leurs noms et marques appartiennent à leurs propriétaires respectifs. Les données sont fournies **« en l'état », sans garantie, vérifiez auprès de la source officielle** avant de vous y fier, notamment pour les usages financiers, de paiement, KYC ou de conformité. Conditions complètes : **[DISCLAIMER](DISCLAIMER.md)**.

---

<div align="center">

Si GeoAlgeria vous a évité de copier-coller des wilayas depuis un PDF, **[mettez-lui une ⭐](https://github.com/yasserstudio/geoalgeria)**: ça aide le prochain développeur algérien à trouver des données propres.

<a href="https://yasser.studio"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/yasser-studio-logo-white.svg"><img src="./assets/yasser-studio-logo.svg" alt="Yasser's studio" height="44"></picture></a>

Réalisé par [Yasser's studio](https://yasser.studio) · [geoalgeria.com](https://geoalgeria.com) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.

</div>
