# 核心字段候选编码映射设计

本模块对应系统第 6 步：核心字段候选编码映射。

## 边界

本系统不建设医保局完整编码库，也不做最终医保编码审核。第 6 步只负责在清洗和人工审核前，基于当前规则表生成候选编码建议。

候选编码的作用：

1. 给人工审核提供依据。
2. 给最终模拟统一表达落地提供候选值。
3. 给处理日志和数据血缘提供规则来源。

候选编码不是最终医保编码。

## 第一版覆盖字段

第一版只覆盖核心字段：

| 标准字段 | 用途 |
|---|---|
| GENDER | 性别候选编码 |
| LUNG_CANCER_RESULT | 肺癌结果候选编码 |
| SYMPTOM_CODE | 症状/主诉候选编码 |
| DIAGNOSIS_BASIS | 诊断依据候选编码 |
| DIAGNOSIS_TYPE | 诊断类型候选编码 |
| DEPARTMENT_CODE | 科室候选编码 |
| RADIOTHERAPY | 放疗候选编码 |
| CHEMOTHERAPY | 化疗候选编码 |
| DIAGNOSIS_MATCH_STATUS | 诊断符合情况候选编码 |

## 代码入口

规则表入口：

```text
src/lib/medical-normalization/candidate-rules.ts
```

核心函数：

```ts
getCandidateRuleTable()
```

当前第一版使用内置规则。后续如果提供 Excel/CSV/数据库规则表，只需要把 `getCandidateRuleTable()` 改成读取规则表并返回同样的数据结构。

## 规则表结构

未来规则表建议至少包含：

| 字段 | 含义 |
|---|---|
| canonicalField | 标准字段名 |
| originalValue | 原始值或标准值 |
| normalizedMeaning | 统一含义 |
| candidateCode | 候选编码 |
| codeSystem | national_dictionary / project_extension / future_rule_table |
| sourceName | 规则来源 |
| aliases | 值别名 |
| confidence | high / medium / low |
| requiresReview | 是否需要人工复核 |

对应 TypeScript 类型：

```ts
type CandidateRuleEntry = {
  canonicalField: string;
  originalValue: string;
  normalizedMeaning: string;
  candidateCode: string;
  codeSystem: "national_dictionary" | "project_extension" | "future_rule_table";
  sourceName: string;
  aliases?: string[];
  confidence?: "high" | "medium" | "low";
  requiresReview?: boolean;
};
```

## 输出结构

候选映射输出为：

```ts
type CandidateCodeMapping = {
  rowIndex: number;
  field: string;
  canonicalField: string;
  originalValue: string;
  normalizedMeaning: string;
  candidateCode: string;
  codeSystem: "national_dictionary" | "project_extension" | "future_rule_table";
  sourceName: string;
  confidence: "high" | "medium" | "low";
  action: "auto_candidate" | "review_candidate" | "no_candidate";
  reason: string;
  requiresReview: boolean;
};
```

## 流程位置

```text
多源 CSV 上传
  -> 字段统一表述
  -> 规则库异常检测
  -> 自动处理/补全建议
  -> Agent 可解释性分析
  -> 核心字段候选编码映射
  -> 人工审核确认
  -> 最终模拟编码/统一表达落地
  -> 处理日志与数据血缘记录
```

## 后续接规则表方式

后续规则表进入系统时，优先不要改 pipeline，只替换规则来源：

```ts
export function getCandidateRuleTable(): CandidateRuleEntry[] {
  return loadRulesFromUploadedTableOrDatabase();
}
```

只要保持 `CandidateRuleEntry` 字段一致，后面的异常检测、候选编码、人工审核和日志血缘都可以继续复用。
