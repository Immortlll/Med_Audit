import { after, NextResponse } from "next/server";

import { env } from "~/env";
import {
  analyzeColumn,
  reviewAnomaliesWithAgent,
  reviewColumnWithCompiledRule,
  reviewColumnWithDeepSeek,
  reviewColumnWithDeepSeekPattern,
  reviewColumnWithExpressionRule,
  type AnalysisRule,
  type AnalysisResult,
} from "~/lib/analysis";
import { parseCsv } from "~/lib/csv";
import {
  canonicalizeHeader,
  prioritizeAnomaliesWithLungCancerRules,
  runLungCancerQualityControl,
} from "~/lib/lung-cancer-rules";
import { runMedicalNormalization } from "~/lib/medical-normalization/pipeline";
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

function isIssue(anomaly: AnalysisResult["anomalies"][number]) {
  if (anomaly.severity === "info") return false;
  if (
    anomaly.suggestedAction === "standardize" ||
    anomaly.suggestedAction === "pass" ||
    anomaly.suggestedAction === "exclude_from_lung_cancer_judgement"
  ) {
    return false;
  }
  return true;
}

function isDefaultSelectable(anomaly: AnalysisResult["anomalies"][number]) {
  if (anomaly.requiresReview || anomaly.severity === "info") return false;
  if (anomaly.agentShouldAutoModify === false) return false;
  if (anomaly.suggestedAction) {
    return (
      anomaly.suggestedAction === "standardize" &&
      Boolean(anomaly.suggestedValue)
    );
  }
  return Boolean(anomaly.suggestedValue);
}

function summarizeIssues(anomalies: AnalysisResult["anomalies"]) {
  return {
    totalIssues: anomalies.filter(isIssue).length,
    lungCancerRuleIssues: anomalies.filter(
      (anomaly) => anomaly.ruleType === "lung_cancer_rule" && isIssue(anomaly),
    ).length,
    infoCount: anomalies.filter(
      (anomaly) =>
        anomaly.severity === "info" ||
        anomaly.suggestedAction === "standardize",
    ).length,
    selectedCount: anomalies.filter(isDefaultSelectable).length,
  };
}

function composeGovernanceRule(
  rule: {
    enName: string;
    zhName: string;
    significance: string | null;
    errorRange: string | null;
    exceptionRange: string | null;
    normalRange: string | null;
    suggestion: string | null;
    errorExpression?: string | null;
    exceptionExpression?: string | null;
    normalExpression?: string | null;
    suggestionValue?: string | null;
  } | null,
): AnalysisRule | null {
  if (!rule) return null;
  return {
    key: rule.enName,
    rule: [
      rule.errorRange ? `错误值范围：${rule.errorRange}` : "",
      rule.exceptionRange ? `异常值范围：${rule.exceptionRange}` : "",
      rule.normalRange ? `正常值范围：${rule.normalRange}` : "",
      rule.suggestion ? `系统审查建议：${rule.suggestion}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    explain: [
      `中文字段：${rule.zhName}`,
      rule.significance ? `重要性：${rule.significance}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    zhName: rule.zhName,
    significance: rule.significance ?? "",
    errorRange: rule.errorRange ?? "",
    exceptionRange: rule.exceptionRange ?? "",
    normalRange: rule.normalRange ?? "",
    suggestion: rule.suggestion ?? "",
    errorExpression: rule.errorExpression ?? "",
    exceptionExpression: rule.exceptionExpression ?? "",
    normalExpression: rule.normalExpression ?? "",
    suggestionValue: rule.suggestionValue ?? "",
  };
}

function hasExpressionRule(rule: AnalysisRule) {
  return Boolean(
    rule.errorExpression?.trim() ||
    rule.exceptionExpression?.trim() ||
    rule.normalExpression?.trim(),
  );
}

function filterFindingsToSourceHeaders<T extends { column: string }>(
  headers: string[],
  findings: T[],
) {
  const sourceCanonicalFields = new Set(
    headers.map((header) => canonicalizeHeader(header)).filter(Boolean),
  );
  return findings.filter((finding) => {
    const canonical = canonicalizeHeader(finding.column);
    return Boolean(canonical && sourceCanonicalFields.has(canonical));
  });
}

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
    let compiledRuleColumnCount = 0;
    let expressionRuleColumnCount = 0;
    let aiReviewedColumnCount = 0;
    let aiPatternColumnCount = 0;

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

      const matchedRule = env.DATABASE_ENABLED
        ? composeGovernanceRule(
            await db.fieldGovernanceRule.findUnique({
              where: { enName: column },
              select: {
                enName: true,
                zhName: true,
                significance: true,
                errorRange: true,
                exceptionRange: true,
                normalRange: true,
                suggestion: true,
                errorExpression: true,
                exceptionExpression: true,
                normalExpression: true,
                suggestionValue: true,
              },
            }),
          )
        : null;
      if (matchedRule) matchedRules.push(matchedRule);

      const columnResult = analyzeColumn(parsed, column);
      if (matchedRule) {
        columnResult.anomalies = columnResult.anomalies.map((anomaly) => ({
          ...anomaly,
          ruleKey: matchedRule.key,
          rule: matchedRule.rule,
          ruleExplain: matchedRule.explain,
        }));

        if (hasExpressionRule(matchedRule)) {
          const expressionReview = reviewColumnWithExpressionRule(
            parsed,
            matchedRule,
          );
          columnResult.anomalies = expressionReview.anomalies;
          expressionRuleColumnCount += 1;
          await addTaskLog(taskId, {
            step,
            logType: "log",
            message:
              expressionReview.errorCount > 0
                ? `${column} 已按表达式逐行分类，${expressionReview.errorCount} 次表达式执行失败已归类为其他`
                : `${column} 已按表达式逐行分类`,
          });
        } else {
          const compiledReview = reviewColumnWithCompiledRule(
            parsed,
            columnResult.anomalies,
            matchedRule,
          );

          if (compiledReview) {
            columnResult.anomalies = compiledReview.anomalies;
            compiledRuleColumnCount += 1;
            await addTaskLog(taskId, {
              step,
              logType: "log",
              message: `${column} 规则已转化为本地条件：${compiledReview.compiledRule}`,
            });
          } else {
            try {
              const reviewed = await reviewColumnWithDeepSeek(
                parsed,
                columnResult.profile,
                columnResult.anomalies,
                matchedRule,
              );
              columnResult.anomalies = reviewed.anomalies;
              if (reviewed.aiUsed) {
                analysis.aiUsed = true;
                aiReviewedColumnCount += 1;
              }
            } catch (error) {
              const message =
                error instanceof Error ? error.message : "DeepSeek 请求失败";
              await addTaskLog(taskId, {
                step,
                logType: "log",
                message: `${column} 规则模型检查失败，保留统计分析结果：${message}`,
              });
            }
          }
        }
      } else {
        try {
          const reviewed = await reviewColumnWithDeepSeekPattern(
            parsed,
            columnResult.profile,
            column,
          );
          if (reviewed.aiUsed) {
            columnResult.anomalies = reviewed.anomalies;
            analysis.aiUsed = true;
            aiPatternColumnCount += 1;
          }
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "DeepSeek 请求失败";
          await addTaskLog(taskId, {
            step,
            logType: "log",
            message: `${column} 无匹配规则，整列 AI 分析失败，保留统计分析结果：${message}`,
          });
        }
      }
      analysis.profiles.push(columnResult.profile);
      analysis.anomalies.push(...columnResult.anomalies);

      await addTaskLog(taskId, {
        step,
        logType: "step_done",
        message: `${column} 分析完成：${columnResult.profile.type === "number" ? "数值型" : "文本型"}，${columnResult.profile.missing} 个缺失值，${columnResult.anomalies.length} 个异常值，${matchedRule ? "已按字段规则检查" : "无匹配规则"}`,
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

    const aiStep = parsed.headers.length + 2;
    const lungCancerFindings = filterFindingsToSourceHeaders(
      parsed.headers,
      runLungCancerQualityControl(parsed),
    );
    analysis.anomalies = prioritizeAnomaliesWithLungCancerRules(
      parsed,
      analysis.anomalies,
      lungCancerFindings,
    );
    analysis.anomalies.push(...lungCancerFindings);
    const medicalNormalization = runMedicalNormalization(parsed, "lung_cancer");
    analysis.anomalies.push(
      ...medicalNormalization.findings.map((finding) => {
        let suggestedAction: AnalysisResult["anomalies"][number]["suggestedAction"];
        if (
          finding.suggestedAction === "standardize_header" ||
          finding.suggestedAction === "extract"
        ) {
          suggestedAction = "standardize";
        } else if (finding.suggestedAction === "encode_value") {
          suggestedAction = "candidate_code";
        } else {
          suggestedAction = finding.suggestedAction;
        }
        return {
          id: finding.id,
          rowIndex: finding.rowIndex,
          column: finding.column,
          value: finding.value,
          suggestedValue: finding.suggestedValue,
          reason: finding.reason,
          severity: finding.severity,
          ruleKey: finding.ruleKey,
          rule: finding.rule,
          ruleExplain: finding.ruleExplain,
          ruleType: "lung_cancer_rule" as const,
          suggestedAction,
          evidence: finding.evidence,
          requiresReview: finding.requiresReview,
          originalValue: finding.value,
          normalizedValue: finding.normalizedValue,
          ruleSource: finding.ruleSource,
          sourceDocument: finding.sourceDocument,
          sourceSection: finding.sourceSection,
          codeVersion: finding.codeVersion,
          mappingRuleId: finding.mappingRuleId,
          mappingRuleVersion: finding.mappingRuleVersion,
          valueSet: finding.valueSet,
          evidenceReferenceIds: finding.evidenceReferenceIds,
          ruleCategory: finding.ruleCategory,
          severityBasis: finding.severityBasis,
          agentAction: "explain" as const,
          agentReason:
            "Generated by the lung-cancer normalization module for field unification and candidate coding audit.",
          agentConfidence: "medium" as const,
          agentShouldAutoModify: finding.suggestedAction !== "review",
        };
      }),
    );
    let agentMessage = "Agent review disabled or not configured";
    try {
      const agentReviewed = await reviewAnomaliesWithAgent(
        parsed,
        analysis.anomalies,
      );
      analysis.anomalies = agentReviewed.anomalies;
      analysis.aiUsed = analysis.aiUsed || agentReviewed.aiUsed;
      agentMessage = agentReviewed.message;
    } catch (error) {
      agentMessage =
        error instanceof Error ? error.message : "Agent review failed";
    }

    analysis.issueMetrics = summarizeIssues(analysis.anomalies);
    analysis.summary = `已分析 ${parsed.headers.length} 列、${parsed.rows.length} 行，发现 ${analysis.issueMetrics.totalIssues} 个需关注问题，其中肺癌规则 block/review ${analysis.issueMetrics.lungCancerRuleIssues} 项；另有 ${analysis.issueMetrics.infoCount} 项标准化提示未计入异常总数。`;
    await addTaskLog(taskId, {
      step: aiStep,
      logType: "log",
      message: `肺癌规则质控完成：${analysis.issueMetrics.lungCancerRuleIssues} 项需关注，${analysis.issueMetrics.infoCount} 项标准化提示；该模块仅做数据质控，不做肺癌诊断。`,
      payload: {
        lungCancerFindingCount: analysis.issueMetrics.lungCancerRuleIssues,
        infoCount: analysis.issueMetrics.infoCount,
        extractedFieldCount: medicalNormalization.extractedFields.length,
        candidateCodeMappingCount:
          medicalNormalization.candidateCodeMappings.length,
        actions: lungCancerFindings.reduce<Record<string, number>>(
          (counts, finding) => {
            counts[finding.suggestedAction] =
              (counts[finding.suggestedAction] ?? 0) + 1;
            return counts;
          },
          {},
        ),
      },
    });
    await addTaskLog(taskId, {
      step: aiStep,
      logType: "log",
      message: `Agent 复核：${agentMessage}。Agent 结果仅用于数据质控辅助，不作为医学诊断。`,
      payload: {
        aiUsed: analysis.aiUsed,
        agentMessage,
      },
    });
    await addTaskLog(taskId, {
      step: aiStep,
      logType: "step_done",
      message:
        expressionRuleColumnCount > 0 ||
        compiledRuleColumnCount > 0 ||
        aiReviewedColumnCount > 0 ||
        aiPatternColumnCount > 0
          ? `逐列分析完成，${expressionRuleColumnCount} 个字段已表达式分类，${compiledRuleColumnCount} 个字段已本地规则筛选，${aiReviewedColumnCount} 个字段已由 DeepSeek 按规则检查，${aiPatternColumnCount} 个无规则字段已由 DeepSeek 按多数值特点检查`
          : matchedRules.length > 0
            ? "逐列分析完成，命中规则字段未完成 DeepSeek 检查，保留统计分析结果"
            : "逐列分析完成，没有字段命中规则，保留统计分析结果",
      payload: {
        aiUsed: analysis.aiUsed,
        compiledRuleColumnCount,
        expressionRuleColumnCount,
        aiPatternColumnCount,
        profileCount: analysis.profiles.length,
        anomalyCount: analysis.issueMetrics.totalIssues,
        issueMetrics: analysis.issueMetrics,
        matchedRules,
      },
    });

    if (matchedRules.length === 0 && aiPatternColumnCount === 0) {
      await addTaskLog(taskId, {
        step: aiStep,
        logType: "log",
        message:
          "没有字段命中规则，且未完成 DeepSeek 多数值特点检查，保留统计分析结果",
      });
    } else if (
      expressionRuleColumnCount +
        compiledRuleColumnCount +
        aiReviewedColumnCount <
      matchedRules.length
    ) {
      await addTaskLog(taskId, {
        step: aiStep,
        logType: "log",
        message:
          "部分规则无法转化为本地条件，且 DeepSeek 未配置或检查失败，相关字段保留统计分析结果",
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
      candidateCodeMappings: medicalNormalization.candidateCodeMappings,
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
  try {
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
