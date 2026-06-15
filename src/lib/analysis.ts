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
    id: string;
    decision?: "pass" | "anomaly";
    reason?: string;
    suggestedValue?: string;
    severity?: "high" | "medium" | "low";
  }>;
};

function extractJson(content: string) {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(content)?.[1];
  return JSON.parse(fenced ?? content) as AiReview;
}

export async function reviewWithDeepSeek(
  data: ParsedCsv,
  result: AnalysisResult,
  rules: AnalysisRule[],
) {
  if (!env.DEEPSEEK_API_KEY || rules.length === 0) return result;

  const ruleKeys = new Set(rules.map((rule) => rule.key));
  const ruleAnomalies = result.anomalies.filter((anomaly) =>
    ruleKeys.has(anomaly.column),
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
            "你是数据质量分析专家。只返回 JSON，不要 Markdown。字段规则的优先级高于 IQR 等统计异常。必须对每个输入异常返回一条相同 ID 的裁决。若原值符合规则，decision 必须返回 pass；只有违反规则时才返回 anomaly。不得新增不存在的行、列或异常 ID。",
        },
        {
          role: "user",
          content: JSON.stringify({
            task: "依据规则裁决统计异常。符合规则的值审核通过并移除，违反规则的值保留为异常并给出修改建议",
            rules,
            columns: result.profiles.filter((profile) =>
              ruleKeys.has(profile.name),
            ),
            anomalies: ruleAnomalies.slice(0, 200),
            sampleRows: data.rows.slice(0, 20),
            responseSchema: {
              summary: "string",
              anomalies: [
                {
                  id: "string",
                  decision: "pass|anomaly",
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
  if (!content) return result;

  const review = extractJson(content);
  const changes = new Map(
    review.anomalies?.map((anomaly) => [anomaly.id, anomaly]) ?? [],
  );

  return {
    ...result,
    aiUsed: true,
    summary: review.summary ?? result.summary,
    anomalies: result.anomalies.flatMap((anomaly) => {
      if (!ruleKeys.has(anomaly.column)) return [anomaly];
      const change = changes.get(anomaly.id);
      if (change?.decision === "pass") return [];
      return [
        {
          ...anomaly,
          reason: change?.reason ?? anomaly.reason,
          suggestedValue: change?.suggestedValue ?? anomaly.suggestedValue,
          severity: change?.severity ?? anomaly.severity,
        },
      ];
    }),
  };
}

export function previewRows(rows: CsvRow[], limit = 8) {
  return rows.slice(0, limit);
}
