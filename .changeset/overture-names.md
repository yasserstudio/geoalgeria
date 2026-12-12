---
"@geoalgeria/ecoles": patch
"@geoalgeria/pharmacies": patch
"@geoalgeria/cliniques": patch
"@geoalgeria/mosquees": patch
"@geoalgeria/sports": patch
---

105 records that shipped without a name, and whose sources leave them unnamed, now carry the name of the matching place in Overture Maps places (release 2026-11-18.0, CDLA-Permissive-2.0): 68 pharmacies, 28 schools, 3 clinics, 3 sports facilities and 3 mosques. A name lands only when exactly one Overture place of the same kind lies within 50 m, no other record of the package is nearer to it, its confidence is at least 0.4, and the name states the kind of place with a proper part that is more than the record's own commune. Generic names ("Pharmacie", "Stade Communal"), names of another kind of place (driving schools, gyms, dental surgeries) and private schools stay out. A match whose record sits next to a same-named record is left out as a likely duplicate. Location suffixes, stray casing and punctuation are trimmed ("Pharmacie Farsi Zéralda Alger" becomes "Pharmacie Farsi"), Arabic hamza spelling is standardised (ابراهيم becomes إبراهيم), and every other part of the name, pharmacist initials included, is kept. Each is a reviewed ledger entry with the Overture id in its evidence. 17 schools whose name states the cycle move from `autre` to that cycle. The LICENSE and README files credit Overture Maps. Ids and points are unchanged.
