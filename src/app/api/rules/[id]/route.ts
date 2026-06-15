import { NextResponse } from "next/server";
import { z } from "zod";

import { db } from "~/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const updateRuleSchema = z.object({
  key: z.string().trim().min(1, "key 不能为空").max(255),
  rule: z.string().trim().min(1, "rule 不能为空"),
  explain: z.string().trim().min(1, "explain 不能为空"),
});

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "规则 ID 格式不正确" }, { status: 400 });
  }

  try {
    const input = updateRuleSchema.parse(await request.json());
    const rule = await db.ruleLibrary.update({
      where: { id },
      data: input,
    });

    return NextResponse.json({
      ...rule,
      createdAt: rule.createdAt.toISOString(),
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === "P2002") {
        return NextResponse.json({ error: "该 key 已存在" }, { status: 409 });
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
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "规则 ID 格式不正确" }, { status: 400 });
  }

  try {
    await db.ruleLibrary.delete({ where: { id } });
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
