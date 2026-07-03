import { NextResponse } from "next/server";
import { z } from "zod";

import { db } from "~/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ id: string }>;
};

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

const updateRuleSchema = z.object({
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

function parseRuleId(id: string) {
  const value = Number(id);
  return Number.isInteger(value) && value > 0 ? value : null;
}

function serializeRule(
  rule: Awaited<ReturnType<typeof db.fieldGovernanceRule.update>>,
) {
  return {
    ...rule,
    createdAt: rule.createdAt.toISOString(),
    updatedAt: rule.updatedAt.toISOString(),
  };
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const ruleId = parseRuleId(id);
  if (!ruleId) {
    return NextResponse.json({ error: "规则 ID 格式不正确" }, { status: 400 });
  }

  try {
    const input = updateRuleSchema.parse(await request.json());
    const rule = await db.fieldGovernanceRule.update({
      where: { id: ruleId },
      data: input,
    });

    return NextResponse.json(serializeRule(rule));
  } catch (error) {
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === "P2002") {
        return NextResponse.json(
          { error: "该英文字段名已存在" },
          { status: 409 },
        );
      }
      if (error.code === "P2025") {
        return NextResponse.json({ error: "规则不存在" }, { status: 404 });
      }
    }

    const message =
      error instanceof z.ZodError
        ? (error.issues[0]?.message ?? "规则参数不正确")
        : error instanceof Error
          ? error.message
          : "更新规则失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const ruleId = parseRuleId(id);
  if (!ruleId) {
    return NextResponse.json({ error: "规则 ID 格式不正确" }, { status: 400 });
  }

  try {
    await db.fieldGovernanceRule.delete({ where: { id: ruleId } });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2025"
    ) {
      return NextResponse.json({ error: "规则不存在" }, { status: 404 });
    }
    return NextResponse.json({ error: "删除规则失败" }, { status: 400 });
  }
}
