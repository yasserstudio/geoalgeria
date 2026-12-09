---
"@geoalgeria/mobilis": minor
"@geoalgeria/sports": minor
"@geoalgeria/jeunesse": minor
---

Points of sale, sports facilities and youth institutions now carry a `commune_code`, and so an Arabic commune name (`commune_ar`, `commune_ar_source: "derived"`), wherever the source's commune label names exactly one commune in the record's wilaya. The label is matched on the commune's current, former (JORA) or official 2021 ONS name, allowing a small spelling difference only when one commune is that close. For sports and jeunesse the point must also be inside that commune's outline, so a label and point that disagree are left alone.

12,144 of 12,180 points of sale, 5,054 of 5,234 sports facilities and 2,235 of 2,334 youth institutions now have a `commune_code` (before: none, 284 and 143). The other 36, 180 and 99 keep `commune_code: null` and are listed with a reason in `quality/commune-by-name-review.json`; nothing is guessed.

**Migration.** No field is removed or renamed, and no id changes. 503 points of sale whose commune is now in one of wilayas 59 to 69 move `wilaya_code` to that wilaya and keep the Mobilis value in a new `source_wilaya_code` field, as the other packages already do; one sports facility (`02802`, El Aouinet) moves from 26 to 67 the same way. A reader filtering points of sale by a pre-2026 wilaya should also read `source_wilaya_code`. The `Pdv` type declares `source_wilaya_code`, `commune_ar` and `commune_ar_source`, and `pdv.csv` gains those columns, so a reader that indexes columns by position must read them by name.
