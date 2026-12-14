---
"@geoalgeria/poste": minor
"geoalgeria": minor
---

Refreshed from BaridiMap on 12 December 2026. Post offices are unchanged. Each ATM's `status` is now Algérie Poste's live status code at the time of the refresh ("OPEN" for 1,672 of 2,023 ATMs, "CLOSED (COMMS PROBLEM)", "CLOSED (IN SUPERVISOR MODE)", "UNKNOWN" and a few other "CLOSED (...)" codes) instead of the undocumented "1" every ATM carried before; the `AtmStatus` type lists them and stays open to new codes. 22 ATMs have new names from Algérie Poste ("Kouba RP Indoor" is now "CHU Kouba"). Ids and coordinates are unchanged.
