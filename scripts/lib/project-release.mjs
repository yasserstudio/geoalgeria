/**
 * The project release: one GitHub Release per batch, versioned YEAR.BATCH
 * (ADR 0010, RELEASING.md "Project releases").
 *
 * `releases/<version>.md` is the only thing a person writes. Everything else is
 * read from the repository: the packages in the release are those whose version
 * differs from the last project release, and before the first one, from the
 * newest per-package tag (`name@x.y.z`) of the old scheme.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { DELIBERATELY_UNPUBLISHED } from "./release-gap.mjs";

const REPO = "https://github.com/yasserstudio/geoalgeria";
/** 2026.21, or 2026.21.1 for an urgent fix. No leading zeros, no ".0". */
const VERSION = /^20\d\d\.[1-9]\d*(?:\.[1-9]\d*)?$/;
const SECTIONS = ["On the site", "In the data", "Upgrading", "Thanks", "Help wanted"];
const MAX_HEADLINE = 120;
/** Example text in releases/TEMPLATE.md that must never be published. */
const EXAMPLES = ["What people can do or see now", "[The new thing]", "geoalgeria.com/en/page", "**Which data:**", "[@handle]"];

const git = (root, ...args) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 26 });

/** Numeric order, so 2026.9 < 2026.10 < 2026.10.1. */
export function compareVersions(a, b) {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < 3; i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

function parseNotes(md) {
  const headline = md.match(/^# (.+)\n/)?.[1].trim() ?? "";
  const body = md.replace(/^# .+\n/, "").trim();
  const sections = body
    .split(/^## /m)
    .slice(1)
    .map((s) => ({ name: s.split("\n")[0].trim(), text: s.split("\n").slice(1).join("\n").trim() }));
  return { headline, body, sections };
}

/** Everything wrong with a notes file, as sentences. Empty means valid. */
export function noteProblems(version, md) {
  const { headline, sections } = parseNotes(md);
  const names = sections.map((s) => s.name);
  const problems = [];
  if (!VERSION.test(version)) problems.push(`"${version}" is not a project version (2026.21, or 2026.21.1 for a fix)`);
  if (!headline) problems.push('the first line must be the headline, "# ..."');
  if (headline.length > MAX_HEADLINE) problems.push(`the headline is over ${MAX_HEADLINE} characters`);
  for (const n of names) if (!SECTIONS.includes(n)) problems.push(`"${n}" is not a section of the template`);
  const known = names.filter((n) => SECTIONS.includes(n)).map((n) => SECTIONS.indexOf(n));
  if (known.some((n, i) => i > 0 && n <= known[i - 1])) problems.push("sections repeat or are out of order");
  if (!names.includes("On the site") && !names.includes("In the data"))
    problems.push('it needs "On the site", "In the data" or both');
  if (!names.includes("Upgrading")) problems.push('"Upgrading" is missing');
  for (const s of sections) if (!s.text) problems.push(`"${s.name}" is empty`);
  if (md.includes("<!--")) problems.push("a template comment is left in");
  for (const e of EXAMPLES) if (md.includes(e)) problems.push(`the template's example text is left in: "${e}"`);
  if (md.includes("\u2014")) problems.push("it has an em dash");
  return problems;
}

const manifest = (text) => {
  const { name, version } = JSON.parse(text);
  return { name, version };
};

/** Packages whose version differs from what the last release carried. */
function changedPackages(root, tags, previous) {
  const lastTagged = (name) =>
    tags
      .filter((t) => t.startsWith(`${name}@`))
      .map((t) => t.slice(name.length + 1))
      .sort(compareVersions)
      .at(-1);
  const lastReleased = (dir, name) => {
    if (!previous) return lastTagged(name);
    const path = `packages/${dir}/package.json`;
    // Absent at the last release means the package is new since.
    if (!git(root, "ls-tree", "--name-only", previous, "--", path).trim()) return undefined;
    return manifest(git(root, "show", `${previous}:${path}`)).version;
  };
  return readdirSync(join(root, "packages"))
    .filter((dir) => existsSync(join(root, "packages", dir, "package.json")))
    .sort()
    .map((dir) => {
      const { name, version } = manifest(readFileSync(join(root, "packages", dir, "package.json"), "utf8"));
      return { dir, name, from: lastReleased(dir, name), version };
    })
    .filter((p) => !DELIBERATELY_UNPUBLISHED.has(p.name) && p.from !== p.version);
}

const zipName = (p) => `geoalgeria-${p.dir}-${p.version}.zip`;
const hasData = (root, p) => existsSync(join(root, "packages", p.dir, "data"));

function packageSection(root, tag, packages) {
  if (packages.length === 0) return "";
  const rows = packages.map((p) => {
    const zip = hasData(root, p) ? `[zip](${REPO}/releases/download/${tag}/${zipName(p)})` : "code only";
    const version = p.from ? `${p.from} → ${p.version}` : `${p.version} (new)`;
    return `| [\`${p.name}\`](https://www.npmjs.com/package/${p.name}) | ${version} | [changes](${REPO}/blob/${tag}/packages/${p.dir}/CHANGELOG.md) | ${zip} |`;
  });
  return [
    "",
    "## Packages in this release",
    "",
    "| Package | Version | Changelog | Data |",
    "|---|---|---|---|",
    ...rows,
    "",
    // Read by the site's changelog sync. Keep the format.
    `<!-- packages: ${packages.map((p) => `${p.name}@${p.version}`).join(" ")} -->`,
    "",
  ].join("\n");
}

/**
 * What the checkout at `root` should release now.
 *
 * - `none`: nothing new.
 * - `wait`: the notes are ready, but the version packages PR is not merged or npm
 *   does not serve every version yet.
 * - `error`: a person has to fix something.
 * - `cut`: release `tag` with `title`, `body` and the zips of `packages`.
 *
 * @param {string} root
 * @param {{isLive: (name: string, version: string) => boolean}} deps
 */
export function planRelease(root, { isLive }) {
  const tags = git(root, "tag", "--list").split("\n").filter(Boolean);
  const released = tags.filter((t) => VERSION.test(t)).sort(compareVersions);
  const previous = released.at(-1);
  const notesDir = join(root, "releases");
  const pending = (existsSync(notesDir) ? readdirSync(notesDir) : [])
    .filter((f) => /^\d.*\.md$/.test(f))
    .map((f) => f.slice(0, -3))
    .filter((v) => !released.includes(v));
  const packages = changedPackages(root, tags, previous);

  if (pending.length === 0) {
    if (packages.length === 0) return { status: "none" };
    const list = packages.map((p) => `${p.name}@${p.version}`).join(", ");
    return { status: "error", packages, reason: `no releases/<version>.md for the new versions: ${list}` };
  }
  if (pending.length > 1)
    return { status: "error", packages, reason: `more than one unreleased notes file: ${pending.join(", ")}` };

  const [tag] = pending;
  const md = readFileSync(join(notesDir, `${tag}.md`), "utf8");
  const problems = noteProblems(tag, md);
  if (previous && VERSION.test(tag) && compareVersions(tag, previous) < 0)
    problems.push(`it is older than the last release, ${previous}`);
  const { headline, body, sections } = parseNotes(md);
  const coversData = sections.some((s) => s.name === "In the data");
  if (packages.length > 0 && !coversData)
    problems.push('packages changed, so it needs "In the data"');
  if (problems.length) return { status: "error", tag, packages, reason: `releases/${tag}.md: ${problems.join("; ")}` };

  const plan = {
    tag,
    packages,
    title: `GeoAlgeria ${tag}: ${headline}`,
    body: `${body}\n${packageSection(root, tag, packages)}`,
  };
  // Once versions have moved, a pending changeset belongs to the next batch.
  const changesets = join(root, ".changeset");
  if (coversData && packages.length === 0 && existsSync(changesets) && readdirSync(changesets).some((f) => f.endsWith(".md") && f !== "README.md"))
    return { ...plan, status: "wait", reason: "changesets are pending: merge the version packages PR first" };
  const staged = packages.filter((p) => !isLive(p.name, p.version));
  if (staged.length)
    return {
      ...plan,
      status: "wait",
      reason: `npm does not serve these yet, approve them first: ${staged.map((p) => `${p.name}@${p.version}`).join(", ")}`,
    };
  return { ...plan, status: "cut" };
}

/** Write one zip per changed package that has data into `out`. */
export function bundle(root, plan, out) {
  mkdirSync(out, { recursive: true });
  for (const p of plan.packages.filter((q) => hasData(root, q))) {
    const files = p.dir === "dataset" ? ["data", "algeria.geojson", "dataset-metadata.json"] : ["data"];
    // git archive, so a zip holds what the released commit holds and nothing else.
    git(root, "archive", "--format=zip", "-o", resolve(out, zipName(p)), `HEAD:packages/${p.dir}`, ...files);
  }
}
