<div align="center">

**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<a href="https://geoalgeria.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/brand/logo/geoalgeria-logo-horizontal-white.png"><img src="./assets/brand/logo/geoalgeria-logo-horizontal.png" alt="GeoAlgeria" width="280"></picture></a>

<sub>by</sub><br>
<a href="https://yasser.studio"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/yasser-studio-logo-white.svg"><img src="./assets/yasser-studio-logo.svg" alt="Yasser's studio" height="28"></picture></a>

**The open dataset for Algeria, install it, don't scrape it.**

[![CI](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml/badge.svg)](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![npm downloads](https://img.shields.io/npm/dm/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![jsDelivr hits](https://img.shields.io/jsdelivr/npm/hm/geoalgeria)](https://www.jsdelivr.com/package/npm/geoalgeria)
[![GitHub stars](https://img.shields.io/github/stars/yasserstudio/geoalgeria?style=flat)](https://github.com/yasserstudio/geoalgeria)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

GeoAlgeria is an open dataset and interactive map of Algeria. It covers all 69 wilayas, 1,541 communes and more than 80,000 records, such as post offices, schools, mosques and hospitals. You can explore the data on the map at [geoalgeria.com](https://geoalgeria.com), or install it from npm as 27 data packages, each with its own sources and terms. [Yasser's studio](https://yasser.studio) builds and maintains it.

## The atlas

<a href="https://geoalgeria.com"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/atlas-home-dark.jpg">
  <img src="assets/screenshots/atlas-home-light.jpg" alt="The GeoAlgeria atlas at geoalgeria.com">
</picture></a>

**[geoalgeria.com](https://geoalgeria.com)** puts more than 70,000 places on one interactive map, redrawn for the 69 wilayas.

- **[Cross-sector atlas](https://geoalgeria.com):** every sector on a single map, from post offices to mosques to hospitals, with a per-wilaya density view.
- **[Live wildfire map](https://geoalgeria.com/fires):** NASA FIRMS satellite hotspots alongside official Civil Protection bulletins, updated through the fire season (launched 23 July 2026).
- **[Flight routes globe](https://geoalgeria.com/flights):** every nonstop Air Algérie and Domestic Airlines route on a globe, marked verified, listed, or announced.
- **[Road map](https://geoalgeria.com/roads):** the 8 numbered motorways, 198 National roads and 10 roads under construction. Search by number or name to see the wilayas a road crosses.
- **[Pages by wilaya and commune](https://geoalgeria.com/wilaya):** one for each of the 69 wilayas and 1,541 communes, and 1,400+ pages that list one sector in one wilaya.
- **[Layer stacking](https://geoalgeria.com/explore):** switch sectors on and off and read them together on the same map.
- **Command-K search:** jump to any wilaya or commune straight from the keyboard.
- **Arabic, French, and English:** the entire interface, fully right-to-left in Arabic.
- **[Provenance on every record](https://geoalgeria.com/sources):** each point shows where it came from and when it last changed. See the [sources](https://geoalgeria.com/sources) and [changelog](https://geoalgeria.com/changelog).

<p align="center">
  <a href="https://geoalgeria.com/flights"><img src="assets/screenshots/phone-flights-light.jpg" alt="The flight routes globe on a phone" width="32%"></a>
  <a href="https://geoalgeria.com/pharmacies"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/phone-pharmacies-dark.jpg">
    <img src="assets/screenshots/phone-pharmacies-light.jpg" alt="The pharmacy map on a phone" width="32%">
  </picture></a>
  <a href="https://geoalgeria.com/ar/commune/16-casbah"><img src="assets/screenshots/phone-commune-casbah.jpg" alt="The Casbah commune page in Arabic on a phone" width="32%"></a>
</p>

## The data

Algeria has had **69 wilayas since April 2026**, when Law n° 26-06 added 11 to the previous 58. Lists made before then stop at 58, or at 48 if they predate the 2019 reform.

The `geoalgeria` package covers all 69, with Algérie Poste postal codes, coordinates, Arabic and French names, post offices and ATMs. It ships as JSON, CSV, GeoJSON and SQL, with TypeScript types. The code is MIT, each package states its own data terms, and CI validates every commit.

```bash
npm install geoalgeria
```

```js
const dz = require("geoalgeria");
// or, in an ESM app or with a bundler: import dz from "geoalgeria";

dz.wilayas;                       // all 69 wilayas
dz.getCommunesByWilaya(16);       // 57 communes in Algiers
dz.findByPostalCode("16000");     // → commune, daira, wilaya
dz.getPostOfficesByCommune(1731); // real Algérie Poste offices
```

A bundler (Next.js, Vite, webpack) includes all twelve JSON files, the post office and ATM mirrors among them. If you need one part only, import its file on its own: `import communes from "geoalgeria/data/ecommerce/communes.json"` in a bundler, or with `with { type: "json" }` in plain Node. In TypeScript the default import needs `esModuleInterop`; `import dz = require("geoalgeria")` does not.

### Search, wilaya lineage and dairas

```js
// Search: Wilayas, then Dairas, then Communes, in French or Arabic (Node 20.19+ or a bundler)
dz.search("ورقلة");
// [{ type: "wilaya", code: 30, name_fr: "Ouargla", name_ar: "ورقلة", wilaya_code: 30, match: "exact" },
//  { type: "daira", code: 335, ... }, { type: "commune", code: 3001, ... }]
dz.search("bejaia", { types: ["commune"], limit: 5 });
// [{ type: "commune", code: 601, name_fr: "Bejaia", name_ar: "بجاية", wilaya_code: 6, match: "exact" }]

// Wilaya lineage: the wilaya each commune was in on the 58- and 48-wilaya maps
const touggourt = dz.communes.find((c) => c.code_commune === 5501);
touggourt.wilaya_code;     // 55
touggourt.wilaya_code_58;  // 55
touggourt.wilaya_code_48;  // 30, Ouargla before 2019
dz.wilayaLineage.wilayas;  // each wilaya's two old codes, with the article of law behind them
dz.burnedArea.wilayas;     // hectares burned per wilaya and month since 2001

// Dairas: Arabic name, how far the commune list is checked, and the communes in it
const daira = dz.dairas.find((d) => d.id === 515);
daira.name_ar;         // "تقرت"
daira.audit.status;    // "decree_table", "agrees_1991", or null when not graded yet
daira.audit.citation;  // decree 21-198 of 2021: article, page and the Journal officiel PDF
daira.communes;        // [5501, 5503, 5504, 5505]: Touggourt, Nezla, Tebesbest, Zaouia El Abidia
daira.seat_commune_code; // 5501, the commune Touggourt
daira.kind;            // "daira" ("circonscription" in Algiers)
```

Accents, case and hamza forms never stop a match. Each result's `match` is `exact`, `prefix` (the start of a name) or `loose` (ى read as ي, ة as ه), and a former name finds the record too, with `matched: "former"`. Daira lists come from the decrees in the *Journal officiel* ([ADR 0006](docs/adr/0006-dairas-from-the-decrees.md)).

Python has the same wilayas, dairas and communes, with no dependencies:

```bash
pip install geoalgeria
```

```python
import geoalgeria

geoalgeria.search("ورقلة")[0]["name_fr"]   # 'Ouargla', harakat optional
geoalgeria.communes(16)                   # communes of Algiers
geoalgeria.commune(101)["postal_code"]    # '01000'
```

## What's inside

| | Count | |
|---|---|---|
| **Wilayas** | 69 | provinces (2019 + 2026 reforms), each with its capital commune (chef-lieu) |
| **Dairas** | 551 | each with its Arabic name, member communes and seat commune; the 13 of Algiers are circonscriptions administratives |
| **Communes** | 1,541 | bilingual FR/AR, postal codes, coordinates, OpenStreetMap + Wikidata links |
| **Commune outlines** | 1,541 | one polygon per commune, also cut into one file per wilaya (OpenStreetMap, ODbL) |
| **Post offices** | 3,907 | real Algérie Poste codes, coordinates |
| **ATMs** | 2,022 | Algérie Poste GAB network |
| **Employment agencies** | 331 | ANEM: 58 AWEM + 273 ALEM. [`@geoalgeria/emploi`](packages/emploi) |
| **Mobilis network** | 12,344 | 164 agencies + 12,180 points of sale. [`@geoalgeria/mobilis`](packages/mobilis) |
| **5G coverage** | 4,092 | Djezzy + Mobilis + Ooredoo 5G sites. [`@geoalgeria/telecom`](packages/telecom) |
| **Civil airports** | 36 | ANAC + OurAirports: names, ICAO + IATA codes, contacts, coordinates. [`@geoalgeria/aviation`](packages/aviation) |
| **Nonstop routes** | 284 | Air Algérie's international and domestic network and Domestic Airlines' legs inside Algeria, as directional legs, each with an operator, an evidence tier and a citation list. [`@geoalgeria/aviation`](packages/aviation) |
| **Banks & branches** | 1,704 | all 21 licensed banks + 8 institutions; branches with RIB/SWIFT codes, ownership, coordinates. [`@geoalgeria/banques`](packages/banques) |
| **Delivery carriers** | 650 | 18-carrier registry + 650 geocoded stop-desks across 64 wilayas (Yalidine, Guepex, Anderson, Noest, Maystro, ZR Express, Swift Express, HHD Express and 4 more). [`@geoalgeria/livraison`](packages/livraison) |
| **Youth establishments** | 2,334 | maisons de jeunes, complexes sportifs de proximité, salles polyvalentes, auberges, cultural & science centers & more across 69 wilayas (Ministry of Youth and Sports). [`@geoalgeria/jeunesse`](packages/jeunesse) |
| **Sports facilities** | 5,229 | stadiums, pools, proximity fields, athletics tracks, courts & more (28 types) across 69 wilayas (Ministry of Youth and Sports). [`@geoalgeria/sports`](packages/sports) |
| **Higher education** | 171 | universities, grandes écoles, ENS, centres + 19 private & 34 other-ministry institutions across 51 wilayas, with official websites (MESRS). [`@geoalgeria/enseignement-superieur`](packages/enseignement-superieur) |
| **Tourism** | 4,241 | 1,564 hotels, 1,192 attractions, 1,176 historic sites, 282 thermal springs (ASAL), 27 national parks. [`@geoalgeria/tourisme`](packages/tourisme) |
| **Vocational training** | 1,963 | 857 CFPA + 182 INSFP + 754 private accredited + 58 DFEPs + more across all 69 current wilayas (MFEP / takwin.dz). [`@geoalgeria/formation-professionnelle`](packages/formation-professionnelle) |
| **Mosques** | 20,759 | Wikidata + OpenStreetMap composite, Arabic & French names, denomination, all 69 wilayas. [`@geoalgeria/mosquees`](packages/mosquees) |
| **Djezzy boutiques** | 128 | geocoded retail stores with category, hours & commune/wilaya linkage (djezzy.dz). [`@geoalgeria/djezzy`](packages/djezzy) |
| **Health establishments** | 657 | EPH · EPSP · EHS · CHU from the Ministry of Health, bilingual, 587 geocoded via OSM + Wikidata, plus 2 site records for the other premises of CHU Béjaïa. [`@geoalgeria/sante`](packages/sante) |
| **Clinics & care facilities** | 1,902 | Polycliniques, salles de soins, centres de santé, maternités & private clinics from OpenStreetMap, classified by type, bilingual, 66 wilayas. The community tier beside the `sante` registry, never summed with it. [`@geoalgeria/cliniques`](packages/cliniques) |
| **Civil protection units** | 880 | DGPC fire & rescue units nationwide, Arabic-named, address/phone/fax, status tier, all geocoded, official-primary (dgpc.dz), post-2026-reform wilaya linkage. [`@geoalgeria/protection-civile`](packages/protection-civile) |
| **Cultural places** | 1,081 | Protected sites, museums, theatres, libraries + cultural establishments from the Ministry of Culture, bilingual, all geocoded, 66 wilayas. [`@geoalgeria/culture`](packages/culture) |
| **Agriculture institutions** | 196 | Services directorates (DSA), forest conservations, research/training institutes, chambers of agriculture, public offices & groups from the Ministry of Agriculture, bilingual, geocoded, 58 wilayas. [`@geoalgeria/agriculture`](packages/agriculture) |
| **Schools** | 11,844 | Primaires, CEM, lycées & préscolaires classified by cycle from OpenStreetMap, bilingual, all 69 wilayas. [`@geoalgeria/ecoles`](packages/ecoles) |
| **Intercity bus stations** | 74 | SOGRAL gares routières across 52 wilayas, names, addresses, surface areas, coordinates. [`@geoalgeria/gares-routieres`](packages/gares-routieres) |
| **Rail & urban transit** | 691 | train, tram, metro, aerial-tramway & gondola nodes (SNTF / SETRAM / SEMA), Wikidata + OSM composite, bilingual, 52 wilayas. [`@geoalgeria/ferroviaire`](packages/ferroviaire) |
| **Urban/suburban bus Lines** | 184 | 16 Operators, 76 shapes, 128 Directions, 1,599 Stations. [`@geoalgeria/buses`](packages/buses) |
| **Motorways** | 8 | numbered motorways A1 to A102 from the Arrêté of 29 March 2022, drawn as lines from OpenStreetMap, 1,421 km across 23 wilayas, names in en/fr/ar. [`@geoalgeria/roads`](packages/roads) |
| **National roads** | 198 | routes nationales RN 1 to RN 127 as lines from OpenStreetMap, 32,067 km across the 69 wilayas, 21 with the décret that classified them, names in en/fr/ar. [`@geoalgeria/roads`](packages/roads) |
| **Roads under construction** | 10 | motorway-class roads being built, with official lengths, finished sections and works status, each dated and sourced. [`@geoalgeria/roads`](packages/roads) |
| **Pharmacies** | 3,807 | officines geocoded from OpenStreetMap, bilingual where named, wilaya/commune-linked. [`@geoalgeria/pharmacies`](packages/pharmacies) |
| **Pharma manufacturers** | 171 | approved medicine & medical-device makers from the Ministry of Pharmaceutical Industry register, geocoded. [`@geoalgeria/industrie-pharmaceutique`](packages/industrie-pharmaceutique) |
| **Ooredoo stores** | 572 | Espaces Ooredoo, City Shops & Espaces Services with real coordinates, wilaya/commune-linked (ooredoo.dz). [`@geoalgeria/ooredoo`](packages/ooredoo) |

Formats: **JSON · CSV · GeoJSON · SQL · TypeScript**. The npm package ships every format (JSON, CSV, GeoJSON, SQL), and each [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases) has a zip of every package it changed.

> Current to **Law n° 26-06** (new territorial organization), [*Journal Officiel* n° 25 of 5 April 2026](https://www.joradp.dz/FTP/jo-francais/2026/F2026025.pdf), plus the 2019 reform (Law 19-12).

## How GeoAlgeria compares with leblad and algeria-cities

leblad and algeria-cities are two other open datasets of Algeria's wilayas and communes. We checked both repositories on 24 December 2026.

| | geoalgeria | [leblad](https://github.com/dzcode-io/leblad) | [algeria-cities](https://github.com/othmanus/algeria-cities) |
|---|:---:|:---:|:---:|
| Wilayas covered | **69** (2026 reform) | 48 | 58 |
| Dairas as their own records | ✅ | ✅ | ❌ (name only) |
| Postal codes | ✅ | ✅ | ✅ |
| Coordinates per commune | ✅ | ❌ | ❌ |
| Post offices and ATMs | ✅ | ❌ | ❌ |
| npm package | ✅ | ✅ | ❌ |
| TypeScript types | ✅ | ❌ | ❌ |
| Formats | JSON, CSV, GeoJSON, SQL | JSON | JSON, CSV, SQL, PHP, XLSX, Dart |
| Automated checks in CI | ✅ | ✅ | ❌ |
| Last commit | December 2026 | March 2022 | April 2021 |

[See the full comparison →](https://geoalgeria.com/compare)

## Who it's for

- **E-commerce / COD**: wilaya → daira → commune address cascades, postal-code validation, and shipping-zone config that matches what carriers actually use.
- **Maps & GIS**: drop-in GeoJSON with a point and an outline for each of the 1,541 communes, modeled correctly through both reforms.
- **Research, open data & civic projects**: clean, structured, sourced, and versioned reference data instead of PDFs.
- **Any project using Algerian data**: one install, types included.

## Packages

| Package | npm | What |
| --- | --- | --- |
| [`packages/dataset`](packages/dataset) | [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) | Wilayas, dairas, communes + structured postal data |
| [`packages/poste`](packages/poste) | [`@geoalgeria/poste`](https://www.npmjs.com/package/@geoalgeria/poste) | Standalone post offices & ATMs from Algérie Poste |
| [`packages/emploi`](packages/emploi) | [`@geoalgeria/emploi`](https://www.npmjs.com/package/@geoalgeria/emploi) | Standalone employment agencies (AWEM + ALEM) from ANEM |
| [`packages/mobilis`](packages/mobilis) | [`@geoalgeria/mobilis`](https://www.npmjs.com/package/@geoalgeria/mobilis) | Standalone Mobilis agencies & approved points of sale |
| [`packages/telecom`](packages/telecom) | [`@geoalgeria/telecom`](https://www.npmjs.com/package/@geoalgeria/telecom) | Cross-operator 5G coverage (Djezzy + Mobilis + Ooredoo) |
| [`packages/aviation`](packages/aviation) | [`@geoalgeria/aviation`](https://www.npmjs.com/package/@geoalgeria/aviation) | Civil airports from ANAC + OurAirports, names, ICAO + IATA codes, coordinates, plus the nonstop route network, international and domestic |
| [`packages/banques`](packages/banques) | [`@geoalgeria/banques`](https://www.npmjs.com/package/@geoalgeria/banques) | All 21 licensed banks + financial institutions & 1,704 branches (RIB, SWIFT, ownership, coordinates) |
| [`packages/livraison`](packages/livraison) | [`@geoalgeria/livraison`](https://www.npmjs.com/package/@geoalgeria/livraison) | Delivery carrier registry + 650 geocoded stop-desks & per-carrier coverage (Yalidine, Guepex, Anderson, Noest, Maystro, ZR Express, Swift Express, HHD Express and 4 more) |
| [`packages/jeunesse`](packages/jeunesse) | [`@geoalgeria/jeunesse`](https://www.npmjs.com/package/@geoalgeria/jeunesse) | Youth establishments from the Ministry of Youth and Sports (2,334 across 69 wilayas) |
| [`packages/sports`](packages/sports) | [`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports) | Sports facilities from the Ministry of Youth and Sports, 5,229 across 69 wilayas, 28 types, with capacity, PMR access & coordinates |
| [`packages/enseignement-superieur`](packages/enseignement-superieur) | [`@geoalgeria/enseignement-superieur`](https://www.npmjs.com/package/@geoalgeria/enseignement-superieur) | Higher-education network from MESRS, universities, grandes écoles, ENS, centres + private & other-ministry institutions (171), with official websites & coordinates |
| [`packages/tourisme`](packages/tourisme) | [`@geoalgeria/tourisme`](https://www.npmjs.com/package/@geoalgeria/tourisme) | Tourism infrastructure, 4,241 geocoded hotels, attractions, historic sites, thermal springs & parks from ASAL, OSM & Wikidata |
| [`packages/formation-professionnelle`](packages/formation-professionnelle) | [`@geoalgeria/formation-professionnelle`](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle) | Vocational training, 1,963 CFPA, INSFP, IFEP, IEP, DFEPs & private centers from MFEP (takwin.dz), with capacity, boarding & coordinates |
| [`packages/djezzy`](packages/djezzy) | [`@geoalgeria/djezzy`](https://www.npmjs.com/package/@geoalgeria/djezzy) | Djezzy boutiques, 128 geocoded retail stores from djezzy.dz, with category, hours & commune/wilaya linkage |
| [`packages/mosquees`](packages/mosquees) | [`@geoalgeria/mosquees`](https://www.npmjs.com/package/@geoalgeria/mosquees) | Mosques of Algeria, 20,759 geocoded, a Wikidata + OpenStreetMap composite with Arabic & French names, denomination & commune/wilaya linkage |
| [`packages/sante`](packages/sante) | [`@geoalgeria/sante`](https://www.npmjs.com/package/@geoalgeria/sante) | Public health establishments, 657 from the Ministry of Health (EPH, EPSP, EHS, CHU), bilingual, geocoded via OSM + Wikidata with commune/wilaya linkage |
| [`packages/cliniques`](packages/cliniques) | [`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques) | Clinics & proximity-care facilities, 1,902 geocoded from OpenStreetMap across 66 wilayas, classified by type (polyclinique/salle de soins/centre de santé/maternité/clinique), bilingual, with sector, speciality, phone & hours where tagged; the OSM community tier of the health sector, and every OSM element `sante` references is excluded from it |
| [`packages/culture`](packages/culture) | [`@geoalgeria/culture`](https://www.npmjs.com/package/@geoalgeria/culture) | Cultural atlas, 1,081 places from the Ministry of Culture (protected sites, museums, theatres, libraries, cultural establishments), bilingual, fully geocoded with commune/wilaya linkage |
| [`packages/agriculture`](packages/agriculture) | [`@geoalgeria/agriculture`](https://www.npmjs.com/package/@geoalgeria/agriculture) | Agriculture-sector institutions, 196 from the Ministry of Agriculture across 7 networks (DSA, forest conservations, research/training institutes, chambers of agriculture, public offices & groups), bilingual, geocoded with commune/wilaya linkage |
| [`packages/ecoles`](packages/ecoles) | [`@geoalgeria/ecoles`](https://www.npmjs.com/package/@geoalgeria/ecoles) | Schools, 11,844 schools & kindergartens from OpenStreetMap, classified by cycle (primaire/moyen/secondaire/préscolaire), bilingual, all 69 wilayas, with commune/wilaya linkage |
| [`packages/gares-routieres`](packages/gares-routieres) | [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) | Intercity bus stations, 74 SOGRAL gares routières across 52 wilayas, geocoded with surfaces & commune/wilaya linkage |
| [`packages/ferroviaire`](packages/ferroviaire) | [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire) | Rail & urban transit, 691 train/tram/metro/aerial/gondola nodes (SNTF/SETRAM/SEMA), Wikidata + OSM composite, bilingual FR/AR |
| [`packages/buses`](packages/buses) | [`@geoalgeria/buses`](https://www.npmjs.com/package/@geoalgeria/buses) | 184 reviewed urban/suburban Lines, 76 shapes and 1,599 Stations across 16 Operators |
| [`packages/roads`](packages/roads) | [`@geoalgeria/roads`](https://www.npmjs.com/package/@geoalgeria/roads) | Roads as lines: the 8 numbered motorways (1,421 km), 198 National roads (32,067 km) and 10 roads under construction |
| [`packages/industrie-pharmaceutique`](packages/industrie-pharmaceutique) | [`@geoalgeria/industrie-pharmaceutique`](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique) | Pharmaceutical manufacturers, 171 approved medicine (PP) & medical-device (DM) makers from the Ministry of Pharmaceutical Industry register, bilingual, geocoded to commune/wilaya centroid |
| [`packages/pharmacies`](packages/pharmacies) | [`@geoalgeria/pharmacies`](https://www.npmjs.com/package/@geoalgeria/pharmacies) | Pharmacies (officines), 3,807 geocoded across 67 wilayas from OpenStreetMap, bilingual where named, with phone/hours/dispensing where tagged & commune/wilaya linkage |
| [`packages/protection-civile`](packages/protection-civile) | [`@geoalgeria/protection-civile`](https://www.npmjs.com/package/@geoalgeria/protection-civile) | Civil protection (fire & rescue) units, 880 DGPC units nationwide, Arabic-named, with address/phone/fax & a status tier, all geocoded, official-primary (dgpc.dz); wilaya re-derived against the 69 post-2026-reform boundaries |
| [`packages/ooredoo`](packages/ooredoo) | [`@geoalgeria/ooredoo`](https://www.npmjs.com/package/@geoalgeria/ooredoo) | Ooredoo stores, 572 EO / City Shop / Espace Services with real coordinates & commune/wilaya linkage (ooredoo.dz); completes the telecom retail trio |
| [`packages/transport`](packages/transport) | [`@geoalgeria/transport`](https://www.npmjs.com/package/@geoalgeria/transport) | Umbrella, installs aviation + ferroviaire + gares-routieres + buses + roads in one step |
| [`packages/pharma`](packages/pharma) | [`@geoalgeria/pharma`](https://www.npmjs.com/package/@geoalgeria/pharma) | Umbrella, installs industrie-pharmaceutique + pharmacies in one step |
| [`packages/normalize`](packages/normalize) | [`@geoalgeria/normalize`](https://www.npmjs.com/package/@geoalgeria/normalize) | Search keys for Algerian place names, the Conservative key, the Loose key, the tokenizer and their Golden corpus; code only, zero dependencies, so every index folds a name the same way |

[Browse all packages →](https://geoalgeria.com/data) · [API docs & field reference →](https://geoalgeria.com/data/docs)

## Data contract

Since **v2.0.0**, every sector package shares one canonical record contract, defined by the internal [`@geoalgeria/schema`](packages/schema) package, a dev dependency used by each generator, never published to npm.

Every record follows the same shape:

- `wilaya_code` is a zero-padded **string** (`"16"`); commune linkage is `commune_code` + `commune`; coordinates are `lat` / `lng` (both numbers, or both `null`).
- External ids live under `refs` (`osm`, `wikidata`, …).
- `geo_precision` is strictly `exact | approximate | null`, `null` exactly when there is no coordinate, with the geocoding method in `geo_method`.

Machine-readable artifacts ride alongside: a root [`index.json`](index.json) catalog, a `schema.org/Dataset` descriptor (`dataset-metadata.json`) in each data-bearing package (the code-only `@geoalgeria/normalize` carries no dataset descriptor), and the 69 wilaya boundary polygons in the core package at [`data/geojson/wilaya-boundaries.geojson`](packages/dataset/data/geojson/wilaya-boundaries.geojson) (display-grade), plus the same 69 wilayas dissolved from the communes at [`wilaya-boundaries-detailed.geojson`](packages/dataset/data/geojson/wilaya-boundaries-detailed.geojson) and the 1,541 commune outlines at [`data/geojson/commune-boundaries.geojson`](packages/dataset/data/geojson/commune-boundaries.geojson), with one file per wilaya in `commune-boundaries/<wilaya_code>.geojson` (OpenStreetMap, ODbL).

Human-reviewed corrections use the same contract across packages. A package can
add `quality/overrides/<package>.json`; the canonical writer checks the expected
old values, requires public evidence for changes or exclusions, applies the
decision, and then runs the ordinary schema gate. See
[`quality/overrides/README.md`](quality/overrides/README.md). Health data is the
first pilot.

A published id is a join key, so it is never reused. A record that leaves a
package leaves its id in that package's `data/retired-ids.json`, reserved for
good, and where two records are merged into one the ledger's `migrations` map
also says where the absorbed id's data went: `merged_into` names the record that
carries it now, with a note and, where the upstream has them, the source ids the
pair stood for. A consumer holding an old id can follow it instead of only
finding it gone.

One package predates the contract, the core `geoalgeria` dataset (administrative divisions, not GeoRecords; marked `schema_version: null` in the catalog).

Migrating a package? See [`packages/schema/MIGRATING.md`](packages/schema/MIGRATING.md).

## Use without npm

```html
<!-- via jsDelivr CDN, no install -->
<script>
  fetch("https://cdn.jsdelivr.net/npm/geoalgeria/data/ecommerce/communes.json")
    .then((r) => r.json())
    .then((communes) => { /* build your dropdown */ });
</script>
```

Prefer files? Grab **CSV / GeoJSON / SQL** from the package's zip on the last [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases) that changed it, or browse [`packages/dataset/data/`](packages/dataset/data).

## Where this is going

The goal is to become the most complete open reference for Algeria's data, kept current through every administrative reform. Administrative divisions and postal data came first. More kinds of data join as sources become available.

Watch or ⭐ the repo to follow along, and [open a discussion](https://github.com/yasserstudio/geoalgeria/discussions) to request a dataset.

## Contributing

Corrections and additions are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md). What is planned and what is still open is in [`ROADMAP.md`](ROADMAP.md). Good first issues usually just need a source link or a missing commune coordinate. Found wrong data? [Open an issue](https://github.com/yasserstudio/geoalgeria/issues/new/choose).

## Versioning & releases

GeoAlgeria is released in batches, for the site and the data together. The number is the year and the batch: `2026.21`. Each [release](https://github.com/yasserstudio/geoalgeria/releases) says what changed and whether you need to do anything.

Each npm package keeps its own semantic version, automated with [Changesets](https://github.com/changesets/changesets). See [`RELEASING.md`](RELEASING.md) and each package's `CHANGELOG.md`.

## Sponsor

GeoAlgeria is free. The code is MIT and each package states its own data terms. If it saves you time, [**sponsor its maintenance**](https://github.com/sponsors/yasserstudio), it funds keeping the data current and expanding the coverage.

## Licence & disclaimer

**Code:** [MIT](LICENSE). **Data:** three classes. Open data under the ODbL, for the packages built on OpenStreetMap. Factual public listings from ministries and agencies, which you reuse with credit to the source (no open licence is granted). Operator-owned records (Algérie Poste, SOGRAL, telecom operators, banks, delivery companies, DGPC), redistributed for reference under the operator's terms.

Each package manifest declares its exact terms (an SPDX expression, or `SEE LICENSE IN LICENSE`) and its own `LICENSE` file carries the data terms in full.

GeoAlgeria is an **independent project, not affiliated with or endorsed by** any government body, regulator, operator, or institution it references; their names and marks belong to their respective owners. The data is provided **"as is", without warranty, verify against the official source** before relying on it, especially for financial, payment, KYC, or compliance use. Full terms: **[DISCLAIMER](DISCLAIMER.md)**.

---

<div align="center">

If GeoAlgeria saved you from copy-pasting wilayas out of a PDF, **[give it a ⭐](https://github.com/yasserstudio/geoalgeria)**: it helps the next Algerian developer find clean data.

<a href="https://yasser.studio"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/yasser-studio-logo-white.svg"><img src="./assets/yasser-studio-logo.svg" alt="Yasser's studio" height="44"></picture></a>

Made by [Yasser's studio](https://yasser.studio) · [geoalgeria.com](https://geoalgeria.com) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.

</div>
