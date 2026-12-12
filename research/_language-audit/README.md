# Language audit (ADR 0007), 2026-11-27

`node research/_language-audit/audit.mjs .` counts, per published data file, the
rows whose reader-facing text is missing a language. Measured on `main` 7adb2844,
before #476 (post office `address_ar` then covers 739 of 3,907).

| Gap | Rows | Largest files | Rung that fills it |
|---|---:|---|---|
| `commune` with no Arabic | 65,379 | mosquees 20,759, pdv 12,180, ecoles 11,849, sports 5,234, pharmacies 3,811 | derived: Communes by `commune_code` (46k now; 19,303 rows in pdv, sports, jeunesse have no `commune_code` yet). After #489 (27 Nov 2026): 22,387 left, every one with no `commune_code` (#490). After #490: 3,381 left, all in the #490 review list (`quality/commune-by-name-review.json`: pdv 36, sports 180, jeunesse 81) plus 3,084 in packages outside #490 with no `commune_code` (formation 1,963, livraison 650, thermal springs 281, enseignement-superieur 166, 5G Ooredoo 24). On 12 Dec 2026 (efc3af27): 3,381 left |
| `name` with no Arabic | 43,078 | pdv 12,180, mosquees 4,646, ecoles 3,766, sports 3,575, 5G sites 4,093, ATMs 2,023, formation 1,963, bank branches 1,704 | derived first (many "names" are a place: 5G sites, ATMs), then translation. After #493 (12 Dec 2026): 39,422 left; 3,570 coverage point and ATM names that are only a Commune of their wilaya (Mobilis 2,679, Ooredoo 154, Djezzy 59, ATMs 678) are derived from our Communes, the rest wait for a translation table. On 12 Dec 2026 (efc3af27): 39,506 left, 108 with no French. Recount 12 Dec 2026 (audit fix): 35,458; the old count took an Arabic `name` with an empty `name_ar` for a missing Arabic name (2,725 records) |
| `address` with no Arabic | 35,143 | pdv 12,180, sports 4,905, post offices 3,907, ecoles 2,620, jeunesse 2,289, formation 1,816, bank branches 1,688 | publisher (BaridiMap check pending), derived, then translation. After #492 (3 Dec 2026): every post office has Arabic (740 addresses and 4 names derived, 3,167 addresses and 13 names from the reviewed `translations/poste.json`). On 12 Dec 2026 (efc3af27): 28,602 left |
| type label with no Arabic | 7,368 | sports `type_label_fr` 5,234, formation `type_label` 1,963, enseignement-superieur 171 | translation (a few dozen distinct labels). After #491 (27 Nov 2026): 0, and 0 with no English. The audit now also counts an Arabic base field (formation's MFEP `type_label`), so 1,963 of the 7,368 were already in Arabic and #491 filled 5,405; 96 entries in `translations/`, 11 packages |
| Arabic name with no Latin | 108; 14,383 on recount (12 Dec 2026) | 108 counted only records with no `name` at all; an Arabic-only record keeps its Arabic in `name`. Recount: mosquees 11,881, protection-civile 875, ecoles 561, tourisme 487, cliniques 192, bank branches 133, others 254 | translation |
| free text | 3 fields | tourisme `description`, livraison `notes`, mosquees `denomination` | translation |

English: since #491 every type label has `_en` (the audit's `label_no_en` column); descriptions do not yet; proper
names and streets use the Latin form (ADR 0007). Complete today: wilayas,
communes, route endpoints, mobilis agences; dairas miss 3 Arabic names.

Order proposed for tickets: (1) `commune_ar` derived everywhere, (2) post office
addresses, (3) type labels in Arabic and English, (4) place-like names (5G, ATMs)
derived, (5) per-package name and address translation, largest first, each with a
review list.
