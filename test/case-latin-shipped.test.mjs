// Properties of the casing rule over every Latin name and address the packages ship
// today (private tracker #536, #537): the rule only ever changes the case of whole
// ALL CAPS Latin words.
import test from "node:test";
import assert from "node:assert/strict";
import { caseLatin, LATIN_CASE_KEEP } from "../packages/schema/index.js";
import { LATIN_WORD as WORD } from "../packages/schema/src/case.js";
import { shippedCasingValues } from "../scripts/lib/casing.mjs";

const shipped = [...new Set(shippedCasingValues().map((v) => v.value))];
// Every package is cased now (#545), so the shipped values alone leave the rule
// nothing to do. Their ALL CAPS copies (where upper-casing keeps the length) put it
// back to work on real names: "Rue Bahloul Brahim" becomes "RUE BAHLOUL BRAHIM".
const allCaps = shipped.map((s) => s.toLocaleUpperCase("fr")).filter((s, i) => s.length === shipped[i].length);
const values = [...new Set([...shipped, ...allCaps])];
const NON_LATIN = /[^\p{Script=Latin}]/gu;
// The one change that is not a change of case (#586): a French ordinal joins its
// number and takes its abbreviation, "1 ER NOVEMBRE" reads "1er Novembre" and
// "4EME" reads "4e" (only 1 takes "er" or "re"); before a month the first is a date,
// "1ER" with no leading zero. The properties below compare against the input with that done.
const MONTH = /^\s+(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|novambre|nouvembre)(?!\p{L})/iu;
const isDate = (rest) => MONTH.test(rest.normalize("NFD").replace(/\p{M}/gu, ""));
const abbreviation = (n, suffix, rest) =>
  Number(n) === 1 && isDate(rest) ? "1ER" : n + (Number(n) !== 1 ? "E" : /^[EÈ]RE$/.test(suffix) ? "RE" : "ER");
const abbreviateOrdinals = (s) =>
  s
    .replace(/(?<![\p{L}\d'’.°-])(\d+)\s+(ERE|ER|EME|EM|ÈRE|ÈME)(?![\p{L}\d'’.°-])/gu, "$1$2")
    .replace(/(?<![\p{Script=Latin}\d'’.°])(\d+)(ERE|ER|EME|EM|ÈRE|ÈME)(?![\p{Script=Latin}\d'’.°])/gu, (match, n, suffix, at, whole) => abbreviation(n, suffix, whole.slice(at + match.length)));

/** Up to 20 counter-examples, for a readable failure. */
const failing = (predicate) => values.filter((value) => !predicate(value, caseLatin(value))).slice(0, 20);

test("the corpus is the real shipped data", () => {
  assert.ok(values.length > 50000, `only ${values.length} distinct values`);
  assert.ok(values.some((value) => caseLatin(value) !== value), "nothing to case: the corpus is wrong");
});

test("only case changes: the output lower-cased equals the input lower-cased", () => {
  const lower = (s) => s.toLocaleLowerCase("fr");
  assert.deepEqual(failing((input, output) => lower(output) === lower(abbreviateOrdinals(input))), []);
});

test("every non-Latin character is byte-identical, in place", () => {
  const nonLatin = (s) => [...s.matchAll(NON_LATIN)].map((m) => `${m.index}:${m[0]}`).join();
  assert.deepEqual(
    failing((input, output) => output.length === abbreviateOrdinals(input).length && nonLatin(output) === nonLatin(abbreviateOrdinals(input))),
    [],
  );
});

test("idempotent: casing a cased value changes nothing", () => {
  assert.deepEqual(failing((_input, output) => caseLatin(output) === output), []);
});

test("every keep-list word in the input is still there in capitals, unless it follows the article El/Al", () => {
  // "Hai El BADR" is a neighbourhood, حي البدر, not the bank (#586).
  const kept = (s) => new Set((s.match(WORD) ?? []).filter((word, i, all) => !/^(el|al)$/i.test(all[i - 1] ?? "")));
  assert.deepEqual(
    failing((input, output) => {
      const out = kept(output);
      return LATIN_CASE_KEEP.every((acronym) => !kept(input).has(acronym) || out.has(acronym));
    }),
    [],
  );
});

test("a word that was not entirely in capitals never changes", () => {
  // Words line up because casing keeps every length; hyphen parts are cased one by one.
  const parts = (s) => (s.match(WORD) ?? []).flatMap((word) => word.split("-"));
  const upper = (s) => s === s.toLocaleUpperCase("fr");
  assert.deepEqual(
    failing((input, output) => {
      const out = parts(output);
      return parts(input).every((part, i) => upper(part) || out[i] === part);
    }),
    [],
  );
});
