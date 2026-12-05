---
"@geoalgeria/schema": minor
---

A review ledger's evidence item can now carry `"published": false`, which keeps its link in the ledger and out of a corrected record's `review_evidence`.

  Some sources' terms forbid reuse, so their link is evidence for the reviewer only. `published` must be a boolean when present, and a `patch` or `exclude` decision still needs at least one published item, so `review_evidence` is never empty. A new `publishedEvidenceUrls(decision)` export returns the URLs a corrected record publishes; `applyReviewedOverrides` and its re-apply check both use it, so a second build stays a no-op. Ledgers without the flag behave exactly as before.
