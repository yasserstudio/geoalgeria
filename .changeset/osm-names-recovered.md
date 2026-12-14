---
"@geoalgeria/ecoles": minor
"@geoalgeria/pharmacies": patch
"@geoalgeria/cliniques": minor
"@geoalgeria/mosquees": minor
"@geoalgeria/ferroviaire": minor
---

32 records that shipped without a name now carry the one OpenStreetMap mappers have added since our pull: 26 schools, 3 clinics, 1 pharmacy, 1 mosque and the Ben-Zireg railway station. Each is a reviewed ledger entry with its OpenStreetMap link in `review_evidence`. A Latin name fills `name` and `name_fr`, an Arabic one `name` and `name_ar`, and an English-worded name such as "Benzoui school" fills `name` only. Six schools whose new name states the cycle (CEM, lycée, école primaire) move from `autre` to that cycle, with its labels, and acronyms in the new names (IAGN, LEC, HSE) keep their capitals. Generic labels ("secondary school", "pharmacy", "Business school") and Kabyle or Tifinagh words that only say "primary school" stay out, so those records keep `null`. Schools, clinics, mosques and railway stations now type the four optional review fields (`review_status`, `reviewed_at`, `reviewed_by`, `review_evidence`) that pharmacies already had, and their CSVs gain those columns. Ids and points are unchanged.
