[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/transport

**Le secteur des transports d'Algérie, une seule installation pour tous les modes.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/transport)](https://www.npmjs.com/package/@geoalgeria/transport)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

Un paquet parapluie qui ré-exporte tous les jeux de données transport de GeoAlgeria, pour tout installer d'un coup. Fait partie de [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/transport
```

```js
import transport from "@geoalgeria/transport";

transport.aviation.airports();          // aéroports civils (ANAC)
transport.aviation.routes();            // liaisons directes internationales d'Air Algérie
transport.ferroviaire.stations();       // rail / tram / métro (SNTF / SETRAM / SEMA)
transport.garesRoutieres.stations();    // gares routières (SOGRAL)
transport.buses.lines();                // réseaux de bus urbains et suburbains (16 exploitants)
transport.autoroutes.motorways();       // les 8 autoroutes numérotées, en lignes (A1 à A102)

// ou importer un membre directement :
import { ferroviaire } from "@geoalgeria/transport";
```

## Membres

| Espace de noms | Paquet | Contenu |
| --- | --- | --- |
| `aviation` | [`@geoalgeria/aviation`](https://www.npmjs.com/package/@geoalgeria/aviation) | Aéroports civils (ANAC) et réseau international d'Air Algérie : 178 liaisons directes, 21 prévues |
| `ferroviaire` | [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire) | Rail, tram & métro (SNTF / SETRAM / SEMA) |
| `garesRoutieres` | [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) | Gares routières (SOGRAL) |
| `buses` | [`@geoalgeria/buses`](https://www.npmjs.com/package/@geoalgeria/buses) | Réseaux de bus urbains et suburbains (16 exploitants) |
| `autoroutes` | [`@geoalgeria/autoroutes`](https://www.npmjs.com/package/@geoalgeria/autoroutes) | Les 8 autoroutes numérotées en lignes (arrêté du 29 mars 2022, OpenStreetMap) |

Un seul jeu de données vous suffit ? Installez uniquement ce membre. Ce paquet parapluie est fait pour qui veut
tout le secteur.

## Licence

Le code est sous [MIT](LICENSE). Chaque membre porte sa propre licence de données et son attribution : voir
les README respectifs.

[Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.
