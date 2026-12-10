---
"@geoalgeria/ecoles": minor
---

School acronyms that are a word in other packages now stay in capitals here: EP (école primaire), EM (école moyenne) and ITE. 6 values change (2 `name`, 4 `name_fr`) in 4 schools, in JSON, CSV and GeoJSON ("Ep Ben Si Khaled Md Ouali" becomes "EP Ben Si Khaled Md Ouali"). Minor rather than patch because a reader that matches these values exactly sees new strings. Ids and every Arabic field are unchanged.
