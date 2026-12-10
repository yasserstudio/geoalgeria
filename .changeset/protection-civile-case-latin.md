---
"@geoalgeria/protection-civile": minor
---

Unit addresses are now written in normal case instead of ALL CAPS ("ZONE INDUSTRIELLE, OUED SMAR" becomes "Zone Industrielle, Oued Smar"): all 880 `address` values change, in JSON, CSV and GeoJSON. Minor rather than patch because a reader that matches these values exactly, case included, sees new strings. Road numbers such as RN06, keep-list acronyms such as UNII, the DGPC's `statut` labels, commune labels, phone numbers and every Arabic field stay as published; ids are unchanged.
