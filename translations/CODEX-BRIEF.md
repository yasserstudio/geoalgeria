# Brief: proposing translation table entries (Codex)

You translate reader-facing text of GeoAlgeria open data into the languages the
source does not publish. You write translation tables only. Claude reviews every
entry before it ships.

## Never

- Never edit published data: nothing under `packages/*/data/`, no CSV, GeoJSON or
  types. The re-emit applies your table; you do not.
- Never set `"review": "checked"`. Every entry you write is `"pending"`.
- Never change a field's `source` text, and never translate a value the publisher
  already gives in that language.
- Never write a person's name in another script yourself (a school or street named
  after someone, a martyr, a scholar). Add the entry with only the languages you can
  write without the name (often none), set `"review": "pending"` and add
  `"note": "person's name: review"`. A reviewer writes the Arabic or Latin form from
  a published source; for a post office street with no published form, the reviewer
  writes our own spelling and notes it (Owner, 3 Dec 2026, #492).

## Inputs

1. The package's table, `translations/<package>.json`, if it exists. Its `fields`
   say which field is the source, its language, and which fields to fill. The format
   is in `translations/README.md`.
2. The distinct source texts with no entry: read them from
   `packages/<package>/data/*.json` (read only), for each `fields[].source`.
3. `translations/glossary.json`: required renderings and forbidden words.

## Output

The same table file, with new entries appended to `entries`:

```json
{
  "field": "type_label",
  "text": "Centre culturel",
  "ar": "مركز ثقافي",
  "en": "Cultural centre",
  "review": "pending"
}
```

- `text` is copied exactly from the source field, accents and spaces included.
- One key per `fill` language of that field; for an Arabic source, `fr` and `en`.
- Add `id` only when one record needs a translation the others with the same text
  must not get.
- Keep existing entries unchanged. If you think one is wrong, add
  `"note": "proposed: ..."` to it and leave its values.

## How to translate

- Algerian usage, in Modern Standard Arabic: أوت (not أغسطس), GAB (not DAB),
  ديوان for Office, مديرية for Direction, ولاية, بلدية.
- English: British spelling (centre, theatre), plain words a visitor understands.
  Keep a known acronym in Latin letters (CHU, EHS, CFPA).
- Proper names and street names use their Latin form in English (Rue Didouche
  Mourad, not Didouche Mourad Street) unless an official English name exists.
- Arabic without tashkeel (no shadda or short vowels).
- Short and plain, like a sign: a type label is a noun phrase, no articles in
  English.
- Follow the glossary for every French term it lists. If a term is missing and you
  needed it, add it to `glossary.json` with `"status": "proposed"`.

## Post office names and addresses (`poste.json`, #492)

Filled and reviewed 3 Dec 2026; for a new office, add a `"pending"` entry. Fill only the offices whose `name_ar`
or `address_ar` is `null` in `packages/poste/data/postoffices.json`; a value with
a `_source` is already published. Entries are by text, so one entry covers every
office with the same address.

- An address is a Latin street address as BaridiMap wrote it, often in capitals
  and abbreviated: `CITE` حي, `RUE` شارع, `ROUTE` طريق, `RN`/`ROUTE NATIONALE`
  الطريق الوطني, `N°` رقم, `BT`/`BAT` عمارة, `LOGTS` مسكن, `ZONE INDUSTRIELLE`
  المنطقة الصناعية, `DOUAR` دوار, `QUARTIER` حي. Add a missing term to the
  glossary as proposed.
- A place name in the address is written the way its commune or locality is
  written in Arabic in `packages/dataset/data/communes_*.json` when it is one.
- A street, cité or school named after a person: the person's name rule above.
- Keep numbers as digits. Translate what the address says; never add a commune or
  wilaya it does not name.
- An address that only repeats the office name gets the same Arabic as the name:
  validation refuses the two when they differ.
- Post offices only: the table is scoped to `postoffices.json`, so ATMs are not
  part of it.

## Check before you hand back

```
node --test test/glossary.test.mjs
```

It must pass: it checks every entry, pending ones included, against the glossary's
approved terms. An entry you left without a language for a person's name is not
checked in that language.
Then list the entries you added and any person's names you left for review.
