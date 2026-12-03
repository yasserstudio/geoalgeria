---
"@geoalgeria/poste": minor
"geoalgeria": minor
---

Post offices say where their Arabic comes from, and garbled text is repaired (ADR 0007, every field in three languages).

- **New `name_ar_source` and `address_ar_source`** on every post office, `null` exactly when the value is. `name_ar` is Algérie Poste's own (`"publisher"`, 3,890 offices), or the Arabic commune when the office name only repeats the commune's (`"derived"`, 4 offices that had none). `address_ar` is `name_ar` or `commune_ar` when the address only repeats one of them (`"derived"`, 740 offices). `"translation"` (our reviewed translation) is also valid; no record uses it yet.
- **Garbled text repaired.** 133 addresses where BaridiMap's text was encoded twice ("CitÃ©", "NÂ°") now read as meant ("Cité", "N°"); two that lost a byte are corrected by reviewed decisions. The validator refuses garbled text in a post office name or address, an Arabic value without its source, and a derived value that is not the record's own name.

**Migration.** Additive: no field is removed, renamed or retyped, and no id changes. The post office CSV gains `name_ar_source` after `name_ar` and `address_ar_source` after `address_ar`, so a reader that indexes columns by position must read them by name. 135 `address` values change text; no name changes.
