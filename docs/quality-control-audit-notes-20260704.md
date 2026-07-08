# 肺癌医学数据标准化与质控审查说明

## 当前结论

- 字段名称统一：部分完成。当前运行时从 `src/lib/medical-normalization/rule-registry.json` 读取 74 个标准字段及原始字段示例，`canonicalizeDomainHeader` 和 `extractDomainFields` 使用该注册表做字段映射。歧义字段未进入别名表时不会自动映射。
- 字段值统一：部分完成。`runMedicalNormalization` 仅在标准字段有明确字典时按字段上下文映射，不做全局 `1=是/0=否` 推断。`LUNG_CANCER_DIAGNOSIS_STATUS` 已按 CT01.00.002 输出 `1=是、2=否`，`疑似/待排/既往史/不详` 不自动二值化。
- 数据变更追溯：部分完成。上传原始 CSV 仍作为 `analysis.csv` 保持不变，处理接口返回清洗结果并写 task log；数据库启用时新增 `quality_audit_events` 保存审核事件。
- 人工审核记录：部分完成。`/api/process` 会在数据库启用时新增 `review_confirmed/review_modified` 事件，保留 original/suggested/final 三层值；当前页面还没有完整的驳回、重开、并发版本控制 UI。
- 精简质控 CSV：已完成用户可见导出格式。`downloadQualityCsv` 固定输出八列：行号、原始属性、统一后的属性名称、原始值、标准值、编码、来源、动作。编码规则来源仅保留在内部审计事件和完整追溯字段中。

## 关键文件

- 规则库解析：`scripts/extract-lung-cancer-rule-registry.mjs`
- 结构化规则注册表：`src/lib/medical-normalization/rule-registry.json`
- 字段映射入口：`src/lib/medical-normalization/header.ts`
- 字典和值标准化：`src/lib/medical-normalization/dictionaries.ts`、`src/lib/medical-normalization/pipeline.ts`
- 来源展开：`src/lib/medical-normalization/rule-registry-utils.ts`
- 精简 CSV 工具：`src/lib/quality-csv.ts`
- 人工审核记录接口：`src/app/api/process/route.ts`
- 前端导出：`src/app/page.tsx`
- 数据库迁移：`prisma/migrations/20260704093000_add_quality_audit_events/migration.sql`
- 示例导出：`docs/sample-simplified-quality-control.csv`

## 精简 CSV 字段来源

1. 行号：来自原始 CSV 数据行号，表头计入第 1 行，因此第一条数据行为 2；纯字段重命名为空。
2. 原始属性：上传 CSV 的原始字段名，保留原样。
3. 统一后的属性名称：规则注册表中的标准英文字段名。
4. 原始值：上传 CSV 原始单元格值；纯字段重命名为空。
5. 标准值：审核前为系统建议值；人工确认后仍为系统建议值；人工修改后为人工最终值。
6. 编码：标准值对应代码；无明确分类代码时为空。
7. 来源：由规则库 `主要依据` 的 `[R编号]` 展开为完整资料名称。
8. 动作：审核前显示 `AI填充`；已人工处理显示 `人工复查`。内部仍区分 `rule_auto_mapping` 和 `ai_suggestion`。

编码规则来源不在用户可见精简 CSV 中展示，但仍保存在 `quality_audit_events.value_set`、`code_version`、`mapping_rule_id` 和 `mapping_rule_version`，用于完整审计、回滚和规则版本复现。

## 人工修改记录

- 原始值：保存在 `quality_audit_events.original_value`，同时原始 CSV 不在分析阶段被覆盖。
- 系统建议：保存在 `quality_audit_events.suggested_value`。
- 人工最终值：保存在 `quality_audit_events.final_value`。
- 审核人和审核时间：保存在 `reviewer_id` 和 `reviewed_at`。当前无真实登录用户体系时写入 `local-user`。
- 回看和回滚：事件表保留历史事件；当前尚未实现 UI 级历史列表、回滚按钮和并发审核冲突解决。
