# Releasing

GeoAlgeria publishes 31 packages to npm, **`geoalgeria`** (the dataset, kept
unscoped as the flagship) plus **`@geoalgeria/poste`**, **`@geoalgeria/emploi`**,
**`@geoalgeria/mobilis`**, **`@geoalgeria/telecom`**, **`@geoalgeria/aviation`**,
**`@geoalgeria/banques`**, **`@geoalgeria/livraison`**, **`@geoalgeria/jeunesse`**,
**`@geoalgeria/sports`**, **`@geoalgeria/enseignement-superieur`**,
**`@geoalgeria/tourisme`**, **`@geoalgeria/formation-professionnelle`**,
**`@geoalgeria/djezzy`**, **`@geoalgeria/mosquees`**, **`@geoalgeria/sante`**, **`@geoalgeria/cliniques`**,
**`@geoalgeria/culture`**, **`@geoalgeria/agriculture`**, **`@geoalgeria/ecoles`**,
**`@geoalgeria/gares-routieres`**, **`@geoalgeria/ferroviaire`**, **`@geoalgeria/buses`**,
**`@geoalgeria/roads`**,
**`@geoalgeria/transport`**, **`@geoalgeria/industrie-pharmaceutique`**,
**`@geoalgeria/pharmacies`**, **`@geoalgeria/ooredoo`**,
**`@geoalgeria/protection-civile`**, **`@geoalgeria/pharma`** and
**`@geoalgeria/normalize`**
(under the `@geoalgeria` org), using
[Changesets](https://github.com/changesets/changesets) with a **"Version
Packages" PR** and **staged Trusted Publishing** (the same flow as the GPC
monorepo). Of these, `release.yml`'s automated staging lists **31**: the flagship
`geoalgeria`, `@geoalgeria/telecom`, the 26 sector packages, the code-only
`@geoalgeria/normalize` (search keys, no data bundle) and, since **2026-09-30**,
the two umbrellas **`@geoalgeria/transport`** and **`@geoalgeria/pharma`**.
**All 31 stage today.** Two holdouts closed in sequence:
`@geoalgeria/normalize` because Trusted Publishing cannot claim a name npm has
never seen, bootstrapped by hand on **2026-09-29**; and the umbrellas, which
carry `workspace:` **runtime** deps and used to be published by hand with pnpm on
every bump, until `stage-publish.js` learned to resolve those specs (see
[the `workspace:` protocol on the staged path](#the-workspace-protocol-on-the-staged-path)).
`@geoalgeria/schema` is the v2 data
contract every other package's generator depends on, a dev dependency, not a dataset, and
is **not** published to npm at all (it is absent from the workflow's package list). The web
app lives in the separate **`geoalgeria.com`** repo and is not part of this one.

Anything that falls out of the automated path is reported on every release run by
the [release gap check](#the-release-gap-check).

Since the v2 correctness pass, every package's npm tarball ships the data as
**JSON, CSV and GeoJSON** (its `files[]` globs `data/**/*.csv` and
`data/**/*.geojson`, not only `*.json`). **SQL ships on npm too**, for the one
package that has any: `geoalgeria`'s `files[]` globs `data/**/*.sql`, so
`data/sql/full.sql` is in the tarball like every other format. Each batch is
also one **GitHub Release** with the changed packages' data zipped (see
[Project releases](#project-releases)): it is the download channel for people who
do not use npm, not a format the tarballs are missing.

## The flow

You never bump versions by hand. The bot does it; you merge and approve.

```
1. Land changes on main WITH a changeset
        │   (pnpm changeset → pick package(s) + bump + note → commit → push/PR)
        ▼
2. Release workflow opens/updates a "chore: version packages" PR
        │   (bumps versions + regenerates CHANGELOGs)
        ▼
3. You MERGE that PR        ← this is the release trigger
        │
        ▼
4. Workflow stages the changed packages on npm (OIDC, no token)
        │
        ▼
5. You APPROVE the staged packages (2FA) → live on npm
        │
        ▼
6. pnpm purge-cdn           ← refresh jsDelivr's @latest cache
        │
        ▼
7. The site ships, then you run "Project release"   ← one GitHub Release for the batch
```

The batch's notes, `releases/<version>.md`, land on `main` **before** step 3. The
`credit` job on the version PR fails without them.

### Rebuild order between coupled packages

One package reads another's shipped data at generate time:
`packages/cliniques/scripts/fetch.mjs` reads `packages/sante/data/sante.json` to
exclude the OSM elements sante's hospital-tier records already publish. So
regenerating `sante` can change `cliniques` output with nothing in
`packages/cliniques` having changed. When a release touches both, rebuild
`sante` first, then `cliniques`, and review the two diffs together.

`pnpm --filter <pkg> fetch` runs pnpm's own built-in `fetch` command, not the
package's generator, and tries to purge `node_modules` in the process. Run the
generator directly instead: `node packages/<pkg>/scripts/fetch.mjs` (offline,
deterministic) or `pnpm --filter <pkg> run fetch`.

### 1–2. Add a changeset, let the bot open the PR

```bash
pnpm changeset   # pick package(s), bump type, one-line note → commit it
git push         # straight to main, or via a PR
```

Bump rules (data semver): **major** = breaking schema change · **minor** = new
data / format · **patch** = corrections to existing records.

- **Widening a published field to nullable is a minor, with a migration note.**
  It reads like a break, because a consumer doing `r.website.trim()` throws once
  a record ships `null`. But these are data packages: new records routinely
  arrive without a field the existing ones all had, and majoring for each one
  would major constantly. So it stays a minor, and the changeset must open with
  a **Migration** paragraph naming the field, the count that changed, and the
  guarded form to use. Precedent: `@geoalgeria/enseignement-superieur` 1.1.0
  (`name` nullable), `@geoalgeria/aviation` 2.1.0 (`address`/`website`).

- **Retiring a published id is a minor, with a migration note.** A published id
  is a join key and is never reused, so a record that leaves a package leaves its
  id in `packages/<pkg>/data/retired-ids.json` forever. Where the record was
  merged into another rather than removed, the same ledger's `migrations` map
  names the record that carries its data now (`merged_into`, a `note`, and the
  upstream ids the pair stood for where there are any), so a consumer can follow
  an old key instead of only finding it gone. `merged_into` names a live record
  of the same package; a record whose place moved to another package (a
  `cliniques` hospital that `sante` now ships) carries no migration entry, and
  the changeset names the package and id that took it instead. The changeset
  must open with a **Migration** paragraph listing the retired ids and pointing
  at the ledger. Precedent: `@geoalgeria/sante` 2.1.0 (28 ids, French/Arabic
  twin posts merged) and `@geoalgeria/cliniques` 1.2.0 (2 ids moved to `sante`).

- **Docs parity:** the root READMEs (EN/FR/AR) and any affected package READMEs reflect every contract, artifact, licence, or count change shipping in this release, sweep before tagging, not after.

- **Date the administrative core when it moves.** `dateModified` in
  `packages/dataset/dataset-metadata.json` is the date the Web app quotes on
  every Wilaya and Commune page, as the visible freshness line and as the page's
  JSON-LD, so a release that changes the core and leaves the field alone ships
  pages dating new data at the previous release. It is no longer a step to
  remember: `packages/dataset/core-date.pin.json` holds the digest of every
  published carrier of the core next to the date they were last dated at, and
  both `pnpm validate` (through `scripts/pin-core-date.mjs --check`) and
  `test/core-date-pinned.test.mjs` fail when the core has moved and the pin has
  not. Three steps, in this order, in the release's own diff:

  ```bash
  # 1. set "dateModified" in packages/dataset/dataset-metadata.json to the
  #    date this release ships (skip if it already reads it)
  node scripts/build-catalog.mjs   # 2. index.json's `updated` copies that field
  pnpm pin-core-date --write       # 3. re-pin the core against the new date
  ```

  Step 2 is not optional: `scripts/build-catalog.mjs` copies the field into the
  root `index.json` as `updated`, and `pnpm validate` runs that script with
  `--check`, so a bump without a rebuild fails the catalog gate instead.

  Step 3 refuses while `dateModified` is older than the day you run it, which is
  the whole rule: the core moving requires the date to be current, never the
  other way round. Later core changes on the same day re-pin with no further
  bump, because the date already reads that day. Refreshing the field for a
  licence or prose correction with no record changed is legal at any date, and
  still takes steps 2 and 3, because the pin states the date the core is
  published under and the catalog states it too. `data/poste/` is outside the
  digest: it mirrors `@geoalgeria/poste` and carries that package's date.

On push to `main`, the **Release** workflow runs `changesets/action`. If
unconsumed changesets exist, it opens (or updates) a **`chore: version
packages`** PR. Review the version bumps and CHANGELOG entries there.

### 3–4. Merge → stage

Merging the Version PR lands the bumped versions on `main`. The Release workflow
then **stages** each package whose version is new (`npm stage publish`), skipping
anything already published *or already staged*, so re-runs during the approval
window are safe. It creates no GitHub Release: that is
[step 7](#7-publish-the-project-release).

#### The `workspace:` protocol on the staged path

npm uploads a manifest verbatim, so a `workspace:` spec that reaches it ships as
the literal string and a consumer's resolver answers `EUNSUPPORTEDPROTOCOL`.
`scripts/stage-publish.js` therefore resolves every `workspace:` spec to real
semver, the way pnpm does, across **all four** dependency fields, and refuses to
stage a package whose spec it cannot resolve. The rewrite lives only for the
upload; the file is put back afterwards.

> **Leak, found 2026-09-27.** The old check read `dependencies` only, so
> `@geoalgeria/telecom` 3.0.0, `@geoalgeria/pharmacies` 2.2.1 and
> `@geoalgeria/protection-civile` 1.0.3 are all live on npm carrying
> `"@geoalgeria/schema": "workspace:^"` in **devDependencies**. A published
> version's manifest cannot be repaired in place: each is fixed only by its next
> version. `test/workspace-deps.test.mjs` pins the resolver and walks the real
> workspace, so no publishable package can carry an unresolvable spec again.

That resolver is also what puts the **umbrellas on the staged path**.
`@geoalgeria/transport` and `@geoalgeria/pharma` are nothing but `workspace:`
runtime deps, so the old "skip anything with a `workspace:` runtime dep" rule
excluded them by construction and every bump of either was a hand pnpm publish.
Since **2026-09-30** they are in `stage-publish.js`'s staged set and in both of
`release.yml`'s package loops, and they release exactly like every other package.
Two details:

- **They stage last.** An umbrella uploads with its members resolved
  (`"@geoalgeria/buses": "^2.2.0"`), so those versions must already be on npm or
  be staged in the same run. Dir-name order does not give that (`packages/pharma`
  sorts before both of its members), so `scripts/lib/staged-set.mjs` moves the
  umbrellas to the end of the loop. `test/staged-set.test.mjs` pins it.
- **The dry-run step proves nothing about their specs.** `npm publish --dry-run`
  uploads nothing and never resolves `workspace:`, so an umbrella packs clean
  there with the literal spec inside. The fail-closed rewrite on the staged path
  plus `test/workspace-deps.test.mjs` are what actually hold.

> **History.** The manual procedure this replaced was: `npm view` both versions,
> `pnpm pack` in the package dir, untar `package/package.json` and eyeball that
> every `@geoalgeria/*` dep read `^x.y.z` rather than `workspace:^`, then
> `pnpm publish --access public --no-git-checks` with interactive OTP. It ran on
> every bump and was missed at least once: npm served `@geoalgeria/pharma` 2.0.0
> against a repo carrying 2.0.1. Nothing is owed from it now; both names are on
> npm and both stage.

### The release gap check

Two ways a publishable package's version never reaches npm, both silent until
2026-09-27:

| Gap | Live case |
| --- | --- |
| a name npm has never seen, so it cannot be staged | `@geoalgeria/normalize` **1.0.0**, advertised with npm badges and listed here among the staged set (closed 2026-09-29 by the bootstrap publish) |
| a package dir absent from `release.yml`'s dry-run loop, so it stages with no dry run | `packages/transport`, `packages/pharma` (closed 2026-09-30) |

There was a third, **an umbrella the staged path skips**: npm served
`@geoalgeria/pharma` **2.0.0** while the repo said **2.0.1**. It is gone with the
manual procedure, so an umbrella whose repo version is ahead of npm is no longer
reported at all: the release stages it like anything else. Only a real gap is.

`scripts/release-gap.mjs` reports both as GitHub Actions `::warning::`
annotations on every release run, and the **Release gap check** step in
`release.yml` runs it. It reads versions as committed at `$GITHUB_SHA`, not the
runner's working tree (which the changesets step leaves bumped), and never fails
the run. Run it locally the same way:

```bash
node scripts/release-gap.mjs          # against HEAD
```

The only recorded exclusion is `@geoalgeria/schema`, which prints as a `::notice::`
instead; it is named in `scripts/lib/release-gap.mjs`, so a new package cannot
join that list by accident. `test/release-gap.test.mjs` pins the report and fails
if a workspace package other than `schema` drops out of `release.yml`.

### Bootstrapping `@geoalgeria/normalize` (done 2026-09-29, kept as history)

Trusted Publishing's OIDC grant attaches to an **existing** package, so the staged
path could never claim the name: `@geoalgeria/normalize` needed exactly one manual
publish, by the Owner, from a terminal logged in to npm. That is what happened on
**2026-09-29**.

```bash
npm whoami                                  # else: npm login --auth-type=web
cd packages/normalize
npm publish --access public                 # the one-time bootstrap
npm view @geoalgeria/normalize version      # 1.0.0
```

Its Trusted Publisher entry (One-time setup, step 3) followed the same day
(`github`, `release.yml`, `yasserstudio/geoalgeria`, publish + stage-publish), so
the package stages like every other. The npm badges and the plain `npm install`
line went back into `packages/normalize/README.md`, `README.fr.md` and
`README.ar.md`, plus its row in the three root READMEs, which had said "not yet
published" on purpose until then. Nothing here is outstanding; the recipe stays as
the worked reference for the next brand-new package name.

### One-off: a manual publish away from a terminal

Only a **bootstrap** publishes by hand now (One-time setup, step 2); the
umbrellas no longer do. A hand publish needs interactive OTP entry, so if you're
away from a terminal:

```bash
pnpm pack   # in packages/<pkg>; verify the tarball's deps resolve to real semver
script -q -F publish.log npm publish <tgz>.tgz --access public --auth-type=web
```

Running `npm publish --auth-type=web` inside a pseudo-terminal (`script`) makes
npm print the **unmasked** web-auth link, which you can open on a phone. A
non-interactive `npm publish` masks the link as `***`, and `pnpm publish` itself
refuses outright with `ERR_PNPM_OTP_NON_INTERACTIVE`.

On a machine that has never logged in, the publish fails with
`E404 Not Found - PUT https://registry.npmjs.org/@geoalgeria%2f<pkg>`: npm
answers 404 rather than 401 for an unauthenticated write to a scope. Run
`npm login --auth-type=web` first (check with `npm whoami`), then publish.

### Python package (PyPI)

`python/` publishes `geoalgeria` to PyPI from `release.yml` through PyPI
Trusted Publishing: no token in the repository. On every push to `main`, the
`pypi-build` job reads the version in `python/pyproject.toml`; when PyPI does
not have it yet, it builds the sdist and wheel, and `pypi-publish` uploads
them. PyPI only accepts an upload from a job in the `pypi` environment (the
publisher is bound to it), and that environment waits for the maintainer's
approval, so the `release` job's own `id-token` cannot publish to PyPI. So a
Python release is a PR that bumps the version, after a `geoalgeria` data release:

```bash
cd python
python build_data.py                     # copies data, LICENSE, NOTICE from packages/dataset
uv run --with pytest --with-editable . pytest -q   # needs Node and a root pnpm install
# bump version in pyproject.toml and __version__ in src/geoalgeria/__init__.py
# (test/pypi-publish.test.mjs fails if the two differ)
```

Merge it, approve the `pypi` deployment (Actions run, Review deployments),
then verify with an isolated install; PyPI's JSON API lags the upload
by minutes
(`uv run --isolated --no-cache --with geoalgeria==X.Y.Z python -c "import geoalgeria; print(geoalgeria.__version__)"`).

The Trusted Publisher on pypi.org (project `geoalgeria`, Publishing) is owner
`yasserstudio`, repository `geoalgeria`, workflow `release.yml`, environment
`pypi`. Renaming the workflow file or the environment breaks publishing until
the publisher is updated to match.

Manual fallback, only if CI cannot publish: `rm -rf dist && uv build`, then
`UV_PUBLISH_TOKEN=$(tr -d '[:space:]' < ~/.credentials/pypi-geoalgeria-token) uv publish`
with a project-scoped token (username `__token__`; PyPI rejects passwords). The
token is held by the maintainer only, never in the repository; revoke it on
pypi.org once a CI publish has succeeded, and mint a new one only if this
fallback is ever needed.

Between releases, CI's `python` job compares the bundled records and the
Python `search()` with `packages/`, so a PR that changes wilayas, communes,
dairas, the Wilaya lineage or name history also runs `python python/build_data.py`
and commits `python/src/geoalgeria/data`.

0.1.0 (data 2.4.1) was published on 2026-10-31, 0.2.0 (data 2.5.0) and
0.2.1 (data 2.6.0) on 2026-11-21, 0.2.2 (data 2.7.0) on 2026-12-01, 0.2.3 (data 2.8.0) on 2026-12-07,
0.2.4 (data 3.0.0) on 2026-12-16.

### 5. Approve the staged packages

Staging does **not** publish, approve to go live:

```bash
npm stage list
npm stage approve <stage-id>     # requires 2FA
```

…or approve on npmjs.com → Staged packages.

Staged packages can sit unapproved for days if the maintainer isn't at a
terminal (the August 2026 refresh was staged 31 Aug and only approved 4 Sept).
After merging a Version PR, check `npm view <pkg> version` for **every**
package listed in that PR's body, not just the one you set out to release,
before assuming the batch is live.

### 6. Purge the CDN

Once npm is live, refresh jsDelivr's cached `@latest` paths:

```bash
pnpm purge-cdn
```

(jsDelivr is auto-served from npm but edge-caches `@latest` up to ~24h. Purge
*after* approval, purging while npm still serves the old version is pointless.)

### 7. Publish the project release

Last, once npm serves every version and the site is live: Actions tab → **Project
release** → Run workflow, on `main`. Or:

```bash
gh workflow run project-release.yml -R yasserstudio/geoalgeria
```

It creates the tag, the GitHub Release with its zips, and the Discussion. It stops
and publishes nothing when the notes break the template, a changed package is not
live on npm yet, or there is nothing new.

## Project releases

GeoAlgeria is released as a whole, one batch at a time: **one GitHub Release per
batch**, for the site and the data together. Why: [ADR 0010](docs/adr/0010-one-project-release-per-batch.md).

| What | Version | Example | Where it is recorded |
| --- | --- | --- | --- |
| A batch | year and batch number | `2026.21` | git tag, GitHub Release, `releases/2026.21.md` |
| An urgent fix to it | the batch, plus a counter | `2026.21.1` | the same |
| The first batch of a year | restarts at 1 | `2027.1` | the same |
| One npm package | its own SemVer | `@geoalgeria/buses` 2.5.0 | npm, the package's `CHANGELOG.md` |

- **One release per batch.** Something small that missed it waits for the next one.
  The fix number is for something broken or urgent.
- **Publish a fix before merging the next Version PR.** A release takes every package
  whose version moved since the last one, so a fix cut after that merge would carry
  the next batch's packages.
- **The number does not say whether an update breaks.** The package versions do, and
  the "Upgrading" section says it in words, every time.
- **A batch that changes only the site** is still a release. It has no "In the data"
  section, no package table and no zips.
- **Zips are attached for changed packages only.** The older per-package Releases
  are not changed by this process.

### Write the notes

```bash
cp releases/TEMPLATE.md releases/2026.21.md
node scripts/project-release.mjs preview     # the page as it will be published
```

Write the headline and the sections; the package table, the versions, the changelog
links and the zips are added for you. `preview` also names anything that breaks the
template. Before the Version PR is merged it shows no table yet, because no version
has moved.

Changeset notes are still written for each package: they become its `CHANGELOG.md`,
which the table links to. Open them with a headline that stands alone.

### Credit outside contributors

A change from an outside contributor names them in its changeset, as the last
sentence of the entry: `Contributed by [@handle](https://github.com/handle) in
[#N](https://github.com/yasserstudio/geoalgeria/pull/N).` The changeset is where
the credit lives, so it reaches the `CHANGELOG.md` on its own. The project release
names them too, under "Thanks". The `credit` CI job on the version PR
(`pnpm check:credit` locally) fails while any merged PR by an author who is not
the maintainer or a bot has no `#N` in a pending changeset or a package
`CHANGELOG.md`. What it cannot check: every promise made in a comment on their
PR is kept, and the project release has its "Thanks" section. geoalgeria 2.5.0
shipped #349 without it and the credit was added afterwards.

Changesets own a package's `CHANGELOG.md`; never hand-write an "## Unreleased"
section into one. It goes stale under the next generated section instead of
being replaced by it.

## Announcements

The project release opens its own **Discussion** in *Announcements*, with the same
text. Posts on X, LinkedIn and elsewhere are written and posted by a person.

## One-time setup (maintainer)

These are prerequisites the workflow can't do for you:

1. **`@geoalgeria` org**: created on npmjs.com (owner: `gorthidz`); reserves the
   `@geoalgeria/*` namespace. The flagship `geoalgeria` stays unscoped.
2. **Bootstrap each package once.** Trusted Publishing's OIDC grant attaches to
   an *existing* package, so a brand-new name must be claimed by hand first:
   ```bash
   cd packages/<new> && npm publish --access public   # one-time
   ```
   For a package that will flow through CI, follow the bootstrap with its
   Trusted Publisher entry (step 3) **before** the first staged release.
   > **Done 2026-09-29:** `@geoalgeria/normalize` 1.0.0 was the last name waiting on
   > this bootstrap. It is on npm with its Trusted Publisher entry, so every package
   > in the staged set can stage. Worked example: [Bootstrapping
   > `@geoalgeria/normalize`](#bootstrapping-geoalgerianormalize-done-2026-09-29-kept-as-history).
   > A package with `workspace:` deps needs nothing special here any more: the
   > staged path resolves them to real semver, so the umbrellas
   > `@geoalgeria/transport` and `@geoalgeria/pharma` are bootstrapped and
   > already on npm, and they bump through CI like every other package.
   >
   > **Done 2026-12-24:** `@geoalgeria/roads` 1.0.0 was published by hand and has its
   > Trusted Publisher entry. It had to come before the version PR that carried it:
   > `@geoalgeria/transport` depends on it, so the umbrella could not stage without it.
3. **Trusted Publisher per package**: for each of the **31** packages the workflow
   stages (`geoalgeria`, `@geoalgeria/poste`, `@geoalgeria/emploi`, `@geoalgeria/mobilis`,
   `@geoalgeria/telecom`, `@geoalgeria/aviation`, `@geoalgeria/banques`,
   `@geoalgeria/livraison`, `@geoalgeria/jeunesse`, `@geoalgeria/sports`,
   `@geoalgeria/enseignement-superieur`, `@geoalgeria/tourisme`,
   `@geoalgeria/formation-professionnelle`, `@geoalgeria/djezzy`, `@geoalgeria/mosquees`,
   `@geoalgeria/sante`, `@geoalgeria/cliniques`, `@geoalgeria/culture`,
   `@geoalgeria/agriculture`,
   `@geoalgeria/ecoles`, `@geoalgeria/gares-routieres`, `@geoalgeria/ferroviaire`,
   `@geoalgeria/buses`, `@geoalgeria/roads`, `@geoalgeria/industrie-pharmaceutique`, `@geoalgeria/pharmacies`,
   `@geoalgeria/ooredoo`, `@geoalgeria/protection-civile`, `@geoalgeria/normalize`,
   `@geoalgeria/transport`, `@geoalgeria/pharma`).
   All 31 have an entry as of **2026-12-24**, when `@geoalgeria/roads` got its own: `@geoalgeria/normalize` on
   2026-09-29 (the grant attaches to an existing package, so its entry could only
   follow the bootstrap publish in step 2), then the two umbrellas on 2026-09-30
   when they joined the staged path. Only the unpublished
   contract package (`@geoalgeria/schema`) gets **no** entry. Manage entries with the npm
   CLI (npm ≥ 12) rather than the web UI:
   ```bash
   npm trust github <pkg> --file release.yml --repo yasserstudio/geoalgeria \
     --allow-publish --allow-stage-publish -y
   ```
   Every `npm trust` op is 2FA-gated with browser auth; one auth session covers a batch
   of consecutive ops, so do them back-to-back. No `NPM_TOKEN`, auth is the workflow's
   OIDC `id-token`.
   > ⚠️ **The entry MUST include `--allow-stage-publish`.** Without it the workflow's
   > `npm stage publish` fails with a **generic E401** that reads like broken auth, not a
   > missing permission. Entries created through the older npmjs.com web UI lack stage-publish
   > and hit exactly this, re-create them via the CLI.
   >
   > **Entries can't be edited in place.** Re-running `npm trust github` on an existing
   > entry returns **E409** (`already exists. Please delete and re-create`). To fix one,
   > revoke then re-create:
   > ```bash
   > npm trust list <pkg> --json | jq '[.. | objects | select(has("id")) | .id] | unique'
   > npm trust revoke <pkg> --id=<id>
   > npm trust github <pkg> --file release.yml --repo yasserstudio/geoalgeria \
   >   --allow-publish --allow-stage-publish -y
   > ```
   > (the ids are nested in the `list` output, the `jq` filter pulls them out.)
   >
   > ⚠️ **`--file` must be the workflow's real filename, `release.yml`.** The
   > umbrellas' entries were created **2026-09-30** with exactly:
   > ```bash
   > npm trust github @geoalgeria/transport --file release.yml \
   >   --repo yasserstudio/geoalgeria --allow-publish --allow-stage-publish -y
   > npm trust github @geoalgeria/pharma --file release.yml \
   >   --repo yasserstudio/geoalgeria --allow-publish --allow-stage-publish -y
   > ```
   > An earlier `@geoalgeria/transport` entry, made through the npmjs.com web
   > form, named `release.yaml`. npm matches the filename literally, so the OIDC
   > claim from `release.yml` never matched it and the entry was dead weight: it
   > was revoked and re-created with the command above. A wrong `--file` fails the
   > same way a missing `--allow-stage-publish` does, with a generic E401, so
   > check the spelling before blaming auth.
4. **Enable 2FA** on the npm account (required to approve staged packages).
5. **Repo → Settings → Actions → General → Workflow permissions**: *Allow GitHub
   Actions to create and approve pull requests* (so the bot can open the Version
   PR). ✅ Already enabled for this repo.

6. **PyPI Trusted Publisher and the `pypi` environment** (Python package
   `geoalgeria`): on pypi.org, project `geoalgeria` → Publishing → add a GitHub
   publisher: owner `yasserstudio`, repository `geoalgeria`, workflow
   `release.yml`, environment `pypi`. On GitHub, Settings → Environments → new
   environment `pypi`: required reviewer = the maintainer, deployment branches =
   `main` only. Without the environment GitHub creates it unprotected on the
   first run, and a version bump would upload with no approval.

## Manual fallback

To bypass staging and publish directly (e.g. a hotfix) after bumping locally:

```bash
pnpm version-packages   # apply pending changesets locally
pnpm release            # pnpm validate && changeset publish
```
