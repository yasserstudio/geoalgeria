// Glossary conformance (ADR 0007, private tracker #491): a translation table and the
// shared glossary go in, every deviation comes out. A French term in an entry's
// French text must be rendered with the glossary's Arabic and English; a word the
// glossary forbids never appears. Then the committed tables against the committed
// glossary, so a deviation fails the test suite.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { glossaryProblems } from "../scripts/lib/glossary.mjs";

const glossary = {
  terms: [
    { fr: "Centre", ar: "مركز", en: "centre" },
    { fr: "de proximité", ar: "جوار", en: "local" },
    { fr: "Août", ar: "أوت", en: "August", avoid_ar: ["أغسطس"] },
  ],
  avoid: { ar: ["صراف"], fr: ["DAB"] },
};

const table = (entries, lang = "fr") => ({
  package: "jeunesse",
  fields: [{ field: "type_label", source: "type_label_fr", lang, fill: { ar: "type_label_ar", en: "type_label_en" } }],
  entries: entries.map((e) => ({ field: "type_label", review: "checked", ...e })),
});

test("an entry that renders every term the glossary's way passes", () => {
  const t = table([{ text: "Centre de loisirs scientifiques", ar: "مركز الترفيه العلمي", en: "Science leisure centre" }]);
  assert.deepEqual(glossaryProblems(t, glossary), []);
});

test("a French term rendered another way in Arabic or English is a deviation", () => {
  const t = table([{ text: "Complexe sportif de proximité", ar: "مركب رياضي قريب", en: "Neighbourhood sports complex" }]);
  assert.deepEqual(glossaryProblems(t, glossary), [
    'jeunesse type_label "Complexe sportif de proximité": ar lacks "جوار" (de proximité)',
    'jeunesse type_label "Complexe sportif de proximité": en lacks "local" (de proximité)',
  ]);
});

test("terms match whole words, ignoring case and accents", () => {
  const t = table([{ text: "CENTRE équestre", ar: "مركز الفروسية", en: "Equestrian Centre" }]);
  assert.deepEqual(glossaryProblems(t, glossary), []);
  // "Centrale" is not "Centre".
  assert.deepEqual(glossaryProblems(table([{ text: "Centrale", ar: "محطة", en: "Power station" }]), glossary), []);
});

test("a forbidden word is a deviation wherever it appears", () => {
  const t = table([{ text: "Fête du 20 Août", ar: "عيد 20 أغسطس", en: "20 August celebration" }]);
  assert.deepEqual(glossaryProblems(t, glossary), [
    'jeunesse type_label "Fête du 20 Août": ar lacks "أوت" (Août)',
    'jeunesse type_label "Fête du 20 Août": ar uses "أغسطس", which the glossary forbids',
  ]);
  assert.equal(glossaryProblems(table([{ text: "Agence", ar: "وكالة صراف", en: "Agency" }]), glossary).length, 1);
});

test("an Arabic source is checked through the entry's French", () => {
  const t = table([{ text: "مركز التكوين المهني والتمهين", fr: "Centre de formation", en: "Training institute" }], "ar");
  assert.deepEqual(glossaryProblems(t, glossary), [
    'jeunesse type_label "مركز التكوين المهني والتمهين": en lacks "centre" (Centre)',
  ]);
});

test("a source text is the publisher's own words: only our renderings are checked (#611)", () => {
  // Tashkeel, a missing term and a forbidden word in the Arabic source are the
  // publisher's; the glossary binds the French and English we write from it.
  const t = table([{ text: "صراف آلي لمدرسة إحّدادين", fr: "Centre de proximité", en: "Local hub" }], "ar");
  assert.deepEqual(glossaryProblems(t, glossary), ['jeunesse type_label "صراف آلي لمدرسة إحّدادين": en lacks "centre" (Centre)']);
});

test("an entry pending review is checked too, so Codex output is checked before anyone marks it", () => {
  const t = table([{ text: "Centre culturel", ar: "دار ثقافية", en: "Cultural centre", review: "pending" }]);
  assert.equal(glossaryProblems(t, glossary).length, 1);
});

test("Arabic is written without tashkeel (CONTRIBUTING.md, Naming)", () => {
  const t = table([{ text: "Fabricant", ar: "مصنّع", en: "Manufacturer" }]);
  assert.deepEqual(glossaryProblems(t, { terms: [] }), ['jeunesse type_label "Fabricant": ar has tashkeel; write it without']);
});

test("a term does not apply inside a phrase it lists in except_fr", () => {
  const glossary = { terms: [{ fr: "jeunes", ar: "شباب", en: "youth", status: "approved", except_fr: ["jeunes talents"] }] };
  const talents = table([{ text: "École de jeunes talents", ar: "مدرسة المواهب الشابة", en: "Young talent school" }]);
  assert.deepEqual(glossaryProblems(talents, glossary), []);
  const house = table([{ text: "Maison de jeunes", ar: "دار الشابة", en: "Young house" }]);
  assert.equal(glossaryProblems(house, glossary).length, 2);
});

test("a proposed term is not enforced until it is approved", () => {
  const proposed = { terms: [{ fr: "Place", ar: "ساحة", en: "square", status: "proposed" }] };
  const t = table([{ text: "Place des Martyrs", ar: "مقام الشهيد", en: "Martyrs' Memorial" }]);
  assert.deepEqual(glossaryProblems(t, proposed), []);
  proposed.terms[0].status = "approved";
  assert.equal(glossaryProblems(t, proposed).length, 2);
});

test("every committed translation table follows the committed glossary", () => {
  const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "translations");
  const committed = JSON.parse(readFileSync(join(dir, "glossary.json"), "utf8"));
  const problems = [];
  let entries = 0;
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "glossary.json")) {
    const t = JSON.parse(readFileSync(join(dir, file), "utf8"));
    entries += t.entries.length;
    problems.push(...glossaryProblems(t, committed));
  }
  assert.ok(entries > 90, `checked ${entries} entries`);
  assert.deepEqual(problems, []);
});
