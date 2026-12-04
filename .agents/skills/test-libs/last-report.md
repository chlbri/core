# Test libraries — last report

Generated: 2026-12-04T12:25:29.916Z

Results directory: `/tmp/test-libs-core`

**Summary:** 1 libraries · 0 PASS · 0 PASS_WITH_WARNINGS · 1 FAIL

This file is deleted and rewritten on every `test-libs` run.

| Library       | npm  | yarn | pnpm | bun  | Warnings | Verdict |
| ------------- | ---- | ---- | ---- | ---- | -------- | ------- |
| @bemedev/core | PASS | FAIL | PASS | PASS | —        | FAIL    |

## Warnings

None.

## Failures

- `yarn/install` — . import -> ERR_MODULE_NOT_FOUND
  - Applies to: `@bemedev/core`
  - `Cannot find package '@bemedev/core' imported from /private/tmp/test-libs-core/bemedev-core/work/yarn/check.mjs`
- `yarn/install` — . require -> MODULE_NOT_FOUND
  - Applies to: `@bemedev/core`
  - `Cannot find module '@bemedev/core' Require stack:
- /private/tmp/test-libs-core/bemedev-core/work/yarn/check.mjs`
- `yarn/install` — install failed
  - Applies to: `@bemedev/core`
- `yarn/install` — package not in node_modules
  - Applies to: `@bemedev/core`
