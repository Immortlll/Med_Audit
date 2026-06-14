import { NextResponse } from "next/server";

import {
  reviewWithDeepSeek,
  runStatisticalAnalysis,
} from "~/lib/analysis";
import { parseCsv } from "~/lib/csv";
import {
  addTaskLog,
  createAnalysisTask,
  finishAnalysisTask,
} from "~/server/analysis-task";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export async function POST(request: Request) {
  let taskId: string | undefined;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "请选择 CSV 文件" }, { status: 400 });
    }
    if (!file.name.toLowerCase().endsWith(".csv")) {
      return NextResponse.json(
        { error: "仅支持 .csv 文件" },
        { status: 400 },
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "CSV 文件不能超过 5 MB" },
        { status: 413 },
      );
    }

    taskId = await createAnalysisTask(
      JSON.stringify({ fileName: file.name, fileSize: file.size }),
    );

    const content = await file.text();
    const parsed = parseCsv(content);
    if (parsed.rows.length === 0) {
      throw new Error("CSV 文件没有可分析的数据行");
    }

    await addTaskLog(taskId, {
      step: 1,
      logType: "step_done",
      message: `CSV 解析完成：${parsed.headers.length} 列，${parsed.rows.length} 行`,
      payload: { headers: parsed.headers, rowCount: parsed.rows.length },
    });

    let analysis = runStatisticalAnalysis(parsed);
    await addTaskLog(taskId, {
      step: 2,
      logType: "step_done",
      message: `统计检测完成，发现 ${analysis.anomalies.length} 个异常值`,
      payload: {
        profiles: analysis.profiles,
        anomalyCount: analysis.anomalies.length,
      },
    });

    try {
      await addTaskLog(taskId, {
        step: 3,
        logType: "step_start",
        message: "正在请求 DeepSeek 复核分析结果",
      });
      analysis = await reviewWithDeepSeek(parsed, analysis);
      await addTaskLog(taskId, {
        step: 3,
        logType: "step_done",
        message: analysis.aiUsed
          ? "DeepSeek 复核完成"
          : "未配置 DeepSeek，已使用统计分析结果",
      });
    } catch (error) {
      await addTaskLog(taskId, {
        step: 3,
        logType: "log",
        message: `DeepSeek 暂不可用，保留统计分析结果：${error instanceof Error ? error.message : "未知错误"}`,
      });
    }

    await addTaskLog(taskId, {
      step: 4,
      logType: "result",
      message: "分析结果已生成",
      payload: analysis,
    });
    await finishAnalysisTask(taskId, "completed");

    return NextResponse.json({
      taskId,
      fileName: file.name,
      csv: content,
      headers: parsed.headers,
      rows: parsed.rows.slice(0, 8),
      rowCount: parsed.rows.length,
      ...analysis,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "分析失败";

    if (taskId) {
      await addTaskLog(taskId, {
        step: 6,
        logType: "error",
        message,
      }).catch(() => undefined);
      await finishAnalysisTask(taskId, "failed").catch(() => undefined);
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
