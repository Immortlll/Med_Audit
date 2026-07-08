# GitHub 最新版对接分析 2026-07-04

## 当前结论

当前有效工作区是：

```text
G:\Hackthion\医疗保险黑客送\MedicalInsurance-work
```

当前分支：

```text
ihui_zhikong
```

远端 `origin/master` 已更新到：

```text
587017e
```

本地分支和远端已经分叉，不能在当前脏工作区里直接 `git pull` 或直接 merge。

## 本地已有工作

本地 `ihui_zhikong` 当前已经完成的核心能力是“肺癌医学数据标准化与质控审计”：

- 从肺癌规则文档抽取规则注册表，生成 `src/lib/medical-normalization/rule-registry.json`。
- 字段统一：如 `肺癌`、`肺癌诊断状态`、`diagnosis_status` 可统一到 `LUNG_CANCER_DIAGNOSIS_STATUS`。
- 值统一：如 `LUNG_CANCER_DIAGNOSIS_STATUS` 中 `是/否` 映射到规则允许值和候选编码。
- 不确定医学语义进入人工审核，不做全局粗暴的 `1/2/0/9` 推断。
- 下载质控 CSV 已精简为：

```text
行号, 原始属性, 统一后的属性名称, 原始值, 标准值, 编码, 来源, 动作
```

- `/api/process` 已支持把人工审核前后的处理记录写入 `QualityAuditEvent`。
- 处理 CSV 时只处理前端选中的异常项，避免把全部可处理项一次性改掉。
- 无数据库演示模式、Prisma Windows binary target、类型检查和本地测试已做过修复。

## GitHub 最新版新增内容

远端 `origin/master` 相比本地主要新增这些方向：

- `ReferenceRule` 表：用于保存参考规则/参考文件的昵称、规则名和 URL。
- `FieldGovernanceRule` 新增字段：

```text
ref
authMap
waitNormalRange
```

- 新增 SQL 种子文件：

```text
scripts/sql/20260704.sql
scripts/sql/all.sql
scripts/sql/field_governance_rules_insert.sql
```

- 规则公式相关接口和前端 UI 大幅增强：

```text
src/app/api/rules/formula/route.ts
src/app/api/rules/formula/config/route.ts
src/app/api/rules/[id]/route.ts
src/app/page.tsx
```

- 页面增加规则公式单条生成、批量生成、并发控制等能力。

## 最大冲突

最大冲突在 `ReferenceRule`。

远端的 `ReferenceRule` 是“参考文档/规则来源表”：

```prisma
model ReferenceRule {
  id       Int     @id @default(autoincrement())
  nickname String  @unique @db.VarChar(20)
  ruleName String  @map("rule_name") @db.VarChar(500)
  url      String? @db.VarChar(1000)

  @@map("reference_rules")
}
```

本地的 `ReferenceRule` 是“字段值标准化映射规则表”，包含：

```text
ruleId
domain
canonicalField
fieldZhName
ruleCategory
originalValue
standardValue
code
codeSystem
codeVersion
sourceDocument
sourceSection
severity
requiresReview
aliases
evidence
```

这两者不能共用同一张 `reference_rules` 表。直接合并会造成表语义污染和 Prisma migration 冲突。

## 推荐对接方案

保留 GitHub 最新版的 `ReferenceRule` 和 `reference_rules` 表，用它表示“参考文档/参考规则来源”。

把本地的 rich 标准化规则表改名为：

```prisma
model NormalizationReferenceRule
```

数据库表名建议：

```text
normalization_reference_rules
```

这样可以同时保留两类能力：

- `ReferenceRule/reference_rules`：远端已有规则来源文档表。
- `NormalizationReferenceRule/normalization_reference_rules`：本地肺癌字段和值标准化规则表。

## 需要移植到 GitHub 最新版的本地模块

建议在干净的 `origin/master` 工作区上移植以下文件/能力：

```text
scripts/extract-lung-cancer-rule-registry.mjs
scripts/import-reference-rules.mjs
scripts/medical-normalization.test.mjs
src/lib/medical-normalization/rule-registry.json
src/lib/medical-normalization/rule-registry-utils.ts
src/lib/quality-csv.ts
```

并合并修改：

```text
src/lib/medical-normalization/header.ts
src/lib/medical-normalization/dictionaries.ts
src/lib/medical-normalization/candidate-rules.ts
src/lib/medical-normalization/pipeline.ts
src/lib/medical-normalization/types.ts
src/lib/analysis.ts
src/app/api/analyze/route.ts
src/app/api/process/route.ts
src/app/page.tsx
src/server/db.ts
prisma/schema.prisma
```

## 页面合并原则

`src/app/page.tsx` 是最大代码冲突文件。

合并时应该以远端最新版页面为底座，因为远端已经增加了规则管理、公式生成和批量公式 UI。

然后把本地这些质控功能移植进去：

- 下载质控 CSV 使用 `src/lib/quality-csv.ts` 的 8 列表头。
- 质控 CSV 的 `编码` 从候选编码或规则映射中取值，不把业务编号如 `PALG-000001` 当作编码。
- 质控 CSV 的 `来源` 来自规则库/规则注册表，不再随意写死文本。
- 人工审核后的 final value 要进入 `/api/process`，并在数据库可用时写入 `QualityAuditEvent`。
- `processCsv()` 只处理用户勾选的异常项。

## Prisma 合并原则

需要保留远端迁移：

```text
20260704000000_add_reference_rules
20260704001000_add_field_governance_ref
20260704002000_add_field_governance_auth_map_wait_normal_range
```

需要移植本地迁移：

```text
20260704093000_add_quality_audit_events
```

本地这个迁移不要原样合入：

```text
20260704003000_add_reference_rules
```

原因是它会创建和远端同名但语义不同的 `reference_rules` 表。

应改为新迁移，例如：

```text
20260704094000_add_normalization_reference_rules
```

目标表名：

```text
normalization_reference_rules
```

## 推荐执行顺序

1. 不在当前脏工作区直接 merge。
2. 从 `origin/master` 新建一个干净集成工作区。
3. 先合并 Prisma schema，解决 `ReferenceRule` 命名冲突。
4. 执行 `prisma validate` 和 `prisma generate`。
5. 移植 `src/lib/medical-normalization/` 和 `src/lib/quality-csv.ts`。
6. 移植 `/api/analyze` 和 `/api/process` 的质控审计逻辑。
7. 在远端最新版 `page.tsx` 上移植下载质控 CSV、人工审核、选中项处理逻辑。
8. 跑：

```text
npx prisma validate
npx prisma generate
npx tsc --noEmit
node scripts/medical-normalization.test.mjs
node scripts/lung-cancer-rules.test.mjs
```

9. 本地启动验证上传、分析、人工审核、下载质控 CSV。
10. 用户确认后再考虑提交。

## 一句话总结

GitHub 最新版偏“规则治理后台和公式生成”，本地当前工作偏“肺癌 CSV 标准化、质控报告和审计入库”；正确对接方式是以 GitHub 最新版为底座，移植本地质控流水线，并把本地 `ReferenceRule` 改名为独立的标准化规则表，避免污染远端已有的 `reference_rules`。
