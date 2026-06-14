import { NextResponse } from "next/server";

import {
  analyzeColumn,
  type AnalysisResult,
  reviewWithDeepSeek,
} from "~/lib/analysis";
import { parseCsv } from "~/lib/csv";
import {
  addTaskLog,
  createAnalysisTask,
  finishAnalysisTask,
  startAnalysisTask,
} from "~/server/analysis-task";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const encoder = new TextEncoder();

function streamEvent(
  controller: ReadableStreamDefaultController<Uint8Array>,
  type: string,
  data: object,
) {
  controller.enqueue(encoder.encode(`${JSON.stringify({ type, data })}\n`));
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "请选择 CSV 文件" }, { status: 400 });
  }
  if (!file.name.toLowerCase().endsWith(".csv")) {
    return NextResponse.json({ error: "仅支持 .csv 文件" }, { status: 400 });
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "CSV 文件不能超过 5 MB" },
      { status: 413 },
    );
  }

  const content = await file.text();
  let taskId: string;

  try {
    taskId = await createAnalysisTask(
      JSON.stringify({
        fileName: file.name,
        fileSize: file.size,
        contentType: file.type || "text/csv",
      }),
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "无法创建数据库分析任务";
    return NextResponse.json(
      { error: `创建分析任务失败：${message}` },
      { status: 500 },
    );
  }

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const run = async () => {
        try {
          await startAnalysisTask(taskId);
          streamEvent(controller, "task_started", {
            taskId,
            fileName: file.name,
            message: "数据库任务已创建，开始解析 CSV",
          });

          const parsed = parseCsv(content);
          if (parsed.rows.length === 0) {
            throw new Error("CSV 文件没有可分析的数据行");
          }

          const parsePayload = {
            headers: parsed.headers,
            columnCount: parsed.headers.length,
            rowCount: parsed.rows.length,
          };
          await addTaskLog(taskId, {
            step: 1,
            logType: "step_done",
            message: `CSV 解析完成：${parsed.headers.length} 列，${parsed.rows.length} 行`,
            payload: parsePayload,
          });
          streamEvent(controller, "parsed", parsePayload);

          const analysis: AnalysisResult = {
            profiles: [],
            anomalies: [],
            summary: "",
            aiUsed: false,
          };

          for (const [index, column] of parsed.headers.entries()) {
            const step = index + 2;
            const startPayload = {
              column,
              columnIndex: index,
              columnNumber: index + 1,
              columnCount: parsed.headers.length,
              progress: Math.round((index / parsed.headers.length) * 100),
            };

            await addTaskLog(taskId, {
              step,
              logType: "step_start",
              message: `开始分析第 ${index + 1}/${parsed.headers.length} 列：${column}`,
              payload: startPayload,
            });
            streamEvent(controller, "column_started", startPayload);

            const columnResult = analyzeColumn(parsed, column);
            analysis.profiles.push(columnResult.profile);
            analysis.anomalies.push(...columnResult.anomalies);

            const donePayload = {
              ...startPayload,
              progress: Math.round(((index + 1) / parsed.headers.length) * 100),
              profile: columnResult.profile,
              anomalies: columnResult.anomalies,
              anomalyCount: columnResult.anomalies.length,
            };
            await addTaskLog(taskId, {
              step,
              logType: "step_done",
              message: `${column} 分析完成：${columnResult.profile.type === "number" ? "数值型" : "文本型"}，${columnResult.profile.missing} 个缺失值，${columnResult.anomalies.length} 个异常值`,
              payload: donePayload,
            });
            streamEvent(controller, "column_completed", donePayload);

            // Keep rapid analyses observable while each completed result remains on screen.
            await new Promise((resolve) => setTimeout(resolve, 120));
          }

          analysis.summary = `已分析 ${parsed.headers.length} 列、${parsed.rows.length} 行，发现 ${analysis.anomalies.length} 个待确认异常值。`;
          const aiStep = parsed.headers.length + 2;
          await addTaskLog(taskId, {
            step: aiStep,
            logType: "step_start",
            message: "逐列统计完成，正在请求 DeepSeek 复核",
            payload: {
              profileCount: analysis.profiles.length,
              anomalyCount: analysis.anomalies.length,
            },
          });
          streamEvent(controller, "ai_started", {
            message: "逐列统计完成，正在进行 DeepSeek 智能复核",
            anomalyCount: analysis.anomalies.length,
          });

          try {
            const reviewed = await reviewWithDeepSeek(parsed, analysis);
            Object.assign(analysis, reviewed);
            await addTaskLog(taskId, {
              step: aiStep,
              logType: "step_done",
              message: analysis.aiUsed
                ? "DeepSeek 复核完成"
                : "未配置 DeepSeek，保留逐列统计分析结果",
              payload: {
                aiUsed: analysis.aiUsed,
                anomalyCount: analysis.anomalies.length,
              },
            });
            streamEvent(controller, "ai_completed", {
              aiUsed: analysis.aiUsed,
              message: analysis.aiUsed
                ? "DeepSeek 复核完成"
                : "未配置 DeepSeek，已采用统计分析结果",
            });
          } catch (error) {
            const message =
              error instanceof Error ? error.message : "DeepSeek 请求失败";
            await addTaskLog(taskId, {
              step: aiStep,
              logType: "log",
              message: `DeepSeek 暂不可用，保留逐列统计结果：${message}`,
            });
            streamEvent(controller, "ai_completed", {
              aiUsed: false,
              message: `DeepSeek 暂不可用，已采用统计分析结果：${message}`,
            });
          }

          const result = {
            taskId,
            fileName: file.name,
            csv: content,
            headers: parsed.headers,
            rows: parsed.rows.slice(0, 8),
            rowCount: parsed.rows.length,
            ...analysis,
          };
          await addTaskLog(taskId, {
            step: aiStep + 1,
            logType: "result",
            message: "全部列分析完成，结果已生成",
            payload: result,
          });
          await finishAnalysisTask(taskId, "completed");
          streamEvent(controller, "completed", result);
        } catch (error) {
          const message = error instanceof Error ? error.message : "分析失败";
          await addTaskLog(taskId, {
            step: 32767,
            logType: "error",
            message,
          }).catch(() => undefined);
          await finishAnalysisTask(taskId, "failed").catch(() => undefined);
          streamEvent(controller, "failed", { taskId, message });
        } finally {
          controller.close();
        }
      };

      void run();
    },
  });

  return new Response(stream, {
    headers: {
      "Cache-Control": "no-cache, no-transform",
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "X-Accel-Buffering": "no",
    },
  });
}
