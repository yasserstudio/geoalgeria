---
"@geoalgeria/formation-professionnelle": minor
---

Ordinals re-cased from the published source: 3 establishment values change (3 `adresse_fr`), in JSON, CSV and GeoJSON ("Ain Bey 2eme Tranche N°251 Ali Mendjeli 25058" becomes "Ain Bey 2e Tranche N°251 Ali Mendjeli 25058"). A French ordinal written in capitals now takes its French abbreviation (Académie française, Imprimerie nationale): "1ER" reads "1er", "1ERE" "1re", "4EME" and "4EM" "4e"; only 1 takes "er" or "re", and "1EME" reads "1er". Before a month it is a date, always "1er" with no leading zero ("01 ERE NOVEMBRE" reads "1er Novembre"). It read "1ere" and "4eme" before. Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
