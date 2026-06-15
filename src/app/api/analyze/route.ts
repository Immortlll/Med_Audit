import { after, NextResponse } from "next/server";

import {
  analyzeColumn,
  type AnalysisRule,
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
import { db } from "~/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

async function runAnalysisTask(
  taskId: string,
  file: { name: string; content: string },
) {
  try {
    await startAnalysisTask(taskId);
    const parsed = parseCsv(file.content);
    if (parsed.rows.length === 0) {
      throw new Error("CSV 文件没有可分析的数据行");
    }

    await addTaskLog(taskId, {
      step: 1,
      logType: "step_done",
      message: `CSV 解析完成：${parsed.headers.length} 列，${parsed.rows.length} 行`,
      payload: {
        headers: parsed.headers,
        columnCount: parsed.headers.length,
        rowCount: parsed.rows.length,
      },
    });

    const analysis: AnalysisResult = {
      profiles: [],
      anomalies: [],
      summary: "",
      aiUsed: false,
    };
    const matchedRules: AnalysisRule[] = [];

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

      const matchedRule = await db.ruleLibrary.findUnique({
        where: { key: column },
        select: { key: true, rule: true, explain: true },
      });
      if (matchedRule) matchedRules.push(matchedRule);

      const columnResult = analyzeColumn(parsed, column);
      if (matchedRule) {
        columnResult.anomalies = columnResult.anomalies.map((anomaly) => ({
          ...anomaly,
          ruleKey: matchedRule.key,
          rule: matchedRule.rule,
          ruleExplain: matchedRule.explain,
        }));
      }
      analysis.profiles.push(columnResult.profile);
      analysis.anomalies.push(...columnResult.anomalies);

      await addTaskLog(taskId, {
        step,
        logType: "step_done",
        message: `${column} 分析完成：${columnResult.profile.type === "number" ? "数值型" : "文本型"}，${columnResult.profile.missing} 个缺失值，${columnResult.anomalies.length} 个异常值，${matchedRule ? "已命中规则" : "无匹配规则"}`,
        payload: {
          ...startPayload,
          progress: Math.round(((index + 1) / parsed.headers.length) * 100),
          profile: columnResult.profile,
          anomalies: columnResult.anomalies,
          anomalyCount: columnResult.anomalies.length,
          matchedRule,
        },
      });
    }

    analysis.summary = `已分析 ${parsed.headers.length} 列、${parsed.rows.length} 行，发现 ${analysis.anomalies.length} 个待确认异常值。`;
    const aiStep = parsed.headers.length + 2;
    await addTaskLog(taskId, {
      step: aiStep,
      logType: "step_start",
      message:
        matchedRules.length > 0
          ? `逐列统计完成，${matchedRules.length} 个字段命中规则，正在请求 DeepSeek 复核`
          : "逐列统计完成，没有字段命中规则，跳过 DeepSeek 规则复核",
      payload: {
        profileCount: analysis.profiles.length,
        anomalyCount: analysis.anomalies.length,
        matchedRules,
      },
    });

    try {
      const reviewed = await reviewWithDeepSeek(parsed, analysis, matchedRules);
      Object.assign(analysis, reviewed);
      await addTaskLog(taskId, {
        step: aiStep,
        logType: "step_done",
        message: analysis.aiUsed
          ? "DeepSeek 复核完成"
          : matchedRules.length === 0
            ? "没有匹配规则，保留逐列统计分析结果"
            : "未配置 DeepSeek，保留逐列统计分析结果",
        payload: {
          aiUsed: analysis.aiUsed,
          anomalyCount: analysis.anomalies.length,
          matchedRules,
        },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "DeepSeek 请求失败";
      await addTaskLog(taskId, {
        step: aiStep,
        logType: "log",
        message: `DeepSeek 暂不可用，保留逐列统计结果：${message}`,
      });
    }

    const result = {
      taskId,
      fileName: file.name,
      csv: file.content,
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
  } catch (error) {
    const message = error instanceof Error ? error.message : "分析失败";
    await addTaskLog(taskId, {
      step: 32767,
      logType: "error",
      message,
    }).catch(() => undefined);
    await finishAnalysisTask(taskId, "failed").catch(() => undefined);
  }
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

  try {
    const taskId = await createAnalysisTask(
      JSON.stringify({
        fileName: file.name,
        fileSize: file.size,
        contentType: file.type || "text/csv",
      }),
    );

    after(() =>
      runAnalysisTask(taskId, {
        name: file.name,
        content,
      }),
    );

    return NextResponse.json({ taskId }, { status: 202 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "无法创建数据库分析任务";
    return NextResponse.json(
      { error: `创建分析任务失败：${message}` },
      { status: 500 },
    );
  }
}
