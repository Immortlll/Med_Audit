"use client";

import {
  type ChangeEvent,
  type DragEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

type CsvRow = Record<string, string>;

type ColumnProfile = {
  name: string;
  type: "number" | "text";
  missing: number;
  unique: number;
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

const analysisSteps = [
  "读取并校验 CSV",
  "识别字段类型",
  "检测异常值",
  "DeepSeek 智能复核",
];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function severityText(severity: Anomaly["severity"]) {
  return { high: "高", medium: "中", low: "低" }[severity];
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState<
    "upload" | "analyzing" | "review" | "processing" | "done"
  >("upload");
  const [activeStep, setActiveStep] = useState(0);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [processed, setProcessed] = useState<ProcessResponse | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [replacements, setReplacements] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  useEffect(() => {
    if (phase !== "analyzing") return;
    const timer = window.setInterval(() => {
      setActiveStep((step) => Math.min(step + 1, analysisSteps.length - 1));
    }, 900);
    return () => window.clearInterval(timer);
  }, [phase]);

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
    setFile(nextFile);
    setError("");
    setAnalysis(null);
    setProcessed(null);
    setPhase("upload");
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files[0]);
  }

  async function analyzeFile() {
    if (!file) return;
    setError("");
    setActiveStep(0);
    setPhase("analyzing");

    try {
      const formData = new FormData();
      formData.set("file", file);
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as AnalysisResponse & {
        error?: string;
      };
      if (!response.ok) throw new Error(result.error ?? "分析失败");

      setAnalysis(result);
      setSelected(new Set(result.anomalies.map((anomaly) => anomaly.id)));
      setReplacements(
        Object.fromEntries(
          result.anomalies.map((anomaly) => [
            anomaly.id,
            anomaly.suggestedValue,
          ]),
        ),
      );
      setActiveStep(analysisSteps.length);
      setPhase("review");
    } catch (caught) {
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
    setFile(null);
    setAnalysis(null);
    setProcessed(null);
    setSelected(new Set());
    setReplacements({});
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
          <section className="border border-[#d9e2e6] bg-white p-6 sm:p-10">
            <div className="mx-auto max-w-2xl">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">正在分析数据</h2>
                  <p className="mt-2 text-sm text-[#65757f]">{file?.name}</p>
                </div>
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#d8eeeb] border-t-[#14766f]" />
              </div>
              <div className="space-y-3">
                {analysisSteps.map((step, index) => {
                  const complete = index < activeStep;
                  const active = index === activeStep;
                  return (
                    <div
                      key={step}
                      className="flex h-14 items-center gap-4 border-b border-[#e5ebee]"
                    >
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                          complete
                            ? "bg-[#14766f] text-white"
                            : active
                              ? "border-2 border-[#14766f] text-[#14766f]"
                              : "border border-[#cbd6db] text-[#8b989f]"
                        }`}
                      >
                        {complete ? "✓" : index + 1}
                      </span>
                      <span
                        className={
                          active || complete ? "font-medium" : "text-[#8b989f]"
                        }
                      >
                        {step}
                      </span>
                      {active && (
                        <span className="ml-auto text-sm text-[#14766f]">
                          处理中
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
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

              <DataTable headers={processed.headers} rows={processed.rows} />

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

function DataTable({ headers, rows }: { headers: string[]; rows: CsvRow[] }) {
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
                  <CellValue value={row[header]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CellValue({ value }: { value?: string }) {
  if (!value) return <span className="text-[#a2adb2]">空</span>;
  return value;
}
