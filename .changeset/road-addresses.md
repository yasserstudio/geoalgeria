---
"@geoalgeria/ecoles": minor
"@geoalgeria/cliniques": minor
"@geoalgeria/pharmacies": minor
---

2,015 records that had no address now carry a road address: the nearest named OpenStreetMap street within 25 m of their exact point, with their commune, such as "Rue Didouche Mourad, Alger Centre" (1,160 pharmacies, 556 schools, 299 clinics). Each is marked with the new optional field `address_source: "derived_osm_road"`, because it is our inference from the map and not an address the operator or a mapper gave; it is typed and gains a CSV column. Only residential to primary streets count, never a trunk road, motorway or pedestrian way; placeholder names such as "Rue H" are refused, lower-case names are put in normal case, and an address from OpenStreetMap `addr:*` tags is never replaced. Ids, names and points are unchanged.
