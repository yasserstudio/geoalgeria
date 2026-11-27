---
"@geoalgeria/agriculture": minor
"@geoalgeria/banques": minor
"@geoalgeria/cliniques": minor
"@geoalgeria/culture": minor
"@geoalgeria/djezzy": minor
"@geoalgeria/ecoles": minor
"@geoalgeria/emploi": minor
"@geoalgeria/ferroviaire": minor
"@geoalgeria/gares-routieres": minor
"@geoalgeria/industrie-pharmaceutique": minor
"@geoalgeria/jeunesse": minor
"@geoalgeria/mobilis": minor
"@geoalgeria/mosquees": minor
"@geoalgeria/ooredoo": minor
"@geoalgeria/pharmacies": minor
"@geoalgeria/poste": minor
"@geoalgeria/protection-civile": minor
"@geoalgeria/sante": minor
"@geoalgeria/sports": minor
"@geoalgeria/telecom": minor
"@geoalgeria/tourisme": minor
"geoalgeria": minor
---

Every record with a `commune_code` now carries the commune's Arabic name, `commune_ar`, and `commune_ar_source`, which says where that name comes from (ADR 0007, every field in three languages). `"publisher"` is the source's own Arabic, kept as written. `"derived"` is the name from the national commune registry for `commune_code`, used where the source gives none. `"translation"` (ours) and a key of `metadata.sources` are also valid values; no record uses them yet. A derived name follows the registry on the next release, and a publisher name that appears later replaces it. The validator now refuses a record with a `commune_code` and no `commune_ar`, or with a missing or unknown `commune_ar_source`.

46,029 records gain a derived name: mosquees 20,759, ecoles 11,849, pharmacies 3,811, cliniques 1,914, culture 1,079, protection-civile 880, ferroviaire 690, sante 589, ooredoo 572, sports 284, jeunesse 143, djezzy 128, industrie-pharmaceutique 126, agriculture 89, gares-routieres 74, emploi 17, banques 6, tourisme 5 (lodging, attractions and thermal springs), mobilis 1, and the 3,013 telecom names that already came from the registry. Poste's 3,907 post offices and 92 ATMs keep Algérie Poste's Arabic, now marked `"publisher"`; the `geoalgeria` poste mirror carries the same field.

**Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain a `commune_ar_source` column after `commune_ar`, and a `commune_ar` column after `commune` where they had none, so a reader that indexes columns by position must read them by name. The types declare `commune_ar_source` as `"publisher" | "derived" | "translation" | string`, and declare `commune_ar` where it was missing; both are optional wherever `commune_code` can be null. In tourisme, a lodging or attraction can now have an Arabic commune while its French `commune` stays null.
