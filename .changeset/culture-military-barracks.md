---
"@geoalgeria/culture": minor
---

Two protected-property records are removed under the project rule that no military location is published. `21-bcp-01` "Caserne militaire" (Sidi Mezghiche, Skikda, portal node 961) and `10-bcp-05` "Caserne militaire et place d'armes" (Sour El Ghozlane, Bouira, portal node 1424) name a military barracks without a heritage name, and whether either is in use today is unknown. The generator now leaves both portal nodes out, so later builds keep them out. Named heritage barracks and the army museums stay.

**Migration.** `21-bcp-01` and `10-bcp-05` are retired and reserved in the new `data/retired-ids.json`; no other id changes and they get no `migrations` entry, because nothing in the package carries those places now. The package publishes **1,081** cultural places (578 protected cultural property, 941 heritage, 1,065 `exact`).
