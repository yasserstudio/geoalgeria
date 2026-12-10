#!/usr/bin/env node
// The casing review for a package PR (private tracker #536, #537): every distinct word
// the casing rule changes in the package's shipped names and addresses, with its count,
// and the lowered 2 to 4 letter words, the acronym candidates the Owner checks before
// the package ships. writePackageV2 cases every emit, so run it on data from before
// that (a package's data files at the base commit, or a new source's staged rows);
// paste the output into the PR body.
//
//   node scripts/casing-review.mjs mobilis [poste ...] [--json]
import { casingReview, shippedCasingValues } from "./lib/casing.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const packages = args.filter((a) => a !== "--json");
if (packages.length === 0) {
  console.error("usage: node scripts/casing-review.mjs <package> [package ...] [--json]");
  process.exit(2);
}

const reviews = packages.map((pkg) => {
  const values = shippedCasingValues([pkg]);
  if (values.length === 0) {
    console.error(`${pkg}: no shipped names or addresses found under packages/${pkg}/data`);
    process.exit(1);
  }
  return { pkg, ...casingReview(values) };
});

if (json) {
  console.log(JSON.stringify(reviews, null, 2));
} else {
  const table = (rows) =>
    ["| Before | After | Count |", "| --- | --- | ---: |", ...rows.map(({ from, to, count }) => `| \`${from}\` | \`${to}\` | ${count} |`)].join("\n");
  for (const { pkg, values, changed, words, flagged } of reviews) {
    console.log(`## Casing review: ${pkg}\n`);
    console.log(`${changed} of ${values} names and addresses change; ${words.length} distinct words.\n`);
    console.log(`### Flagged: lowered 2 to 4 letter words (${flagged.length})\n`);
    console.log("Acronym candidates. A real acronym goes into `LATIN_CASE_KEEP` in this PR.\n");
    console.log(flagged.length ? table(flagged) : "None.");
    console.log(`\n<details><summary>Every changed word (${words.length})</summary>\n`);
    console.log(table(words));
    console.log("\n</details>\n");
  }
}
