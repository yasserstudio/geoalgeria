# 0007. Every published text field exists in French, Arabic and English

- Status: Accepted (Owner, 2026-11-27)
- Context: post office addresses (#476 on the private tracker) showed 3,168 offices
  with a Latin-only street address, and the audit in `research/_language-audit/`
  found the same gap across most packages.

Every text field that people read (names, addresses, type labels, descriptions,
notes) is published in French, Arabic and English, and each interface language
shows its own language. When no source publishes a language, we write it
ourselves. A field is never left Latin-only, and never null, because a source is
missing.

A value comes from the first rung that has it:

1. **Publisher**: the operator or ministry that publishes the record (BaridiMap's
   `intitule_ar`, a decree's Arabic edition).
2. **Another cited source** with a compatible licence (OSM `name:ar`, Wikidata),
   credited like any other source.
3. **Our own data**: a value derived from a record we already publish, such as
   `commune_ar` looked up from `commune_code` in the Communes, or an address that
   only repeats the record's name.
4. **Our translation**: written by us, following the project's translation terms
   (Algerian usage: أوت, not أغسطس; GAB for ATM).

Each translated field carries a `<field>_source` beside it, as `dairas.json` already
does with `name_ar_source`: `"publisher"`, a named source, `"derived"`, or
`"translation"`. The original text is never overwritten, so a reader can always
tell what Algérie Poste wrote from what we wrote. A later publisher value replaces
our translation.

One exception, decided by the Owner on 27 Nov 2026: a free-text label a source
uses only to say which commune a record is in is an input, not a publisher name.
The Mobilis and Ooredoo 5G files are the case: the operators rewrite their Arabic
commune column between pulls, so once a record resolves to one of our Communes,
`commune_ar` is that Commune's Arabic name, marked `"derived"`. Where nothing
resolves, the operator's label ships unchanged.

English for proper names and street names is the Latin form as used in Algeria
("Rue Larbi Ben M'hidi", "Bordj El Kiffan"), unless an official English name
exists. Generic words (Cité, Centre, Pharmacie, Lycée) and descriptive fields are
translated. People's names are written in Arabic only with care, never invented:
an uncertain one stays on the review list until checked.

## Consequences

- This replaces the "nothing is transliterated, null when no source" rule of #471
  and #476. #476 ships as the publisher and derived rungs; a follow-up ticket fills
  the rest with translations.
- Validation grows a check per package: every reader-facing field has all three
  languages, and every non-publisher value has its `_source`.
- Types change from `string | null` to `string` for the filled fields, and gain the
  `_source` fields: a minor version per package, with a changeset note.
- Translation runs per package, largest gap first, each with a review list, so a
  wrong Arabic name can be found and fixed.

## Considered options

- **Leave a field null when no source has it** (the #471 rule): honest about
  provenance, but the Arabic and English interfaces show mixed-language screens.
  Rejected by the Owner.
- **Translate without marking it**: simpler data. Rejected: readers could not tell
  a published name from our translation, and a later publisher value could not
  replace ours safely.
