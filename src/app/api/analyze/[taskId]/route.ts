import { NextResponse } from "next/server";
import { z } from "zod";

import { getAnalysisTaskLogs } from "~/server/analysis-task";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ taskId: string }>;
};

export async function GET(request: Request, context: RouteContext) {
  try {
    const { taskId } = await context.params;
    const afterValue = new URL(request.url).searchParams.get("after") ?? "0";

    if (!z.string().uuid().safeParse(taskId).success) {
      return NextResponse.json(
        { error: "任务 ID 格式不正确" },
        { status: 400 },
      );
    }

    let afterId: bigint;
    try {
      afterId = BigInt(afterValue);
    } catch {
      return NextResponse.json(
        { error: "日志游标格式不正确" },
        { status: 400 },
      );
    }

    const task = await getAnalysisTaskLogs(taskId, afterId);

    if (!task) {
      return NextResponse.json({ error: "任务不存在" }, { status: 404 });
    }

    const hasMore = task.logs.length > 200;
    const logs = task.logs.slice(0, 200);

    return NextResponse.json({
      taskId: task.id,
      status: task.status,
      logs,
      hasMore,
      nextCursor: logs.at(-1)?.id ?? afterValue,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "读取任务日志失败";
    return NextResponse.json(
      { error: `读取任务日志失败：${message}` },
      { status: 500 },
    );
  }
}
