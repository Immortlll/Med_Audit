import assert from "node:assert/strict";
import path from "node:path";
import { createJiti } from "jiti";

const root = path.resolve(import.meta.dirname, "..");
const jiti = createJiti(import.meta.url, {
  alias: {
    "~": path.join(root, "src"),
  },
});

const normalizationPath = path.join(
  root,
  "src",
  "lib",
  "medical-normalization",
  "pipeline.ts",
);
const headerPath = path.join(
  root,
  "src",
  "lib",
  "medical-normalization",
  "header.ts",
);
const qualityCsvPath = path.join(root, "src", "lib", "quality-csv.ts");

const { runMedicalNormalization } = await jiti.import(normalizationPath);
const { canonicalizeDomainHeader } = await jiti.import(headerPath);
const { SIMPLIFIED_QUALITY_CSV_HEADERS, stringifyQualityCsvRows } =
  await jiti.import(qualityCsvPath);

assert.equal(
  canonicalizeDomainHeader("lung_cancer", "lung_cancer"),
  "LUNG_CANCER_DIAGNOSIS_STATUS",
);
assert.equal(
  canonicalizeDomainHeader("LUNG_CANCER", "lung_cancer"),
  "LUNG_CANCER_DIAGNOSIS_STATUS",
);
assert.equal(canonicalizeDomainHeader("diagnosis_status", "lung_cancer"), "LUNG_CANCER_DIAGNOSIS_STATUS");
assert.equal(canonicalizeDomainHeader("gender", "lung_cancer"), "SEX_CODE");
assert.equal(canonicalizeDomainHeader("sex", "lung_cancer"), "SEX_CODE");
assert.equal(canonicalizeDomainHeader("COUGHING", "lung_cancer"), "COUGH");
assert.equal(canonicalizeDomainHeader("img_sn", "lung_cancer"), null);
assert.equal(canonicalizeDomainHeader("clnc_diag", "lung_cancer"), null);

const parsed = {
  headers: [
    "lung_cancer",
    "gender",
    "COUGHING",
    "unknown_status",
    "diagnosis_status",
  ],
  rows: [
    {
      lung_cancer: "确诊",
      gender: "女",
      COUGHING: "Yes",
      unknown_status: "1",
      diagnosis_status: "疑似",
    },
    {
      lung_cancer: "No",
      gender: "M",
      COUGHING: "No",
      unknown_status: "2",
      diagnosis_status: "待排",
    },
  ],
};

const result = runMedicalNormalization(parsed, "lung_cancer");

function findFinding(column, rowIndex, action) {
  return result.findings.find(
    (finding) =>
      finding.column === column &&
      finding.rowIndex === rowIndex &&
      (!action || finding.suggestedAction === action),
  );
}

assert.equal(
  findFinding("lung_cancer", 0, "standardize_header")?.canonicalField,
  "LUNG_CANCER_DIAGNOSIS_STATUS",
);
assert.equal(findFinding("gender", 0, "standardize_header")?.canonicalField, "SEX_CODE");
assert.equal(findFinding("COUGHING", 0, "standardize_header")?.canonicalField, "COUGH");
assert.equal(findFinding("lung_cancer", 0, "candidate_code")?.suggestedValue, "1");
assert.equal(findFinding("lung_cancer", 1, "candidate_code")?.suggestedValue, "2");
assert.equal(findFinding("gender", 0, "candidate_code")?.suggestedValue, "2");
assert.equal(findFinding("gender", 1, "candidate_code")?.suggestedValue, "1");
assert.equal(findFinding("COUGHING", 0, "candidate_code")?.suggestedValue, "1");
assert.equal(findFinding("COUGHING", 1, "candidate_code")?.suggestedValue, "2");

const uncertain = findFinding("diagnosis_status", 0, "review");
assert.equal(uncertain?.requiresReview, true);
assert.equal(uncertain?.suggestedValue, "");
assert.equal(
  result.findings.some(
    (finding) =>
      finding.column === "unknown_status" && finding.suggestedValue === "1",
  ),
  false,
);

assert.deepEqual([...SIMPLIFIED_QUALITY_CSV_HEADERS], [
  "行号",
  "原始属性",
  "统一后的属性名称",
  "原始值",
  "标准值",
  "编码",
  "来源",
  "动作",
]);

const csv = stringifyQualityCsvRows([
  ["", "lung_cancer", "LUNG_CANCER_DIAGNOSIS_STATUS", "", "", "", "[R2] 指南", "AI填充"],
  ["2", "gender", "SEX_CODE", "女", "2", "2", "[R4] 数据字典", "人工复查"],
  ["3", "note", "NOTE", "NULL", "含,逗号\n和换行", "", "规则库未声明，待人工确认", "人工复查"],
]);

assert.equal(csv.split("\r\n")[0], SIMPLIFIED_QUALITY_CSV_HEADERS.join(","));
assert.match(csv, /"含,逗号\n和换行"/);
assert.match(csv, /NULL/);

console.log("medical-normalization tests passed");
