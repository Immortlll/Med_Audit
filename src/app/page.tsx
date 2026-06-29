"use client";

import {
  type ChangeEvent,
  type DragEvent,
  type PointerEvent as ReactPointerEvent,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

type CsvRow = Record<string, string>;

type ColumnProfile = {
  name: string;
  type: "number" | "text";
  missing: number;
  unique: number;
  median?: number;
  lowerBound?: number;
  upperBound?: number;
  topValue?: string;
  minimum?: number;
  maximum?: number;
  average?: number;
};

type Anomaly = {
  id: string;
  rowIndex: number;
  column: string;
  value: string;
  suggestedValue: string;
  reason: string;
  severity: "high" | "medium" | "low" | "error" | "warning" | "info";
  ruleKey?: string;
  rule?: string;
  ruleExplain?: string;
  ruleType?: "statistical" | "custom_rule" | "ai_review" | "lung_cancer_rule";
  suggestedAction?:
    | "pass"
    | "standardize"
    | "review"
    | "block"
    | "mask"
    | "exclude_from_lung_cancer_judgement";
  evidence?: string;
  requiresReview?: boolean;
  originalValue?: string;
  normalizedValue?: string;
  ruleSource?: string;
  agentAction?: "explain" | "review" | "standardize_confirm" | "block_confirm";
  agentReason?: string;
  agentConfidence?: "low" | "medium" | "high";
  agentShouldAutoModify?: boolean;
};

type AnalysisResponse = {
  taskId: string;
  fileName: string;
  csv: string;
  headers: string[];
  rows: CsvRow[];
  rowCount: number;
  profiles: ColumnProfile[];
  anomalies: Anomaly[];
  summary: string;
  aiUsed: boolean;
  issueMetrics?: {
    totalIssues: number;
    lungCancerRuleIssues: number;
    infoCount: number;
    selectedCount: number;
  };
};

type ProcessResponse = {
  csv: string;
  headers: string[];
  rows: CsvRow[];
  rowCount: number;
  replacementCount: number;
  changes: ProcessChange[];
};

type ProcessChange = {
  rowIndex: number;
  column: string;
  originalValue: string;
  currentValue: string;
  suggestedValue?: string;
  manualValue?: string;
  finalValue?: string;
  confirmedForReplacement?: boolean;
  reason: string;
  ruleKey?: string;
  rule?: string;
  ruleExplain?: string;
  ruleType?: string;
  suggestedAction?: string;
  evidence?: string;
  severity?: string;
  requiresReview?: boolean;
  originalValueForRule?: string;
  normalizedValue?: string;
  ruleSource?: string;
  agentReviewReason?: string;
};

type ColumnProgress = {
  column: string;
  columnNumber: number;
  columnCount: number;
  progress: number;
  profile: ColumnProfile;
  anomalyCount: number;
  matchedRule?: RuleRecord | null;
};

type RuleRecord = {
  id: string;
  key: string;
  rule: string;
  explain: string;
  createdAt: string;
};

type AnalysisLog = {
  id: number;
  message: string;
  status: "running" | "done" | "info";
};

type TaskLogRecord = {
  id: string;
  step: number;
  logType: "log" | "step_start" | "step_done" | "result" | "error";
  message: string | null;
  payload: unknown;
  createdAt: string;
};

type TaskResponse = {
  taskId: string;
  status: "pending" | "running" | "completed" | "failed";
  logs: TaskLogRecord[];
  hasMore: boolean;
  nextCursor: string;
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function severityText(severity: Anomaly["severity"]) {
  return {
    high: "高",
    medium: "中",
    low: "低",
    error: "错误",
    warning: "警告",
    info: "提示",
  }[severity];
}

function severityClass(severity: Anomaly["severity"]) {
  if (severity === "high" || severity === "error") {
    return "bg-[#fde8e7] text-[#9f3030]";
  }
  if (severity === "medium" || severity === "warning") {
    return "bg-[#fff1d8] text-[#8a5a08]";
  }
  return "bg-[#eef2f4] text-[#596a74]";
}

function ruleTypeText(ruleType?: Anomaly["ruleType"]) {
  if (ruleType === "lung_cancer_rule") return "肺癌规则";
  if (ruleType === "custom_rule") return "字段规则";
  if (ruleType === "ai_review") return "AI复核";
  return "统计异常";
}

function actionText(action?: Anomaly["suggestedAction"]) {
  if (action === "standardize") return "自动标准化";
  if (action === "review") return "人工复核";
  if (action === "block") return "拦截";
  if (action === "mask") return "脱敏";
  if (action === "exclude_from_lung_cancer_judgement") return "排除医学判断";
  if (action === "pass") return "通过";
  return "建议修正";
}

function isActionableReplacement(anomaly: Anomaly) {
  if (anomaly.requiresReview || anomaly.severity === "info") {
    return false;
  }
  if (anomaly.agentShouldAutoModify === false) {
    return false;
  }
  if (anomaly.suggestedAction) {
    return anomaly.suggestedAction === "standardize" && Boolean(anomaly.suggestedValue);
  }
  return Boolean(anomaly.suggestedValue);
}

function canUserConfirmReplacement(anomaly: Anomaly) {
  return (
    anomaly.suggestedAction !== "pass" &&
    anomaly.suggestedAction !== "exclude_from_lung_cancer_judgement"
  );
}

function suggestedInputValue(anomaly: Anomaly) {
  return anomaly.suggestedValue ?? anomaly.normalizedValue ?? "";
}

function currentManualValue(
  anomaly: Anomaly,
  replacements: Record<string, string>,
) {
  return replacements[anomaly.id] ?? suggestedInputValue(anomaly);
}

function isIssueAnomaly(anomaly: Anomaly) {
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

function isStandardizationInfo(anomaly: Anomaly) {
  return anomaly.severity === "info" || anomaly.suggestedAction === "standardize";
}

type IssueFilter = "issues" | "block" | "review" | "statistical" | "standardize" | "agent" | "all";

export default function Home() {
  const analysisRunRef = useRef(0);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState<
    "upload" | "analyzing" | "review" | "processing" | "done"
  >("upload");
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [processed, setProcessed] = useState<ProcessResponse | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [replacements, setReplacements] = useState<Record<string, string>>({});
  const [taskId, setTaskId] = useState("");
  const [totalColumns, setTotalColumns] = useState(0);
  const [rowCount, setRowCount] = useState(0);
  const [activeColumn, setActiveColumn] = useState("");
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [completedColumns, setCompletedColumns] = useState<ColumnProgress[]>(
    [],
  );
  const [analysisLogs, setAnalysisLogs] = useState<AnalysisLog[]>([]);
  const [error, setError] = useState("");
  const [issueFilter, setIssueFilter] = useState<IssueFilter>("issues");

  const groupedAnomalies = useMemo(() => {
    const groups = new Map<string, Anomaly[]>();
    const visible = (analysis?.anomalies ?? []).filter((anomaly) => {
      if (issueFilter === "all") return true;
      if (issueFilter === "issues") return isIssueAnomaly(anomaly);
      if (issueFilter === "block") {
        return anomaly.suggestedAction === "block" || anomaly.severity === "error";
      }
      if (issueFilter === "review") {
        return anomaly.suggestedAction === "review" || anomaly.requiresReview;
      }
      if (issueFilter === "statistical") return anomaly.ruleType === "statistical";
      if (issueFilter === "standardize") return isStandardizationInfo(anomaly);
      if (issueFilter === "agent") return Boolean(anomaly.agentReason);
      return true;
    });
    for (const anomaly of visible) {
      groups.set(anomaly.column, [
        ...(groups.get(anomaly.column) ?? []),
        anomaly,
      ]);
    }
    return [...groups.entries()];
  }, [analysis, issueFilter]);

  function chooseFile(nextFile: File | undefined) {
    if (!nextFile) return;
    if (!nextFile.name.toLowerCase().endsWith(".csv")) {
      setError("请选择 .csv 文件");
      return;
    }
    if (nextFile.size > 5 * 1024 * 1024) {
      setError("文件不能超过 5 MB");
      return;
    }
    analysisRunRef.current += 1;
    setFile(nextFile);
    setError("");
    setAnalysis(null);
    setProcessed(null);
    setCompletedColumns([]);
    setPhase("upload");
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files[0]);
  }

  async function analyzeFile() {
    if (!file) return;
    const runId = ++analysisRunRef.current;
    setError("");
    setTaskId("");
    setTotalColumns(0);
    setRowCount(0);
    setActiveColumn("");
    setAnalysisProgress(0);
    setCompletedColumns([]);
    setAnalysisLogs([]);
    setIssueFilter("issues");
    setPhase("analyzing");

    try {
      const formData = new FormData();
      formData.set("file", file);
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        throw new Error(result.error ?? "分析失败");
      }
      const created = (await response.json()) as {
        taskId?: string;
        error?: string;
      };
      if (!created.taskId) throw new Error(created.error ?? "任务创建失败");

      setTaskId(created.taskId);
      let cursor = "0";
      let completedResult: AnalysisResponse | null = null;

      while (analysisRunRef.current === runId) {
        const taskResponse = await fetch(
          `/api/analyze/${created.taskId}?after=${cursor}`,
          { cache: "no-store" },
        );
        const task = (await taskResponse.json()) as TaskResponse & {
          error?: string;
        };
        if (!taskResponse.ok) {
          throw new Error(task.error ?? "读取任务日志失败");
        }
        if (analysisRunRef.current !== runId) return;

        cursor = task.nextCursor;
        for (const log of task.logs) {
          const payload = readRecord(log.payload);
          const message = log.message ?? "任务处理中";
          const status: AnalysisLog["status"] =
            log.logType === "step_start"
              ? "running"
              : log.logType === "step_done" || log.logType === "result"
                ? "done"
                : "info";

          setAnalysisLogs((logs) => [
            ...logs,
            { id: Number(log.id), message, status },
          ]);

          if (
            Array.isArray(payload.headers) &&
            typeof payload.columnCount === "number" &&
            typeof payload.rowCount === "number"
          ) {
            setTotalColumns(payload.columnCount);
            setRowCount(payload.rowCount);
          }

          if (
            log.logType === "step_start" &&
            typeof payload.column === "string"
          ) {
            setActiveColumn(payload.column);
            setAnalysisProgress(Number(payload.progress ?? 0));
          } else if (
            log.logType === "step_done" &&
            typeof payload.column === "string" &&
            payload.profile
          ) {
            const progress = payload as unknown as ColumnProgress;
            setCompletedColumns((columns) => [...columns, progress]);
            setAnalysisProgress(progress.progress);
          } else if (
            log.logType === "step_start" &&
            message.includes("DeepSeek")
          ) {
            setActiveColumn("DeepSeek 智能复核");
          } else if (log.logType === "result" && payload.csv) {
            completedResult = payload as unknown as AnalysisResponse;
          } else if (log.logType === "error") {
            throw new Error(message);
          }
        }

        if (completedResult) break;
        if (task.status === "failed") throw new Error("分析任务执行失败");
        if (task.status === "completed" && !task.hasMore) {
          throw new Error("分析任务已完成，但没有找到结果日志");
        }
        if (!task.hasMore) await sleep(600);
      }

      if (analysisRunRef.current !== runId) return;
      if (!completedResult) throw new Error("分析任务未返回结果");

      setAnalysis(completedResult);
      setSelected(
        new Set(
          completedResult.anomalies
            .filter(isActionableReplacement)
            .map((anomaly) => anomaly.id),
        ),
      );
      setReplacements(
        Object.fromEntries(
          completedResult.anomalies.map((anomaly) => [
            anomaly.id,
            suggestedInputValue(anomaly),
          ]),
        ),
      );
      setAnalysisProgress(100);
      setPhase("review");
    } catch (caught) {
      if (analysisRunRef.current !== runId) return;
      setError(caught instanceof Error ? caught.message : "分析失败");
      setPhase("upload");
    }
  }

  function toggleAnomaly(id: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (!analysis) return;
    const actionable = analysis.anomalies.filter(canUserConfirmReplacement);
    setSelected((current) =>
      current.size === actionable.length
        ? new Set()
        : new Set(actionable.map((anomaly) => anomaly.id)),
    );
  }

  async function processCsv() {
    if (!analysis) return;
    setError("");
    setPhase("processing");

    try {
      const replacementsToApply = analysis.anomalies
        .filter(
          (anomaly) => selected.has(anomaly.id) && canUserConfirmReplacement(anomaly),
        )
        .map((anomaly) => ({
          rowIndex: anomaly.rowIndex,
          column: anomaly.column,
          value: currentManualValue(anomaly, replacements),
          suggestedValue: suggestedInputValue(anomaly),
          manualValue:
            currentManualValue(anomaly, replacements) === suggestedInputValue(anomaly)
              ? ""
              : currentManualValue(anomaly, replacements),
          reason: anomaly.reason,
          ...(anomaly.ruleKey ? { ruleKey: anomaly.ruleKey } : {}),
          ...(anomaly.rule ? { rule: anomaly.rule } : {}),
          ...(anomaly.ruleExplain ? { ruleExplain: anomaly.ruleExplain } : {}),
          ...(anomaly.ruleType ? { ruleType: anomaly.ruleType } : {}),
          ...(anomaly.suggestedAction
            ? { suggestedAction: anomaly.suggestedAction }
            : {}),
          ...(anomaly.evidence ? { evidence: anomaly.evidence } : {}),
          ...(anomaly.severity ? { severity: anomaly.severity } : {}),
          ...(anomaly.requiresReview !== undefined
            ? { requiresReview: anomaly.requiresReview }
            : {}),
          ...(anomaly.originalValue
            ? { originalValue: anomaly.originalValue }
            : {}),
          ...(anomaly.normalizedValue
            ? { normalizedValue: anomaly.normalizedValue }
            : {}),
          ...(anomaly.ruleSource ? { ruleSource: anomaly.ruleSource } : {}),
          ...(anomaly.agentReason ? { agentReviewReason: anomaly.agentReason } : {}),
        }));
      const response = await fetch("/api/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskId: analysis.taskId,
          csv: analysis.csv,
          replacements: replacementsToApply,
        }),
      });
      const result = (await response.json()) as ProcessResponse & {
        error?: string;
      };
      if (!response.ok) throw new Error(result.error ?? "处理失败");

      setProcessed(result);
      setAnalysisLogs((logs) => [
        ...logs,
        {
          id: Date.now(),
          message: `已处理 ${result.replacementCount} 个异常值，完整修改依据已保存`,
          status: "done",
        },
      ]);
      setPhase("done");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "处理失败");
      setPhase("review");
    }
  }

  function downloadCsv() {
    if (!processed || !analysis) return;
    const blob = new Blob(["\uFEFF", processed.csv], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = analysis.fileName.replace(/\.csv$/i, "_cleaned.csv");
    link.click();
    URL.revokeObjectURL(url);
  }

  function downloadQualityCsv() {
    if (!analysis) return;
    const headers = [
      "rowIndex",
      "column",
      "ruleType",
      "suggestedAction",
      "severity",
      "requiresReview",
      "originalValue",
      "normalizedValue",
      "suggestedValue",
      "manualValue",
      "finalValue",
      "reason",
      "evidence",
      "agentReviewReason",
      "ruleSource",
      "confirmedForReplacement",
    ];
    const lines = [
      headers.join(","),
      ...analysis.anomalies.map((anomaly) =>
        [
          String(anomaly.rowIndex + 2),
          anomaly.column,
          ruleTypeText(anomaly.ruleType),
          actionText(anomaly.suggestedAction),
          severityText(anomaly.severity),
          anomaly.requiresReview ? "yes" : "no",
          anomaly.originalValue ?? anomaly.value,
          anomaly.normalizedValue ?? "",
          suggestedInputValue(anomaly),
          currentManualValue(anomaly, replacements) === suggestedInputValue(anomaly)
            ? ""
            : currentManualValue(anomaly, replacements),
          selected.has(anomaly.id) && canUserConfirmReplacement(anomaly)
            ? currentManualValue(anomaly, replacements)
            : "",
          anomaly.reason,
          anomaly.evidence ?? "",
          anomaly.agentReason ?? "",
          anomaly.ruleSource ?? "",
          selected.has(anomaly.id) && canUserConfirmReplacement(anomaly)
            ? "yes"
            : "no",
        ]
          .map(escapeCsvCell)
          .join(","),
      ),
    ];
    const blob = new Blob(["\uFEFF", `${lines.join("\r\n")}\r\n`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = analysis.fileName.replace(/\.csv$/i, "_quality_control.csv");
    link.click();
    URL.revokeObjectURL(url);
  }

  function reset() {
    analysisRunRef.current += 1;
    setFile(null);
    setAnalysis(null);
    setProcessed(null);
    setSelected(new Set());
    setReplacements({});
    setTaskId("");
    setTotalColumns(0);
    setRowCount(0);
    setActiveColumn("");
    setAnalysisProgress(0);
    setCompletedColumns([]);
    setAnalysisLogs([]);
    setError("");
    setPhase("upload");
  }

  return (
    <main className="min-h-screen bg-[#f4f7f9] text-[#17232b]">
      <RuleManager />
      <header className="border-b border-[#dce4e8] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div>
            <p className="text-lg font-semibold">医保数据清洗台</p>
            <p className="text-sm text-[#65757f]">异常检测与智能修复</p>
          </div>
          {phase !== "upload" && (
            <button
              type="button"
              onClick={reset}
              className="text-sm font-medium text-[#146c66] hover:text-[#0c4f4a]"
            >
              重新上传
            </button>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <section className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[#14766f]">
            医保数据质量工具
          </p>
          <h1 className="text-3xl font-semibold sm:text-4xl">
            找出异常值，确认后再清洗
          </h1>
          <p className="mt-3 max-w-2xl text-[#65757f]">
            上传 CSV
            后逐列分析。系统提供建议值，你可以选择需要处理的项目并修改建议。
          </p>
        </section>

        {error && (
          <div
            role="alert"
            className="mb-6 border-l-4 border-[#c04444] bg-[#fff3f2] px-4 py-3 text-sm text-[#8d2929]"
          >
            {error}
          </div>
        )}

        {phase === "upload" && (
          <section className="border border-[#d9e2e6] bg-white p-5 sm:p-8">
            <label
              onDragEnter={() => setDragging(true)}
              onDragLeave={() => setDragging(false)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleDrop}
              className={`flex min-h-64 cursor-pointer flex-col items-center justify-center border-2 border-dashed px-5 text-center transition ${
                dragging
                  ? "border-[#14766f] bg-[#eff9f7]"
                  : "border-[#bdcbd1] bg-[#fafcfc] hover:border-[#14766f]"
              }`}
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-[#dff2ef] text-2xl text-[#14766f]">
                ↑
              </span>
              <span className="text-lg font-semibold">拖放 CSV 文件到这里</span>
              <span className="mt-2 text-sm text-[#65757f]">
                或点击选择文件，最大 5 MB
              </span>
              <input
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  chooseFile(event.target.files?.[0])
                }
              />
            </label>

            {file && (
              <div className="mt-5 flex flex-col gap-4 border border-[#dce4e8] bg-[#f8fafb] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate font-medium">{file.name}</p>
                  <p className="mt-1 text-sm text-[#65757f]">
                    {formatBytes(file.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={analyzeFile}
                  className="h-11 bg-[#14766f] px-6 font-semibold text-white transition hover:bg-[#0f5e59]"
                >
                  开始分析
                </button>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#e5ebee] pt-5 text-sm">
              <span className="text-[#65757f]">没有测试文件？</span>
              <a
                href="/lung_cancer_examples.csv"
                download
                className="font-medium text-[#14766f] hover:underline"
              >
                下载示例 CSV
              </a>
            </div>
          </section>
        )}

        {phase === "analyzing" && (
          <section className="border border-[#d9e2e6] bg-white">
            <div className="border-b border-[#e2e8eb] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <h2 className="text-2xl font-semibold">正在逐列分析数据</h2>
                  <p className="mt-2 text-sm text-[#65757f]">{file?.name}</p>
                  {taskId && (
                    <p className="mt-1 font-mono text-xs text-[#87949b]">
                      任务 ID：{taskId}
                    </p>
                  )}
                </div>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e4f3f0] text-sm font-semibold text-[#14766f]">
                  {analysisProgress}%
                </div>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e7edef]">
                <div
                  className="h-full rounded-full bg-[#14766f] transition-[width] duration-300"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <span className="text-[#65757f]">
                  数据行：<strong className="text-[#17232b]">{rowCount}</strong>
                </span>
                <span className="text-[#65757f]">
                  已完成：
                  <strong className="text-[#17232b]">
                    {completedColumns.length}/{totalColumns}
                  </strong>
                </span>
                <span className="text-[#65757f]">
                  当前：
                  <strong className="text-[#14766f]">
                    {activeColumn || "初始化任务"}
                  </strong>
                </span>
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_320px]">
              <div className="min-h-80 p-5 sm:p-6">
                <h3 className="mb-4 font-semibold">字段分析结果</h3>
                {completedColumns.length === 0 ? (
                  <div className="flex h-48 items-center justify-center border border-dashed border-[#cbd6db] text-sm text-[#7b8a92]">
                    正在读取字段信息...
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {completedColumns.map((column) => (
                      <ColumnAnalysisCard key={column.column} column={column} />
                    ))}
                  </div>
                )}
              </div>

              <aside className="border-t border-[#e2e8eb] bg-[#f8fafb] p-5 sm:p-6 lg:border-t-0 lg:border-l">
                <h3 className="mb-4 font-semibold">分析日志</h3>
                <div className="max-h-[520px] space-y-4 overflow-y-auto">
                  {analysisLogs.map((log) => (
                    <div key={log.id} className="flex gap-3 text-sm">
                      <span
                        className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                          log.status === "running"
                            ? "animate-pulse bg-[#d58b18]"
                            : log.status === "done"
                              ? "bg-[#14766f]"
                              : "bg-[#8a989f]"
                        }`}
                      />
                      <p className="leading-5 text-[#596a74]">{log.message}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </section>
        )}

        {analysis && (phase === "review" || phase === "processing") && (
          <>
            <section className="mb-7 border border-[#d9e2e6] bg-white">
              <div className="border-b border-[#e2e8eb] p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold">分析完成</h2>
                    <p className="mt-2 text-[#65757f]">{analysis.summary}</p>
                  </div>
                  <span className="bg-[#e5f5f1] px-3 py-1.5 text-sm font-medium text-[#0d625c]">
                    {analysis.aiUsed ? "DeepSeek 已复核" : "统计模型分析"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-[#e2e8eb] sm:grid-cols-4">
                <Metric label="数据行" value={analysis.rowCount} />
                <Metric label="字段列" value={analysis.headers.length} />
                <Metric
                  label="需关注问题"
                  value={analysis.issueMetrics?.totalIssues ?? analysis.anomalies.filter(isIssueAnomaly).length}
                />
                <Metric label="已选择" value={selected.size} />
              </div>
            </section>

            <ColumnResultsDisclosure
              columns={completedColumns}
              anomalies={analysis.anomalies}
              aiUsed={analysis.aiUsed}
            />

            <section className="border border-[#d9e2e6] bg-white">
              <div className="flex flex-col gap-4 border-b border-[#e2e8eb] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <h2 className="text-xl font-semibold">确认异常值</h2>
                  <p className="mt-1 text-sm text-[#65757f]">
                    默认展示需关注问题；标准化提示不计入异常总数，也不会默认勾选。
                    Agent 复核结果仅用于数据质控辅助，不作为医学诊断。
                  </p>
                </div>
                {analysis.anomalies.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleAll}
                    className="self-start text-sm font-medium text-[#14766f]"
                  >
                    {selected.size ===
                    analysis.anomalies.filter(canUserConfirmReplacement).length
                      ? "取消全选"
                      : "选择全部"}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2 border-b border-[#e2e8eb] bg-[#f8fafb] p-4">
                {[
                  ["issues", "需关注"],
                  ["block", "阻断错误"],
                  ["review", "需复核"],
                  ["statistical", "统计异常"],
                  ["standardize", "标准化提示"],
                  ["agent", "Agent 复核"],
                  ["all", "全部"],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setIssueFilter(value as IssueFilter)}
                    className={`h-9 px-3 text-sm font-medium ${
                      issueFilter === value
                        ? "bg-[#14766f] text-white"
                        : "border border-[#cbd6db] bg-white text-[#475962]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
                <span className="ml-auto self-center text-sm text-[#65757f]">
                  标准化提示 {analysis.issueMetrics?.infoCount ?? analysis.anomalies.filter(isStandardizationInfo).length} 项
                </span>
              </div>

              {groupedAnomalies.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-lg font-semibold">未发现明显异常值</p>
                  <p className="mt-2 text-sm text-[#65757f]">
                    可以直接生成并下载原始数据副本。
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#e2e8eb]">
                  {groupedAnomalies.map(([column, anomalies]) => (
                    <div key={column} className="p-5 sm:p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <h3 className="font-semibold">{column}</h3>
                        <span className="bg-[#eef2f4] px-2 py-1 text-xs text-[#596a74]">
                          {anomalies.length} 项
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[1320px] text-left text-sm">
                          <thead className="text-xs text-[#65757f]">
                            <tr>
                              <th className="w-12 pb-3 font-medium">处理</th>
                              <th className="pb-3 font-medium">位置</th>
                              <th className="pb-3 font-medium">规则类型</th>
                              <th className="pb-3 font-medium">建议动作</th>
                              <th className="pb-3 font-medium">必须复核</th>
                              <th className="pb-3 font-medium">原值</th>
                              <th className="pb-3 font-medium">标准化解释</th>
                              <th className="pb-3 font-medium">问题</th>
                              <th className="pb-3 font-medium">Agent复核</th>
                              <th className="pb-3 font-medium">依据来源</th>
                              <th className="w-48 pb-3 font-medium">建议值</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#edf1f3]">
                            {anomalies.map((anomaly) => (
                              <tr key={anomaly.id}>
                                <td className="py-3">
                                  <input
                                    type="checkbox"
                                    checked={selected.has(anomaly.id)}
                                    disabled={!canUserConfirmReplacement(anomaly)}
                                    onChange={() => toggleAnomaly(anomaly.id)}
                                    className="h-4 w-4 accent-[#14766f]"
                                    aria-label={`处理第 ${anomaly.rowIndex + 2} 行 ${anomaly.column}`}
                                  />
                                </td>
                                <td className="py-3 text-[#65757f]">
                                  第 {anomaly.rowIndex + 2} 行
                                </td>
                                <td className="py-3">
                                  <span className="inline-block bg-[#eef2f4] px-2 py-1 text-xs text-[#596a74]">
                                    {ruleTypeText(anomaly.ruleType)}
                                  </span>
                                </td>
                                <td className="py-3">
                                  <span
                                    className={`inline-block px-2 py-1 text-xs ${
                                      anomaly.suggestedAction === "block" ||
                                      anomaly.suggestedAction === "mask"
                                        ? "bg-[#fde8e7] text-[#9f3030]"
                                        : anomaly.suggestedAction === "review"
                                          ? "bg-[#fff1d8] text-[#8a5a08]"
                                          : "bg-[#e7f4f1] text-[#0d625c]"
                                    }`}
                                  >
                                    {actionText(anomaly.suggestedAction)}
                                  </span>
                                </td>
                                <td className="py-3 text-[#65757f]">
                                  {anomaly.requiresReview ? "是" : "否"}
                                </td>
                                <td className="py-3 font-medium">
                                  {(anomaly.originalValue ?? anomaly.value) || "空值"}
                                </td>
                                <td className="max-w-[180px] py-3 pr-5 text-[#65757f]">
                                  {anomaly.normalizedValue ?? "-"}
                                </td>
                                <td className="max-w-xs py-3 pr-5 text-[#65757f]">
                                  <span
                                    className={`mr-2 inline-block px-1.5 py-0.5 text-xs ${severityClass(anomaly.severity)}`}
                                  >
                                    {severityText(anomaly.severity)}
                                  </span>
                                  {anomaly.reason}
                                </td>
                                <td className="max-w-[220px] py-3 pr-5 text-xs leading-5 text-[#65757f]">
                                  {anomaly.agentReason ? (
                                    <>
                                      <span className="mb-1 inline-block bg-[#eef2f4] px-1.5 py-0.5">
                                        {anomaly.agentAction ?? "review"} / {anomaly.agentConfidence ?? "medium"}
                                      </span>
                                      <p>{anomaly.agentReason}</p>
                                      <p className="mt-1">
                                        自动修改：{anomaly.agentShouldAutoModify ? "是" : "否"}
                                      </p>
                                    </>
                                  ) : (
                                    "-"
                                  )}
                                </td>
                                <td className="max-w-[220px] py-3 pr-5 text-xs leading-5 text-[#65757f]">
                                  {anomaly.evidence ?? anomaly.ruleSource ?? "-"}
                                </td>
                                <td className="py-3">
                                  <input
                                    value={currentManualValue(anomaly, replacements)}
                                    disabled={!canUserConfirmReplacement(anomaly)}
                                    onChange={(event) =>
                                      setReplacements((current) => ({
                                        ...current,
                                        [anomaly.id]: event.target.value,
                                      }))
                                    }
                                    className="h-9 w-full border border-[#cbd6db] bg-white px-3 outline-none focus:border-[#14766f] disabled:bg-[#f1f4f5] disabled:text-[#8b989f]"
                                  />
                                  <p className="mt-1 text-xs text-[#8b989f]">
                                    系统建议，仅供参考；人工输入优先。
                                  </p>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-[#e2e8eb] bg-[#f8fafb] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <p className="text-sm text-[#65757f]">
                  将修改 {selected.size} 个值，未勾选的数据保持不变。
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={downloadQualityCsv}
                    className="h-11 border border-[#14766f] px-5 font-semibold text-[#14766f] transition hover:bg-[#eef8f6]"
                  >
                    下载质控结果 CSV
                  </button>
                  <button
                    type="button"
                    onClick={processCsv}
                    disabled={phase === "processing"}
                    className="h-11 bg-[#14766f] px-7 font-semibold text-white transition hover:bg-[#0f5e59] disabled:cursor-wait disabled:bg-[#7fa6a2]"
                  >
                    {phase === "processing" ? "正在处理..." : "处理并预览"}
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {analysis && processed && phase === "done" && (
          <>
            <section className="mb-7 border-l-4 border-[#14766f] bg-[#eaf6f3] p-5 sm:p-6">
              <h2 className="text-xl font-semibold text-[#0c5c56]">
                数据处理完成
              </h2>
              <p className="mt-2 text-sm text-[#386c68]">
                已修复 {processed.replacementCount} 个异常值。请检查下方预览，
                确认后下载完整 CSV。
              </p>
            </section>

            <ColumnResultsDisclosure
              columns={completedColumns}
              anomalies={analysis.anomalies}
              aiUsed={analysis.aiUsed}
            />

            <section className="border border-[#d9e2e6] bg-white">
              <div className="flex flex-col gap-4 border-b border-[#e2e8eb] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <h2 className="text-xl font-semibold">处理结果预览</h2>
                  <p className="mt-1 text-sm text-[#65757f]">
                    显示前 {processed.rows.length} 行，共 {processed.rowCount}{" "}
                    行。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPhase("review")}
                  className="self-start text-sm font-medium text-[#14766f]"
                >
                  返回调整
                </button>
              </div>

              <DataTable
                headers={processed.headers}
                rows={processed.rows}
                changes={processed.changes}
              />

              <div className="flex flex-col gap-4 border-t border-[#e2e8eb] bg-[#f8fafb] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <p className="text-sm text-[#65757f]">
                  下载文件将保留原始列顺序和全部数据行。
                </p>
                <button
                  type="button"
                  onClick={downloadCsv}
                  className="h-11 bg-[#14766f] px-7 font-semibold text-white transition hover:bg-[#0f5e59]"
                >
                  下载清洗后的 CSV
                </button>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

function ColumnResultsDisclosure({
  columns,
  anomalies,
  aiUsed,
}: {
  columns: ColumnProgress[];
  anomalies: Anomaly[];
  aiUsed: boolean;
}) {
  const reviewedCounts = new Map<string, number>();
  for (const anomaly of anomalies) {
    reviewedCounts.set(
      anomaly.column,
      (reviewedCounts.get(anomaly.column) ?? 0) + 1,
    );
  }

  return (
    <details className="group mb-7 border border-[#d9e2e6] bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-semibold">字段分析结果</h2>
          <p className="mt-1 text-sm text-[#65757f]">
            共 {columns.length} 个字段，异常数为
            {aiUsed ? " DeepSeek 复核后" : "统计分析后"}
            的结果。
          </p>
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eef3f4] text-xl text-[#14766f] transition-transform group-open:rotate-180">
          ⌄
        </span>
      </summary>
      <div className="border-t border-[#e2e8eb] p-5 sm:p-6">
        {columns.length === 0 ? (
          <p className="text-sm text-[#65757f]">暂无字段分析结果。</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {columns.map((column) => (
              <ColumnAnalysisCard
                key={column.column}
                column={column}
                reviewedAnomalyCount={reviewedCounts.get(column.column) ?? 0}
                reviewed={aiUsed}
              />
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

function RuleManager() {
  const [open, setOpen] = useState(false);
  const [rules, setRules] = useState<RuleRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ key: "", rule: "", explain: "" });
  const [error, setError] = useState("");
  const [position, setPosition] = useState<{ x: number; y: number } | null>(
    null,
  );
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    left: number;
    top: number;
    moved: boolean;
  } | null>(null);

  async function loadRules() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/rules", { cache: "no-store" });
      const result = (await response.json()) as RuleRecord[] & {
        error?: string;
      };
      if (!response.ok) throw new Error(result.error ?? "读取规则失败");
      setRules(result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "读取规则失败");
    } finally {
      setLoading(false);
    }
  }

  async function showPanel() {
    setOpen(true);
    await loadRules();
  }

  function resetForm() {
    setEditingId(null);
    setForm({ key: "", rule: "", explain: "" });
    setError("");
  }

  async function saveRule() {
    setSaving(true);
    setError("");
    try {
      const response = await fetch(
        editingId ? `/api/rules/${editingId}` : "/api/rules",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const result = (await response.json()) as RuleRecord & {
        error?: string;
      };
      if (!response.ok) throw new Error(result.error ?? "保存规则失败");
      resetForm();
      await loadRules();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "保存规则失败");
    } finally {
      setSaving(false);
    }
  }

  async function deleteRule(rule: RuleRecord) {
    if (!window.confirm(`确认删除规则“${rule.key}”？`)) return;
    setError("");
    try {
      const response = await fetch(`/api/rules/${rule.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        throw new Error(result.error ?? "删除规则失败");
      }
      if (editingId === rule.id) resetForm();
      await loadRules();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "删除规则失败");
    }
  }

  function startDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: rect.left,
      top: rect.top,
      moved: false,
    };
  }

  function moveDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (drag?.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 4) drag.moved = true;
    setPosition({
      x: Math.max(8, Math.min(window.innerWidth - 64, drag.left + deltaX)),
      y: Math.max(8, Math.min(window.innerHeight - 48, drag.top + deltaY)),
    });
  }

  function endDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (drag?.pointerId !== event.pointerId) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    dragRef.current = null;
    if (!drag.moved) void showPanel();
  }

  return (
    <>
      <button
        type="button"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        className="fixed z-40 grid h-16 w-16 touch-none place-items-center rounded-full bg-[#17232b] text-white shadow-xl transition select-none hover:scale-105 hover:bg-[#24353f]"
        style={
          position
            ? { left: position.x, top: position.y }
            : { right: 48, bottom: 48 }
        }
        aria-label="打开规则库设置，可拖动"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-9 w-9"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.6 3.4 10 2h4l.4 1.4a8.8 8.8 0 0 1 1.7.7l1.3-.7 2.8 2.8-.7 1.3c.3.5.5 1.1.7 1.7l1.4.4v4l-1.4.4a8.8 8.8 0 0 1-.7 1.7l.7 1.3-2.8 2.8-1.3-.7a8.8 8.8 0 0 1-1.7.7L14 22h-4l-.4-1.4a8.8 8.8 0 0 1-1.7-.7l-1.3.7-2.8-2.8.7-1.3a8.8 8.8 0 0 1-.7-1.7L2.4 14v-4l1.4-.4c.2-.6.4-1.2.7-1.7l-.7-1.3 2.8-2.8 1.3.7c.5-.3 1.1-.5 1.7-.7Z"
          />
          <circle cx="12" cy="12" r="3.25" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/25 p-3 sm:p-6">
          <section className="ml-auto flex h-full w-full max-w-2xl flex-col overflow-hidden bg-white shadow-2xl">
            <header className="flex items-start justify-between border-b border-[#dce4e8] p-5">
              <div>
                <h2 className="text-xl font-semibold">规则库设置</h2>
                <p className="mt-1 text-sm text-[#65757f]">
                  key 必须与 CSV 表头完全一致，命中后参与 DeepSeek 复核。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-2 text-2xl leading-none text-[#65757f]"
                aria-label="关闭规则库"
              >
                ×
              </button>
            </header>

            <div className="grid min-h-0 flex-1 md:grid-cols-[280px_1fr]">
              <form
                className="border-b border-[#dce4e8] bg-[#f8fafb] p-5 md:border-r md:border-b-0"
                onSubmit={(event) => {
                  event.preventDefault();
                  void saveRule();
                }}
              >
                <h3 className="font-semibold">
                  {editingId ? "编辑规则" : "新增规则"}
                </h3>
                <label className="mt-4 block text-sm font-medium">
                  key
                  <input
                    value={form.key}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        key: event.target.value,
                      }))
                    }
                    placeholder="例如：医保编码"
                    className="mt-1.5 h-10 w-full border border-[#cbd6db] bg-white px-3 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  rule(填写合规条件)
                  <textarea
                    value={form.rule}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        rule: event.target.value,
                      }))
                    }
                    placeholder="描述字段校验或修改规则"
                    rows={5}
                    className="mt-1.5 w-full resize-y rounded-md border border-[#cbd6db] bg-white px-3 py-2 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  explain
                  <textarea
                    value={form.explain}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        explain: event.target.value,
                      }))
                    }
                    placeholder="解释规则用途和修改依据"
                    rows={4}
                    className="mt-1.5 w-full resize-y rounded-md border border-[#cbd6db] bg-white px-3 py-2 outline-none focus:border-[#14766f]"
                  />
                </label>

                {error && (
                  <p className="mt-4 bg-[#fff3f2] p-3 text-sm text-[#8d2929]">
                    {error}
                  </p>
                )}

                <div className="mt-5 flex gap-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="h-10 flex-1 bg-[#14766f] px-4 font-semibold text-white disabled:bg-[#7fa6a2]"
                  >
                    {saving ? "保存中..." : editingId ? "保存修改" : "加入规则"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="h-10 border border-[#cbd6db] px-3"
                    >
                      取消
                    </button>
                  )}
                </div>
              </form>

              <div className="min-h-0 overflow-y-auto p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">已有规则 ({rules.length})</h3>
                  <button
                    type="button"
                    onClick={() => void loadRules()}
                    className="text-sm font-medium text-[#14766f]"
                  >
                    刷新
                  </button>
                </div>

                {loading ? (
                  <p className="mt-8 text-center text-sm text-[#65757f]">
                    正在读取规则...
                  </p>
                ) : rules.length === 0 ? (
                  <p className="mt-8 border border-dashed border-[#cbd6db] p-6 text-center text-sm text-[#65757f]">
                    暂无规则
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {rules.map((rule) => (
                      <article
                        key={rule.id}
                        className="border border-[#dce4e8] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="font-semibold break-all">
                              {rule.key}
                            </h4>
                            <p className="mt-2 text-sm whitespace-pre-wrap text-[#465861]">
                              {rule.rule}
                            </p>
                            <p className="mt-2 bg-[#f4f7f8] p-2 text-xs leading-5 whitespace-pre-wrap text-[#65757f]">
                              {rule.explain}
                            </p>
                          </div>
                          <div className="flex shrink-0 gap-2 text-sm">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(rule.id);
                                setForm({
                                  key: rule.key,
                                  rule: rule.rule,
                                  explain: rule.explain,
                                });
                                setError("");
                              }}
                              className="font-medium text-[#14766f]"
                            >
                              编辑
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteRule(rule)}
                              className="font-medium text-[#b43b3b]"
                            >
                              删除
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="p-4 sm:p-5">
      <p className="text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-[#65757f] sm:text-sm">{label}</p>
    </div>
  );
}

function ColumnAnalysisCard({
  column,
  reviewedAnomalyCount,
  reviewed = false,
}: {
  column: ColumnProgress;
  reviewedAnomalyCount?: number;
  reviewed?: boolean;
}) {
  const profile = column.profile;
  const anomalyCount = reviewedAnomalyCount ?? column.anomalyCount;

  return (
    <div className="border border-[#dce4e8] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">{column.column}</p>
          <p className="mt-1 text-xs text-[#718089]">
            第 {column.columnNumber}/{column.columnCount} 列 ·{" "}
            {profile.type === "number" ? "数值型" : "文本型"}
          </p>
        </div>
        <span
          className={`shrink-0 px-2 py-1 text-xs font-medium ${
            anomalyCount > 0
              ? "bg-[#fff1d8] text-[#8a5a08]"
              : "bg-[#e5f5f1] text-[#0d625c]"
          }`}
        >
          {reviewed ? "复核后 " : ""}
          {anomalyCount} 个异常
        </span>
      </div>

      <p
        className={`mt-3 text-xs ${
          column.matchedRule ? "text-[#0d625c]" : "text-[#87949b]"
        }`}
      >
        {column.matchedRule
          ? `命中规则：${column.matchedRule.key}`
          : "规则库：无匹配规则"}
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-xs text-[#7b8991]">唯一值</dt>
          <dd className="mt-1 font-medium">{profile.unique}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#7b8991]">缺失值</dt>
          <dd className="mt-1 font-medium">{profile.missing}</dd>
        </div>
        {profile.type === "number" ? (
          <>
            <div>
              <dt className="text-xs text-[#7b8991]">最小 / 最大</dt>
              <dd className="mt-1 font-medium">
                {formatMetric(profile.minimum)} /{" "}
                {formatMetric(profile.maximum)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#7b8991]">平均 / 中位数</dt>
              <dd className="mt-1 font-medium">
                {formatMetric(profile.average)} / {formatMetric(profile.median)}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-[#7b8991]">IQR 合理区间</dt>
              <dd className="mt-1 font-medium">
                {formatMetric(profile.lowerBound)} -{" "}
                {formatMetric(profile.upperBound)}
              </dd>
            </div>
          </>
        ) : (
          <div className="col-span-2">
            <dt className="text-xs text-[#7b8991]">建议填充值（众数）</dt>
            <dd className="mt-1 truncate font-medium">
              {displayText(profile.topValue)}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}

function formatMetric(value?: number) {
  if (value === undefined) return "-";
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function readRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function sleep(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function displayText(value?: string) {
  if (!value) return "无";
  return value;
}

function escapeCsvCell(value: string) {
  if (!/[",\r\n]/.test(value)) return value;
  return `"${value.replaceAll('"', '""')}"`;
}

function DataTable({
  headers,
  rows,
  changes,
}: {
  headers: string[];
  rows: CsvRow[];
  changes: ProcessChange[];
}) {
  const changeMap = new Map(
    changes.map((change) => [`${change.rowIndex}:${change.column}`, change]),
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-[#f4f7f8] text-[#586a74]">
          <tr>
            <th className="px-4 py-3 font-medium">行</th>
            {headers.map((header) => (
              <th key={header} className="px-4 py-3 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#edf1f3]">
          {rows.map((row, index) => (
            <tr key={index} className="hover:bg-[#fafcfc]">
              <td className="px-4 py-3 text-[#87949b]">{index + 2}</td>
              {headers.map((header) => (
                <td key={header} className="px-4 py-3">
                  <CellValue
                    value={row[header]}
                    change={changeMap.get(`${index}:${header}`)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CellValue({
  value,
  change,
}: {
  value?: string;
  change?: ProcessChange;
}) {
  if (!change) {
    return value === undefined || value === "" ? (
      <span className="text-[#a2adb2]">空</span>
    ) : (
      value
    );
  }

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className="text-xs text-[#87949b] line-through">
        {change.originalValue || "空"}
      </span>
      <span aria-hidden="true" className="text-[#a2adb2]">
        →
      </span>
      <span className="inline-flex min-h-7 min-w-7 items-center justify-center rounded-full border-2 border-[#dc2626] px-2 font-semibold text-[#b91c1c]">
        {value === "" ? "空" : (value ?? "空")}
      </span>
      <ChangeHelp change={change} />
    </span>
  );
}

function ChangeHelp({ change }: { change: ProcessChange }) {
  const [position, setPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);

  function showHelp(element: HTMLButtonElement) {
    const rect = element.getBoundingClientRect();
    const width = Math.min(288, window.innerWidth - 24);
    const left = Math.max(
      12,
      Math.min(window.innerWidth - width - 12, rect.right - width),
    );
    const estimatedHeight = 220;
    const top =
      rect.top > estimatedHeight + 12
        ? rect.top - estimatedHeight - 8
        : rect.bottom + 8;
    setPosition({ left, top });
  }

  return (
    <>
      <button
        type="button"
        aria-label="查看修改原因"
        className="grid h-5 w-5 place-items-center rounded-full border border-[#9aa8af] text-xs font-bold text-[#65757f]"
        onMouseEnter={(event) => showHelp(event.currentTarget)}
        onMouseLeave={() => setPosition(null)}
        onFocus={(event) => showHelp(event.currentTarget)}
        onBlur={() => setPosition(null)}
      >
        ?
      </button>
      {position &&
        createPortal(
          <div
            role="tooltip"
            className="pointer-events-none fixed z-[100] w-72 max-w-[calc(100vw-24px)] border border-[#d9e2e6] bg-white p-3 text-left text-xs leading-5 whitespace-normal text-[#465861] shadow-xl"
            style={position}
          >
            <strong className="block text-[#17232b]">修改原因</strong>
            {change.reason}
            {change.rule && (
              <>
                <strong className="mt-2 block text-[#17232b]">
                  规则 {change.ruleKey ? `(${change.ruleKey})` : ""}
                </strong>
                {change.rule}
              </>
            )}
            {change.ruleExplain && (
              <>
                <strong className="mt-2 block text-[#17232b]">规则说明</strong>
                {change.ruleExplain}
              </>
            )}
            {(change.suggestedAction !== undefined ||
              change.normalizedValue !== undefined ||
              change.evidence !== undefined ||
              change.requiresReview !== undefined) && (
              <>
                <strong className="mt-2 block text-[#17232b]">质控留痕</strong>
                {change.suggestedAction && (
                  <span className="block">
                    建议动作：{actionText(change.suggestedAction as Anomaly["suggestedAction"])}
                  </span>
                )}
                {change.normalizedValue && (
                  <span className="block">
                    标准化解释：{change.normalizedValue}
                  </span>
                )}
                {change.requiresReview !== undefined && (
                  <span className="block">
                    必须复核：{change.requiresReview ? "是" : "否"}
                  </span>
                )}
                {change.evidence && (
                  <span className="block">依据来源：{change.evidence}</span>
                )}
              </>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
