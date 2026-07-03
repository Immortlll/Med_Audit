import { NextResponse } from "next/server";
import { z } from "zod";

import { db } from "~/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : null));

const expressionText = z
  .string()
  .trim()
  .optional()
  .transform((value) => value ?? "");

const createRuleSchema = z.object({
  enName: z.string().trim().min(1, "英文字段名不能为空").max(500),
  zhName: z.string().trim().min(1, "中文意思不能为空").max(500),
  significance: optionalText,
  errorRange: optionalText,
  exceptionRange: optionalText,
  normalRange: optionalText,
  suggestion: optionalText,
  errorExpression: expressionText,
  exceptionExpression: expressionText,
  normalExpression: expressionText,
  suggestionValue: expressionText,
});

function serializeRule(
  rule: Awaited<ReturnType<typeof db.fieldGovernanceRule.create>>,
) {
  return {
    ...rule,
    createdAt: rule.createdAt.toISOString(),
    updatedAt: rule.updatedAt.toISOString(),
  };
}

export async function GET() {
  const rules = await db.fieldGovernanceRule.findMany({
    orderBy: [{ id: "asc" }],
  });

  return NextResponse.json(rules.map(serializeRule));
}

export async function POST(request: Request) {
  let input: z.infer<typeof createRuleSchema> | undefined;
  try {
    input = createRuleSchema.parse(await request.json());
    const rule = await db.fieldGovernanceRule.create({ data: input });

    return NextResponse.json(serializeRule(rule), { status: 201 });
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: `英文字段名“${input?.enName ?? ""}”已存在` },
        { status: 409 },
      );
    }

    const message =
      error instanceof z.ZodError
        ? (error.issues[0]?.message ?? "规则参数不正确")
        : error instanceof Error
          ? error.message
          : "创建规则失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
