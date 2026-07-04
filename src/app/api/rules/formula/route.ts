import { NextResponse } from "next/server";
import { z } from "zod";

import { env } from "~/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestSchema = z.object({
  fieldName: z.string().trim().max(500).optional(),
  expressionKind: z.enum([
    "errorExpression",
    "exceptionExpression",
    "normalExpression",
  ]),
  rangeText: z.string().trim().min(1, "请先填写范围说明").max(4000),
});

function extractFormula(content: string) {
  const fenced = /```(?:js|javascript|text)?\s*([\s\S]*?)```/i.exec(
    content,
  )?.[1];
  const text = (fenced ?? content).trim();
  return text
    .replace(/^["'`]+|["'`]+$/g, "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .at(-1)
    ?.replace(/;$/, "")
    .trim();
}

export async function POST(request: Request) {
  if (!env.DEEPSEEK_API_KEY) {
    return NextResponse.json(
      { error: "DeepSeek API key 未配置，无法生成智能公式" },
      { status: 503 },
    );
  }

  try {
    const input = requestSchema.parse(await request.json());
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
              "你是 CSV 字段治理规则公式生成器。你的任务是把中文字段范围说明转换成一个布尔表达式。只返回公式本身，不要 Markdown，不要解释，不要 JSON。公式语法必须兼容一个简化表达式解析器：当前字段值只能用变量 x 表示；同行其他字段可直接使用字段名，例如 AGE、GENDER、LUNG_CANCER_RESULT；只允许使用 &&、||、!、括号、比较符 > >= < <= == != === !==，以及数字、字符串、true、false、null。字符串必须使用单引号。不要使用 includes、match、正则、数组、函数调用、三元表达式、加减乘除或中文标点。对枚举排除类规则，生成形如 x != 'A' && x != 'B' 的表达式。除非规则只明确要求空值本身命中，否则枚举异常公式必须追加 x != ''，避免把空值误判成非法编码。例如：'除标准化后的 Yes/No、YES/NO、1/0、阳性/阴性外的任意编码；同一记录中多个结果字段相互冲突；应有结果的诊断表中结果为空。' 应返回 x != 'Yes' && x != 'No' && x != 'YES' && x != 'NO' && x != 1 && x != 0 && x != '阳性' && x != '阴性' && x != ''。如果描述是正常值范围，则返回命中正常值的条件；如果描述是错误值或异常值范围，则返回命中错误/异常的条件。",
          },
          {
            role: "user",
            content: JSON.stringify({
              task: "把 rangeText 转换为布尔表达式，只返回公式。",
              fieldName: input.fieldName ?? "",
              expressionKind: input.expressionKind,
              rangeText: input.rangeText,
            }),
          },
        ],
        temperature: 0,
        stream: false,
      }),
      signal: AbortSignal.timeout(45_000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `智能公式生成失败：${response.status}` },
        { status: 502 },
      );
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const formula = extractFormula(payload.choices?.[0]?.message?.content ?? "");
    if (!formula) {
      return NextResponse.json(
        { error: "智能公式生成结果为空" },
        { status: 502 },
      );
    }

    return NextResponse.json({ formula });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? (error.issues[0]?.message ?? "参数不正确")
        : error instanceof Error
          ? error.message
          : "智能公式生成失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
