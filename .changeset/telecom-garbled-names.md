---
"@geoalgeria/telecom": patch
---

Nine Djezzy 5G site names no longer show garbled characters. djezzy5g.dz publishes them double-encoded ("CitÃ© Mimouni" for "Cité Mimouni", "NÂ°02" for "N°02"); the generator now decodes them, and the validator refuses any published string that still holds garbled text. Eight decode exactly: `djezzy-330d059d1c` "El Kalaa Supérieur", `djezzy-40dc1fafe5` "Université 20 Aout 1955_Skikda", `djezzy-577d505fdd` "Cité Mimouni  Bordj El Kiffan", `djezzy-5a131f35f7` "Cite Universitaire N°02", `djezzy-6dde442f3f` "Hôtel Holiday Inn", `djezzy-8532f71e59` "Cité EPLF Beb Ezzouar", `djezzy-9d88d13c44` "Zone de Depôt" and `djezzy-ce1326cc10` "Micro_Hechemi_Bvn°3". The ninth, `djezzy-286cf94803`, lost a byte upstream and is corrected by review to "Cité Houaoura" (Sidi Moussa, Alger). Ids, points and every other field are unchanged, in JSON, CSV and GeoJSON.
