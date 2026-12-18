---
name: api-compatibility-review
description: Use when reviewing changes to a public API, wire protocol, config format, or persisted schema for backward and forward compatibility.
---

# API compatibility review

1. List every surface that changed: endpoints, fields, types, defaults, error codes, config keys, stored schema.
2. For each, classify: additive (safe), changed default (behavior break), renamed/removed (breaking), tightened validation (breaking for existing clients).
3. Check old clients against the new server and new clients against old data; both directions matter for persisted formats.
4. Verify unknown fields are tolerated where the protocol promises forward compatibility, and that version negotiation still works.
5. Require a migration or deprecation path for anything breaking, with the removal version stated.
6. Report findings by severity with the affected client versions named.
