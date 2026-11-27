---
"@geoalgeria/poste": minor
"geoalgeria": minor
---

Post offices gain `address_ar`, and `name_ar` is now nullable.

**Migration: `name_ar` on post offices is now nullable.** It was `string`; it is now `string | null`, and 17 of 3,907 offices carry `null`. Those 17 held the text "NULL" or an empty string, which was never an Arabic name. If you do `office.name_ar.trim()` or `office.name_ar.length`, guard it: `office.name_ar?.trim()`, or fall back to `office.name`. TypeScript consumers under `strictNullChecks` will see this at compile time; plain JavaScript will see it at runtime. ATMs are unchanged.

- **New `address_ar` on every post office.** When an office's `address` only repeats its own name or its commune's (739 of 3,907), `address_ar` is that name's `name_ar` or `commune_ar`, as Algérie Poste publishes it on BaridiMap. Every other office has `null`; no address is transliterated.
- The `geoalgeria` mirror of the postal data carries the same change.
