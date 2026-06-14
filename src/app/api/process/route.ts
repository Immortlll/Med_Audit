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
    }),
  ),
});

export async function POST(request: Request) {
  try {
    const input = requestSchema.parse(await request.json());
    const parsed = parseCsv(input.csv);

    for (const replacement of input.replacements) {
      const row = parsed.rows[replacement.rowIndex];
      if (!row || !parsed.headers.includes(replacement.column)) continue;
      row[replacement.column] = replacement.value;
    }

    const csv = stringifyCsv(parsed);
    await addTaskLog(input.taskId, {
      step: 5,
      logType: "result",
      message: `已处理 ${input.replacements.length} 个异常值`,
      payload: {
        replacementCount: input.replacements.length,
        preview: parsed.rows.slice(0, PREVIEW_ROW_LIMIT),
      },
    });

    return NextResponse.json({
      csv,
      headers: parsed.headers,
      rows: parsed.rows.slice(0, PREVIEW_ROW_LIMIT),
      rowCount: parsed.rows.length,
      replacementCount: input.replacements.length,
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
