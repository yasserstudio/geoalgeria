# 0010. One project release per batch, numbered by year

- Status: Accepted (Owner, 2026-12-24)
- Context: every package version got its own GitHub Release, patches included
  (decision of 2026-08-03). One batch on 16 Dec 2026 made 28 Releases in two
  minutes, most of them saying only "Updated dependencies", and the "Latest" badge
  landed on `@geoalgeria/transport@2.0.7`. The project's own version, `vX.Y.Z`,
  stopped at 2.2.0 in July. Nobody could answer "what is new in GeoAlgeria?" from
  the Releases page.

GeoAlgeria is released as a whole, one batch at a time. A batch is one GitHub
Release, one git tag and one Discussion, and covers the site and the data together.

The version is the year and the batch number: `2026.21`. An urgent fix to it is
`2026.21.1`. Numbers restart each year at `.1`. The tag has no `v`, so it cannot be
mistaken for the old `vX.Y.Z` line or for a package tag (`name@x.y.z`).

npm packages keep their own SemVer, their `CHANGELOG.md` and Changesets. That is
where a machine learns whether an update breaks. The project number says only when,
so every release page has an "Upgrading" section that says it in words.

A person writes `releases/<version>.md` from `releases/TEMPLATE.md`. The rest is
read from the repository: the changed packages, their versions, their changelog
links and their zips. The release is published by hand, last, once npm and the site
both serve the batch.

Rejected: continuing SemVer at 3.0.0. With thirty packages almost any batch could
force a major, and the batch number would still exist beside it.

## Consequences

- The Releases page has one entry per batch. This decision does not touch
  the 286 older entries. Grouping them by batch is a separate change, and every
  existing git tag stays either way.
- A release carries zips only for the packages it changed. An unchanged package is
  downloaded from the last release that changed it, from the repository or from npm.
- The table lists npm packages. The PyPI `geoalgeria` package is not in it: when it is
  updated, the notes say so under "In the data".
- There are no per-package git tags any more. The project tag records every
  package's version, in its tree.
- GitHub opens the Discussion itself, so the Announce workflow and its X and
  LinkedIn drafts are gone. Posts are written by hand.
- The site's `/changelog` reads the packages from a marker in the release body
  (`<!-- packages: name@version ... -->`). Changing the marker breaks that sync.
- The root `CHANGELOG.md` is closed. `releases/` continues it.
