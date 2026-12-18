---
name: release-checklist
description: Use when preparing, publishing, or verifying a software release, including version bumps, changelogs, artifacts, and post-release checks.
---

# Release checklist

1. Confirm the version source of truth and bump it in exactly one place; search for hard-coded copies of the old version.
2. Update the changelog from the actual diff since the last tag, grouped by user-visible change, not by commit.
3. Build from a clean checkout and verify every expected artifact exists (per platform/arch), with checksums where the channel supports them.
4. Distinguish states in the report: code done, released, deployed, and enabled are four different claims; verify each at its own layer (job/artifact level, not just a green run).
5. After publishing, fetch the public download/update metadata and confirm it reports the new version; check that docs and homepage numbers match the same source.
6. Note signing/notarization status explicitly; unsigned builds need first-open instructions for users.
