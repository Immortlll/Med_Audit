"use client";

import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  sourceForStandardField,
} from "~/lib/medical-normalization/rule-registry-utils";
import {
  escapeQualityCsvCell,
  SIMPLIFIED_QUALITY_CSV_HEADERS,
} from "~/lib/quality-csv";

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
    | "candidate_code"
    | "review"
    | "block"
    | "mask"
    | "exclude_from_lung_cancer_judgement";
  evidence?: string;
  requiresReview?: boolean;
  originalValue?: string;
  normalizedValue?: string;
  ruleSource?: string;
  sourceDocument?: string;
  sourceSection?: string;
  codeVersion?: string;
  mappingRuleId?: string;
  mappingRuleVersion?: string;
  valueSet?: string;
  evidenceReferenceIds?: string[];
  ruleCategory?: string;
  severityBasis?: string;
  agentAction?: "explain" | "review" | "standardize_confirm" | "block_confirm";
  agentReason?: string;
  agentConfidence?: "low" | "medium" | "high";
  agentShouldAutoModify?: boolean;
  classification?: "error" | "exception" | "normal" | "other";
  governanceSource?: {
    zhName: string;
    significance: string;
    errorRange: string;
    exceptionRange: string;
    normalRange: string;
    suggestion: string;
  };
};

type CandidateCodeMapping = {
  rowIndex: number;
  field: string;
  canonicalField: string;
  originalValue: string;
  normalizedMeaning: string;
  candidateCode: string;
  codeSystem: "national_dictionary" | "project_extension" | "future_rule_table";
  sourceName: string;
  sourceDocument?: string;
  sourceSection?: string;
  codeVersion?: string;
  mappingRuleId?: string;
  mappingRuleVersion?: string;
  valueSet?: string;
  evidenceReferenceIds?: string[];
  ruleCategory?: string;
  severityBasis?: string;
  confidence: "high" | "medium" | "low";
  action: "auto_candidate" | "review_candidate" | "no_candidate";
  reason: string;
  requiresReview: boolean;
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
  candidateCodeMappings?: CandidateCodeMapping[];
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
  classification?: string;
  suggestedAction?: string;
  evidence?: string;
  severity?: string;
  requiresReview?: boolean;
  originalValueForRule?: string;
  normalizedValue?: string;
  ruleSource?: string;
  sourceDocument?: string;
  sourceSection?: string;
  codeVersion?: string;
  mappingRuleId?: string;
  mappingRuleVersion?: string;
  valueSet?: string;
  evidenceReferenceIds?: string[];
  ruleCategory?: string;
  severityBasis?: string;
  agentReviewReason?: string;
  governanceSource?: Anomaly["governanceSource"];
};

type SourceMetadataRecord = {
  sourceDocument?: string;
  sourceSection?: string;
  codeVersion?: string;
  mappingRuleId?: string;
  mappingRuleVersion?: string;
  valueSet?: string;
  evidenceReferenceIds?: string[];
  ruleCategory?: string;
  severityBasis?: string;
};

type ColumnProgress = {
  column: string;
  columnNumber: number;
  columnCount: number;
  progress: number;
  profile: ColumnProfile;
  anomalyCount: number;
  matchedRule?: MatchedRuleRecord | null;
};

type MatchedRuleRecord = {
  key: string;
  rule: string;
  explain: string;
};

type RuleRecord = {
  id: number;
  enName: string;
  zhName: string;
  significance: string | null;
  errorRange: string | null;
  exceptionRange: string | null;
  normalRange: string | null;
  suggestion: string | null;
  errorExpression: string;
  exceptionExpression: string;
  normalExpression: string;
  suggestionValue: string;
  createdAt: string;
  updatedAt: string;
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

type RulePanelSize = {
  width: number;
  height: number;
};

type RuleFormState = {
  enName: string;
  zhName: string;
  significance: string;
  errorRange: string;
  exceptionRange: string;
  normalRange: string;
  suggestion: string;
  errorExpression: string;
  exceptionExpression: string;
  normalExpression: string;
  suggestionValue: string;
};

type RuleExpressionFields = Pick<
  RuleFormState,
  | "errorExpression"
  | "exceptionExpression"
  | "normalExpression"
  | "suggestionValue"
>;

const RULE_EXPRESSION_ITEMS: {
  key: keyof RuleExpressionFields;
  label: string;
  placeholder: string;
  rangeKey?: "errorRange" | "exceptionRange" | "normalRange";
}[] = [
  {
    key: "errorExpression",
    label: "错误值表达式",
    placeholder: "填写用于识别错误值的表达式",
    rangeKey: "errorRange",
  },
  {
    key: "exceptionExpression",
    label: "异常值表达式",
    placeholder: "填写用于识别异常值的表达式",
    rangeKey: "exceptionRange",
  },
  {
    key: "normalExpression",
    label: "正常值表达式",
    placeholder: "填写用于识别正常值的表达式",
    rangeKey: "normalRange",
  },
  {
    key: "suggestionValue",
    label: "建议值表达式",
    placeholder: "填写用于生成或匹配建议值的表达式",
  },
];

function ruleExpressionItem(key: keyof RuleExpressionFields) {
  return RULE_EXPRESSION_ITEMS.find((item) => item.key === key)!;
}

const RULE_PANEL_SIZE_STORAGE_KEY = "field-governance-rule-panel-size";
const DEFAULT_RULE_PANEL_SIZE: RulePanelSize = { width: 980, height: 720 };
const AUTH_STORAGE_KEY = "yibao-login-authenticated";
const LOGIN_USERNAME = "admin";
const LOGIN_PASSWORD = "20260703";

function createEmptyRuleForm(): RuleFormState {
  return {
    enName: "",
    zhName: "",
    significance: "",
    errorRange: "",
    exceptionRange: "",
    normalRange: "",
    suggestion: "",
    errorExpression: "",
    exceptionExpression: "",
    normalExpression: "",
    suggestionValue: "",
  };
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

async function readJsonResponse<T>(
  response: Response,
  fallbackMessage: string,
) {
  const text = await response.text();
  if (!text.trim()) {
    throw new Error(
      response.ok
        ? fallbackMessage
        : `${fallbackMessage}：服务器返回空响应 (${response.status})`,
    );
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(
      response.ok
        ? `${fallbackMessage}：服务器返回了非 JSON 响应`
        : `${fallbackMessage}：服务器返回了非 JSON 响应 (${response.status})`,
    );
  }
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
  if (action === "candidate_code") return "候选编码";
  if (action === "review") return "人工复核";
  if (action === "block") return "拦截";
  if (action === "mask") return "脱敏";
  if (action === "exclude_from_lung_cancer_judgement") return "排除医学判断";
  if (action === "pass") return "通过";
  return "建议修正";
}

function classificationText(classification?: Anomaly["classification"]) {
  if (classification === "error") return "错误值";
  if (classification === "exception") return "异常值";
  if (classification === "normal") return "正常值";
  if (classification === "other") return "其他";
  return "-";
}

function classificationClass(classification?: Anomaly["classification"]) {
  if (classification === "error") return "bg-[#fde8e7] text-[#9f3030]";
  if (classification === "exception") return "bg-[#fff1d8] text-[#8a5a08]";
  if (classification === "normal") return "bg-[#e7f4f1] text-[#0d625c]";
  return "bg-[#eef2f4] text-[#596a74]";
}

function classificationProblemText(
  anomaly: Anomaly,
  candidate?: CandidateCodeMapping,
) {
  const metadata = sourceMetadataLines(anomaly, candidate);
  let problemText = anomaly.reason;
  if (anomaly.classification === "error") {
    problemText = anomaly.governanceSource?.errorRange || anomaly.reason;
  } else if (anomaly.classification === "exception") {
    problemText = anomaly.governanceSource?.exceptionRange || anomaly.reason;
  } else if (anomaly.classification === "normal") {
    problemText = anomaly.governanceSource?.normalRange || anomaly.reason;
  }
  return [problemText, ...metadata].filter(Boolean).join("\n");
}

function sourceMetadataLines(
  record: SourceMetadataRecord,
  fallback?: SourceMetadataRecord,
) {
  const sourceDocument = record.sourceDocument ?? fallback?.sourceDocument;
  const sourceSection = record.sourceSection ?? fallback?.sourceSection;
  const codeVersion = record.codeVersion ?? fallback?.codeVersion;
  const mappingRuleId = record.mappingRuleId ?? fallback?.mappingRuleId;
  const mappingRuleVersion =
    record.mappingRuleVersion ?? fallback?.mappingRuleVersion;
  const valueSet = record.valueSet ?? fallback?.valueSet;
  const ruleCategory = record.ruleCategory ?? fallback?.ruleCategory;
  const severityBasis = record.severityBasis ?? fallback?.severityBasis;
  return [
    sourceDocument ? `来源文档(sourceDocument)：${sourceDocument}` : "",
    sourceSection ? `来源章节(sourceSection)：${sourceSection}` : "",
    codeVersion ? `编码版本(codeVersion)：${codeVersion}` : "",
    mappingRuleId ? `规则ID(mappingRuleId)：${mappingRuleId}` : "",
    mappingRuleVersion
      ? `规则版本(mappingRuleVersion)：${mappingRuleVersion}`
      : "",
    valueSet ? `值域(valueSet)：${valueSet}` : "",
    ruleCategory ? `规则分类(ruleCategory)：${ruleCategory}` : "",
    severityBasis ? `严重性依据(severityBasis)：${severityBasis}` : "",
  ].filter(Boolean);
}

function sourceText(anomaly: Anomaly, candidate?: CandidateCodeMapping) {
  const source = anomaly.governanceSource;
  const metadata = sourceMetadataLines(anomaly, candidate);
  if (!source) {
    return [
      anomaly.evidence ?? anomaly.ruleSource ?? candidate?.sourceName ?? "-",
      ...metadata,
    ]
      .filter(Boolean)
      .join("\n");
  }
  return [
    source.zhName ? `中文意思：${source.zhName}` : "",
    source.significance ? `字段意义：${source.significance}` : "",
    source.errorRange ? `错误值范围：${source.errorRange}` : "",
    source.exceptionRange ? `异常值范围：${source.exceptionRange}` : "",
    source.normalRange ? `正常值范围：${source.normalRange}` : "",
    source.suggestion ? `系统审查建议：${source.suggestion}` : "",
    ...metadata,
  ]
    .filter(Boolean)
    .join("\n");
}

function isActionableReplacement(anomaly: Anomaly) {
  if (
    anomaly.classification === "error" ||
    anomaly.classification === "exception" ||
    anomaly.classification === "other"
  ) {
    return Boolean(suggestedInputValue(anomaly));
  }
  if (anomaly.requiresReview || anomaly.severity === "info") {
    return false;
  }
  if (anomaly.agentShouldAutoModify === false) {
    return false;
  }
  if (anomaly.suggestedAction) {
    return (
      anomaly.suggestedAction === "standardize" &&
      Boolean(anomaly.suggestedValue)
    );
  }
  return Boolean(anomaly.suggestedValue);
}

function canUserConfirmReplacement(anomaly: Anomaly) {
  if (anomaly.classification === "normal") return false;
  return (
    anomaly.suggestedAction !== "pass" &&
    anomaly.suggestedAction !== "exclude_from_lung_cancer_judgement"
  );
}

function suggestedInputValue(anomaly: Anomaly) {
  if (anomaly.classification === "normal") return "";
  return anomaly.suggestedValue || anomaly.normalizedValue || "";
}

function suggestedCellValue(anomaly: Anomaly) {
  return anomaly.classification === "normal"
    ? "-"
    : suggestedInputValue(anomaly);
}

function currentManualValue(
  anomaly: Anomaly,
  replacements: Record<string, string>,
) {
  return replacements[anomaly.id] ?? suggestedInputValue(anomaly);
}

function normalizeReportKey(value: string) {
  return value
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9\u4e00-\u9fa5]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();
}

function findCandidateMapping(
  anomaly: Anomaly,
  mappings: CandidateCodeMapping[] = [],
) {
  const anomalyColumn = normalizeReportKey(anomaly.column);
  const anomalyRuleKey = normalizeReportKey(anomaly.ruleKey ?? "");
  const suggested = suggestedInputValue(anomaly);
  return mappings.find((mapping) => {
    if (mapping.rowIndex !== anomaly.rowIndex) return false;
    const mappingField = normalizeReportKey(mapping.field);
    const mappingCanonical = normalizeReportKey(mapping.canonicalField);
    const fieldMatches =
      mappingField === anomalyColumn ||
      mappingCanonical === anomalyColumn ||
      (anomalyRuleKey && mappingCanonical === anomalyRuleKey);
    const valueMatches =
      !suggested ||
      mapping.candidateCode === suggested ||
      mapping.originalValue === (anomaly.originalValue ?? anomaly.value);
    return fieldMatches && valueMatches;
  });
}

function reviewStatusFor(anomaly: Anomaly, selected: Set<string>) {
  if (selected.has(anomaly.id) && canUserConfirmReplacement(anomaly)) {
    return "confirmed";
  }
  if (anomaly.requiresReview) return "pending_review";
  return "not_applied";
}

function reviewDecisionFor(
  anomaly: Anomaly,
  replacements: Record<string, string>,
  selected: Set<string>,
) {
  if (!selected.has(anomaly.id) || !canUserConfirmReplacement(anomaly)) {
    return anomaly.requiresReview ? "pending" : "not_selected";
  }
  const suggested = suggestedInputValue(anomaly);
  const manual = currentManualValue(anomaly, replacements);
  return manual && manual !== suggested
    ? "manual_corrected"
    : "accept_suggestion";
}

function operationType(anomaly: Anomaly) {
  if (anomaly.suggestedAction === "candidate_code")
    return "candidate_code_generated";
  if (anomaly.suggestedAction === "standardize") return "value_standardized";
  if (anomaly.suggestedAction === "review") return "manual_review_required";
  if (anomaly.suggestedAction === "block") return "value_blocked";
  if (anomaly.suggestedAction === "mask") return "value_masked";
  if (anomaly.severity === "high" || anomaly.severity === "medium") {
    return "anomaly_detected";
  }
  return "quality_recorded";
}

function qcCategory(anomaly: Anomaly) {
  if (anomaly.classification === "error") return "explicit_error";
  if (anomaly.classification === "exception") return "manual_review_required";
  if (anomaly.classification === "normal") return "standard_usable";
  if (
    anomaly.suggestedAction === "block" ||
    anomaly.suggestedAction === "mask" ||
    anomaly.severity === "error"
  ) {
    return "explicit_error";
  }
  if (
    anomaly.requiresReview ||
    anomaly.suggestedAction === "review" ||
    anomaly.severity === "warning" ||
    anomaly.severity === "high" ||
    anomaly.severity === "medium"
  ) {
    return "manual_review_required";
  }
  if (
    anomaly.suggestedAction === "standardize" ||
    anomaly.suggestedAction === "candidate_code" ||
    Boolean(suggestedInputValue(anomaly))
  ) {
    return "standardization_needed";
  }
  return "standard_usable";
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
  return (
    anomaly.severity === "info" || anomaly.suggestedAction === "standardize"
  );
}

type IssueFilter = "error" | "exception" | "other" | "normal" | "all";

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (username.trim() === LOGIN_USERNAME && password === LOGIN_PASSWORD) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, "true");
      setError("");
      onLogin();
      return;
    }
    setError("用户名或密码不正确");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f7f9] px-5 text-[#17232b]">
      <section className="w-full max-w-md border border-[#d9e2e6] bg-white p-8 shadow-xl">
        <div>
          <p className="text-sm font-semibold text-[#14766f]">医保数据清洗台</p>
          <h1 className="mt-2 text-2xl font-semibold">登录</h1>
        </div>

        <form className="mt-8 space-y-5" onSubmit={submitLogin}>
          <label className="block text-sm font-medium">
            用户名
            <input
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setError("");
              }}
              autoComplete="username"
              className="mt-2 h-11 w-full border border-[#cbd6db] bg-white px-3 transition outline-none focus:border-[#14766f]"
            />
          </label>

          <label className="block text-sm font-medium">
            密码
            <input
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              type="password"
              autoComplete="current-password"
              className="mt-2 h-11 w-full border border-[#cbd6db] bg-white px-3 transition outline-none focus:border-[#14766f]"
            />
          </label>

          {error && (
            <p className="border-l-4 border-[#c04444] bg-[#fff3f2] px-3 py-2 text-sm text-[#8d2929]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="h-11 w-full bg-[#14766f] px-5 font-semibold text-white transition hover:bg-[#0f5e59]"
          >
            登录
          </button>
        </form>
      </section>
    </main>
  );
}

function AppContent({ onLogout }: { onLogout: () => void }) {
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
  const [issueFilter, setIssueFilter] = useState<IssueFilter>("all");

  const groupedAnomalies = useMemo(() => {
    const groups = new Map<string, Anomaly[]>();
    const visible = (analysis?.anomalies ?? []).filter((anomaly) => {
      if (issueFilter === "all") return true;
      return anomaly.classification === issueFilter;
    });
    for (const anomaly of visible) {
      const candidate = findCandidateMapping(
        anomaly,
        analysis?.candidateCodeMappings ?? [],
      );
      const groupKey =
        candidate?.canonicalField ?? anomaly.ruleKey ?? anomaly.column;
      groups.set(groupKey, [...(groups.get(groupKey) ?? []), anomaly]);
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
    setIssueFilter("all");
    setPhase("analyzing");

    try {
      const formData = new FormData();
      formData.set("file", file);
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      const created = await readJsonResponse<{
        taskId?: string;
        error?: string;
      }>(response, "创建分析任务失败");
      if (!response.ok) {
        throw new Error(created.error ?? "分析失败");
      }
      if (!created.taskId) throw new Error(created.error ?? "任务创建失败");

      setTaskId(created.taskId);
      let cursor = "0";
      let completedResult: AnalysisResponse | null = null;

      while (analysisRunRef.current === runId) {
        const taskResponse = await fetch(
          `/api/analyze/${created.taskId}?after=${cursor}`,
          { cache: "no-store" },
        );
        const task = await readJsonResponse<
          TaskResponse & {
            error?: string;
          }
        >(taskResponse, "读取任务日志失败");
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
    const actionable = analysis.anomalies.filter(isActionableReplacement);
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
          (anomaly) =>
            selected.has(anomaly.id) && isActionableReplacement(anomaly),
        )
        .map((anomaly) => ({
          rowIndex: anomaly.rowIndex,
          column: anomaly.column,
          value: currentManualValue(anomaly, replacements),
          suggestedValue: suggestedInputValue(anomaly),
          manualValue:
            currentManualValue(anomaly, replacements) ===
            suggestedInputValue(anomaly)
              ? ""
              : currentManualValue(anomaly, replacements),
          reason: anomaly.reason,
          ...(anomaly.ruleKey ? { ruleKey: anomaly.ruleKey } : {}),
          ...(anomaly.rule ? { rule: anomaly.rule } : {}),
          ...(anomaly.ruleExplain ? { ruleExplain: anomaly.ruleExplain } : {}),
          ...(anomaly.ruleType ? { ruleType: anomaly.ruleType } : {}),
          ...(anomaly.classification
            ? { classification: anomaly.classification }
            : {}),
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
          ...(anomaly.sourceDocument
            ? { sourceDocument: anomaly.sourceDocument }
            : {}),
          ...(anomaly.sourceSection
            ? { sourceSection: anomaly.sourceSection }
            : {}),
          ...(anomaly.codeVersion ? { codeVersion: anomaly.codeVersion } : {}),
          ...(anomaly.mappingRuleId
            ? { mappingRuleId: anomaly.mappingRuleId }
            : {}),
          ...(anomaly.mappingRuleVersion
            ? { mappingRuleVersion: anomaly.mappingRuleVersion }
            : {}),
          ...(anomaly.valueSet ? { valueSet: anomaly.valueSet } : {}),
          ...(anomaly.evidenceReferenceIds
            ? { evidenceReferenceIds: anomaly.evidenceReferenceIds }
            : {}),
          ...(anomaly.ruleCategory
            ? { ruleCategory: anomaly.ruleCategory }
            : {}),
          ...(anomaly.severityBasis
            ? { severityBasis: anomaly.severityBasis }
            : {}),
          ...(anomaly.agentReason
            ? { agentReviewReason: anomaly.agentReason }
            : {}),
          ...(anomaly.governanceSource
            ? { governanceSource: anomaly.governanceSource }
            : {}),
        }));
      const response = await fetch("/api/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskId: analysis.taskId,
          sourceFileName: analysis.fileName,
          csv: analysis.csv,
          replacements: replacementsToApply,
        }),
      });
      const result = await readJsonResponse<
        ProcessResponse & {
          error?: string;
        }
      >(response, "处理失败");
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
    const headers = [...SIMPLIFIED_QUALITY_CSV_HEADERS];
    const lines = [
      headers.join(","),
      ...analysis.anomalies.map((anomaly) => {
        const candidate = findCandidateMapping(
          anomaly,
          analysis.candidateCodeMappings ?? [],
        );
        const currentValue = currentManualValue(anomaly, replacements);
        const confirmed =
          selected.has(anomaly.id) && canUserConfirmReplacement(anomaly);
        const isFieldRename = anomaly.ruleCategory === "field_normalization";
        const sourceRowNumber = isFieldRename ? "" : String(anomaly.rowIndex + 2);
        const canonicalField =
          candidate?.canonicalField ?? anomaly.ruleKey ?? anomaly.column;
        const suggested = suggestedInputValue(anomaly);
        const standardValue = isFieldRename
          ? ""
          : confirmed
            ? currentValue
            : suggestedCellValue(anomaly) === "-"
              ? ""
              : suggested;
        const code =
          candidate?.candidateCode ??
          (anomaly.suggestedAction === "candidate_code" ? suggested : "");
        const source = [
          sourceForStandardField(canonicalField),
          anomaly.sourceDocument || candidate?.sourceDocument
            ? `规则文件=${anomaly.sourceDocument ?? candidate?.sourceDocument}`
            : "",
          anomaly.sourceSection || candidate?.sourceSection
            ? `章节=${anomaly.sourceSection ?? candidate?.sourceSection}`
            : "",
        ]
          .filter(Boolean)
          .join("；");
        return [
          sourceRowNumber,
          anomaly.column,
          canonicalField,
          isFieldRename ? "" : (anomaly.originalValue ?? anomaly.value),
          standardValue,
          code,
          source || "规则库未声明，待人工确认",
          confirmed ? "人工复查" : "AI填充",
        ]
          .map((value) => escapeQualityCsvCell(String(value ?? "")))
          .join(",");
      }),
    ];
    const blob = new Blob(["\uFEFF", `${lines.join("\r\n")}\r\n`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = analysis.fileName.replace(
      /\.csv$/i,
      "_quality_control.csv",
    );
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
          <div className="flex items-center gap-4">
            {phase !== "upload" && (
              <button
                type="button"
                onClick={reset}
                className="text-sm font-medium text-[#146c66] hover:text-[#0c4f4a]"
              >
                重新上传
              </button>
            )}
            <button
              type="button"
              onClick={onLogout}
              className="text-sm font-medium text-[#65757f] hover:text-[#17232b]"
            >
              退出登录
            </button>
          </div>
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
                  value={
                    analysis.issueMetrics?.totalIssues ??
                    analysis.anomalies.filter(isIssueAnomaly).length
                  }
                />
                <Metric
                  label="可处理项"
                  value={
                    analysis.anomalies.filter(isActionableReplacement).length
                  }
                />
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
                    默认展示全部分类；通过项和标准化提示不计入异常总数，也不会默认勾选。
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
                    analysis.anomalies.filter(isActionableReplacement).length
                      ? "取消全选"
                      : "选择全部"}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2 border-b border-[#e2e8eb] bg-[#f8fafb] p-4">
                {[
                  ["error", "错误值"],
                  ["exception", "异常值"],
                  ["other", "其他"],
                  ["normal", "正常值"],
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
                    <details key={column} className="group p-5 sm:p-6" open>
                      <summary className="mb-4 flex cursor-pointer list-none items-center gap-3">
                        <span className="grid h-6 w-6 shrink-0 place-items-center bg-[#eef3f4] text-[#14766f] transition-transform group-open:rotate-90">
                          ›
                        </span>
                        <h3 className="font-semibold">{column}</h3>
                        <span className="bg-[#eef2f4] px-2 py-1 text-xs text-[#596a74]">
                          {anomalies.length} 项
                        </span>
                      </summary>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[1040px] text-left text-sm">
                          <thead className="text-xs text-[#65757f]">
                            <tr>
                              <th className="w-12 pb-3 font-medium">处理</th>
                              <th className="w-24 pb-3 font-medium">位置</th>
                              <th className="w-48 pb-3 font-medium">
                                字段 / 分类
                              </th>
                              <th className="pb-3 font-medium">原始值</th>
                              <th className="w-52 pb-3 font-medium">
                                建议 / 人工值
                              </th>
                              <th className="w-52 pb-3 font-medium">
                                候选编码
                              </th>
                              <th className="pb-3 font-medium">
                                质控依据与血缘
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#edf1f3]">
                            {anomalies.map((anomaly) => {
                              const candidate = findCandidateMapping(
                                anomaly,
                                analysis.candidateCodeMappings ?? [],
                              );
                              const canonicalField =
                                candidate?.canonicalField ??
                                anomaly.ruleKey ??
                                anomaly.column;
                              const sourceRowNumber = anomaly.rowIndex + 2;
                              const sourceValue =
                                anomaly.originalValue ?? anomaly.value;
                              const auditText =
                                issueFilter === "all"
                                  ? sourceText(anomaly, candidate)
                                  : classificationProblemText(
                                      anomaly,
                                      candidate,
                                    );
                              const parentCellRef = `raw:${analysis.taskId}:row${sourceRowNumber}:${anomaly.column}`;
                              const childCellRef = `qc:${analysis.taskId}:row${sourceRowNumber}:${canonicalField}`;
                              return (
                                <tr key={anomaly.id} className="align-top">
                                  <td className="py-3">
                                    <input
                                      type="checkbox"
                                      checked={selected.has(anomaly.id)}
                                      disabled={
                                        !canUserConfirmReplacement(anomaly)
                                      }
                                      onChange={() => toggleAnomaly(anomaly.id)}
                                      className="h-4 w-4 accent-[#14766f]"
                                      aria-label={`处理第 ${sourceRowNumber} 行 ${anomaly.column}`}
                                    />
                                  </td>
                                  <td className="py-3 text-[#65757f]">
                                    <div className="font-medium text-[#17232b]">
                                      第 {sourceRowNumber} 行
                                    </div>
                                    <div className="mt-1 text-xs">
                                      {anomaly.column}
                                    </div>
                                  </td>
                                  <td className="py-3">
                                    <div className="font-semibold">
                                      {canonicalField}
                                    </div>
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                      <span
                                        className={`inline-block px-1.5 py-0.5 text-xs ${classificationClass(anomaly.classification)}`}
                                      >
                                        {classificationText(
                                          anomaly.classification,
                                        )}
                                      </span>
                                      <span className="inline-block bg-[#eef2f4] px-1.5 py-0.5 text-xs text-[#596a74]">
                                        {ruleTypeText(anomaly.ruleType)}
                                      </span>
                                      <span className="inline-block bg-[#eef2f4] px-1.5 py-0.5 text-xs text-[#596a74]">
                                        {actionText(anomaly.suggestedAction)}
                                      </span>
                                    </div>
                                  </td>
                                  <td className="py-3 font-medium">
                                    {sourceValue || "空值"}
                                  </td>
                                  <td className="py-3">
                                    {anomaly.classification === "normal" ? (
                                      <span className="text-[#8b989f]">-</span>
                                    ) : (
                                      <input
                                        value={currentManualValue(
                                          anomaly,
                                          replacements,
                                        )}
                                        disabled={
                                          !canUserConfirmReplacement(anomaly)
                                        }
                                        onChange={(event) =>
                                          setReplacements((current) => ({
                                            ...current,
                                            [anomaly.id]: event.target.value,
                                          }))
                                        }
                                        className="h-9 w-full border border-[#cbd6db] bg-white px-3 outline-none focus:border-[#14766f] disabled:bg-[#f1f4f5] disabled:text-[#8b989f]"
                                      />
                                    )}
                                    {suggestedInputValue(anomaly) && (
                                      <p className="mt-1 text-xs text-[#65757f]">
                                        系统建议：{suggestedInputValue(anomaly)}
                                      </p>
                                    )}
                                  </td>
                                  <td className="py-3">
                                    {candidate ? (
                                      <div>
                                        <div className="inline-flex min-h-7 items-center border border-[#b9d8d3] bg-[#eef8f6] px-2 font-mono text-sm font-semibold text-[#0d625c]">
                                          {candidate.candidateCode}
                                        </div>
                                        <p className="mt-1 text-xs text-[#596a74]">
                                          {candidate.normalizedMeaning}
                                        </p>
                                        <p className="mt-1 text-xs text-[#87949b]">
                                          {candidate.sourceName}
                                        </p>
                                      </div>
                                    ) : (
                                      <span className="text-[#a2adb2]">-</span>
                                    )}
                                  </td>
                                  <td className="max-w-xl py-3 pr-5 text-[#65757f]">
                                    <p className="whitespace-pre-wrap">
                                      {auditText}
                                    </p>
                                    {anomaly.agentReason && (
                                      <p className="mt-2 border-l-2 border-[#cbd6db] pl-2 text-xs">
                                        Agent：{anomaly.agentReason}
                                      </p>
                                    )}
                                    <div className="mt-2 grid gap-1 font-mono text-[11px] text-[#87949b]">
                                      <span>{parentCellRef}</span>
                                      <span>{childCellRef}</span>
                                      <span>{operationType(anomaly)}</span>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </details>
                  ))}
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-[#e2e8eb] bg-[#f8fafb] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <p className="text-sm text-[#65757f]">
                  页面已直接展示质控依据、候选编码和血缘引用；CSV
                  仅用于审计留档。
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
                    已显示全部 {processed.rowCount} 行。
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

function ExpressionIndicatorButton({
  active,
  onClick,
  label,
  value,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  value?: string;
}) {
  const title = active && value?.trim() ? value : label;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-grid h-5 w-5 shrink-0 place-items-center rounded-full border text-xs leading-none font-bold transition ${
        active
          ? "border-[#b45309] bg-[#fff7ed] text-[#b45309] hover:bg-[#ffedd5]"
          : "border-[#9aa8af] bg-white text-[#65757f] hover:border-[#14766f] hover:text-[#14766f]"
      }`}
      aria-label={label}
      title={title}
    >
      {active ? "!" : "?"}
    </button>
  );
}

function RuleExpressionDialog({
  title,
  label,
  initialValue,
  placeholder,
  sourceText,
  saving,
  generating,
  onCancel,
  onSave,
  onSmartFormula,
}: {
  title: string;
  label: string;
  initialValue: string;
  placeholder: string;
  sourceText?: string;
  saving: boolean;
  generating: boolean;
  onCancel: () => void;
  onSave: (value: string) => void;
  onSmartFormula?: (currentValue: string) => Promise<string>;
}) {
  const [value, setValue] = useState(initialValue);
  const [formulaError, setFormulaError] = useState("");

  useEffect(() => {
    setValue(initialValue);
    setFormulaError("");
  }, [initialValue]);

  async function generateFormula() {
    if (!onSmartFormula) return;
    setFormulaError("");
    try {
      const formula = await onSmartFormula(value);
      setValue(formula);
    } catch (caught) {
      setFormulaError(
        caught instanceof Error ? caught.message : "智能公式生成失败",
      );
    }
  }

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 p-4">
      <section className="flex max-h-full w-full max-w-xl flex-col overflow-hidden bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#dce4e8] p-4">
          <div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-xs text-[#65757f]">
              空表达式不会参与规则判断；保存后按钮会按是否填写显示 ? 或 !。
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="px-2 text-2xl leading-none text-[#65757f]"
            aria-label="关闭表达式弹窗"
          >
            ×
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          <label className="block border border-[#dce4e8] bg-[#fbfcfd] p-3 text-sm font-medium">
            <span className="flex items-center justify-between gap-3">
              <span>{label}</span>
              <span
                className={`shrink-0 px-2 py-0.5 text-xs font-semibold ${
                  value.trim()
                    ? "bg-[#fff7ed] text-[#b45309]"
                    : "bg-[#eef2f4] text-[#65757f]"
                }`}
              >
                {value.trim() ? "已添加" : "未设置"}
              </span>
            </span>
            <textarea
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder={placeholder}
              rows={5}
              className="mt-2 w-full resize-y border border-[#cbd6db] bg-white px-3 py-2 font-mono text-sm outline-none focus:border-[#14766f]"
            />
            {sourceText && (
              <p className="mt-2 text-xs leading-5 whitespace-pre-wrap text-[#65757f]">
                来源范围：{sourceText}
              </p>
            )}
            {formulaError && (
              <p className="mt-2 bg-[#fff3f2] p-2 text-xs text-[#8d2929]">
                {formulaError}
              </p>
            )}
          </label>
        </div>

        <footer className="flex justify-end gap-2 border-t border-[#dce4e8] bg-[#f8fafb] p-4">
          {onSmartFormula && (
            <button
              type="button"
              disabled={saving || generating}
              onClick={() => void generateFormula()}
              className="mr-auto h-10 border border-[#14766f] px-4 font-semibold text-[#14766f] disabled:border-[#9aa8af] disabled:text-[#8b989f]"
            >
              {generating ? "生成中..." : "智能公式"}
            </button>
          )}
          <button
            type="button"
            onClick={onCancel}
            className="h-10 border border-[#cbd6db] px-4"
          >
            取消
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => onSave(value)}
            className="h-10 bg-[#14766f] px-5 font-semibold text-white disabled:bg-[#7fa6a2]"
          >
            {saving ? "保存中..." : "保存表达式"}
          </button>
        </footer>
      </section>
    </div>
  );
}

function RuleManager() {
  const [open, setOpen] = useState(false);
  const [rules, setRules] = useState<RuleRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [panelSize, setPanelSize] = useState<RulePanelSize>(
    DEFAULT_RULE_PANEL_SIZE,
  );
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<RuleFormState>(createEmptyRuleForm);
  const [expressionEditor, setExpressionEditor] = useState<{
    target: "form" | number;
    key: keyof RuleExpressionFields;
    title: string;
    value: string;
    label: string;
    placeholder: string;
    sourceText?: string;
    fieldName?: string;
  } | null>(null);
  const [expressionSaving, setExpressionSaving] = useState(false);
  const [formulaGenerating, setFormulaGenerating] = useState(false);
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
  const resizeRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    width: number;
    height: number;
  } | null>(null);

  function clampPanelSize(size: RulePanelSize) {
    if (typeof window === "undefined") return size;
    const availableWidth = Math.max(320, window.innerWidth - 24);
    const availableHeight = Math.max(360, window.innerHeight - 24);
    return {
      width: Math.max(
        Math.min(640, availableWidth),
        Math.min(availableWidth, size.width),
      ),
      height: Math.max(
        Math.min(440, availableHeight),
        Math.min(availableHeight, size.height),
      ),
    };
  }

  function readSavedPanelSize() {
    try {
      const saved = window.localStorage.getItem(RULE_PANEL_SIZE_STORAGE_KEY);
      if (!saved) return DEFAULT_RULE_PANEL_SIZE;
      const parsed = JSON.parse(saved) as Partial<RulePanelSize>;
      if (
        typeof parsed.width !== "number" ||
        typeof parsed.height !== "number"
      ) {
        return DEFAULT_RULE_PANEL_SIZE;
      }
      return clampPanelSize({ width: parsed.width, height: parsed.height });
    } catch {
      return DEFAULT_RULE_PANEL_SIZE;
    }
  }

  function savePanelSize(size: RulePanelSize) {
    window.localStorage.setItem(
      RULE_PANEL_SIZE_STORAGE_KEY,
      JSON.stringify(size),
    );
  }

  function normalizeRuleRecord(value: unknown): RuleRecord | null {
    if (!value || typeof value !== "object") return null;
    const record = value as Record<string, unknown>;
    const id = Number(record.id);
    const enName =
      typeof record.enName === "string"
        ? record.enName
        : typeof record.key === "string"
          ? record.key
          : "";
    const zhName =
      typeof record.zhName === "string"
        ? record.zhName
        : typeof record.explain === "string"
          ? record.explain
          : "";
    if (!Number.isInteger(id) || !enName || !zhName) return null;
    return {
      id,
      enName,
      zhName,
      significance:
        typeof record.significance === "string" ? record.significance : null,
      errorRange:
        typeof record.errorRange === "string" ? record.errorRange : null,
      exceptionRange:
        typeof record.exceptionRange === "string"
          ? record.exceptionRange
          : null,
      normalRange:
        typeof record.normalRange === "string"
          ? record.normalRange
          : typeof record.rule === "string"
            ? record.rule
            : null,
      suggestion:
        typeof record.suggestion === "string" ? record.suggestion : null,
      errorExpression:
        typeof record.errorExpression === "string"
          ? record.errorExpression
          : "",
      exceptionExpression:
        typeof record.exceptionExpression === "string"
          ? record.exceptionExpression
          : "",
      normalExpression:
        typeof record.normalExpression === "string"
          ? record.normalExpression
          : "",
      suggestionValue:
        typeof record.suggestionValue === "string"
          ? record.suggestionValue
          : "",
      createdAt: typeof record.createdAt === "string" ? record.createdAt : "",
      updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : "",
    };
  }

  async function loadRules() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/rules", { cache: "no-store" });
      const result = await readJsonResponse<unknown>(response, "读取规则失败");
      if (!response.ok) {
        const errorResult = result as { error?: string };
        throw new Error(errorResult.error ?? "读取规则失败");
      }
      const nextRules = Array.isArray(result)
        ? result
            .map((rule) => normalizeRuleRecord(rule))
            .filter((rule): rule is RuleRecord => Boolean(rule))
        : [];
      setRules(nextRules);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "读取规则失败");
    } finally {
      setLoading(false);
    }
  }

  async function showPanel() {
    setPanelSize(readSavedPanelSize());
    setOpen(true);
    await loadRules();
  }

  function resetForm() {
    setEditingId(null);
    setForm(createEmptyRuleForm());
    setError("");
  }

  function openFormExpressionEditor(key: keyof RuleExpressionFields) {
    const item = ruleExpressionItem(key);
    setExpressionEditor({
      target: "form",
      key,
      title: editingId
        ? `编辑当前规则${item.label}`
        : `添加当前规则${item.label}`,
      value: form[key],
      label: item.label,
      placeholder: item.placeholder,
      sourceText: item.rangeKey ? form[item.rangeKey] : "",
      fieldName: form.enName,
    });
  }

  function openRuleExpressionEditor(
    rule: RuleRecord,
    key: keyof RuleExpressionFields,
  ) {
    const item = ruleExpressionItem(key);
    setExpressionEditor({
      target: rule.id,
      key,
      title: `${rule.enName} ${item.label}`,
      value: rule[key],
      label: item.label,
      placeholder: item.placeholder,
      sourceText: item.rangeKey ? (rule[item.rangeKey] ?? "") : "",
      fieldName: rule.enName,
    });
  }

  async function generateSmartFormula() {
    if (!expressionEditor?.sourceText?.trim()) {
      throw new Error("请先填写对应的范围说明");
    }
    if (expressionEditor.key === "suggestionValue") {
      throw new Error("建议值不支持智能公式");
    }

    setFormulaGenerating(true);
    try {
      const response = await fetch("/api/rules/formula", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fieldName: expressionEditor.fieldName ?? "",
          expressionKind: expressionEditor.key,
          rangeText: expressionEditor.sourceText,
        }),
      });
      const result = await readJsonResponse<{
        formula?: string;
        error?: string;
      }>(response, "智能公式生成失败");
      if (!response.ok) throw new Error(result.error ?? "智能公式生成失败");
      if (!result.formula?.trim()) throw new Error("智能公式生成结果为空");
      return result.formula.trim();
    } finally {
      setFormulaGenerating(false);
    }
  }

  async function saveExpression(value: string) {
    if (!expressionEditor) return;
    if (expressionEditor.target === "form") {
      setForm((current) => ({ ...current, [expressionEditor.key]: value }));
      setExpressionEditor(null);
      return;
    }

    const rule = rules.find((item) => item.id === expressionEditor.target);
    if (!rule) return;
    const nextExpressions: RuleExpressionFields = {
      errorExpression: rule.errorExpression,
      exceptionExpression: rule.exceptionExpression,
      normalExpression: rule.normalExpression,
      suggestionValue: rule.suggestionValue,
      [expressionEditor.key]: value,
    };
    setExpressionSaving(true);
    setError("");
    try {
      const response = await fetch(`/api/rules/${rule.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enName: rule.enName,
          zhName: rule.zhName,
          significance: rule.significance ?? "",
          errorRange: rule.errorRange ?? "",
          exceptionRange: rule.exceptionRange ?? "",
          normalRange: rule.normalRange ?? "",
          suggestion: rule.suggestion ?? "",
          ...nextExpressions,
        }),
      });
      const result = await readJsonResponse<
        RuleRecord & {
          error?: string;
        }
      >(response, "保存表达式失败");
      if (!response.ok) throw new Error(result.error ?? "保存表达式失败");
      setExpressionEditor(null);
      await loadRules();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "保存表达式失败");
    } finally {
      setExpressionSaving(false);
    }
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
      const result = await readJsonResponse<
        RuleRecord & {
          error?: string;
        }
      >(response, "保存规则失败");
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
    if (!window.confirm(`确认删除规则“${rule.enName}”？`)) return;
    setError("");
    try {
      const response = await fetch(`/api/rules/${rule.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const result = await readJsonResponse<{ error?: string }>(
          response,
          "删除规则失败",
        );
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

  function startResize(event: ReactPointerEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      width: panelSize.width,
      height: panelSize.height,
    };
  }

  function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
    const resize = resizeRef.current;
    if (resize?.pointerId !== event.pointerId) return;
    const nextSize = clampPanelSize({
      width: resize.width + event.clientX - resize.startX,
      height: resize.height + event.clientY - resize.startY,
    });
    setPanelSize(nextSize);
  }

  function endResize(event: ReactPointerEvent<HTMLButtonElement>) {
    const resize = resizeRef.current;
    if (resize?.pointerId !== event.pointerId) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    resizeRef.current = null;
    const nextSize = clampPanelSize({
      width: resize.width + event.clientX - resize.startX,
      height: resize.height + event.clientY - resize.startY,
    });
    setPanelSize(nextSize);
    savePanelSize(nextSize);
  }

  return (
    <>
      <button
        type="button"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        className="fixed z-40 grid h-16 w-16 touch-none place-items-center rounded-full border border-[#14766f]/30 bg-white/20 text-[#14766f] shadow-[0_14px_35px_rgba(20,118,111,0.18)] backdrop-blur-md transition select-none hover:scale-105 hover:bg-white/35"
        style={
          position
            ? { left: position.x, top: position.y }
            : { right: 48, bottom: 48 }
        }
        aria-label="打开规则库设置，可拖动"
      >
        <span className="absolute inset-0 rounded-full border border-[#14766f]/25 bg-[#14766f]/10 motion-safe:animate-ping" />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="relative h-9 w-9 motion-safe:animate-pulse"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-3 sm:p-6">
          <section
            className="relative flex max-h-full max-w-full flex-col overflow-hidden bg-white shadow-2xl"
            style={{
              width: panelSize.width,
              height: panelSize.height,
            }}
          >
            <header className="flex items-start justify-between border-b border-[#dce4e8] p-5">
              <div>
                <h2 className="text-xl font-semibold">规则库设置</h2>
                <p className="mt-1 text-sm text-[#65757f]">
                  英文字段名必须与 CSV 表头完全一致，命中后参与字段规则复核。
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

            <div className="grid min-h-0 flex-1 md:grid-cols-[360px_1fr]">
              <form
                className="min-h-0 overflow-y-auto border-b border-[#dce4e8] bg-[#f8fafb] p-5 md:border-r md:border-b-0"
                onSubmit={(event) => {
                  event.preventDefault();
                  void saveRule();
                }}
              >
                <h3 className="font-semibold">
                  {editingId ? "编辑规则" : "新增规则"}
                </h3>
                <label className="mt-4 block text-sm font-medium">
                  英文字段名
                  <input
                    value={form.enName}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        enName: event.target.value,
                      }))
                    }
                    placeholder="例如：PatientID"
                    className="mt-1.5 h-10 w-full border border-[#cbd6db] bg-white px-3 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  中文意思
                  <input
                    value={form.zhName}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        zhName: event.target.value,
                      }))
                    }
                    placeholder="例如：患者编号"
                    className="mt-1.5 h-10 w-full border border-[#cbd6db] bg-white px-3 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  字段意义
                  <textarea
                    value={form.significance}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        significance: event.target.value,
                      }))
                    }
                    placeholder="描述字段含义和治理价值"
                    rows={3}
                    className="mt-1.5 w-full resize-y rounded-md border border-[#cbd6db] bg-white px-3 py-2 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  <span className="flex items-center gap-1.5">
                    错误值范围
                    <ExpressionIndicatorButton
                      active={Boolean(form.errorExpression.trim())}
                      onClick={() =>
                        openFormExpressionEditor("errorExpression")
                      }
                      label={
                        form.errorExpression.trim()
                          ? "查看错误值表达式"
                          : "添加错误值表达式"
                      }
                      value={form.errorExpression}
                    />
                  </span>
                  <textarea
                    value={form.errorRange}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        errorRange: event.target.value,
                      }))
                    }
                    placeholder="例如：小于 0、格式不符合编码规则"
                    rows={3}
                    className="mt-1.5 w-full resize-y rounded-md border border-[#cbd6db] bg-white px-3 py-2 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  <span className="flex items-center gap-1.5">
                    异常值范围
                    <ExpressionIndicatorButton
                      active={Boolean(form.exceptionExpression.trim())}
                      onClick={() =>
                        openFormExpressionEditor("exceptionExpression")
                      }
                      label={
                        form.exceptionExpression.trim()
                          ? "查看异常值表达式"
                          : "添加异常值表达式"
                      }
                      value={form.exceptionExpression}
                    />
                  </span>
                  <textarea
                    value={form.exceptionRange}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        exceptionRange: event.target.value,
                      }))
                    }
                    placeholder="例如：超出合理业务区间但需人工确认"
                    rows={3}
                    className="mt-1.5 w-full resize-y rounded-md border border-[#cbd6db] bg-white px-3 py-2 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  <span className="flex items-center gap-1.5">
                    正常值范围
                    <ExpressionIndicatorButton
                      active={Boolean(form.normalExpression.trim())}
                      onClick={() =>
                        openFormExpressionEditor("normalExpression")
                      }
                      label={
                        form.normalExpression.trim()
                          ? "查看正常值表达式"
                          : "添加正常值表达式"
                      }
                      value={form.normalExpression}
                    />
                  </span>
                  <textarea
                    value={form.normalRange}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        normalRange: event.target.value,
                      }))
                    }
                    placeholder="例如：0 到 100，或合法枚举集合"
                    rows={3}
                    className="mt-1.5 w-full resize-y rounded-md border border-[#cbd6db] bg-white px-3 py-2 outline-none focus:border-[#14766f]"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium">
                  <span className="flex items-center gap-1.5">
                    系统审查建议
                    <ExpressionIndicatorButton
                      active={Boolean(form.suggestionValue.trim())}
                      onClick={() =>
                        openFormExpressionEditor("suggestionValue")
                      }
                      label={
                        form.suggestionValue.trim()
                          ? "查看建议值表达式"
                          : "添加建议值表达式"
                      }
                      value={form.suggestionValue}
                    />
                  </span>
                  <textarea
                    value={form.suggestion}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        suggestion: event.target.value,
                      }))
                    }
                    placeholder="描述命中规则后的处理建议"
                    rows={3}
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
                              {rule.enName}
                            </h4>
                            <p className="mt-1 text-sm text-[#65757f]">
                              {rule.zhName}
                            </p>
                            <dl className="mt-3 space-y-2 text-xs leading-5 text-[#465861]">
                              {rule.significance && (
                                <div>
                                  <dt className="font-semibold">字段意义</dt>
                                  <dd className="whitespace-pre-wrap">
                                    {rule.significance}
                                  </dd>
                                </div>
                              )}
                              {rule.errorRange && (
                                <div>
                                  <dt className="flex items-center gap-1.5 font-semibold text-[#9f3030]">
                                    错误值范围
                                    <ExpressionIndicatorButton
                                      active={Boolean(
                                        rule.errorExpression.trim(),
                                      )}
                                      onClick={() =>
                                        openRuleExpressionEditor(
                                          rule,
                                          "errorExpression",
                                        )
                                      }
                                      label={
                                        rule.errorExpression.trim()
                                          ? "查看错误值表达式"
                                          : "添加错误值表达式"
                                      }
                                      value={rule.errorExpression}
                                    />
                                  </dt>
                                  <dd className="whitespace-pre-wrap">
                                    {rule.errorRange}
                                  </dd>
                                </div>
                              )}
                              {rule.exceptionRange && (
                                <div>
                                  <dt className="flex items-center gap-1.5 font-semibold text-[#8a5a08]">
                                    异常值范围
                                    <ExpressionIndicatorButton
                                      active={Boolean(
                                        rule.exceptionExpression.trim(),
                                      )}
                                      onClick={() =>
                                        openRuleExpressionEditor(
                                          rule,
                                          "exceptionExpression",
                                        )
                                      }
                                      label={
                                        rule.exceptionExpression.trim()
                                          ? "查看异常值表达式"
                                          : "添加异常值表达式"
                                      }
                                      value={rule.exceptionExpression}
                                    />
                                  </dt>
                                  <dd className="whitespace-pre-wrap">
                                    {rule.exceptionRange}
                                  </dd>
                                </div>
                              )}
                              {rule.normalRange && (
                                <div>
                                  <dt className="flex items-center gap-1.5 font-semibold text-[#0d625c]">
                                    正常值范围
                                    <ExpressionIndicatorButton
                                      active={Boolean(
                                        rule.normalExpression.trim(),
                                      )}
                                      onClick={() =>
                                        openRuleExpressionEditor(
                                          rule,
                                          "normalExpression",
                                        )
                                      }
                                      label={
                                        rule.normalExpression.trim()
                                          ? "查看正常值表达式"
                                          : "添加正常值表达式"
                                      }
                                      value={rule.normalExpression}
                                    />
                                  </dt>
                                  <dd className="whitespace-pre-wrap">
                                    {rule.normalRange}
                                  </dd>
                                </div>
                              )}
                              {rule.suggestion && (
                                <div className="bg-[#f4f7f8] p-2 text-[#65757f]">
                                  <dt className="flex items-center gap-1.5 font-semibold">
                                    系统审查建议
                                    <ExpressionIndicatorButton
                                      active={Boolean(
                                        rule.suggestionValue.trim(),
                                      )}
                                      onClick={() =>
                                        openRuleExpressionEditor(
                                          rule,
                                          "suggestionValue",
                                        )
                                      }
                                      label={
                                        rule.suggestionValue.trim()
                                          ? "查看建议值表达式"
                                          : "添加建议值表达式"
                                      }
                                      value={rule.suggestionValue}
                                    />
                                  </dt>
                                  <dd className="whitespace-pre-wrap">
                                    {rule.suggestion}
                                  </dd>
                                </div>
                              )}
                            </dl>
                          </div>
                          <div className="flex shrink-0 gap-2 text-sm">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(rule.id);
                                setForm({
                                  enName: rule.enName,
                                  zhName: rule.zhName,
                                  significance: rule.significance ?? "",
                                  errorRange: rule.errorRange ?? "",
                                  exceptionRange: rule.exceptionRange ?? "",
                                  normalRange: rule.normalRange ?? "",
                                  suggestion: rule.suggestion ?? "",
                                  errorExpression: rule.errorExpression,
                                  exceptionExpression: rule.exceptionExpression,
                                  normalExpression: rule.normalExpression,
                                  suggestionValue: rule.suggestionValue,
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
            <button
              type="button"
              onPointerDown={startResize}
              onPointerMove={moveResize}
              onPointerUp={endResize}
              onPointerCancel={endResize}
              className="absolute right-1 bottom-1 h-6 w-6 cursor-nwse-resize border-r-2 border-b-2 border-[#14766f]/45"
              aria-label="调整规则库窗口大小"
            />
            {expressionEditor && (
              <RuleExpressionDialog
                title={expressionEditor.title}
                label={expressionEditor.label}
                initialValue={expressionEditor.value}
                placeholder={expressionEditor.placeholder}
                sourceText={expressionEditor.sourceText}
                saving={expressionSaving}
                generating={formulaGenerating}
                onCancel={() => setExpressionEditor(null)}
                onSave={(value) => void saveExpression(value)}
                onSmartFormula={
                  expressionEditor.key === "suggestionValue"
                    ? undefined
                    : generateSmartFormula
                }
              />
            )}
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
      <span className="inline-flex min-h-7 min-w-7 items-center justify-center rounded-full border-2 border-[#dc2626] px-2 font-semibold text-[#b91c1c]">
        {value === "" ? "空" : (value ?? "空")}
      </span>
      <ChangeHelp change={change} />
    </span>
  );
}

function ChangeHelp({ change }: { change: ProcessChange }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="查看修改原因"
        className="grid h-5 w-5 place-items-center rounded-full border border-[#9aa8af] text-xs font-bold text-[#65757f]"
        onClick={() => setOpen(true)}
      >
        ?
      </button>
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="修改详情"
            onClick={() => setOpen(false)}
          >
            <section
              className="max-h-[85vh] w-full max-w-xl overflow-hidden bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <header className="flex items-center justify-between border-b border-[#dce4e8] p-4">
                <h3 className="font-semibold">修改详情</h3>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-2 text-2xl leading-none text-[#65757f]"
                  aria-label="关闭修改详情"
                >
                  ×
                </button>
              </header>
              <div className="max-h-[calc(85vh-72px)] overflow-y-auto p-4 text-sm leading-6 text-[#465861]">
                <ChangeDetails change={change} />
              </div>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}

function ChangeDetails({ change }: { change: ProcessChange }) {
  const metadata = sourceMetadataLines(change);

  return (
    <>
      <strong className="block text-[#17232b]">原值和现值</strong>
      <span className="block">原值：{change.originalValue || "空"}</span>
      <span className="block">现值：{change.currentValue || "空"}</span>
      <strong className="mt-3 block text-[#17232b]">修改原因</strong>
      <span className="block whitespace-pre-wrap">{change.reason}</span>
      {change.governanceSource && (
        <>
          <strong className="mt-3 block text-[#17232b]">规则来源</strong>
          {change.governanceSource.zhName && (
            <span className="block">
              中文意思：{change.governanceSource.zhName}
            </span>
          )}
          {change.governanceSource.significance && (
            <span className="block">
              字段意义：{change.governanceSource.significance}
            </span>
          )}
          {change.governanceSource.errorRange && (
            <span className="block">
              错误值范围：{change.governanceSource.errorRange}
            </span>
          )}
          {change.governanceSource.exceptionRange && (
            <span className="block">
              异常值范围：{change.governanceSource.exceptionRange}
            </span>
          )}
          {change.governanceSource.normalRange && (
            <span className="block">
              正常值范围：{change.governanceSource.normalRange}
            </span>
          )}
          {change.governanceSource.suggestion && (
            <span className="block">
              系统审查建议：{change.governanceSource.suggestion}
            </span>
          )}
        </>
      )}
      {change.rule && (
        <>
          <strong className="mt-3 block text-[#17232b]">
            规则 {change.ruleKey ? `(${change.ruleKey})` : ""}
          </strong>
          <span className="block whitespace-pre-wrap">{change.rule}</span>
        </>
      )}
      {change.ruleExplain && (
        <>
          <strong className="mt-3 block text-[#17232b]">规则说明</strong>
          <span className="block whitespace-pre-wrap">
            {change.ruleExplain}
          </span>
        </>
      )}
      {(change.suggestedAction !== undefined ||
        change.normalizedValue !== undefined ||
        change.evidence !== undefined ||
        change.requiresReview !== undefined ||
        metadata.length > 0) && (
        <>
          <strong className="mt-3 block text-[#17232b]">质控留痕</strong>
          {change.suggestedAction && (
            <span className="block">
              建议动作：
              {actionText(change.suggestedAction as Anomaly["suggestedAction"])}
            </span>
          )}
          {change.normalizedValue && (
            <span className="block">标准化解释：{change.normalizedValue}</span>
          )}
          {change.requiresReview !== undefined && (
            <span className="block">
              必须复核：{change.requiresReview ? "是" : "否"}
            </span>
          )}
          {change.evidence && (
            <span className="block">依据来源：{change.evidence}</span>
          )}
          {metadata.map((line) => (
            <span key={line} className="block font-mono text-xs">
              {line}
            </span>
          ))}
        </>
      )}
    </>
  );
}

export default function Home() {
  const [checkedAuth, setCheckedAuth] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    setAuthenticated(window.localStorage.getItem(AUTH_STORAGE_KEY) === "true");
    setCheckedAuth(true);
  }, []);

  function logout() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthenticated(false);
  }

  if (!checkedAuth) {
    return (
      <main
        className="min-h-screen bg-[#f4f7f9]"
        aria-label="正在检查登录状态"
      />
    );
  }

  if (!authenticated) {
    return <LoginScreen onLogin={() => setAuthenticated(true)} />;
  }

  return <AppContent onLogout={logout} />;
}
