---
name: systematic-debugging
description: Use when a bug, failing test, or unexpected behavior needs a root cause before any fix is attempted.
---

# Systematic debugging

1. Reproduce first: capture the exact failing command, input, and output. If it does not reproduce, gather more evidence instead of guessing.
2. Narrow the scope: bisect inputs, versions, or commits until the smallest failing case remains.
3. Form one hypothesis at a time and design a check that can falsify it; record what each check ruled out.
4. Fix the root cause, not the symptom. If the fix touches shared code, search for other callers with the same defect.
5. Add or update a regression test that fails without the fix, then re-run the original reproduction and the surrounding test suite.
6. Report cause, fix, and verification separately; never claim fixed on the strength of a single green run.
