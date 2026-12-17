# Centfox Skills

Centfox 官方 Skill 库。每个 Skill 一个目录，含 `SKILL.md`（frontmatter：`name`、`description`）。

文档：https://centfox.aicentos.com/docs/ecosystem/centfox-skills/

## 结构

```
skills/<skill-id>/SKILL.md
scripts/validate.mjs   # 校验 frontmatter 与目录名一致
```

## 贡献

新增 Skill 后运行 `node scripts/validate.mjs`，CI 会做同样校验。只收录真实可用、已验证的 Skill，不放占位。
