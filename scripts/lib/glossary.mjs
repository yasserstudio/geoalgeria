// Glossary conformance (ADR 0007, private tracker #491).
//
// translations/glossary.json fixes how a French term is written in Arabic and English
// (Algerian usage: أوت, GAB, حي). Every entry of every translation table, checked or
// still pending review, is held to it: a French term in the entry's French text must
// appear as the glossary's Arabic and English, and a word the glossary forbids (for
// every entry, or for one term wherever that term appears) must not be used. Only
// approved terms bind; a proposed one is advisory until a reviewer approves it. An
// Arabic value with tashkeel is refused (CONTRIBUTING.md, Naming).
// test/glossary.test.mjs runs it over the committed tables.

const LETTER = /[\p{L}\p{N}]/u;

/** Lowercase, without French accents. */
const fold = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
/** Arabic without its short vowels and shadda, which writers add or leave out. */
const bare = (text) => text.replace(/[ً-ْ]/g, "");

/** Whether `term` appears in `text` as whole words, ignoring case and accents. */
function hasWords(text, term) {
  const t = fold(text);
  const w = fold(term);
  for (let i = t.indexOf(w); i !== -1; i = t.indexOf(w, i + 1)) {
    const before = t[i - 1];
    const after = t[i + w.length];
    if ((!before || !LETTER.test(before)) && (!after || !LETTER.test(after))) return true;
  }
  return false;
}

/** Arabic is matched as a substring, so حي also covers الحي and مركز covers المركز. */
const hasArabic = (text, term) => bare(text).includes(bare(term));

/** The entry's text in each language: its source text in the field's source language. */
function languagesOf(table, entry) {
  return { fr: entry.fr, ar: entry.ar, en: entry.en, [sourceLang(table, entry)]: entry.text };
}

const sourceLang = (table, entry) => table.fields.find((f) => f.field === entry.field)?.lang ?? "fr";

/** Every way one table deviates from the glossary, as messages. */
export function glossaryProblems(table, glossary) {
  const problems = [];
  for (const entry of table.entries) {
    const text = languagesOf(table, entry);
    const where = `${table.package} ${entry.field} ${JSON.stringify(entry.text)}`;
    // The source text is the publisher's own words: the glossary binds what we write (#611).
    const ours = (lang) => lang !== sourceLang(table, entry);
    // CONTRIBUTING.md, Naming: standard script, no tashkeel.
    if (ours("ar") && text.ar && bare(text.ar) !== text.ar) problems.push(`${where}: ar has tashkeel; write it without`);
    // Forbidden everywhere, plus each matched term's own forbidden renderings (ساخنة
    // is banned for a fire hotspot, not for a hot spring).
    const forbidden = { fr: [...(glossary.avoid?.fr ?? [])], ar: [...(glossary.avoid?.ar ?? [])], en: [...(glossary.avoid?.en ?? [])] };
    // A proposed term waits for review before it binds anyone.
    for (const term of glossary.terms) {
      if (term.status === "proposed") continue;
      if (!text.fr || !hasWords(text.fr, term.fr)) continue;
      // A phrase where the word means something else ("jeunes talents": young, not youth).
      if ((term.except_fr ?? []).some((phrase) => hasWords(text.fr, phrase))) continue;
      if (term.ar && ours("ar") && text.ar && !hasArabic(text.ar, term.ar)) problems.push(`${where}: ar lacks "${term.ar}" (${term.fr})`);
      if (term.en && ours("en") && text.en && !hasWords(text.en, term.en)) problems.push(`${where}: en lacks "${term.en}" (${term.fr})`);
      for (const lang of ["fr", "ar", "en"]) forbidden[lang].push(...(term[`avoid_${lang}`] ?? []));
    }
    for (const lang of ["fr", "ar", "en"])
      for (const word of forbidden[lang])
        if (ours(lang) && text[lang] && (lang === "ar" ? hasArabic(text[lang], word) : hasWords(text[lang], word)))
          problems.push(`${where}: ${lang} uses "${word}", which the glossary forbids`);
  }
  return problems;
}
