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
  severity: "high" | "medium" | "low" | "error" | "warning" | "info";
  ruleKey?: string;
  rule?: string;
  ruleExplain?: string;
  ruleType?: "statistical" | "custom_rule" | "ai_review" | "lung_cancer_rule";
  suggestedAction?:
    | "pass"
    | "standardize"
    | "candidate_code"
    | "review"
    | "block"
    | "mask"
    | "exclude_from_lung_cancer_judgement";
  evidence?: string;
  requiresReview?: boolean;
  originalValue?: string;
  normalizedValue?: string;
  ruleSource?: string;
  sourceDocument?: string;
  sourceSection?: string;
  codeVersion?: string;
  mappingRuleId?: string;
  ruleCategory?: string;
  severityBasis?: string;
  agentAction?: "explain" | "review" | "standardize_confirm" | "block_confirm";
  agentReason?: string;
  agentConfidence?: "low" | "medium" | "high";
  agentShouldAutoModify?: boolean;
  classification?: "error" | "exception" | "normal" | "other";
  governanceSource?: {
    zhName: string;
    significance: string;
    errorRange: string;
    exceptionRange: string;
    normalRange: string;
    suggestion: string;
  };
};

export type AnalysisRule = {
  key: string;
  rule: string;
  explain: string;
  zhName?: string;
  significance?: string;
  errorRange?: string;
  exceptionRange?: string;
  normalRange?: string;
  suggestion?: string;
  errorExpression?: string;
  exceptionExpression?: string;
  normalExpression?: string;
  suggestionValue?: string;
};

export type AnalysisResult = {
  profiles: ColumnProfile[];
  anomalies: Anomaly[];
  summary: string;
  aiUsed: boolean;
  issueMetrics?: {
    totalIssues: number;
    lungCancerRuleIssues: number;
    infoCount: number;
    selectedCount: number;
  };
};

type NumericComparator = ">" | ">=" | "<" | "<=" | "=" | "!=";

type CompiledNumericRule = {
  description: string;
  test: (value: number) => boolean;
  suggest: (value: number) => string;
};

async function readModelJson<T>(response: Response, source: string) {
  const text = await response.text();
  if (!text.trim()) {
    throw new Error(`${source} returned an empty response`);
  }
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(`${source} returned a non-JSON response`);
  }
}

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
  return /(不能|不得|不允许|禁止|不可|异常|不合规|非法|无效|错误)/.test(prefix);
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

type ExpressionToken = {
  type:
    | "identifier"
    | "number"
    | "string"
    | "boolean"
    | "null"
    | "operator"
    | "paren";
  value: string;
};

type ExpressionValue = string | number | boolean | null;

type ExpressionResult = {
  ok: boolean;
  matched: boolean;
  error?: string;
};

function tokenizeExpression(expression: string) {
  const tokens: ExpressionToken[] = [];
  let index = 0;

  while (index < expression.length) {
    const character = expression[index]!;
    if (/\s/.test(character)) {
      index += 1;
      continue;
    }

    const three = expression.slice(index, index + 3);
    if (three === "===" || three === "!==") {
      tokens.push({ type: "operator", value: three });
      index += 3;
      continue;
    }

    const two = expression.slice(index, index + 2);
    if (["&&", "||", ">=", "<=", "==", "!="].includes(two)) {
      tokens.push({ type: "operator", value: two });
      index += 2;
      continue;
    }

    if ([">", "<", "!", "="].includes(character)) {
      tokens.push({ type: "operator", value: character });
      index += 1;
      continue;
    }

    if (character === "(" || character === ")") {
      tokens.push({ type: "paren", value: character });
      index += 1;
      continue;
    }

    if (character === "'" || character === '"') {
      const quote = character;
      let value = "";
      index += 1;
      while (index < expression.length) {
        const next = expression[index]!;
        if (next === "\\") {
          value += expression[index + 1] ?? "";
          index += 2;
          continue;
        }
        if (next === quote) break;
        value += next;
        index += 1;
      }
      if (expression[index] !== quote) {
        throw new Error("字符串未闭合");
      }
      tokens.push({ type: "string", value });
      index += 1;
      continue;
    }

    const numericMatch = /^-?\d+(?:\.\d+)?/.exec(expression.slice(index));
    if (numericMatch) {
      tokens.push({ type: "number", value: numericMatch[0] });
      index += numericMatch[0].length;
      continue;
    }

    const identifierMatch = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(
      expression.slice(index),
    );
    if (identifierMatch) {
      const value = identifierMatch[0];
      if (value === "true" || value === "false") {
        tokens.push({ type: "boolean", value });
      } else if (value === "null") {
        tokens.push({ type: "null", value });
      } else {
        tokens.push({ type: "identifier", value });
      }
      index += value.length;
      continue;
    }

    throw new Error(`不支持的字符：${character}`);
  }

  return tokens;
}

function coerceExpressionValue(value: string) {
  const trimmed = value.trim();
  if (trimmed === "") return "";
  const numeric = Number(trimmed);
  return Number.isFinite(numeric) ? numeric : value;
}

function expressionTruthiness(value: ExpressionValue) {
  if (typeof value === "string") return value.trim().length > 0;
  return Boolean(value);
}

function compareExpressionValues(
  left: ExpressionValue,
  operator: string,
  right: ExpressionValue,
) {
  if (["=", "==", "===", "!=", "!=="].includes(operator)) {
    const numericLeft = typeof left === "number" ? left : Number(left);
    const numericRight = typeof right === "number" ? right : Number(right);
    const canCompareNumbers =
      Number.isFinite(numericLeft) && Number.isFinite(numericRight);
    const equal = canCompareNumbers
      ? numericLeft === numericRight
      : String(left ?? "") === String(right ?? "");
    return operator === "!=" || operator === "!==" ? !equal : equal;
  }

  const numericLeft = typeof left === "number" ? left : Number(left);
  const numericRight = typeof right === "number" ? right : Number(right);
  const canCompareNumbers =
    Number.isFinite(numericLeft) && Number.isFinite(numericRight);
  const comparableLeft = canCompareNumbers ? numericLeft : String(left ?? "");
  const comparableRight = canCompareNumbers
    ? numericRight
    : String(right ?? "");

  if (operator === ">") return comparableLeft > comparableRight;
  if (operator === ">=") return comparableLeft >= comparableRight;
  if (operator === "<") return comparableLeft < comparableRight;
  if (operator === "<=") return comparableLeft <= comparableRight;
  throw new Error(`不支持的操作符：${operator}`);
}

function evaluateBooleanExpression(
  expression: string,
  context: Record<string, string>,
): ExpressionResult {
  const source = expression.trim();
  if (!source) return { ok: true, matched: false };

  try {
    const tokens = tokenizeExpression(source);
    let index = 0;

    function peek() {
      return tokens[index];
    }

    function consume(value?: string) {
      const token = tokens[index];
      if (!token || (value && token.value !== value)) {
        throw new Error(value ? `缺少 ${value}` : "表达式不完整");
      }
      index += 1;
      return token;
    }

    function currentValue() {
      return coerceExpressionValue(context.x ?? "");
    }

    function isComparisonOperator(token: ExpressionToken | undefined) {
      return (
        token?.type === "operator" &&
        [">", ">=", "<", "<=", "=", "==", "===", "!=", "!=="].includes(
          token.value,
        )
      );
    }

    function parsePrimary(): ExpressionValue {
      const token = peek();
      if (!token) throw new Error("表达式不完整");

      if (token.type === "operator" && token.value === "!") {
        consume("!");
        return !expressionTruthiness(parsePrimary());
      }

      if (token.type === "paren" && token.value === "(") {
        consume("(");
        const value = parseOr();
        consume(")");
        return value;
      }

      consume();
      if (token.type === "number") return Number(token.value);
      if (token.type === "string") return token.value;
      if (token.type === "boolean") return token.value === "true";
      if (token.type === "null") return null;
      if (token.type === "identifier") {
        return coerceExpressionValue(context[token.value] ?? "");
      }
      throw new Error(`不支持的表达式片段：${token.value}`);
    }

    function parseComparison(): ExpressionValue {
      let left: ExpressionValue;
      const firstToken = peek();
      if (isComparisonOperator(firstToken)) {
        left = currentValue();
      } else {
        left = parsePrimary();
      }
      const token = peek();
      if (isComparisonOperator(token)) {
        const operator = consume().value;
        const right = parsePrimary();
        left = compareExpressionValues(left, operator, right);
      }
      return left;
    }

    function parseAnd(): ExpressionValue {
      let value = expressionTruthiness(parseComparison());
      while (peek()?.value === "&&") {
        consume("&&");
        value = expressionTruthiness(parseComparison()) && value;
      }
      return value;
    }

    function parseOr(): ExpressionValue {
      let value = expressionTruthiness(parseAnd());
      while (peek()?.value === "||") {
        consume("||");
        value = expressionTruthiness(parseAnd()) || value;
      }
      return value;
    }

    const matched = expressionTruthiness(parseOr());
    if (index !== tokens.length) throw new Error("表达式存在多余内容");
    return { ok: true, matched };
  } catch (error) {
    return {
      ok: false,
      matched: false,
      error: error instanceof Error ? error.message : "表达式执行失败",
    };
  }
}

export function reviewColumnWithExpressionRule(
  data: ParsedCsv,
  rule: AnalysisRule,
): { anomalies: Anomaly[]; errorCount: number } {
  const anomalies: Anomaly[] = [];
  let errorCount = 0;

  data.rows.forEach((row, rowIndex) => {
    const value = row[rule.key] ?? "";
    const context = { ...row, x: value };
    const evaluations = [
      {
        classification: "error" as const,
        expression: rule.errorExpression ?? "",
        label: "错误值表达式",
      },
      {
        classification: "exception" as const,
        expression: rule.exceptionExpression ?? "",
        label: "异常值表达式",
      },
      {
        classification: "normal" as const,
        expression: rule.normalExpression ?? "",
        label: "正常值表达式",
      },
    ];

    let classification: NonNullable<Anomaly["classification"]> = "other";
    let reason = "未命中错误、异常或正常表达式，归类为其他";
    let expressionError = "";

    for (const evaluation of evaluations) {
      if (!evaluation.expression.trim()) continue;
      const result = evaluateBooleanExpression(evaluation.expression, context);
      if (!result.ok) {
        errorCount += 1;
        expressionError = `${evaluation.label}执行失败：${result.error}`;
        continue;
      }
      if (result.matched) {
        classification = evaluation.classification;
        reason = `命中${evaluation.label}：${evaluation.expression}`;
        break;
      }
    }

    if (expressionError && classification === "other") {
      reason = expressionError;
    }

    const common = {
      id: `${rowIndex}:${rule.key}`,
      rowIndex,
      column: rule.key,
      value,
      ruleKey: rule.key,
      rule: rule.rule,
      ruleExplain: rule.explain,
      ruleType: "custom_rule" as const,
      classification,
      governanceSource: {
        zhName: rule.zhName ?? "",
        significance: rule.significance ?? "",
        errorRange: rule.errorRange ?? "",
        exceptionRange: rule.exceptionRange ?? "",
        normalRange: rule.normalRange ?? "",
        suggestion: rule.suggestion ?? "",
      },
    };

    if (classification === "error") {
      anomalies.push({
        ...common,
        suggestedValue: rule.suggestionValue ?? "",
        reason,
        severity: "error",
        suggestedAction: "block",
        requiresReview: true,
      });
    } else if (classification === "exception") {
      anomalies.push({
        ...common,
        suggestedValue: rule.suggestionValue ?? "",
        reason,
        severity: "warning",
        suggestedAction: "review",
        requiresReview: true,
      });
    } else if (classification === "normal") {
      anomalies.push({
        ...common,
        suggestedValue: "",
        reason,
        severity: "info",
        suggestedAction: "pass",
        requiresReview: false,
      });
    } else {
      anomalies.push({
        ...common,
        suggestedValue: rule.suggestionValue ?? "",
        reason,
        severity: "low",
        suggestedAction: "review",
        requiresReview: true,
      });
    }
  });

  return { anomalies: mergeAnomaliesById(anomalies), errorCount };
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

    const payload = await readModelJson<{
      choices?: Array<{ message?: { content?: string } }>;
    }>(response, "DeepSeek");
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

export async function reviewColumnWithDeepSeekPattern(
  data: ParsedCsv,
  profile: ColumnProfile,
  column: string,
): Promise<{ anomalies: Anomaly[]; aiUsed: boolean }> {
  if (!env.DEEPSEEK_API_KEY) return { anomalies: [], aiUsed: false };

  const reviewedAnomalies: Anomaly[] = [];
  const values = data.rows.map((row, rowIndex) => ({
    rowIndex,
    value: row[column] ?? "",
  }));

  for (
    let start = 0;
    start < values.length;
    start += DEEPSEEK_COLUMN_CHUNK_SIZE
  ) {
    const chunk = values.slice(start, start + DEEPSEEK_COLUMN_CHUNK_SIZE);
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
              "你是数据质量分析专家。只返回 JSON，不要 Markdown。任务是根据单列数据的大多数值特点识别异常值。正常值是符合该列大多数值格式、范围、枚举或语义模式的值。只能返回输入 rows 中的异常行，不得新增不存在的 rowIndex。",
          },
          {
            role: "user",
            content: JSON.stringify({
              task: "分析这个 CSV 字段的所有值，找出不符合多数值特点的异常值并给出原因。正常值不要返回。",
              field: column,
              profile,
              rows: chunk,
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

    const payload = await readModelJson<{
      choices?: Array<{ message?: { content?: string } }>;
    }>(response, "DeepSeek");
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
        id: `${rowIndex}:${column}`,
        rowIndex,
        column,
        value,
        suggestedValue: anomaly.suggestedValue ?? "",
        reason: anomaly.reason ?? "不符合该列多数值特点",
        severity: normalizeSeverity(anomaly.severity),
        ruleType: "ai_review",
        suggestedAction: "review",
        requiresReview: true,
      });
    }
  }

  return {
    anomalies: mergeAnomaliesById(reviewedAnomalies),
    aiUsed: true,
  };
}

type AgentReviewItem = {
  rowIndex: number;
  field: string;
  agentAction?: Anomaly["agentAction"];
  agentReason?: string;
  confidence?: Anomaly["agentConfidence"];
  shouldAutoModify?: boolean;
};

const AGENT_CONTEXT_FIELDS = new Set([
  "AGE",
  "GENDER",
  "LUNG_CANCER_RESULT",
  "LUNG_CANCER",
  "SMOKING",
  "PACK_YEARS",
]);

const AGENT_KEY_FIELDS = new Set([
  "AGE",
  "GENDER",
  "LUNG_CANCER_RESULT",
  "LUNG_CANCER",
  "SMOKING",
  "PACK_YEARS",
]);

function buildAgentEndpoint(baseUrl: string) {
  const normalized = baseUrl.trim().replace(/\/+$/, "");
  return normalized.toLowerCase().endsWith("/v1")
    ? `${normalized}/chat/completions`
    : `${normalized}/v1/chat/completions`;
}

function isAgentCandidate(anomaly: Anomaly) {
  if (anomaly.severity === "info") return false;
  if (
    anomaly.suggestedAction === "standardize" ||
    anomaly.suggestedAction === "pass" ||
    anomaly.suggestedAction === "exclude_from_lung_cancer_judgement"
  ) {
    return false;
  }
  return (
    anomaly.suggestedAction === "block" ||
    anomaly.suggestedAction === "review" ||
    Boolean(anomaly.requiresReview) ||
    anomaly.severity === "error" ||
    anomaly.severity === "warning" ||
    anomaly.severity === "high" ||
    anomaly.severity === "medium"
  );
}

function agentPriorityScore(anomaly: Anomaly) {
  let score = 0;
  if (anomaly.suggestedAction === "block" || anomaly.severity === "error") {
    score += 100;
  }
  if (anomaly.suggestedAction === "review" || anomaly.severity === "warning") {
    score += 60;
  }
  if (AGENT_KEY_FIELDS.has(anomaly.column)) score += 20;
  if (
    /conflict|illegal|missing|缺失|非法|冲突|outside|unknown/i.test(
      anomaly.reason,
    )
  ) {
    score += 10;
  }
  if (anomaly.ruleType === "lung_cancer_rule") score += 5;
  return score;
}

function redactForAgent(value: string) {
  const text = String(value ?? "");
  if (!text) return "";
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) return "[REDACTED]";
  if (/(?:\+?86[- ]?)?1[3-9]\d{9}/.test(text)) return "[REDACTED]";
  if (/\b\d{15}(\d{2}[0-9Xx])?\b/.test(text)) return "[REDACTED]";
  return text.length > 80 ? `${text.slice(0, 80)}...` : text;
}

function buildAgentContext(data: ParsedCsv, rowIndex: number) {
  const row = data.rows[rowIndex] ?? {};
  return Object.fromEntries(
    Object.entries(row)
      .filter(([field]) => AGENT_CONTEXT_FIELDS.has(field.trim().toUpperCase()))
      .map(([field, value]) => [field, redactForAgent(value)]),
  );
}

function extractAgentJson(content: string): AgentReviewItem[] {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(content)?.[1];
  const parsed = JSON.parse(fenced ?? content) as unknown;
  if (Array.isArray(parsed)) return parsed as AgentReviewItem[];
  if (
    parsed &&
    typeof parsed === "object" &&
    Array.isArray((parsed as { reviews?: unknown }).reviews)
  ) {
    return (parsed as { reviews: AgentReviewItem[] }).reviews;
  }
  return [];
}

function normalizeAgentAction(
  value: unknown,
  fallback: Anomaly["suggestedAction"],
): NonNullable<Anomaly["agentAction"]> {
  if (
    value === "explain" ||
    value === "review" ||
    value === "standardize_confirm" ||
    value === "block_confirm"
  ) {
    return value;
  }
  if (fallback === "block" || fallback === "mask") return "block_confirm";
  if (fallback === "standardize") return "standardize_confirm";
  return "review";
}

function normalizeAgentConfidence(
  value: unknown,
): NonNullable<Anomaly["agentConfidence"]> {
  return value === "low" || value === "high" ? value : "medium";
}

type AgentRequestItem = {
  rowIndex: number;
  field: string;
  originalValue: string;
  normalizedValue: string;
  suggestedAction: Anomaly["suggestedAction"];
  severity: Anomaly["severity"];
  reason: string;
  requiresReview: boolean;
  context: Record<string, string>;
};

function buildAgentItems(
  data: ParsedCsv,
  candidates: Anomaly[],
): AgentRequestItem[] {
  return candidates.map((anomaly) => ({
    rowIndex: anomaly.rowIndex,
    field: anomaly.column,
    originalValue: redactForAgent(anomaly.originalValue ?? anomaly.value),
    normalizedValue: redactForAgent(anomaly.normalizedValue ?? ""),
    suggestedAction: anomaly.suggestedAction,
    severity: anomaly.severity,
    reason: anomaly.reason,
    requiresReview: Boolean(anomaly.requiresReview),
    context: buildAgentContext(data, anomaly.rowIndex),
  }));
}

async function requestAgentReviews(
  items: AgentRequestItem[],
  timeoutMs: number,
): Promise<AgentReviewItem[]> {
  const response = await fetch(buildAgentEndpoint(env.AGENT_BASE_URL), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.AGENT_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: env.AGENT_MODEL,
      messages: [
        {
          role: "system",
          content:
            "你是医保肺癌数据质控复核 Agent。你的任务是基于已触发的规则结果，对数据异常进行解释和人工复核建议。你不能诊断肺癌，不能替代医生、编码员或医保审核人员，不能自动修改关键医学字段。对于医学不确定的情况，必须建议人工复核或补录。你只能输出 JSON 数组，不要输出 Markdown，不要输出多余解释。",
        },
        {
          role: "user",
          content: JSON.stringify({
            task: "只复核这些 block/error 和 review/warning 数据质控问题。只附加解释，不覆盖规则结果，不处理标准化 info，不建议自动修改医学关键字段。每条 agentReason 控制在 60 个汉字以内。",
            items,
            responseSchema: [
              {
                rowIndex: "number",
                field: "string",
                agentAction: "explain|review|standardize_confirm|block_confirm",
                agentReason: "string",
                confidence: "low|medium|high",
                shouldAutoModify: false,
              },
            ],
          }),
        },
      ],
      temperature: 0.2,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`Agent request failed: ${response.status}`);
  }

  const payload = await readModelJson<{
    choices?: Array<{ message?: { content?: string } }>;
  }>(response, "Agent");
  const content = payload.choices?.[0]?.message?.content;
  if (!content) return [];
  return extractAgentJson(content);
}

export async function reviewAnomaliesWithAgent(
  data: ParsedCsv,
  anomalies: Anomaly[],
): Promise<{ anomalies: Anomaly[]; aiUsed: boolean; message: string }> {
  if (!env.ENABLE_AGENT_REVIEW) {
    return { anomalies, aiUsed: false, message: "Agent review disabled" };
  }
  if (!env.AGENT_API_KEY) {
    return {
      anomalies,
      aiUsed: false,
      message: "Agent API key not configured",
    };
  }

  const candidates = anomalies
    .filter(isAgentCandidate)
    .sort((a, b) => agentPriorityScore(b) - agentPriorityScore(a))
    .slice(0, env.AGENT_MAX_ITEMS);
  if (candidates.length === 0) {
    return {
      anomalies,
      aiUsed: false,
      message: "No block/review candidates for Agent",
    };
  }

  let reviews: AgentReviewItem[] = [];
  let requestedCount = candidates.length;
  let retryUsed = false;
  try {
    reviews = await requestAgentReviews(
      buildAgentItems(data, candidates),
      env.AGENT_TIMEOUT_MS,
    );
  } catch (firstError) {
    const fallbackCandidates = candidates.slice(
      0,
      Math.min(5, candidates.length),
    );
    requestedCount = fallbackCandidates.length;
    retryUsed = true;
    try {
      reviews = await requestAgentReviews(
        buildAgentItems(data, fallbackCandidates),
        Math.max(env.AGENT_TIMEOUT_MS, 30_000),
      );
    } catch {
      const message =
        firstError instanceof Error
          ? firstError.message
          : "Agent review failed; downgraded to rule QC";
      return { anomalies, aiUsed: false, message };
    }
  }
  if (reviews.length === 0) {
    return {
      anomalies,
      aiUsed: false,
      message: "Agent returned no usable JSON reviews; downgraded to rule QC",
    };
  }
  const reviewMap = new Map(
    reviews.map((item) => [`${item.rowIndex}:${item.field}`, item]),
  );

  return {
    anomalies: anomalies.map((anomaly) => {
      const review = reviewMap.get(`${anomaly.rowIndex}:${anomaly.column}`);
      if (!review) return anomaly;
      return {
        ...anomaly,
        agentAction: normalizeAgentAction(
          review.agentAction,
          anomaly.suggestedAction,
        ),
        agentReason: review.agentReason ?? "",
        agentConfidence: normalizeAgentConfidence(review.confidence),
        agentShouldAutoModify: false,
      };
    }),
    aiUsed: reviews.length > 0,
    message: retryUsed
      ? `Agent reviewed ${reviews.length} of ${requestedCount} selected findings after retry`
      : `Agent reviewed ${reviews.length} of ${requestedCount} selected findings`,
  };
}

export function previewRows(rows: CsvRow[], limit = 8) {
  return rows.slice(0, limit);
}
