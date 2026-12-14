---
"@geoalgeria/banques": patch
"@geoalgeria/cliniques": patch
"@geoalgeria/djezzy": major
"@geoalgeria/ecoles": patch
"@geoalgeria/emploi": major
"@geoalgeria/gares-routieres": major
"@geoalgeria/jeunesse": patch
"@geoalgeria/livraison": patch
"@geoalgeria/mobilis": major
"@geoalgeria/ooredoo": major
"@geoalgeria/pharmacies": patch
"@geoalgeria/poste": major
"@geoalgeria/protection-civile": patch
"@geoalgeria/sports": patch
"@geoalgeria/telecom": patch
"@geoalgeria/tourisme": patch
"geoalgeria": major
---

An address that names only the record's own commune is now published as `null`: "Oran", "Commune de Batna", "Centre Ville", "Chef Lieu", "Sidi Aich Centre" or "وهران" on a record that already sits in that commune says nothing its `commune` field does not. A daira or wilaya name counts only on a record with no commune. 5,195 records in 18 files lose one (5,748 values with poste's Arabic addresses): sports 1,333, ecoles 991, jeunesse 596, mobilis 580, poste 553 (each with its Arabic), pharmacies 543, telecom 268, cliniques 244, ooredoo 40, protection-civile 26, banques 9, and 12 across djezzy, emploi, gares-routieres, livraison and tourisme. A street, a quarter, a building or another commune's name is kept, the daira or wilaya seat included, and so is poste's Arabic stand-in (`"derived"`, the commune's name) beside a Latin address that stays. The rule runs in the shared writer, so every future refresh applies it. `address` (and poste's `address_ar` and `address_ar_source`) are typed `string | null` in the packages where they were `string`, the `geoalgeria` mirror's PostOffice included; in tourisme, where optional fields are absent rather than null, the dropped address is omitted. Ids and points are unchanged.
