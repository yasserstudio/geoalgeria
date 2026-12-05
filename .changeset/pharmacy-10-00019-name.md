---
"@geoalgeria/pharmacies": minor
---

Pharmacy `10-00019` in Chorfa (Bouira) now carries its real name, "Pharmacie Saada Saoudi", in `name`, `name_fr` and `name_ar`.

  OpenStreetMap had tagged it "arraw lahram", and its Arabic tag, `سعودي لونيس و اخونه`, names the owners rather than the pharmacy. `name_ar` now reads `صيدلية سعادة سعودي`, GeoAlgeria's own Arabic spelling of the French name, so all three languages name the same pharmacy; the correction ledger labels it as our spelling. The id, the exact OpenStreetMap point and every other field are unchanged, and no other record changes.

  The fix is a reviewed entry in the package's new correction ledger, `quality/overrides/pharmacies.json`, so it survives the next OpenStreetMap pull and declines to apply if the upstream names move. The record therefore carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`, declared optional on `Pharmacy`. **`csv/pharmacies.csv` gains those four columns**, which is why this is a minor rather than a patch: the columns are appended, every existing column keeps its position, and they are empty on every other row. A consumer reading the CSV by header name is unaffected; one reading a fixed column count is not.

  Reported by [@waschepub-dot](https://github.com/waschepub-dot) in issue #381.
