#!/usr/bin/env node
// The casing review for a package PR (private tracker #536, #537): every distinct word
// the casing rule changes in the package's shipped names and addresses, with its count,
// and the lowered 2 to 4 letter words, the acronym candidates the Owner checks before
// the package ships. Words two other uncased packages already write cased ("Rue",
// "Sidi") are listed apart as known, so the candidates are the words nothing vouches
// for. Run it on the data BEFORE the package is cased; paste the output into the PR body.
//
//   node scripts/casing-review.mjs mobilis [poste ...] [--json]
import { CASED_PACKAGES, casingReview, knownWords, shippedCasingValues } from "./lib/casing.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const packages = args.filter((a) => a !== "--json");
if (packages.length === 0) {
  console.error("usage: node scripts/casing-review.mjs <package> [package ...] [--json]");
  process.exit(2);
}

// The packages under review are no evidence for themselves, like a migrated one.
const known = knownWords(shippedCasingValues(), [...CASED_PACKAGES, ...packages]);
const reviews = packages.map((pkg) => {
  const values = shippedCasingValues([pkg]);
  if (values.length === 0) {
    console.error(`${pkg}: no shipped names or addresses found under packages/${pkg}/data`);
    process.exit(1);
  }
  return { pkg, ...casingReview(values, known) };
});

if (json) {
  console.log(JSON.stringify(reviews, null, 2));
} else {
  const table = (rows) =>
    ["| Before | After | Count |", "| --- | --- | ---: |", ...rows.map(({ from, to, count }) => `| \`${from}\` | \`${to}\` | ${count} |`)].join("\n");
  for (const { pkg, values, changed, words, flagged, vouched } of reviews) {
    console.log(`## Casing review: ${pkg}\n`);
    console.log(`${changed} of ${values} names and addresses change; ${words.length} distinct words.\n`);
    console.log(`### Flagged: lowered 2 to 4 letter words (${flagged.length})\n`);
    console.log("Acronym candidates. A real acronym goes into `LATIN_CASE_KEEP` in this PR.\n");
    console.log(flagged.length ? table(flagged) : "None.");
    console.log(`\n<details><summary>Known words, lowered and left out of the candidates (${vouched.length})</summary>\n`);
    console.log("Two other uncased packages already write each of these cased by hand.\n");
    console.log(vouched.length ? table(vouched) : "None.");
    console.log("\n</details>");
    console.log(`\n<details><summary>Every changed word (${words.length})</summary>\n`);
    console.log(table(words));
    console.log("\n</details>\n");
  }
}
