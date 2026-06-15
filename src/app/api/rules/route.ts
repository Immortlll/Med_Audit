import { NextResponse } from "next/server";
import { z } from "zod";

import { db } from "~/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const createRuleSchema = z.object({
  key: z.string().trim().min(1, "key 不能为空").max(255),
  rule: z.string().trim().min(1, "rule 不能为空"),
  explain: z.string().trim().min(1, "explain 不能为空"),
});

export async function GET() {
  const rules = await db.ruleLibrary.findMany({
    orderBy: [{ createdAt: "desc" }],
  });

  return NextResponse.json(
    rules.map((rule) => ({
      ...rule,
      createdAt: rule.createdAt.toISOString(),
    })),
  );
}

export async function POST(request: Request) {
  let input: z.infer<typeof createRuleSchema> | undefined;
  try {
    input = createRuleSchema.parse(await request.json());
    const rule = await db.ruleLibrary.create({ data: input });

    return NextResponse.json(
      { ...rule, createdAt: rule.createdAt.toISOString() },
      { status: 201 },
    );
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: `key“${input?.key ?? ""}”已存在` },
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
