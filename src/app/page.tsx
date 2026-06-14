"use client";

import {
  type ChangeEvent,
  type DragEvent,
  useMemo,
  useRef,
  useState,
} from "react";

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
  severity: "high" | "medium" | "low";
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
};

type ProcessResponse = {
  csv: string;
  headers: string[];
  rows: CsvRow[];
  rowCount: number;
  replacementCount: number;
};

type AppliedReplacement = {
  rowIndex: number;
  column: string;
  value: string;
};

type ColumnProgress = {
  column: string;
  columnNumber: number;
  columnCount: number;
  progress: number;
  profile: ColumnProfile;
  anomalyCount: number;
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
  return { high: "高", medium: "中", low: "低" }[severity];
}

export default function Home() {
  const analysisRunRef = useRef(0);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState<
    "upload" | "analyzing" | "review" | "processing" | "done"
  >("upload");
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [processed, setProcessed] = useState<ProcessResponse | null>(null);
  const [appliedReplacements, setAppliedReplacements] = useState<
    AppliedReplacement[]
  >([]);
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

  const groupedAnomalies = useMemo(() => {
    const groups = new Map<string, Anomaly[]>();
    for (const anomaly of analysis?.anomalies ?? []) {
      groups.set(anomaly.column, [
        ...(groups.get(anomaly.column) ?? []),
        anomaly,
      ]);
    }
    return [...groups.entries()];
  }, [analysis]);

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
    setAppliedReplacements([]);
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
        new Set(completedResult.anomalies.map((anomaly) => anomaly.id)),
      );
      setReplacements(
        Object.fromEntries(
          completedResult.anomalies.map((anomaly) => [
            anomaly.id,
            anomaly.suggestedValue,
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
    setSelected((current) =>
      current.size === analysis.anomalies.length
        ? new Set()
        : new Set(analysis.anomalies.map((anomaly) => anomaly.id)),
    );
  }

  async function processCsv() {
    if (!analysis) return;
    setError("");
    setPhase("processing");

    try {
      const replacementsToApply = analysis.anomalies
        .filter((anomaly) => selected.has(anomaly.id))
        .map((anomaly) => ({
          rowIndex: anomaly.rowIndex,
          column: anomaly.column,
          value: replacements[anomaly.id] ?? anomaly.suggestedValue,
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
      setAppliedReplacements(replacementsToApply);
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

  function reset() {
    analysisRunRef.current += 1;
    setFile(null);
    setAnalysis(null);
    setProcessed(null);
    setAppliedReplacements([]);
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
      <header className="border-b border-[#dce4e8] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div>
            <p className="text-lg font-semibold">CSV 数据清洗台</p>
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
                <Metric label="异常值" value={analysis.anomalies.length} />
                <Metric label="已选择" value={selected.size} />
              </div>
            </section>

            <section className="border border-[#d9e2e6] bg-white">
              <div className="flex flex-col gap-4 border-b border-[#e2e8eb] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <h2 className="text-xl font-semibold">确认异常值</h2>
                  <p className="mt-1 text-sm text-[#65757f]">
                    勾选需要修复的数据，并按需修改建议值。
                  </p>
                </div>
                {analysis.anomalies.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleAll}
                    className="self-start text-sm font-medium text-[#14766f]"
                  >
                    {selected.size === analysis.anomalies.length
                      ? "取消全选"
                      : "选择全部"}
                  </button>
                )}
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
                        <table className="w-full min-w-[720px] text-left text-sm">
                          <thead className="text-xs text-[#65757f]">
                            <tr>
                              <th className="w-12 pb-3 font-medium">处理</th>
                              <th className="pb-3 font-medium">位置</th>
                              <th className="pb-3 font-medium">原值</th>
                              <th className="pb-3 font-medium">问题</th>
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
                                    onChange={() => toggleAnomaly(anomaly.id)}
                                    className="h-4 w-4 accent-[#14766f]"
                                    aria-label={`处理第 ${anomaly.rowIndex + 2} 行 ${anomaly.column}`}
                                  />
                                </td>
                                <td className="py-3 text-[#65757f]">
                                  第 {anomaly.rowIndex + 2} 行
                                </td>
                                <td className="py-3 font-medium">
                                  {anomaly.value || "空值"}
                                </td>
                                <td className="max-w-xs py-3 pr-5 text-[#65757f]">
                                  <span
                                    className={`mr-2 inline-block px-1.5 py-0.5 text-xs ${
                                      anomaly.severity === "high"
                                        ? "bg-[#fde8e7] text-[#9f3030]"
                                        : anomaly.severity === "medium"
                                          ? "bg-[#fff1d8] text-[#8a5a08]"
                                          : "bg-[#eef2f4] text-[#596a74]"
                                    }`}
                                  >
                                    {severityText(anomaly.severity)}
                                  </span>
                                  {anomaly.reason}
                                </td>
                                <td className="py-3">
                                  <input
                                    value={replacements[anomaly.id] ?? ""}
                                    disabled={!selected.has(anomaly.id)}
                                    onChange={(event) =>
                                      setReplacements((current) => ({
                                        ...current,
                                        [anomaly.id]: event.target.value,
                                      }))
                                    }
                                    className="h-9 w-full border border-[#cbd6db] bg-white px-3 outline-none focus:border-[#14766f] disabled:bg-[#f1f4f5] disabled:text-[#8b989f]"
                                  />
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
                <button
                  type="button"
                  onClick={processCsv}
                  disabled={phase === "processing"}
                  className="h-11 bg-[#14766f] px-7 font-semibold text-white transition hover:bg-[#0f5e59] disabled:cursor-wait disabled:bg-[#7fa6a2]"
                >
                  {phase === "processing" ? "正在处理..." : "处理并预览"}
                </button>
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
                changedCells={
                  new Set(
                    appliedReplacements.map(
                      ({ rowIndex, column }) => `${rowIndex}:${column}`,
                    ),
                  )
                }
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

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="p-4 sm:p-5">
      <p className="text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-[#65757f] sm:text-sm">{label}</p>
    </div>
  );
}

function ColumnAnalysisCard({ column }: { column: ColumnProgress }) {
  const profile = column.profile;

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
            column.anomalyCount > 0
              ? "bg-[#fff1d8] text-[#8a5a08]"
              : "bg-[#e5f5f1] text-[#0d625c]"
          }`}
        >
          {column.anomalyCount} 个异常
        </span>
      </div>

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

function DataTable({
  headers,
  rows,
  changedCells,
}: {
  headers: string[];
  rows: CsvRow[];
  changedCells: Set<string>;
}) {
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
                    changed={changedCells.has(`${index}:${header}`)}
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

function CellValue({ value, changed }: { value?: string; changed: boolean }) {
  return (
    <span
      className={
        changed
          ? "inline-flex min-h-7 min-w-7 items-center justify-center rounded-full border-2 border-[#dc2626] px-2 font-semibold text-[#b91c1c]"
          : undefined
      }
    >
      {value === undefined || value === "" ? (
        <span className="text-[#a2adb2]">空</span>
      ) : (
        value
      )}
    </span>
  );
}
