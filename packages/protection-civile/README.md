**English** | [Français](README.fr.md) | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/protection-civile

**Algeria's Protection Civile (civil protection / fire & rescue) units, as data you can install.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/protection-civile)](https://www.npmjs.com/package/@geoalgeria/protection-civile)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/protection-civile)](https://www.npmjs.com/package/@geoalgeria/protection-civile)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# Overview

**880 Protection Civile units** across every wilaya, straight from the **DGPC's own dataset** (dgpc.dz), each unit with an Arabic name, an address, phone and fax, a status tier (`statut`), and a real DGPC coordinate. This is an **official-primary** dataset: the DGPC is the authoritative "this unit exists here" source.

## Installation

```bash
npm install @geoalgeria/protection-civile
```

## Quick start

```js
import {
  units,
  unitById,
  unitsByWilaya,
  unitsByStatut,
  metadata,
} from "@geoalgeria/protection-civile";

units().length; // 880

// Everything in Alger (code 16)
unitsByWilaya(16).length;

// One tier, and a single record
unitsByStatut("UNITE PRINCIPALE").length;
unitById("16-001")?.commune;

metadata().wilayas_covered; // 69
```

## What you can build

- A civil-protection / fire & rescue locator or map layer for Algeria
- An emergency-response coverage analysis by wilaya
- A base layer to join against live DGPC bulletins

## What's inside

| Dataset | Count | Coordinates | Notes |
| --- | --- | --- | --- |
| `protection-civile` | 880 | all 880 | DGPC (dgpc.dz), geocoded, post-2026-reform wilaya linkage |

**By status tier (`statut`):** UNITE SECONDAIRE 444 · POSTE AVANCE 146 · UNITE DE SECTEUR 132 · UNITE PRINCIPALE 62 · SIEGE DE DIRECTION WILAYA 58 · POSTE DE SECOURS ROUTIER 20 · UNITE MARINE 15 · U.N D'INSTRUCTION ET D'INTERVENTION 1 · DIRECTION GENERALE 1 · CELLULE DE SECURITE 1

`tel` is set on **817** units and `fax` on **773** (null when the DGPC publishes no dialable value), and all but **26** carry an `address` (those 26 gave only their own commune's name, published as null). Every unit has `commune_ar`, with `commune_ar_source` set to `"derived"` (the Arabic commune name comes from the matched commune, not from the DGPC text); **867** communes were matched by the DGPC's own name (**782** exactly, **85** across a spelling difference of up to two edits) and **13** by the commune outline that contains the point; one of them, `23-017`, is then re-placed by a reviewed ledger decision.

**Casing.** Latin addresses are written in normal case ("Zone Industrielle,
Oued Smar"); road numbers such as RN06 stay in capitals, and `statut` keeps the
DGPC's own labels as published.

## Formats

- `data/protection-civile.json`, full array (typed by `types/index.d.ts`)
- `data/csv/protection-civile.csv`, flat CSV
- `data/geojson/protection-civile.geojson`, `FeatureCollection` (all records)
- `data/metadata.json`, counts, sources, generated date

```js
import data from "@geoalgeria/protection-civile/data/protection-civile.json" with { type: "json" };
```

```ts
import type { ProtectionCivileUnit } from "@geoalgeria/protection-civile";
```

## How the data is built

Downloaded from the DGPC's own GeoJSON (`dgpc.dz/dgpc2/unite.geojson`). Coordinates begin with each feature's decimal `x`/`y`; a guarded review ledger replaces eight coarse points with unit-level OpenStreetMap evidence (six `exact`, two outline centres that stay `approximate`), re-places `23-017` in its correct commune, marks two units that share a point with another unit `approximate`, and records the public evidence URLs on the 11 corrected rows (`review_status: "corrected"`, `reviewed_at`, `reviewed_by`, `review_evidence`). `geo_method` is `dgpc_map` on 872 units, `osm_node_review` on 5 and `osm_centroid_review` on 3. `wilaya_code` is derived by point-in-polygon against the repo's 69 post-2026-reform wilaya boundaries, then **reconciled against the DGPC's own `cod_wilaya`** (which is pre-reform, codes `"01".."58"`): units now inside the 11 new 2026 wilayas carry their correct new code (geometry `59..69`), but where geometry and the DGPC code disagree among pre-reform codes, a border unit misfiled by a `~150 m`-simplified outline, the DGPC's official code wins and the commune is re-matched there. The DGPC code is preserved verbatim in `refs.dgpc_wilaya` as a receipt. Commune is best-effort: the Arabic `commune_1` name is matched against the geoalgeria commune set within the resolved wilaya, exactly and then across a spelling difference of up to two edits when exactly one commune of the wilaya is that close, then the commune whose OpenStreetMap outline contains the point, then the nearest commune centre. Rebuild with `npm run fetch` (or `--cache` to rebuild from `sources/protection-civile/dgpc-units.json`), then run `npm run review`.

> **Known risk, carry keys.** Stable public ids are carried across rebuilds by the DGPC `objectid` (`refs.dgpc`), an ArcGIS-style surrogate the DGPC could renumber on their side. The rebuild logs a carry-hit count; a sudden drop from ~880 means the surrogate was renumbered, diff the ids before committing rather than letting them re-mint.

## On accuracy & coverage

> **This is the DGPC's complete published unit network, 880 units.** Eight coarse DGPC points have evidence-backed unit coordinates; 21 unresolved coincident, polygon-centroid, or coarse points remain honestly marked `approximate`, and 859 are `exact`. Commune is name-matched (exactly, then within two edits), then outline-matched, best-effort; **wilaya is boundary-derived, then cross-checked against the DGPC's own code**: conflicts among pre-reform codes (a border unit misfiled by a simplified outline) resolve to the DGPC's official code.
>
> The DGPC's original `cod_wilaya` is pre-2026-reform and is kept only as `refs.dgpc_wilaya`. Use `wilaya_code` (the geometry-derived, post-reform code) for any wilaya join.

**French and English names.** The DGPC publishes Arabic names only. 875 units carry our reviewed translation in `name_fr` and `name_en`, marked `"translation"` in `name_fr_source` and `name_en_source` (ADR 0007). Five units have neither name (`01-008`, `16-043`, `16-049`, `16-051`, `50-002`). The CSV has the four columns `name_fr`, `name_fr_source`, `name_en`, `name_en_source`, so read CSV columns by name, not position.

## Source & licence

DGPC records © **General Directorate of Civil Protection (DGPC)**: official government content, redistributed here for reference. There is **no stated open licence**; treat it as a factual public listing and attribute the DGPC. Reviewed coordinate evidence © **OpenStreetMap contributors**, ODbL 1.0. Wilaya/commune linkage uses the geoalgeria base dataset. Package code under MIT (see [LICENSE](LICENSE)).

## Questions?

Open an issue: https://github.com/yasserstudio/geoalgeria/issues
