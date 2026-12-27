---
'e2e': patch
---

Fix `e2e run` and `e2e explore` exiting 0 with no results when a file they import calls `process.exit(0)`, such as a seed script.

The run now fails with `COLLECTION_ERROR` when the call happens while a test file loads, and with `UNCAUGHT_ERROR` when it happens later.
