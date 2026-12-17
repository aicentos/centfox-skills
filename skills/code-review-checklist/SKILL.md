---
name: code-review-checklist
description: Use when reviewing a diff or pull request for correctness, regressions, security boundaries, and missing tests before approving.
---

# Code review checklist

1. Read the diff with its surrounding code, not in isolation.
2. Check behavior changes against stated intent; flag silent scope creep.
3. Look for regressions: removed guards, changed defaults, error paths.
4. Verify security boundaries: input validation, permissions, secrets in logs.
5. Confirm tests cover the changed behavior and would fail without the fix.
6. Report findings by severity with file and line references.
