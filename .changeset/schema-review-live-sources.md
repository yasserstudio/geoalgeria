---
"@geoalgeria/schema": patch
---

`applyReviewedOverrides` now reads a live row's unmarked `commune_ar` or `name_ar` as the publisher's when a decision names `commune_ar_source` or `name_ar_source`, so a decision that holds on a replay of marked rows also holds on a live fetch, before the language pass has marked them. Other `_source` fields are unchanged.
