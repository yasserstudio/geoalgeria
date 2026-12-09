---
"@geoalgeria/agriculture": minor
"@geoalgeria/cliniques": minor
"@geoalgeria/culture": minor
"@geoalgeria/ecoles": minor
"@geoalgeria/enseignement-superieur": minor
"@geoalgeria/formation-professionnelle": minor
"@geoalgeria/industrie-pharmaceutique": minor
"@geoalgeria/jeunesse": minor
"@geoalgeria/ooredoo": minor
"@geoalgeria/sante": minor
"@geoalgeria/sports": minor
---

Every type label now ships in French, Arabic and English (ADR 0007). Each label gains an English field (`type_label_en`, and `cycle_label_en`, `kind_label_en` in ecoles, `nature_label_en` in industrie-pharmaceutique) and a `_source` after each language we wrote. The value is `"translation"`: our own, from a reviewed table in `translations/` that keeps one wording for every record with the same label. sports and enseignement-superieur gain `type_label_ar`, which they did not have. formation-professionnelle, whose type label MFEP publishes in Arabic, gains `type_label_fr` and `type_label_en`; its Arabic `type_label` stays as published.

The Arabic labels agriculture, cliniques, culture, ecoles, industrie-pharmaceutique, jeunesse, ooredoo and sante already had were written by our own fetch scripts, not by the source, so they are now marked `"translation"`. Three of them change wording: the shadda is dropped from محدّد (ecoles) and مصنّع (industrie-pharmaceutique), and jeunesse's Salle polyvalente becomes قاعة متعددة الاستعمالات (multi-purpose), no longer قاعة متعددة الرياضات (multi-sports). The validator now refuses a labelled record with a missing language or `_source`, or with a translation that is not the table's reviewed one.

26,146 records gain English labels: ecoles 11,849, sports 5,234, jeunesse 2,334, formation-professionnelle 1,963, cliniques 1,914, culture 1,083, sante 659, ooredoo 572, agriculture 196, industrie-pharmaceutique 171, enseignement-superieur 171.

**Migration.** Additive: no field is removed, renamed or retyped, and no id changes. CSV files gain the new columns right after the label they translate, so a reader that indexes columns by position must read them by name. The types declare each new field; `_source` is `"publisher" | "derived" | "translation" | string`.
