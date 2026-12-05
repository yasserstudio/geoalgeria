import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The PyPI jobs in release.yml publish whatever version python/pyproject.toml
// carries at the pushed commit, once, through PyPI Trusted Publishing (#356).
// These checks pin the two things that make that safe.

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const WORKFLOW = read(".github/workflows/release.yml");

/** The text of one top-level job in the workflow, up to the next job. */
const job = (name) => {
  const start = WORKFLOW.indexOf(`\n  ${name}:\n`);
  assert.notEqual(start, -1, `release.yml has no ${name} job`);
  const rest = WORKFLOW.slice(start + 1);
  const next = rest.slice(1).search(/\n {2}[a-z][a-z0-9-]*:\n/);
  return next === -1 ? rest : rest.slice(0, next + 1);
};

test("the package version and __version__ agree, so the published wheel reports what PyPI lists", () => {
  const pyproject = read("python/pyproject.toml").match(/^version = "([^"]+)"$/m)?.[1];
  const runtime = read("python/src/geoalgeria/__init__.py").match(/^__version__ = "([^"]+)"$/m)?.[1];
  assert.ok(pyproject, "no version in python/pyproject.toml");
  assert.equal(runtime, pyproject);
});

test("the publish job holds the OIDC permission and the build job does not", () => {
  const build = job("pypi-build");
  const publish = job("pypi-publish");
  assert.doesNotMatch(build, /id-token/);
  assert.match(publish, /id-token: write/);
  assert.match(publish, /needs: pypi-build/);
});

test("the publish job uses the pypi environment the Trusted Publisher is bound to, with no token", () => {
  const publish = job("pypi-publish");
  assert.match(publish, /environment:\n\s+name: pypi\n/);
  assert.match(publish, /uses: pypa\/gh-action-pypi-publish@[0-9a-f]{40}/);
  assert.doesNotMatch(publish, /password:|PYPI_TOKEN|UV_PUBLISH_TOKEN/);
});

test("the build job publishes nothing unless the version is new to PyPI", () => {
  const build = job("pypi-build");
  assert.match(build, /pypi\.org\/pypi\/geoalgeria\//);
  assert.match(build, /python\/src\/geoalgeria\/data\/VERSION/);
  assert.match(job("pypi-publish"), /if: needs\.pypi-build\.outputs\.publish == 'true'/);
});
