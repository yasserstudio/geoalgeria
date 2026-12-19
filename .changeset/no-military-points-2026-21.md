---
"@geoalgeria/sante": patch
"@geoalgeria/banques": patch
"@geoalgeria/cliniques": patch
---

Two records pointed at a military site; both are fixed.

- sante: EHS Azur Plage (16-ehs-11) was placed on a nearby military facility. It now sits on the Azur Plage hospital itself (OSM way/347755866). The generator now skips OSM and Wikidata objects that are military or police facilities when it places an establishment. Mixed hospitals run with the Ministry of Health stay.
- banques: BNA agency AP Oran - Soummam (bna-254) gave a military zone as its address. It now shows the street address from BNA's own agency locator: 04, Boulevard de la Soummam Hai El Amir.
- cliniques: the facility that sante no longer uses is excluded by its OSM id, so it never enters this package. Its output is unchanged; the README exclusion counts are updated (en/fr/ar).
