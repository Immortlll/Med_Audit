import { env } from "~/env";
import { type CsvRow, type ParsedCsv } from "~/lib/csv";

export type ColumnProfile = {
  name: string;
  type: "number" | "text";
  missing: number;
  unique: number;
  median?: number;
  lowerBound?: number;
  upperBound?: number;
  topValue?: string;
  minimum?: number;
  maximum?: number;
  average?: number;
};

export type Anomaly = {
  id: string;
  rowIndex: number;
  column: string;
  value: string;
  suggestedValue: string;
  reason: string;
  severity: "high" | "medium" | "low";
  ruleKey?: string;
  rule?: string;
  ruleExplain?: string;
};

export type AnalysisRule = {
  key: string;
  rule: string;
  explain: string;
};

export type AnalysisResult = {
  profiles: ColumnProfile[];
  anomalies: Anomaly[];
  summary: string;
  aiUsed: boolean;
};

type NumericComparator = ">" | ">=" | "<" | "<=" | "=" | "!=";

type CompiledNumericRule = {
  description: string;
  test: (value: number) => boolean;
  suggest: (value: number) => string;
};

function percentile(values: number[], ratio: number) {
  const position = (values.length - 1) * ratio;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  const weight = position - lower;
  return values[lower]! * (1 - weight) + values[upper]! * weight;
}

function formatNumber(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function mode(values: string[]) {
  const counts = new Map<string, number>();
  for (const value of values) {
    if (value.trim()) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
}

function normalizeRuleText(rule: string) {
  return rule
    .replaceAll("，", ",")
    .replaceAll("。", ".")
    .replaceAll("－", "-")
    .replaceAll("—", "-")
    .replaceAll("–", "-")
    .replaceAll("～", "~")
    .replaceAll("≤", "<=")
    .replaceAll("≥", ">=")
    .replaceAll("＝", "=")
    .replaceAll("！=", "!=");
}

function compareNumeric(
  value: number,
  comparator: NumericComparator,
  threshold: number,
) {
  if (comparator === ">") return value > threshold;
  if (comparator === ">=") return value >= threshold;
  if (comparator === "<") return value < threshold;
  if (comparator === "<=") return value <= threshold;
  if (comparator === "=") return value === threshold;
  return value !== threshold;
}

function invertComparator(comparator: NumericComparator): NumericComparator {
  if (comparator === ">") return "<=";
  if (comparator === ">=") return "<";
  if (comparator === "<") return ">=";
  if (comparator === "<=") return ">";
  if (comparator === "=") return "!=";
  return "=";
}

function formatComparator(comparator: NumericComparator) {
  return `value ${comparator}`;
}

function clampToComparator(
  value: number,
  comparator: NumericComparator,
  threshold: number,
) {
  if (compareNumeric(value, comparator, threshold)) return formatNumber(value);
  if (comparator === "!=") {
    const offset = Number.isInteger(threshold) ? 1 : 0.01;
    return formatNumber(threshold + offset);
  }
  if (comparator === "=") return formatNumber(threshold);
  if (comparator === ">" || comparator === "<") {
    const offset = Number.isInteger(threshold) ? 1 : 0.01;
    return formatNumber(
      comparator === ">" ? threshold + offset : threshold - offset,
    );
  }
  return formatNumber(threshold);
}

function comparatorPattern() {
  return "(大于等于|不小于|不少于|>=|小于等于|不大于|不超过|<=|不等于|不能等于|不得等于|!=|<>|等于|==|=|大于|超过|高于|>|小于|低于|少于|<)";
}

function parseComparator(input: string): NumericComparator | null {
  if ([">=", "大于等于", "不小于", "不少于"].includes(input)) return ">=";
  if (["<=", "小于等于", "不大于", "不超过"].includes(input)) return "<=";
  if (["!=", "<>", "不等于", "不能等于", "不得等于"].includes(input))
    return "!=";
  if (["=", "==", "等于"].includes(input)) return "=";
  if ([">", "大于", "超过", "高于"].includes(input)) return ">";
  if (["<", "小于", "低于", "少于"].includes(input)) return "<";
  return null;
}

function isNegativeComparatorPhrase(input: string) {
  return [
    "不等于",
    "不能等于",
    "不得等于",
    "!=",
    "<>",
    "不小于",
    "不少于",
    "不大于",
    "不超过",
  ].includes(input);
}

function conditionPrefix(normalized: string, index: number) {
  const localStart = Math.max(
    normalized.lastIndexOf(",", index),
    normalized.lastIndexOf(".", index),
    normalized.lastIndexOf(";", index),
    normalized.lastIndexOf("；", index),
    normalized.lastIndexOf("&&", index),
    normalized.lastIndexOf("||", index),
  );
  return normalized.slice(localStart + 1, index);
}

function hasProhibitedPrefix(prefix: string) {
  return /(不能|不得|不允许|禁止|不可|异常|不合规|非法|无效|错误)/.test(
    prefix,
  );
}

function shouldInvertCondition(
  normalized: string,
  index: number,
  phrase: string,
  assumeProhibitedList = false,
) {
  if (isNegativeComparatorPhrase(phrase)) return false;

  const prefix = conditionPrefix(normalized, index);
  if (/(不能|不得|不允许|禁止|不可|异常|不合规|非法|无效|错误)/.test(prefix)) {
    return true;
  }
  if (assumeProhibitedList && !/(正常|合格|合理|有效)/.test(prefix)) {
    return true;
  }

  const firstComparison = new RegExp(comparatorPattern(), "i").exec(normalized);
  const globalPrefix = firstComparison
    ? normalized.slice(0, firstComparison.index)
    : "";
  return (
    hasProhibitedPrefix(globalPrefix) &&
    !/(正常|合格|合理|有效)/.test(globalPrefix)
  );
}

export function compileNumericRule(rule: string): CompiledNumericRule | null {
  const normalized = normalizeRuleText(rule);
  const number = "(-?\\d+(?:\\.\\d+)?)";
  const normalRange = new RegExp(
    `(?:正常|合格|合理|有效|范围|取值)[^\\d-]{0,20}${number}\\s*(?:-|~|至|到)\\s*${number}`,
    "i",
  ).exec(normalized);
  const looseRange =
    normalRange ??
    (!/(异常|不合规|非法|无效|错误)/.test(normalized)
      ? new RegExp(`${number}\\s*(?:-|~|至|到)\\s*${number}`, "i").exec(
          normalized,
        )
      : null);

  if (looseRange) {
    const first = Number(looseRange[1]);
    const second = Number(looseRange[2]);
    if (Number.isFinite(first) && Number.isFinite(second) && first !== second) {
      const minimum = Math.min(first, second);
      const maximum = Math.max(first, second);
      return {
        description: `${formatComparator(">=")} ${formatNumber(minimum)} && ${formatComparator("<=")} ${formatNumber(maximum)}`,
        test: (value) => value >= minimum && value <= maximum,
        suggest: (value) =>
          formatNumber(Math.max(minimum, Math.min(maximum, value))),
      };
    }
  }

  const comparisons = [
    ...normalized.matchAll(
      new RegExp(`${comparatorPattern()}\\s*${number}`, "gi"),
    ),
  ]
    .map((match) => ({
      comparator: parseComparator(match[1]!),
      phrase: match[1]!,
      threshold: Number(match[2]),
      index: match.index,
    }))
    .filter(
      (
        match,
      ): match is {
        comparator: NumericComparator;
        phrase: string;
        threshold: number;
        index: number;
      } => Boolean(match.comparator) && Number.isFinite(match.threshold),
    );

  if (comparisons.length >= 2) {
    const firstPrefix = normalized.slice(0, comparisons[0]!.index);
    const assumeProhibitedList =
      !/(正常|合格|合理|有效)/.test(firstPrefix) &&
      comparisons.some((condition) =>
        hasProhibitedPrefix(conditionPrefix(normalized, condition.index)),
      );
    const conditions = comparisons.map((condition) => ({
      ...condition,
      comparator: shouldInvertCondition(
        normalized,
        condition.index,
        condition.phrase,
        assumeProhibitedList,
      )
        ? invertComparator(condition.comparator)
        : condition.comparator,
    }));
    return {
      description: conditions
        .map(
          (condition) =>
            `${formatComparator(condition.comparator)} ${formatNumber(condition.threshold)}`,
        )
        .join(" && "),
      test: (value) =>
        conditions.every((condition) =>
          compareNumeric(value, condition.comparator, condition.threshold),
        ),
      suggest: (value) => {
        const failed = conditions.find(
          (condition) =>
            !compareNumeric(value, condition.comparator, condition.threshold),
        );
        return failed
          ? clampToComparator(value, failed.comparator, failed.threshold)
          : formatNumber(value);
      },
    };
  }

  const comparison = new RegExp(
    `${comparatorPattern()}\\s*${number}`,
    "i",
  ).exec(normalized);
  const comparator = comparison ? parseComparator(comparison[1]!) : null;
  const threshold = comparison ? Number(comparison[2]) : Number.NaN;
  if (!comparison || !comparator || !Number.isFinite(threshold)) return null;

  const normalComparator = shouldInvertCondition(
    normalized,
    comparison.index,
    comparison[1]!,
  )
    ? invertComparator(comparator)
    : comparator;

  return {
    description: `${formatComparator(normalComparator)} ${formatNumber(threshold)}`,
    test: (value) => compareNumeric(value, normalComparator, threshold),
    suggest: (value) => clampToComparator(value, normalComparator, threshold),
  };
}

export function reviewColumnWithCompiledRule(
  data: ParsedCsv,
  anomalies: Anomaly[],
  rule: AnalysisRule,
): { anomalies: Anomaly[]; compiledRule?: string } | null {
  const compiled = compileNumericRule(rule.rule);
  if (!compiled) return null;

  const reviewedAnomalies: Anomaly[] = [];
  const statisticalAnomalies = new Map(
    anomalies.map((anomaly) => [anomaly.id, anomaly]),
  );

  data.rows.forEach((row, rowIndex) => {
    const raw = row[rule.key] ?? "";
    if (!raw.trim()) {
      const anomaly = statisticalAnomalies.get(`${rowIndex}:${rule.key}`);
      if (anomaly) reviewedAnomalies.push(anomaly);
      return;
    }

    const value = Number(raw);
    if (!Number.isFinite(value) || !compiled.test(value)) {
      reviewedAnomalies.push({
        id: `${rowIndex}:${rule.key}`,
        rowIndex,
        column: rule.key,
        value: raw,
        suggestedValue: Number.isFinite(value) ? compiled.suggest(value) : "",
        reason: `违反字段规则：${compiled.description}`,
        severity: "high",
        ruleKey: rule.key,
        rule: rule.rule,
        ruleExplain: rule.explain,
      });
    }
  });

  return {
    anomalies: mergeAnomaliesById(reviewedAnomalies),
    compiledRule: compiled.description,
  };
}

export function analyzeColumn(
  data: ParsedCsv,
  column: string,
): { profile: ColumnProfile; anomalies: Anomaly[] } {
  const values = data.rows.map((row) => row[column] ?? "");
  const present = values.filter((value) => value.trim() !== "");
  const numeric = present.map(Number);
  const isNumeric =
    present.length > 0 && numeric.every((value) => Number.isFinite(value));
  const anomalies: Anomaly[] = [];

  if (isNumeric) {
    const sorted = [...numeric].sort((a, b) => a - b);
    const q1 = percentile(sorted, 0.25);
    const q3 = percentile(sorted, 0.75);
    const median = percentile(sorted, 0.5);
    const iqr = q3 - q1;
    const lower = q1 - 1.5 * iqr;
    const upper = q3 + 1.5 * iqr;

    data.rows.forEach((row, rowIndex) => {
      const raw = row[column] ?? "";
      if (!raw.trim()) {
        anomalies.push({
          id: `${rowIndex}:${column}`,
          rowIndex,
          column,
          value: raw,
          suggestedValue: formatNumber(median),
          reason: "数值缺失，建议使用该列中位数",
          severity: "high",
        });
        return;
      }

      const value = Number(raw);
      if (iqr > 0 && (value < lower || value > upper)) {
        anomalies.push({
          id: `${rowIndex}:${column}`,
          rowIndex,
          column,
          value: raw,
          suggestedValue: formatNumber(median),
          reason: `超出 IQR 合理区间 ${formatNumber(lower)} - ${formatNumber(upper)}`,
          severity: "medium",
        });
      }
    });

    return {
      profile: {
        name: column,
        type: "number",
        missing: values.length - present.length,
        unique: new Set(present).size,
        minimum: sorted[0],
        maximum: sorted.at(-1),
        average:
          numeric.reduce((sum, value) => sum + value, 0) / numeric.length,
        median,
        lowerBound: lower,
        upperBound: upper,
      },
      anomalies,
    };
  }

  const suggestedValue = mode(present);
  const counts = new Map<string, number>();
  for (const value of present) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  data.rows.forEach((row, rowIndex) => {
    const value = row[column] ?? "";
    if (!value.trim()) {
      anomalies.push({
        id: `${rowIndex}:${column}`,
        rowIndex,
        column,
        value,
        suggestedValue,
        reason: "文本值缺失，建议使用该列众数",
        severity: "high",
      });
    } else if (
      present.length >= 20 &&
      (counts.get(value) ?? 0) === 1 &&
      new Set(present).size <= Math.max(12, present.length / 2)
    ) {
      anomalies.push({
        id: `${rowIndex}:${column}`,
        rowIndex,
        column,
        value,
        suggestedValue,
        reason: "该值在低基数类别列中仅出现一次",
        severity: "low",
      });
    }
  });

  return {
    profile: {
      name: column,
      type: "text",
      missing: values.length - present.length,
      unique: new Set(present).size,
      topValue: suggestedValue,
    },
    anomalies,
  };
}

export function runStatisticalAnalysis(data: ParsedCsv): AnalysisResult {
  const profiles: ColumnProfile[] = [];
  const anomalies: Anomaly[] = [];

  for (const column of data.headers) {
    const result = analyzeColumn(data, column);
    profiles.push(result.profile);
    anomalies.push(...result.anomalies);
  }

  return {
    profiles,
    anomalies,
    summary: `已分析 ${data.headers.length} 列、${data.rows.length} 行，发现 ${anomalies.length} 个待确认异常值。`,
    aiUsed: false,
  };
}

type AiReview = {
  summary?: string;
  anomalies?: Array<{
    id?: string;
    rowIndex?: number;
    value?: string;
    reason?: string;
    suggestedValue?: string;
    severity?: "high" | "medium" | "low";
  }>;
};

const DEEPSEEK_COLUMN_CHUNK_SIZE = 200;

function extractJson(content: string) {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(content)?.[1];
  return JSON.parse(fenced ?? content) as AiReview;
}

function normalizeSeverity(value: unknown): Anomaly["severity"] {
  return value === "high" || value === "medium" || value === "low"
    ? value
    : "high";
}

function mergeAnomaliesById(anomalies: Anomaly[]) {
  return [
    ...new Map(anomalies.map((anomaly) => [anomaly.id, anomaly])).values(),
  ].sort((a, b) =>
    a.rowIndex === b.rowIndex
      ? a.column.localeCompare(b.column)
      : a.rowIndex - b.rowIndex,
  );
}

export async function reviewColumnWithDeepSeek(
  data: ParsedCsv,
  profile: ColumnProfile,
  anomalies: Anomaly[],
  rule: AnalysisRule,
): Promise<{ anomalies: Anomaly[]; aiUsed: boolean }> {
  if (!env.DEEPSEEK_API_KEY) return { anomalies, aiUsed: false };

  const reviewedAnomalies: Anomaly[] = [];
  const values = data.rows.map((row, rowIndex) => ({
    rowIndex,
    value: row[rule.key] ?? "",
  }));

  for (
    let start = 0;
    start < values.length;
    start += DEEPSEEK_COLUMN_CHUNK_SIZE
  ) {
    const chunk = values.slice(start, start + DEEPSEEK_COLUMN_CHUNK_SIZE);
    const chunkIndexes = new Set(chunk.map((row) => row.rowIndex));
    const chunkAnomalies = anomalies.filter((anomaly) =>
      chunkIndexes.has(anomaly.rowIndex),
    );

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.DEEPSEEK_MODEL,
        messages: [
          {
            role: "system",
            content:
              "你是数据质量分析专家。只返回 JSON，不要 Markdown。必须严格依据字段 rule 和 explain 判断每个输入值是否合规。允许把自然语言规则转换成数学条件、枚举条件或文本校验条件后判断，但不要在回复中输出推理过程。多条件规则必须逐项判断：若规则描述的是合规条件，所有合规条件都应满足；若规则描述的是禁止/不能/不允许/异常条件，命中任一禁止条件即不合规。例如“不能小于0、不能大于100、不能等于10”等价于不合规条件 value < 0 || value > 100 || value == 10，合规条件 value >= 0 && value <= 100 && value != 10。只能返回输入 rows 中不合规的行，不得新增不存在的 rowIndex 或字段。",
          },
          {
            role: "user",
            content: JSON.stringify({
              task: "逐行检查单个字段，返回所有违反规则的值。若值合规，不要返回该行。",
              field: rule.key,
              rule: rule.rule,
              explain: rule.explain,
              profile,
              rows: chunk,
              statisticalAnomalies: chunkAnomalies,
              responseSchema: {
                summary: "string",
                anomalies: [
                  {
                    rowIndex: "number",
                    value: "string",
                    reason: "string",
                    suggestedValue: "string",
                    severity: "high|medium|low",
                  },
                ],
              },
            }),
          },
        ],
        thinking: { type: "enabled" },
        reasoning_effort: "high",
        stream: false,
        response_format: { type: "json_object" },
      }),
      signal: AbortSignal.timeout(60_000),
    });

    if (!response.ok) {
      throw new Error(`DeepSeek 请求失败：${response.status}`);
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = payload.choices?.[0]?.message?.content;
    if (!content) continue;

    const review = extractJson(content);
    const allowedRows = new Map(chunk.map((row) => [row.rowIndex, row.value]));
    for (const anomaly of review.anomalies ?? []) {
      const rowIndex =
        typeof anomaly.rowIndex === "number"
          ? anomaly.rowIndex
          : Number(anomaly.id?.split(":")[0]);
      if (!Number.isInteger(rowIndex) || !allowedRows.has(rowIndex)) continue;

      const value = allowedRows.get(rowIndex) ?? "";
      reviewedAnomalies.push({
        id: `${rowIndex}:${rule.key}`,
        rowIndex,
        column: rule.key,
        value,
        suggestedValue: anomaly.suggestedValue ?? "",
        reason: anomaly.reason ?? "违反字段规则",
        severity: normalizeSeverity(anomaly.severity),
        ruleKey: rule.key,
        rule: rule.rule,
        ruleExplain: rule.explain,
      });
    }
  }

  return {
    anomalies: mergeAnomaliesById(reviewedAnomalies),
    aiUsed: true,
  };
}

export function previewRows(rows: CsvRow[], limit = 8) {
  return rows.slice(0, limit);
}
