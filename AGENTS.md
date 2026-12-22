# Working in this repo (humans & agents)

GeoAlgeria is a small **pnpm monorepo** of open Algeria datasets published to npm.
This file is the short version of how work flows here; deeper docs are linked.

## Domain vocabulary

Before writing code, data, copy, package descriptions, or issue/PR titles, read
[`CONTEXT.md`](CONTEXT.md), the project's canonical glossary, and use its terms,
avoiding the synonyms each lists under `_Avoid_`. If a concept is missing or a
term conflicts, update `CONTEXT.md` rather than drifting to a synonym (that's the
`/domain-modeling` skill).

Text folding has its own canonical terms under
[Search and normalization](CONTEXT.md#search-and-normalization): Search key,
Conservative key, Loose key, Rule, Golden corpus.

## Layout

| Path | Package | Contents |
| --- | --- | --- |
| `packages/schema/` | `@geoalgeria/schema` | shared v2 contract – types, validator, canonical metadata/manifest builders, emit helpers; a dev dependency of every generator, not itself a dataset |
| `packages/normalize/` | `@geoalgeria/normalize` | Search key generation, the Conservative key, the Loose key, the tokenizer and their Golden corpus; code only, zero dependencies, published so every consumer folds a name the same way |
| `packages/dataset/` | `geoalgeria` | wilayas, dairas, communes (+ mirrored postal data) |
| `python/` | `geoalgeria` (PyPI) | Python package over the `packages/dataset` wilayas, dairas, communes, Wilaya lineage and name history, with `search()` ported from the npm one; `build_data.py` copies the data, LICENSE and NOTICE; its pytest suite reads the Golden corpus and search expectations from `packages/` with Node (CI job `python`); not a pnpm workspace member |
| `packages/poste/` | `@geoalgeria/poste` | post offices & ATMs (Algérie Poste) |
| `packages/emploi/` | `@geoalgeria/emploi` | employment agencies (ANEM: AWEM + ALEM) |
| `packages/mobilis/` | `@geoalgeria/mobilis` | Mobilis agencies & approved points of sale (mobilis.dz) |
| `packages/telecom/` | `@geoalgeria/telecom` | cross-operator 5G coverage (Djezzy, Mobilis, Ooredoo) |
| `packages/aviation/` | `@geoalgeria/aviation` | civil airports with ICAO codes (ANAC), plus Air Algérie's international network as 178 directional nonstop legs and 21 planned ones, each with an evidence tier and a citation list |
| `packages/banques/` | `@geoalgeria/banques` | licensed banks, institutions & branches (RIB/SWIFT) |
| `packages/livraison/` | `@geoalgeria/livraison` | delivery carriers & geocoded stop-desks |
| `packages/jeunesse/` | `@geoalgeria/jeunesse` | youth establishments (Ministry of Youth and Sports) |
| `packages/sports/` | `@geoalgeria/sports` | sports facilities – stadiums, pools, courts, tracks (Ministry of Youth and Sports) |
| `packages/enseignement-superieur/` | `@geoalgeria/enseignement-superieur` | higher-education network – universities, grandes écoles, ENS, centres + private & other-ministry institutions (MESRS) |
| `packages/tourisme/` | `@geoalgeria/tourisme` | tourism infrastructure – hotels, attractions, historic sites, thermal springs, parks (ASAL, OSM, Wikidata) |
| `packages/formation-professionnelle/` | `@geoalgeria/formation-professionnelle` | vocational training – CFPA, INSFP, DFEPs, private centers (MFEP / takwin.dz) |
| `packages/djezzy/` | `@geoalgeria/djezzy` | Djezzy boutiques – geocoded retail stores with category & hours (djezzy.dz) |
| `packages/ooredoo/` | `@geoalgeria/ooredoo` | Ooredoo stores – 572 EO/CSO/ESO with real coordinates & wilaya/commune linkage (ooredoo.dz locator API); completes the telecom retail trio |
| `packages/mosquees/` | `@geoalgeria/mosquees` | mosques – Wikidata + OpenStreetMap composite, bilingual, all 69 wilayas |
| `packages/sante/` | `@geoalgeria/sante` | public health establishments – EPH, EPSP, EHS, CHU (Ministry of Health), bilingual, geocoded via OSM + Wikidata |
| `packages/cliniques/` | `@geoalgeria/cliniques` | clinics & proximity-care facilities, 1,902 polycliniques, salles de soins, centres de santé, maternités & private clinics from OpenStreetMap, classified by type, bilingual, 66 wilayas; the community tier of the health sector, disjoint from `sante` (registry tier) |
| `packages/protection-civile/` | `@geoalgeria/protection-civile` | civil protection (fire & rescue) units – 880 DGPC units nationwide, Arabic-named, address/phone/fax, status tier, geocoded, official-primary (dgpc.dz), post-2026-reform wilaya linkage |
| `packages/culture/` | `@geoalgeria/culture` | cultural atlas – protected sites, museums, theatres, libraries + cultural establishments (Ministry of Culture), bilingual, fully geocoded |
| `packages/agriculture/` | `@geoalgeria/agriculture` | agriculture-sector institutions – services directorates (DSA), forest conservations, research/training institutes, chambers of agriculture, public offices & groups (Ministry of Agriculture), bilingual, geocoded |
| `packages/industrie-pharmaceutique/` | `@geoalgeria/industrie-pharmaceutique` | approved pharmaceutical manufacturers – 171 medicine (PP) & medical-device (DM) makers from the Ministry of Pharmaceutical Industry (MIP) fabrication register, bilingual, typed by nature, geocoded to commune/wilaya centroid |
| `packages/pharmacies/` | `@geoalgeria/pharmacies` | pharmacies (officines), 3,807 geocoded across 67 wilayas, bilingual where named, phone/hours/dispensing where tagged, wilaya/commune-linked (OpenStreetMap, ODbL); honest ~half coverage |
| `packages/pharma/` | `@geoalgeria/pharma` | pharma umbrella – re-exports industrie-pharmaceutique + pharmacies in one install |
| `packages/ecoles/` | `@geoalgeria/ecoles` | schools, 11,844 primaires/CEM/lycées/préscolaires classified by cycle, bilingual, all 69 wilayas (OpenStreetMap, ODbL) |
| `packages/gares-routieres/` | `@geoalgeria/gares-routieres` | intercity bus stations – 74 SOGRAL gares routières, 52 wilayas, geocoded with surfaces from the archived SOGRAL registry plus current MAHATATI agency ids |
| `packages/ferroviaire/` | `@geoalgeria/ferroviaire` | rail & urban transit – 691 train/tram/metro/aerial-tramway/gondola nodes (SNTF/SETRAM/SEMA), Wikidata + OSM composite, bilingual |
| `packages/buses/` | `@geoalgeria/buses` | urban/suburban bus networks – 184 Lines, 76 shapes, 128 Directions and 1,599 Stations across 16 Operators |
| `packages/roads/` | `@geoalgeria/roads` | roads as OSM lines, no points – 8 Motorways (A1 to A102, Arrêté of 29 March 2022), 198 National roads, 10 roads under construction |
| `packages/transport/` | `@geoalgeria/transport` | transport umbrella – re-exports aviation + ferroviaire + gares-routieres + buses + roads |

The postal data under `packages/dataset/data/poste/` is a **generated mirror**;
edit it in `packages/poste`, then `npm run fetch` there. Never hand-edit the mirror.

`sources/` holds the **committed raw captures** the fetchers build from: one
canonical latest capture per (package, source), written only via
`scripts/lib/source-store.mjs`, so refreshes are reviewable git diffs and every
converted package rebuilds offline (`--cache`). Rules in
[`sources/README.md`](sources/README.md). Unconverted packages still cache raw
pulls in gitignored `research/<pkg>/` until they are next touched.

[`translations/`](translations/README.md) holds the **Translation tables**: one per
package, the reviewed Arabic, French and English the language pass writes where the
source does not publish a language, plus the Term list (`glossary.json`) every entry
follows. Edit a table, never the translated values in published data.

[`refresh-schedule.json`](refresh-schedule.json) is the **freshness schedule**:
one row per published package with its source, the command that refreshes it, a
cadence, the date its data was last retrieved and when it is next due. It is
hand-maintained, and `test/refresh-schedule.test.mjs` keeps `last_retrieved` in
step with each package's own `data/metadata.json`, so a refresh that forgets the
schedule fails the build rather than going stale quietly. Read the row before
refreshing a package: `blocked` means do not run the fetcher at all, and the
`note` says why a source needs a manual pass or a particular vantage point.

## The loop

1. **Branch** off `main`: `fix/commune-name`, `feat/emploi-coords`, `chore/ci`.
2. **Edit data**, keeping the rules in [`CONTRIBUTING.md`](CONTRIBUTING.md):
   sorted, UTF-8, sourced (JORA / Algérie Poste / ONS), bilingual FR/AR.
3. **`pnpm validate`**: schema + integrity checks, then a bundler check
   ([`scripts/check-bundlers.mjs`](scripts/check-bundlers.mjs), on its own as
   `pnpm check-bundlers`) that packs every real tarball, bundles it with esbuild
   and with Vite and runs the output, because a package can load in Node and
   still fail in a bundled app (issues #276 and #290). Must pass. A dataset that
   gained or lost a data file needs `pnpm generate-loaders` first (see Don't).
4. **Add a changeset** if a published package changed: `pnpm changeset`
   (data semver: **major** = breaking schema · **minor** = new data/format ·
   **patch** = corrections).
5. **Commit** with [Conventional Commits](https://www.conventionalcommits.org):
   `feat(emploi): ...`, `fix(dataset): ...`, `chore(ci): ...`.
6. **Open a PR** to `main`. CI (Node 22 & 24) runs lockfile/audit/validate/smoke.

Maintainers push small data fixes straight to `main` with a changeset; the
release machinery below handles versioning either way.

## Releasing (automated)

We use **Changesets + a "Version Packages" PR + staged Trusted Publishing**:

- Land changes **with changesets** on `main`.
- The Python package `python/` is not a changeset package: bumping the version in
  `python/pyproject.toml` (and `__version__`) publishes it to PyPI on merge,
  through the `pypi` environment's approval. See `RELEASING.md`.
- The **Release** workflow opens/updates a **`chore: version packages` PR** that
  bumps versions and CHANGELOGs. **Merging that PR** is the release trigger.
- On merge, packages are **staged** on npm (OIDC, no token) and per-package
  **GitHub Releases** are cut with CSV/GeoJSON/SQL bundles attached.
- **Every** publishable package goes through that path, the `transport` and
  `pharma` umbrellas included since 2026-09-30: `scripts/stage-publish.js`
  resolves their `workspace:` runtime deps to real semver and stages them last.
  Never publish one by hand.
- A Release is only cut for a version the released commit itself carries, with a
  `CHANGELOG.md` section: `scripts/release-guard.mjs` declines otherwise, because
  the changesets step leaves the runner's working tree bumped while it builds the
  Version PR. Never release from the working tree.
- **Approve the staged packages** (2FA) to make them live, then `pnpm purge-cdn`.

Full details and one-time setup: [`RELEASING.md`](RELEASING.md).

## Marketing & announcements

- Strategy, positioning, and launch copy live in **`.agents/`** (gitignored:
  local working files, not published): `product-marketing.md`, `launch-plan.md`,
  `launch-posts.md`, `launch-discussions.md`, `release-notes-templates.md`.
- The **Announce** workflow turns each release into a Discussion + social drafts.
  Release-note structure: [`.github/RELEASE_TEMPLATE.md`](.github/RELEASE_TEMPLATE.md)
  (committed); the marketing copy built from it: `.agents/release-notes-templates.md`.
- Publishing public content (social posts, seeded discussions) under the owner's
  identity needs **explicit human go-ahead**; automation drafts, humans post.

## Don't

- Publish a military location (Owner decision, 2026-10-29): a military school, hospital,
  clinic, pharmacy, base, command, barracks in use, military hotel or housing, cadet school
  or gendarmerie unit. Police places go too (Owner decision, 2026-11-17): Gendarmerie and
  DGSN (Sûreté) alike. Exclude it in the package's build and retire its id. Heritage
  (colonial forts and barracks), public museums and addresses that only name one stay.
- Hand-edit generated mirrors (`packages/dataset/data/poste/`).
- Hand-edit a package's `loaders.cjs`, or make an `index.js` read a data file by
  a path built at run time. Each package reaches its JSON through one loader per
  data file, with a literal path a bundler can follow, because a computed path
  builds fine and then throws ENOENT in a bundled app (#290). Which part is
  which: `loaders.cjs` is **generated** by `node scripts/generate-loaders.mjs`,
  so a dataset that gains or loses a data file needs a re-run. `index.js` stays
  **hand-written**, and its one required line, `import load from
  "./loaders.cjs";`, is **guarded** rather than generated by
  `generate-loaders --check`, which also refuses a `readFileSync`,
  `import.meta.url` or `__dirname` anywhere in it. `pnpm validate` runs that
  check, so a stale loader and a drifted index both fail it.
- Land a refresh without updating that package's `refresh-schedule.json` row, or
  run a fetcher whose row reads `blocked`.
- Type a daira or commune count into a carrier. They are derived from the records
  by `node scripts/sync-division-counts.mjs --write`; run it instead.
- Push a bump without a changeset, or a changeset without a source for the data.
- Commit anything from `.agents/`; it's intentionally local.
- Write an em dash (U+2014) into any tracked source file, not just published
  metadata. `test/no-em-dash.test.mjs` walks every tracked hand-written file
  (JS/TS, Python, YAML) and ratchets the debt down per file.
- Publish a record **name** carrying one, or an en dash (U+2013) used as a
  separator. Either takes ` - `, and an upstream name goes through
  `withoutEmDash()`: `writePackageV2` folds every name it emits, and a fetcher
  that cleans a raw name folds it there too, never a hand-edit of the generated
  file. A dash between two digits is a range, not a separator, and is left as it
  stands. `pnpm validate` gates every published name.
- Re-derive a coordinate review run's record medians from the live packages
  once that run has landed. Each run's medians are frozen in
  `research/_commune-centres/record-medians-<run>.json` and replayed from
  there (ADR 0001 rule 8).

## Agent skills

### Code review

The `code-review` skill's Standards/Spec sub-agents run as `code-review-axis` (`.claude/agents/code-review-axis.md`). Diffs touching payments/wallet, auth/RLS, secrets, migrations or anti-fraud get a full-tool review on the strongest model instead.

Configuration for the [mattpocock/skills](https://github.com/mattpocock/skills) engineering-skills workflow (`/grill-with-docs` → `/to-spec` → `/to-tickets` → `/implement`, plus `/triage`, `/wayfinder`, `/research`, `/tdd`, `/code-review`).

### Issue tracker

Internal issues for both GeoAlgeria repositories live in the private
`yasserstudio/geoalgeria.com` GitHub repository. This public repository's issue
tracker is community intake only. Local `.scratch/` files are temporary planning
artifacts, not the durable backlog. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical roles (`needs-triage`, `needs-info`, `ready-for-agent`,
`ready-for-human`, `wontfix`) are GitHub labels on the private tracker. See
`docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at the repo root (created lazily by `/domain-modeling`). See `docs/agents/domain.md`.
