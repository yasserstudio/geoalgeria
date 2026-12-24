**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/banques

**Every bank in Algeria, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/banques)](https://www.npmjs.com/package/@geoalgeria/banques)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

The **21 banks** and **8 financial institutions** licensed (_agréés_) by the Banque
d'Algérie, with FR/AR names, the 3-digit RIB **`bank_code`**, ownership
(public / foreign / domestic) + controlling **parent group**, **SWIFT/BIC**,
website, head-office address, and wilaya linkage. Compiled from the
official Banque d'Algérie list (Journal Officiel n° 9, 6 February 2026) and each
institution's own site. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/banques
```

```js
import banques from "@geoalgeria/banques";

banques.banks();              // 21 agréé banks
banques.institutions();       // 8 financial institutions
banques.all();                // 29, banks first
banques.byId("BNA");          // → Banque Nationale d'Algérie (by id or acronym)
```

## What's inside

| Dataset | Count | Notes |
| --- | --- | --- |
| Banks | **21** | 7 public · 14 foreign-owned: RIB bank code, name FR/AR, ownership + parent, country, SWIFT/BIC, HQ |
| Financial institutions | **8** | leasing, refinancing & mutual-credit entities (non-deposit) |
| Branch locations | **1,704** | **all 21 banks**: name, address, phone, wilaya, coordinates; 1,388 geocoded; **67/69 wilayas** |

Every record carries `wilaya_code` (head office) linked to the
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria) 69-wilaya model.

## Provenance & honesty

- **Roster** is the current Banque d'Algérie _agréé_ list, verified at 21 banks + 8
  institutions (Ziraat Bankası, approved Jan 2025, is the newest bank).
- Fields that could not be confirmed from an official source are **`null`**, never
  guessed, most foreign banks publish no Arabic name; financial institutions carry
  no SWIFT/BIC; a few head-office addresses are best-effort and may be refined.
- SWIFT/BIC values are head-office (`…XXX`) variants.
- **Branch coordinates** are kept only when they fall inside Algeria (and, for
  banks whose locator merely geocodes addresses, agree with the branch's stated
  wilaya); otherwise the point is dropped and the wilaya kept, never a guessed
  coordinate. Locator pages are fetched with TLS verification disabled
  (`curl -k`) because several `.dz` bank hosts serve broken certificates.
- **Banks with no published coordinates** are BNH (60 branches), HBTF (10), and
  Fransabank (23): their official directories publish no point, so their branches
  ship with `lat`/`lng` `null` and a wilaya read from the address's trailing
  locality, unless a reviewed OpenStreetMap match below gives one (HBTF 1,
  Fransabank 2; one more for HBTF from Overture). BEA has 89 of 111 branches geocoded and SGA 23 of 84 after strict
  source and evidence checks; their remaining branches also stay address-only.
  **AGB**'s locator sits behind a bot challenge, so
  its 63 branches are captured via a headless browser and refreshed manually;
  **Arab Bank** publishes only city-level points (name + coordinates, no address).
  **BDL** and **Trust Bank** come from each bank's published Google My Maps (KML);
  **Citibank**, **HSBC** and **Ziraat** are their single Algiers offices.
- Five address-only BDL agencies are supplemented with reviewed OpenStreetMap
  coordinates only where the OSM object carries the same BDL agency number and
  agrees on the bank, wilaya, and locality. Node points are exact; building
  centroids are approximate. Each corrected record includes its evidence URLs.
- Three SGA agencies are supplemented only where the bank, street, wilaya, and
  locality match in OSM, with the house number also matched where available. Each
  corrected record carries both locator and OSM evidence URLs.
- 79 more branches (December 2026) take their point from OpenStreetMap only where
  the official address names a commune, that commune holds the only OSM object of
  the same bank, and no other branch of the bank names or sits in it. Nodes are
  exact; building outlines give an approximate centre. The matcher is
  `research/banques/match-osm.mjs`; each record carries its OSM evidence URL.
- 2 more branches (December 2026, HBTF Béjaïa and SGA Chéraga) take their point
  from Overture Maps places (release 2026-11-18.0, CDLA-Permissive-2.0) under the
  same rule, run with `node research/banques/match-osm.mjs overture`. Overture
  maps few Algerian bank branches, so it adds little.
- Six branches sat on a **rounded placeholder**: degrees and minutes with the
  seconds dropped, which reads as a precise decimal. AGB Laghouat's 33.58333,
  2.66667 is 33°35'N 2°40'E, 30.9 km from the street its own address names. Four
  are re-placed on a reviewed OpenStreetMap object of the same bank in the same
  commune (AGB Constantine, AGB Tébessa, BADR Kenadsa, BADR Aïn Témouchent); the
  other two, AGB Laghouat and BADR Taghit, carry their commune's centre as
  `approximate`, because OpenStreetMap maps no object of their bank within 25 km.
  All six publish their `commune_code`/`commune` and their evidence URLs, and a
  point on the whole-arcminute grid can no longer enter the dataset as `exact`.
- **`bank_code`** is the 3-digit RIB _code banque_ (IBAN positions 5–7), verified
  against independent code-banque tables, no single official public register
  exists. BNH and Ziraat (both newly licensed) have no published code yet →
  `null`. Financial institutions are non-deposit, so they carry no `bank_code`.
- **Casing.** Latin branch names and addresses are written in normal case
  ("Rue Attir Salah"); acronyms such as CNEP or SNVI stay in capitals, and Arabic
  is kept exactly as each bank writes it. `node scripts/fetch.mjs --cache`
  re-emits the committed branches offline.

**French and English names.** 133 branches named in Arabic only carry our reviewed translation in `name_fr` and `name_en`, marked `"translation"` in `name_fr_source` and `name_en_source` (ADR 0007). An unmarked name is the source's own.

**Branch points.** `geo_method` is `bank_locator` (1,293 branches: 1,152 exact, 141 approximate), `osm_node` (72, exact), `osm_way` (19, approximate), `overture_place` (2, exact) or `commune_centroid` (2, approximate). The 316 address-only branches have `null` for `lat`, `lng`, `geo_precision` and `geo_method`. A branch whose point is a reviewed correction also carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`.

**Branch addresses.** `address` is `null` (25 branches) when the source gives none, or gives only the commune the branch already sits in.

**Communes in Arabic.** The 6 branches with a commune carry `commune_ar`, its Arabic name, and `commune_ar_source: "derived"` (the national commune registry).

In the CSV, read columns by name, not by position.

## Roadmap (this package)

The registry is layer one; **branch locations** now cover **all 21 banks /
1,704 branches** (67/69 wilayas). Each bank publishes its network through a
different locator, Joomla `com_mymaplocations`, WordPress store-locator / map
plugins, a Vite SPA bundle, ASP.NET/TYPO3 pages, inline map JSON, Google My Maps
KML, so banks are added one extractor at a time (see `scripts/fetch.mjs`).
Address-only locators ship with `lat`/`lng` `null` (wilaya resolved from the
address); where a source's coordinates disagree with the branch's stated wilaya,
the coordinates are dropped rather than shipped wrong. Still to come behind the
same `@geoalgeria/banques`:

- **ATMs (DAB/GAB)**: where individual banks publish locators; honest about
  completeness, since Algeria has no single public ATM directory.

## Formats

`banks.json` and `institutions.json` import directly. The npm package also includes
**CSV** copies under [`data/csv/`](data/csv), and so does the zip on the latest
[GitHub Release](https://github.com/yasserstudio/geoalgeria/releases) that changed this package.
Loaders and record shapes are fully **typed**.

## Disclaimer

`@geoalgeria/banques` is an **independent** open dataset. It is **not affiliated
with, endorsed by, or connected to** the Banque d'Algérie or any bank or
institution listed; their names, acronyms, and **SWIFT/BIC** codes belong to their
respective owners and are used for identification only. The data is compiled from
public sources and provided **"as is", without warranty**, it may be incomplete or
outdated. **Verify `bank_code` / SWIFT-BIC and branch details against the official
source before any financial, payment, KYC, or compliance use.** Nothing here is
financial or legal advice. To report an error or request a correction/removal,
[open an issue](https://github.com/yasserstudio/geoalgeria/issues/new/choose).

Full terms: see the project [**DISCLAIMER**](https://github.com/yasserstudio/geoalgeria/blob/main/DISCLAIMER.md).

## Licence

**Code** (loaders, types): [MIT](LICENSE). **Data**: public factual data
(regulatory listings + each institution's public locator), redistributed for
reference; reviewed OSM coordinates are © OpenStreetMap contributors under
ODbL 1.0. You remain responsible for the terms of the original sources.

[API docs & field reference →](https://geoalgeria.com/data/docs/banques) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
