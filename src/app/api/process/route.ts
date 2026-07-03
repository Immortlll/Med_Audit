import { NextResponse } from "next/server";
import { z } from "zod";

import { parseCsv, stringifyCsv } from "~/lib/csv";
import { addTaskLog } from "~/server/analysis-task";

export const runtime = "nodejs";

const optionalText = z.string().nullish();
const governanceSourceSchema = z
  .object({
    zhName: z.string(),
    significance: z.string(),
    errorRange: z.string(),
    exceptionRange: z.string(),
    normalRange: z.string(),
    suggestion: z.string(),
  })
  .optional();

const requestSchema = z.object({
  taskId: z.string().uuid(),
  csv: z.string().min(1),
  replacements: z.array(
    z.object({
      rowIndex: z.number().int().nonnegative(),
      column: z.string().min(1),
      value: optionalText,
      suggestedValue: optionalText,
      manualValue: optionalText,
      reason: z.string().min(1),
      ruleKey: optionalText,
      rule: optionalText,
      ruleExplain: optionalText,
      ruleType: optionalText,
      classification: optionalText,
      suggestedAction: optionalText,
      evidence: optionalText,
      severity: optionalText,
      requiresReview: z.boolean().optional(),
      originalValue: optionalText,
      normalizedValue: optionalText,
      ruleSource: optionalText,
      agentReviewReason: optionalText,
      governanceSource: governanceSourceSchema,
    }),
  ),
});

const FIELD_ALIASES: Record<string, string> = {
  LUNG_CANCER: "LUNG_CANCER_RESULT",
  LUNG_CANCER_RESULT: "LUNG_CANCER_RESULT",
  RESULT: "LUNG_CANCER_RESULT",
  CHRONIC_DISEASE: "COPD_OR_CHRONIC_DISEASE",
  COPD_OR_CHRONIC_DISEASE: "COPD_OR_CHRONIC_DISEASE",
  ALCOHOL_CONSUMING: "ALCOHOL_CONSUMPTION",
  ALCOHOL_CONSUMPTION: "ALCOHOL_CONSUMPTION",
  SHORTNESS_OF_BREATH: "SHORTNESS_OF_BREATH",
  SWALLOWING_DIFFICULTY: "SWALLOWING_DIFFICULTY",
  CHEST_PAIN: "CHEST_PAIN",
};

function normalizeHeader(header: string) {
  return header
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();
}

function canonicalHeader(header: string) {
  const normalized = normalizeHeader(header);
  return FIELD_ALIASES[normalized] ?? normalized;
}

function resolveCsvColumn(headers: string[], requestedColumn: string) {
  if (headers.includes(requestedColumn)) return requestedColumn;
  const requestedCanonical = canonicalHeader(requestedColumn);
  return (
    headers.find((header) => canonicalHeader(header) === requestedCanonical) ??
    null
  );
}

export async function POST(request: Request) {
  try {
    const input = requestSchema.parse(await request.json());
    const parsed = parseCsv(input.csv);
    const changes: Array<{
      rowIndex: number;
      column: string;
      originalValue: string;
      currentValue: string;
      reason: string;
      ruleKey?: string;
      rule?: string;
      ruleExplain?: string;
      ruleType?: string;
      classification?: string;
      suggestedAction?: string;
      evidence?: string;
      severity?: string;
      requiresReview?: boolean;
      originalValueForRule?: string;
      normalizedValue?: string;
      ruleSource?: string;
      suggestedValue?: string;
      manualValue?: string;
      finalValue?: string;
      confirmedForReplacement: boolean;
      agentReviewReason?: string;
      governanceSource?: {
        zhName: string;
        significance: string;
        errorRange: string;
        exceptionRange: string;
        normalRange: string;
        suggestion: string;
      };
    }> = [];

    for (const replacement of input.replacements) {
      const row = parsed.rows[replacement.rowIndex];
      const csvColumn = resolveCsvColumn(parsed.headers, replacement.column);
      if (!row || !csvColumn) continue;
      const originalValue = row[csvColumn] ?? "";
      const manualValue = replacement.manualValue ?? "";
      const suggestedValue = replacement.suggestedValue ?? replacement.value ?? "";
      const finalValue = manualValue.trim() ? manualValue : suggestedValue;
      if (!finalValue.trim()) continue;
      row[csvColumn] = finalValue;
      changes.push({
        rowIndex: replacement.rowIndex,
        column: csvColumn,
        originalValue,
        currentValue: finalValue,
        reason: replacement.reason,
        suggestedValue,
        manualValue,
        finalValue,
        confirmedForReplacement: true,
        ...(replacement.ruleKey ? { ruleKey: replacement.ruleKey } : {}),
        ...(replacement.rule ? { rule: replacement.rule } : {}),
        ...(replacement.ruleExplain
          ? { ruleExplain: replacement.ruleExplain }
          : {}),
        ...(replacement.ruleType ? { ruleType: replacement.ruleType } : {}),
        ...(replacement.classification
          ? { classification: replacement.classification }
          : {}),
        ...(replacement.suggestedAction
          ? { suggestedAction: replacement.suggestedAction }
          : {}),
        ...(replacement.evidence ? { evidence: replacement.evidence } : {}),
        ...(replacement.severity ? { severity: replacement.severity } : {}),
        ...(replacement.requiresReview !== undefined
          ? { requiresReview: replacement.requiresReview }
          : {}),
        ...(replacement.originalValue
          ? { originalValueForRule: replacement.originalValue }
          : {}),
        ...(replacement.normalizedValue
          ? { normalizedValue: replacement.normalizedValue }
          : {}),
        ...(replacement.ruleSource ? { ruleSource: replacement.ruleSource } : {}),
        ...(replacement.agentReviewReason
          ? { agentReviewReason: replacement.agentReviewReason }
          : {}),
        ...(replacement.governanceSource
          ? { governanceSource: replacement.governanceSource }
          : {}),
      });
    }

    const csv = stringifyCsv(parsed);
    await addTaskLog(input.taskId, {
      step: 32766,
      logType: "result",
      message: `已处理 ${changes.length} 个异常值，完整修改依据已保存`,
      payload: {
        replacementCount: changes.length,
        changes,
        preview: parsed.rows,
      },
    });

    return NextResponse.json({
      csv,
      headers: parsed.headers,
      rows: parsed.rows,
      rowCount: parsed.rows.length,
      replacementCount: changes.length,
      changes,
    });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? "处理参数格式不正确"
        : error instanceof Error
          ? error.message
          : "处理失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
