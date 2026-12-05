---
"@geoalgeria/pharmacies": patch
---

Pharmacy `10-00019` in Chorfa (Bouira) now carries its real name, "Pharmacie Saada Saoudi", in `name` and `name_fr`; OpenStreetMap had tagged it "arraw lahram". The fix is a reviewed correction in the package's new correction ledger, so the record now also carries `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`, and the CSV gains those four columns (empty on every other row). Reported in #381.
