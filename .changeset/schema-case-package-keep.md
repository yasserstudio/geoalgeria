---
"@geoalgeria/schema": minor
---

`caseLatin` and `caseLatinChanges` take an optional second argument, `keep`: extra acronyms kept in capitals for that call, on top of `LATIN_CASE_KEEP`. It serves words that are an acronym in one dataset and a word in another ("EP" is a primary school in one, "épouse" in another). Calls without it behave as before.
