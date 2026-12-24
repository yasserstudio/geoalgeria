#!/usr/bin/env node
/**
 * The project release from the command line. Never publishes: project-release.yml
 * does that with the files written here.
 *
 *   node scripts/project-release.mjs preview        # title and body, as they would publish now
 *   node scripts/project-release.mjs build <dir>    # tag.txt, title.txt, body.md, assets/*.zip; exit 1 when not ready
 *   node scripts/project-release.mjs require-notes  # exit 1 when new versions have no valid notes
 *
 * Needs the repository's tags (`git fetch --tags`).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { bundle, planRelease } from "./lib/project-release.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Whether npm serves this exact version. Only a 404 means no; anything else throws. */
function isLive(name, version) {
  try {
    return execFileSync("npm", ["view", `${name}@${version}`, "version"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim() !== "";
  } catch (error) {
    if (/E404/.test(String(error.stderr))) return false;
    throw error;
  }
}

const [command, out] = process.argv.slice(2);
if (command === "preview") {
  const plan = planRelease(ROOT, { isLive: () => true });
  console.log(plan.body ? `${plan.title}\n\n${plan.body}` : "");
  console.error(`status: ${plan.status}${plan.reason ? ` (${plan.reason})` : ""}`);
  process.exitCode = plan.status === "error" ? 1 : 0;
} else if (command === "require-notes") {
  const plan = planRelease(ROOT, { isLive: () => true });
  if (plan.status === "error") {
    console.error(plan.reason);
    process.exitCode = 1;
  } else console.log(`Project release notes: ${plan.tag ?? "nothing to release"}.`);
} else if (command === "build" && out) {
  const plan = planRelease(ROOT, { isLive });
  if (plan.status === "cut") {
    mkdirSync(out, { recursive: true });
    writeFileSync(join(out, "tag.txt"), plan.tag);
    writeFileSync(join(out, "title.txt"), plan.title);
    writeFileSync(join(out, "body.md"), plan.body);
    bundle(ROOT, plan, join(out, "assets"));
    console.log(`Built ${plan.tag}: ${plan.packages.length} changed packages.`);
  } else {
    console.log(`::error title=No project release::${plan.reason ?? "nothing new to release"}`);
    process.exitCode = 1;
  }
} else {
  console.error("Usage: node scripts/project-release.mjs preview | build <dir> | require-notes");
  process.exitCode = 2;
}
