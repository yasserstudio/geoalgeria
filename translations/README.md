# Translation tables

Every reader-facing field ships in French, Arabic and English (ADR 0007). When the
source publishes a language, that is what ships. When it does not, the value comes
from the table here, and the record says so with `<field>_source: "translation"`.

One file per package, `translations/<package>.json`, plus one shared
`glossary.json`. The writer (`scripts/lib/v2-transforms.mjs`, or a package's own
`fetch.mjs` for the files it writes itself: pharmacies, and buses `shapes.json` and
`operators.json`) applies the table on every re-emit, and the validator (`scripts/validate-packages.mjs`) refuses a record
whose table field is missing a language or its `_source`.

## Table format

```json
{
  "package": "sports",
  "fields": [
    {
      "field": "type_label",
      "source": "type_label_fr",
      "lang": "fr",
      "fill": { "ar": "type_label_ar", "en": "type_label_en" },
      "ours": ["ar"]
    }
  ],
  "entries": [
    {
      "field": "type_label",
      "text": "Salle OMS",
      "ar": "قاعة متعددة الرياضات",
      "en": "Multi-sports hall",
      "review": "checked"
    }
  ]
}
```

A field may name a `file` (such as `"postoffices.json"`), or a list of them: it then
applies to those files of the package only, and the package's other files are left
alone. Two fields can so fill the same label from different source text: buses Lines
translate their Latin `name`, Operators their French `name_fr` (#610).

`draft` (optional): `true` while the table is being written and reviewed. The
writer ignores a draft table, so the values it has no checked entry for yet are not
removed; the glossary test still checks its entries. Remove `draft` once every entry
is checked, then re-emit. `note` (optional) is for the reader, never published.

`fields`, one per translated field:

- `field`: the name entries refer to.
- `source`: the published field holding the source text. It is never changed and
  never gets a `_source`. An entry's `text` matches the source with name dashes
  folded, so one entry serves both the raw text and the published " - ". A list (`["name", "name_ar"]`) reads the first field
  set on the record, for a package that keeps its Arabic name in either.
- `lang`: the source text's language (`fr`, `ar`, or `en` for a name a source gives
  only in English, such as a Wikidata mosque label).
- `fill`: the published field each other language is written to.
- `ours` (optional): languages where an unmarked value already in the data was
  written by our own fetch script, not the publisher. The table replaces it and marks
  it `translation`. Without `ours`, an unmarked value is the publisher's and is kept.
- `script` (optional): `"latin"` limits the field to records whose source text has
  a Latin letter and no Arabic one. `"arabic"` limits it to Arabic-only names: source
  text with an Arabic letter and no Latin one, on a record whose `name` and fill
  fields hold no Latin value other than our own translation (#611); a publisher
  Latin name arriving later takes the record out, and our translations go. Any other
  value is refused. `name` and `address`
  mix scripts (most mosque names and most pharmacy addresses are already Arabic), so
  a table translating the Latin ones neither fills nor requires the other languages
  on an Arabic or mixed text; a translation left on such a record is removed on the
  next emit and refused by validation (#496).
- `ours_if_entry` (optional): like `ours`, but only on a record the table has a
  checked entry for and whose value is a copy of the source text. Use it when our
  fetch misfiled the source text into another language's field: the Wikidata English
  label it put in a mosque's `name_fr` is replaced, while an OpenStreetMap French
  name, which differs from the source text, is kept (#496).

`entries`, one per distinct source text:

- `field`, `text`: which field, and the exact source text this entry translates.
- `id` (optional): the entry applies to that record only, and only while the
  record's source text still equals `text`. An id entry wins over a text entry.
  Use it when one record needs a different translation from the rest.
- one key per `fill` language (`ar`, `en`, `fr`).
- `review`: `"checked"` or `"pending"`. Only checked entries are published. Pending
  entries wait in the table for a reviewer.
- `note` (optional): for the reviewer, such as `"person's name: review"` or
  `"proposed: ..."`. Never published.

## Rules the pass follows

- A value the publisher or a named source gave is never replaced.
- A value marked `translation` follows the table: correct the entry and the next
  re-emit corrects every record.
- A record whose text has no checked entry gets no translation, and a translation
  whose entry was withdrawn or whose source text changed is removed. The validator
  then fails on the record, so a label cannot ship in one language or with a stale
  translation. It also fails on a published translation that differs from the
  table's checked entry, which means the package was not re-emitted.

## Glossary

`glossary.json` (the Term list) fixes how a French term is written in Arabic and English, in
Algerian usage (أوت not أغسطس, GAB not DAB, حي for Cité). Each term has `fr`, `ar`,
`en`, a `status` (`approved` or `proposed`), optional `avoid_<lang>` lists (forbidden
renderings, checked only where that term appears), optional `except_fr` (phrases
where the word means something else, such as "jeunes talents") and a `note`. The top-level `avoid`
lists words forbidden in every entry.

`test/glossary.test.mjs` checks every entry of every table, pending ones included,
against the approved terms (a proposed term is advisory), and refuses Arabic with
tashkeel (CONTRIBUTING.md, Naming). Only our renderings are checked: an entry's source
text, in the table's `lang`, is the publisher's own words and passes as written. French terms match as whole words, ignoring case and accents.
Arabic matches as a substring without short vowels, so مركز also covers المركز. An
Arabic-source entry is checked through its French.

## Changing a table

1. Edit `translations/<package>.json` (or have Codex propose entries, see
   `CODEX-BRIEF.md`). New entries start as `"pending"`.
2. Review each entry and set `"checked"`.
3. Re-emit the package: `node scripts/apply-overrides.mjs <package>` (for
   enseignement-superieur, `node scripts/fetch.mjs --cache` in its folder; for
   pharmacies, `node scripts/fetch.mjs --reemit` in its folder; never
   apply-overrides for buses, enseignement-superieur or livraison), then
   `node scripts/build-catalog.mjs` and `pnpm review:accuracy`.
4. `pnpm validate` and `pnpm test`.
