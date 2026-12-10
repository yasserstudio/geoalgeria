---
"@geoalgeria/poste": minor
---

One ATM name keeps "ABK" in capitals ("El Emir ABK" instead of "El Emir Abk"), now that ABK is on the shared casing keep-list. Poste replays its committed records, so the value is restored from the source text ("EL EMIR ABK"). Minor rather than patch because a reader that matches these values exactly, case included, sees new strings.
