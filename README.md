# Centfox Skills

Centfox 官方 Skill 库。每个 Skill 一个目录，含 `SKILL.md`（frontmatter：`name`、`description`）与 `ability.json`（能力市场元数据，schema 与主仓库 `packages/skill-presets` 一致）。

文档：https://centfox.aicentos.com/docs/ecosystem/centfox-skills/

> Centfox 内置的 create-skill / install-ability / publish-ability 随应用发布（主仓库 `packages/skill-presets`），不在本仓库重复收录。

## Skill 一览

| Skill | 触发场景 |
| --- | --- |
| `api-compatibility-review` | Use when reviewing changes to a public API, wire protocol, config format, or persisted schema for backward and forward compatibility. |
| `code-review-checklist` | Use when reviewing a diff or pull request for correctness, regressions, security boundaries, and missing tests before approving. |
| `release-checklist` | Use when preparing, publishing, or verifying a software release, including version bumps, changelogs, artifacts, and post-release checks. |
| `systematic-debugging` | Use when a bug, failing test, or unexpected behavior needs a root cause before any fix is attempted. |

## 结构

```
skills/<skill-id>/SKILL.md
skills/<skill-id>/ability.json
catalog.json            # 全部 Skill 索引，与 skills/ 目录保持同步
scripts/validate.mjs    # 校验 frontmatter、ability 元数据与 catalog 同步
```

## 贡献

新增 Skill 后同步更新 `catalog.json` 并运行 `node scripts/validate.mjs`，CI 会做同样校验。只收录真实可用、已验证的 Skill，不放占位。
