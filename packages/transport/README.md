**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/transport

**Algeria's transport sector, one install for every mode.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/transport)](https://www.npmjs.com/package/@geoalgeria/transport)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

An umbrella package that re-exports every GeoAlgeria transport dataset, so you can install
one thing and get them all. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/transport
```

```js
import transport from "@geoalgeria/transport";

transport.aviation.airports();          // civil airports (ANAC)
transport.aviation.routes();            // Air Algérie's international nonstop legs
transport.ferroviaire.stations();       // rail / tram / metro (SNTF / SETRAM / SEMA)
transport.garesRoutieres.stations();    // intercity bus stations (SOGRAL)
transport.buses.lines();                // urban & suburban bus networks (16 Operators)
transport.autoroutes.motorways();       // the 8 numbered motorways, as lines (A1 to A102)

// or import a member directly:
import { ferroviaire } from "@geoalgeria/transport";
```

## Members

| Namespace | Package | What |
| --- | --- | --- |
| `aviation` | [`@geoalgeria/aviation`](https://www.npmjs.com/package/@geoalgeria/aviation) | Civil airports (ANAC) and Air Algérie's international network: 178 nonstop legs, 21 planned |
| `ferroviaire` | [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire) | Rail, tram & metro (SNTF / SETRAM / SEMA) |
| `garesRoutieres` | [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) | Intercity bus stations (SOGRAL) |
| `buses` | [`@geoalgeria/buses`](https://www.npmjs.com/package/@geoalgeria/buses) | Urban & suburban bus networks (16 Operators) |
| `autoroutes` | [`@geoalgeria/autoroutes`](https://www.npmjs.com/package/@geoalgeria/autoroutes) | The 8 numbered motorways as lines (Arrêté of 29 March 2022, OpenStreetMap) |

Prefer a single dataset? Install just that member. This umbrella is for when you want the
whole sector.

## Licence

Code is [MIT](LICENSE). Each member carries its own data licence and attribution, see the
respective package READMEs.

[Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
