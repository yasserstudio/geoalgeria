---
"@geoalgeria/pharmacies": minor
---

18 pharmacies that only carried a generic name, such as "Pharmacie" or "Pharmacie Centrale", now carry their real name in `name`, `name_fr` and `name_ar`: `13-00042`, `13-00082`, `16-00199`, `16-00327`, `16-00405`, `16-00502`, `16-00675`, `17-00011`, `22-00042`, `25-00029`, `30-00034`, `40-00026`, `43-00068`, `44-00031`, `44-00045`, `44-00050`, `55-00005` and `57-00003`. Each Arabic name is GeoAlgeria's own spelling of the French name, labelled as ours in the correction ledger. Each corrected record also gains `review_status`, `reviewed_at`, `reviewed_by` and `review_evidence`, filled in the CSV columns of the same names; the ids, points and every other field are unchanged.

  One record is removed because it is not a pharmacy. `65-00023` in Aïn Ouessara was named "Pharmacie Centrale", but its Arabic name names a National Gendarmerie mobile brigade, and the project publishes no military location. The generator now leaves that place out by id, so later refreshes keep it out.

  **Migration.** `65-00023` is retired and reserved in `data/retired-ids.json`, which grows to 35 reserved ids. It gets no `migrations` entry, because nothing in the package carries that place now. The package publishes **3,810** pharmacies, 3,507 `exact` and 2,473 named.

  Source: GeoAlgeria's own review on 2026-12-05 of each pharmacy's mapped point against public pharmacy listings, recorded decision by decision in `quality/overrides/pharmacies.json`.
