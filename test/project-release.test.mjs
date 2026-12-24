// The project release: one GitHub Release per batch, versioned YEAR.BATCH
// (ADR 0010). Each test builds a small git repository with real tags, because
// what a release covers is read from them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { bundle, noteProblems, planRelease } from "../scripts/lib/project-release.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const NOTES = `# Every airline on the map

One line of context.

## On the site

**Airlines.** Text.

## In the data

Text.

## Upgrading

Nothing to change.
`;

function repo(t) {
  const root = mkdtempSync(join(tmpdir(), "project-release-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) =>
    execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.test", "-c", "commit.gpgsign=false", "-c", "tag.gpgsign=false", ...args], { cwd: root, encoding: "utf8" });
  const write = (path, text) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  };
  const pkg = (dir, name, version) => write(`packages/${dir}/package.json`, JSON.stringify({ name, version }));
  const commit = (...tags) => {
    git("add", "-A");
    git("commit", "-qm", "c", "--allow-empty");
    for (const tag of tags) git("tag", tag);
  };
  git("init", "-q");
  pkg("dataset", "geoalgeria", "3.0.0");
  write("packages/dataset/data/a.json", "[]");
  write("packages/dataset/algeria.geojson", "{}");
  write("packages/dataset/dataset-metadata.json", "{}");
  pkg("buses", "@geoalgeria/buses", "2.4.0");
  write("packages/buses/data/b.json", "[]");
  pkg("normalize", "@geoalgeria/normalize", "1.0.0");
  pkg("schema", "@geoalgeria/schema", "1.3.0");
  commit("geoalgeria@3.0.0", "@geoalgeria/buses@2.3.0", "@geoalgeria/buses@2.4.0", "@geoalgeria/normalize@1.0.0");
  return { root, write, pkg, commit, rm: (p) => rmSync(join(root, p)) };
}
const live = () => true;

test("no new notes and no new versions: nothing to release", (t) => {
  assert.equal(planRelease(repo(t).root, { isLive: live }).status, "none");
});

test("a data batch lists the changed packages, from the old per-package tags", (t) => {
  const r = repo(t);
  r.pkg("buses", "@geoalgeria/buses", "2.5.0");
  r.write("releases/2026.21.md", NOTES);
  r.commit();
  const plan = planRelease(r.root, { isLive: live });
  assert.equal(plan.status, "cut");
  assert.equal(plan.tag, "2026.21");
  assert.equal(plan.title, "GeoAlgeria 2026.21: Every airline on the map");
  assert.deepEqual(plan.packages, [{ dir: "buses", name: "@geoalgeria/buses", from: "2.4.0", version: "2.5.0" }]);
  assert.doesNotMatch(plan.body, /^# /m);
  assert.match(plan.body, /## Packages in this release/);
  assert.match(plan.body, /blob\/2026\.21\/packages\/buses\/CHANGELOG\.md/);
  assert.match(plan.body, /releases\/download\/2026\.21\/geoalgeria-buses-2\.5\.0\.zip/);
  assert.match(plan.body, /<!-- packages: @geoalgeria\/buses@2\.5\.0 -->/);
});

test("the next batch compares with the last project release", (t) => {
  const r = repo(t);
  r.pkg("buses", "@geoalgeria/buses", "2.5.0");
  r.write("releases/2026.9.md", NOTES);
  r.commit("2026.9");
  r.pkg("dataset", "geoalgeria", "3.1.0");
  r.write("releases/2026.10.md", NOTES);
  r.commit();
  const plan = planRelease(r.root, { isLive: live });
  assert.equal(plan.tag, "2026.10");
  assert.deepEqual(plan.packages.map((p) => p.name), ["geoalgeria"]);
});

test("a site-only batch is a release with no package section", (t) => {
  const r = repo(t);
  r.write("releases/2026.22.md", NOTES.replace("## In the data\n\nText.\n\n", ""));
  r.commit();
  const plan = planRelease(r.root, { isLive: live });
  assert.equal(plan.status, "cut");
  assert.deepEqual(plan.packages, []);
  assert.doesNotMatch(plan.body, /Packages in this release/);
});

test("a data batch waits for the version packages PR, then for npm", (t) => {
  const r = repo(t);
  r.write("releases/2026.21.md", NOTES);
  r.write(".changeset/README.md", "x");
  r.write(".changeset/new-buses.md", "x");
  assert.equal(planRelease(r.root, { isLive: live }).status, "wait");
  r.pkg("buses", "@geoalgeria/buses", "2.5.0");
  const staged = planRelease(r.root, { isLive: () => false });
  assert.equal(staged.status, "wait");
  assert.match(staged.reason, /@geoalgeria\/buses@2\.5\.0/);
  // The changeset still there was merged after the versions moved: next batch.
  assert.equal(planRelease(r.root, { isLive: live }).status, "cut");
});

test("changesets for a later batch do not hold a site-only release", (t) => {
  const r = repo(t);
  r.write("releases/2026.22.md", NOTES.replace("## In the data\n\nText.\n\n", ""));
  r.write(".changeset/new-buses.md", "x");
  assert.equal(planRelease(r.root, { isLive: live }).status, "cut");
});

test("new versions without notes, or data without its section, are errors", (t) => {
  const r = repo(t);
  r.pkg("buses", "@geoalgeria/buses", "2.5.0");
  assert.equal(planRelease(r.root, { isLive: live }).status, "error");
  r.write("releases/2026.21.md", NOTES.replace("## In the data\n\nText.\n\n", ""));
  const plan = planRelease(r.root, { isLive: live });
  assert.equal(plan.status, "error");
  assert.match(plan.reason, /In the data/);
});

test("two unreleased notes files, or one older than the last release, are errors", (t) => {
  const r = repo(t);
  r.write("releases/2026.21.md", NOTES);
  r.write("releases/2026.21.1.md", NOTES);
  assert.equal(planRelease(r.root, { isLive: live }).status, "error");
  r.rm("releases/2026.21.1.md");
  r.commit("2027.1");
  assert.equal(planRelease(r.root, { isLive: live }).status, "error");
});

test("each changed package with data gets one zip; code-only packages get none", (t) => {
  const r = repo(t);
  r.pkg("dataset", "geoalgeria", "3.1.0");
  r.pkg("normalize", "@geoalgeria/normalize", "1.0.1");
  r.write("releases/2026.21.md", NOTES);
  r.commit();
  const plan = planRelease(r.root, { isLive: live });
  const out = join(r.root, "out");
  bundle(r.root, plan, out);
  assert.deepEqual(readdirSync(out), ["geoalgeria-dataset-3.1.0.zip"]);
  const listed = execFileSync("unzip", ["-Z1", join(out, "geoalgeria-dataset-3.1.0.zip")], { encoding: "utf8" });
  for (const f of ["data/a.json", "algeria.geojson", "dataset-metadata.json"]) assert.ok(listed.includes(f), f);
  assert.doesNotMatch(plan.body, /geoalgeria-normalize-1\.0\.1\.zip/);
});

test("notes must follow the template", () => {
  assert.deepEqual(noteProblems("2026.21", NOTES), []);
  const bad = (md, re, version = "2026.21") =>
    assert.ok(noteProblems(version, md).some((p) => re.test(p)), `${re} in ${noteProblems(version, md)}`);
  bad(NOTES, /version/, "2026.021");
  bad(NOTES, /version/, "2026.21.0");
  bad(NOTES.replace(/^# .*\n/, ""), /headline/);
  bad(NOTES.replace("Every airline", "x".repeat(130)), /headline/);
  bad(NOTES.replace("## Upgrading", "## Notes"), /Upgrading/);
  bad(NOTES.replace("## On the site", "## Site"), /Site/);
  bad(`${NOTES}\n## On the site\n\nText.\n`, /order/);
  bad(NOTES.replace("Nothing to change.", ""), /empty/);
  bad(NOTES.replace("Nothing to change.", "<!-- say what to change -->"), /comment/);
  for (const example of ["**[The new thing](https://geoalgeria.com/en/page).** Text.", "- **Which data:** text.", "- [@handle](https://github.com/handle) for it."])
    bad(NOTES.replace("Nothing to change.", example), /example/);
  bad(NOTES.replace("Nothing to change.", `None \u2014 ok`), /em dash/);
});

test("every notes file in this repository follows the template", () => {
  const dir = join(ROOT, "releases");
  for (const f of readdirSync(dir).filter((f) => /^\d.*\.md$/.test(f))) {
    assert.deepEqual(noteProblems(f.slice(0, -3), readFileSync(join(dir, f), "utf8")), [], f);
  }
});
