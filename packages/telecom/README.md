**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/telecom

**Algeria mobile-network coverage, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/telecom)](https://www.npmjs.com/package/@geoalgeria/telecom)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/telecom)](https://www.npmjs.com/package/@geoalgeria/telecom)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

**4,092 5G coverage records** across Algeria, published by the operators' own
coverage maps, **Djezzy (999)**, **Mobilis (2,917)**, and **Ooredoo (176)**,
with 4,068 publishable coordinates and wilaya/commune linkage. Shipped as JSON, CSV, GeoJSON,
and TypeScript. Part of [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/telecom
```

```js
import telecom from "@geoalgeria/telecom";

const sites = telecom.coverage();                       // all 4,092 points
const djezzy = telecom.coverageByOperator("djezzy");    // 999
const mobilis = telecom.coverageByOperator("mobilis");  // 2,917
const ooredoo = telecom.coverageByOperator("ooredoo");  // 176

// 5G coverage in a wilaya (joins GeoAlgeria's wilaya_code)
const inAlger = sites.filter((s) => s.wilaya_code === "16");
```

The loaders and record shapes are fully **typed**:

```ts
import telecom, { type CoverageSite } from "@geoalgeria/telecom";
const sites: CoverageSite[] = telecom.coverage("5G");
```

## What you can build

- **5G coverage checkers**: "is there 5G near me / in my wilaya?"
- **Operator comparison**: Djezzy / Mobilis / Ooredoo footprint per wilaya/commune.
- **Maps**: drop-in GeoJSON point layers for the 5G rollout.

## What's inside

| Operator | Points | Granularity | Source map |
| --- | --- | --- | --- |
| Djezzy | **999** | cell site | djezzy5g.dz |
| Mobilis | **2,917** | cell site | mobilis.dz/map/5g |
| Ooredoo | **176** | covered commune | ooredoo.dz |

Covering **67 current wilayas**. The operator maps still use the 58-wilaya
scheme; 40 Mobilis points are safely reassigned to nine daughter wilayas, and
eight carry a reviewed wilaya correction with the evidence that settled it.

> **What a point is:** each record is a point published on the operator's own 5G
> coverage map. Djezzy and Mobilis publish **cell-site** locations; Ooredoo
> publishes **commune-level** points within covered communes (a few communes
> carry several). The circles those maps draw are a fixed display radius, **not
> measured RF coverage**, treat these as 5G *presence* points, not coverage
> polygons.

Eighteen Djezzy records and six Mobilis records remain in the dataset without
coordinates because the operator's own wilaya and commune labels contradict its
published points. Their review
receipts are included, while the false points are withheld from JSON map fields
and GeoJSON until replacement coordinates can be verified. In all, 33 records carry
`review_status: "corrected"`, with `reviewed_at`, `reviewed_by` and `review_evidence`: those 24
withheld points, the eight wilaya corrections, and one Djezzy name, `djezzy-286cf94803`, repaired
to "Cité Houaoura" after a byte was lost upstream. The corrections are listed in
`quality/overrides/telecom.json` in the repository.

## Organization (future-proof)

Files are named by **technology and operator**, so adding a new generation later
is purely additive, nothing renames:

```
data/
  5g-djezzy.json  5g-mobilis.json  5g-ooredoo.json
  csv/5g-djezzy.csv  ...             # CSV mirror per file
  geojson/5g-djezzy.geojson  ...     # Point features per file
  metadata.json                      # canonical v2 metadata (schema_version, sources[], entities[], by_operator)
```

The npm package includes **JSON, CSV and GeoJSON**. The same files are in the zip on the
latest [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases) that changed this package.
`coverage()` concatenates the per-operator files (ids are operator-prefixed, so
the union is collision-free).

## Record shape

Records follow the canonical GeoAlgeria v2 contract (`geo_precision`,
`geo_method`, `source` as a key into `metadata.sources[]`), plus the
coverage-specific fields:

```json
{
  "id": "djezzy-ba5a8250cb",
  "name": "Ain benian ville",
  "wilaya_code": "16",
  "commune_code": null,
  "commune": null,
  "commune_ar": null,
  "lat": 36.7898,
  "lng": 2.91341,
  "geo_precision": "exact",
  "geo_method": "operator_map",
  "source": "djezzy",
  "operator": "djezzy",
  "technology": "5G",
  "address": "Ain Benian"
}
```

`id` is a deterministic `{operator}-{coordinate-hash}` key, stable across
re-fetches. `wilaya_code` joins to GeoAlgeria's current `wilaya_code`. For 40
Mobilis records, `source_wilaya_code` preserves the operator's mother wilaya and
`commune_code` records the corroborating canonical commune. `commune_ar` is the
commune's **official Arabic name from the national commune registry** wherever a
record resolves to a canonical commune, 3,013 of 4,092; where nothing resolves,
the operator's own Arabic label is published unchanged. The operators treat that
column as free text and rewrite it between pulls, so their spelling of it is not
what ships. `commune_ar_source` is `"derived"` on a registry name and absent
where the record has no canonical commune. Fields a given operator doesn't provide are `null` (Djezzy publishes
no commune at all; Mobilis and Ooredoo publish a commune name but no street
address). For Ooredoo,
`name` is the covered commune and points are `approximate`
(`operator_commune_point`), one point per covered commune, not a cell site.
`name_ar` and `name_ar_source` (always `"derived"`, from our communes) give the Arabic name of a
site whose name is only a commune of its wilaya, with at most a trailing number ("Dar El Beida_1"
gets "الدار البيضاء 1"): 2,679 Mobilis, 154 Ooredoo and 59 Djezzy points, 2,892 in all. Other
records leave both fields out. `address` is `null` where it only named a place the record already
sits in (268 Djezzy records, such as "Oran" or "Setif"). Nine Djezzy names that the operator
publishes double-encoded ("CitÃ© Mimouni") are decoded to the real characters ("Cité Mimouni"),
and the validator refuses any published string that still holds garbled text. The CSV files
carry `name_ar`, `name_ar_source`, `commune_ar_source` and the review columns, so read CSV columns
by name, not position.

**Casing.** Latin site names and addresses are written in normal case
("Ain Benian"); acronyms such as AADL or ZI stay in capitals, and the commune
labels are kept exactly as each operator writes them.

## Need the administrative divisions too?

For wilayas, dairas, and communes, use the main
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** package, it's how
you turn a `wilaya_code` into a polygon or name.

## Source & regeneration

Data comes from each operator's public 5G coverage map. Run `npm run fetch` to
regenerate every output: it decodes Djezzy's encoded marker blob, reads Mobilis's
JSON endpoint, and reads Ooredoo's covered-communes endpoint from a real browser
session (the Ooredoo site authenticates itself; this step needs the
[`agent-browser`](https://www.npmjs.com/package/agent-browser) CLI on `PATH`).
Everything is normalized into one schema with `wilaya_code` resolved to GeoAlgeria
codes. Operators file under the 58-wilaya scheme; Mobilis points are moved to a
current daughter wilaya only when an exact current or official ONS 2021 French or Arabic commune match and polygon containment
agree. Writes are all-or-nothing, so a
failed operator never overwrites good committed data with a partial set. Two Djezzy sites are
retired and reserved in [`data/retired-ids.json`](data/retired-ids.json): `djezzy-e5a11f8ee5` (a
military hospital) and `djezzy-978cf32ab9` (a gendarmerie command, El Khroub). The project
publishes no military or police location, so the generator skips both on every pull. A site whose
label only names a neighbourhood ("Cite Police Sahraoui_1") stays.

## Licence & attribution

Code is [MIT](LICENSE). The underlying data is © the respective operators
(**Djezzy**, **Mobilis**, **Ooredoo**), redistributed for reference and to power
[GeoAlgeria](https://geoalgeria.com). 5G rollout is ongoing, each rebuild
reflects whatever the operators' maps currently show; verify against the
operators for authoritative, real-time information.

[API docs & field reference →](https://geoalgeria.com/data/docs/telecom) · [Browse all packages →](https://geoalgeria.com/data)

---

Made by [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria is free, and it stays free. The same studio also makes maps, websites, mobile apps and open data for clients.
