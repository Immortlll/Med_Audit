import { NextResponse } from "next/server";
import { z } from "zod";

import { parseCsv, stringifyCsv } from "~/lib/csv";
import { addTaskLog } from "~/server/analysis-task";

export const runtime = "nodejs";

const PREVIEW_ROW_LIMIT = 500;

const requestSchema = z.object({
  taskId: z.string().uuid(),
  csv: z.string().min(1),
  replacements: z.array(
    z.object({
      rowIndex: z.number().int().nonnegative(),
      column: z.string().min(1),
      value: z.string(),
      reason: z.string().min(1),
      ruleKey: z.string().optional(),
      rule: z.string().optional(),
      ruleExplain: z.string().optional(),
    }),
  ),
});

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
    }> = [];

    for (const replacement of input.replacements) {
      const row = parsed.rows[replacement.rowIndex];
      if (!row || !parsed.headers.includes(replacement.column)) continue;
      const originalValue = row[replacement.column] ?? "";
      row[replacement.column] = replacement.value;
      changes.push({
        rowIndex: replacement.rowIndex,
        column: replacement.column,
        originalValue,
        currentValue: replacement.value,
        reason: replacement.reason,
        ...(replacement.ruleKey ? { ruleKey: replacement.ruleKey } : {}),
        ...(replacement.rule ? { rule: replacement.rule } : {}),
        ...(replacement.ruleExplain
          ? { ruleExplain: replacement.ruleExplain }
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
        preview: parsed.rows.slice(0, PREVIEW_ROW_LIMIT),
      },
    });

    return NextResponse.json({
      csv,
      headers: parsed.headers,
      rows: parsed.rows.slice(0, PREVIEW_ROW_LIMIT),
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
