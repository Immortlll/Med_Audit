import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const sourcePath = path.join(root, "src", "lib", "lung-cancer-rules.ts");

const {
  prioritizeAnomaliesWithLungCancerRules,
  runLungCancerQualityControl,
  standardizeLungCancerCsv,
} = await import(`${pathToFileURL(sourcePath).href}?t=${Date.now()}`);

const parsed = {
  headers: [
    " patient_id ",
    "Age",
    "Result",
    "SMOKING",
    "pack_years",
    "FATIGUE ",
    "ALLERGY ",
    "ALCOHOL CONSUMING",
    "YELLOW_FINGERS",
    "COUGHING",
    "SHORTNESS OF BREATH",
    "CHEST PAIN",
    "WHEEZING",
    "RADON_EXPOSURE",
    "ASBESTOS_EXPOSURE",
    "SECONDHAND_SMOKE_EXPOSURE",
    "copd_diagnosis",
    "family_history",
    "Name",
    "Surname",
    "GENDER",
  ],
  rows: [
    {
      " patient_id ": "",
      Age: "25",
      Result: "YES",
      SMOKING: "No",
      pack_years: "5",
      "FATIGUE ": "maybe",
      "ALLERGY ": "1",
      "ALCOHOL CONSUMING": "Heavy",
      YELLOW_FINGERS: "Yes",
      COUGHING: "",
      "SHORTNESS OF BREATH": "",
      "CHEST PAIN": "",
      WHEEZING: "",
      RADON_EXPOSURE: "",
      ASBESTOS_EXPOSURE: "",
      SECONDHAND_SMOKE_EXPOSURE: "",
      copd_diagnosis: "",
      family_history: "",
      Name: "Alice",
      Surname: "Wang",
      GENDER: "",
    },
    {
      " patient_id ": "13800138000",
      Age: "-1",
      Result: "2",
      SMOKING: "banana",
      pack_years: "-3",
      "FATIGUE ": "No",
      "ALLERGY ": "No",
      "ALCOHOL CONSUMING": "7",
      YELLOW_FINGERS: "No",
      COUGHING: "No",
      "SHORTNESS OF BREATH": "No",
      "CHEST PAIN": "No",
      WHEEZING: "No",
      RADON_EXPOSURE: "Low",
      ASBESTOS_EXPOSURE: "No",
      SECONDHAND_SMOKE_EXPOSURE: "No",
      copd_diagnosis: "No",
      family_history: "No",
      Name: "Bob",
      Surname: "Li",
      GENDER: "X",
    },
    {
      " patient_id ": "P003",
      Age: "65",
      Result: "0",
      SMOKING: "Yes",
      pack_years: "120",
      "FATIGUE ": "Yes",
      "ALLERGY ": "No",
      "ALCOHOL CONSUMING": "None",
      YELLOW_FINGERS: "Yes",
      COUGHING: "Yes",
      "SHORTNESS OF BREATH": "Yes",
      "CHEST PAIN": "Yes",
      WHEEZING: "Yes",
      RADON_EXPOSURE: "High",
      ASBESTOS_EXPOSURE: "Yes",
      SECONDHAND_SMOKE_EXPOSURE: "Yes",
      copd_diagnosis: "Yes",
      family_history: "Yes",
      Name: "",
      Surname: "",
      GENDER: "FEMALE",
    },
    {
      " patient_id ": "P003",
      Age: "999",
      Result: "Yes",
      SMOKING: "No",
      pack_years: "0",
      "FATIGUE ": "No",
      "ALLERGY ": "No",
      "ALCOHOL CONSUMING": "true",
      YELLOW_FINGERS: "No",
      COUGHING: "",
      "SHORTNESS OF BREATH": "",
      "CHEST PAIN": "",
      WHEEZING: "",
      RADON_EXPOSURE: "",
      ASBESTOS_EXPOSURE: "",
      SECONDHAND_SMOKE_EXPOSURE: "",
      copd_diagnosis: "",
      family_history: "",
      Name: "",
      Surname: "",
      GENDER: "M",
    },
  ],
};

const standardized = standardizeLungCancerCsv(parsed);
assert.equal(standardized.fieldMap.get("FATIGUE")?.originalHeader, "FATIGUE ");
assert.equal(standardized.fieldMap.get("ALLERGY")?.originalHeader, "ALLERGY ");
assert.equal(
  standardized.fieldMap.get("ALCOHOL_CONSUMPTION")?.originalHeader,
  "ALCOHOL CONSUMING",
);

const result = runLungCancerQualityControl(parsed);

function find(rowIndex, column, action) {
  return result.find(
    (item) =>
      item.rowIndex === rowIndex &&
      item.column === column &&
      (!action || item.suggestedAction === action),
  );
}

assert.equal(find(0, "PATIENT_ID", "block")?.severity, "error");
assert.equal(find(0, "AGE", "review")?.requiresReview, true);
assert.equal(find(0, "SMOKING", "review")?.requiresReview, true);
assert.equal(find(0, "FATIGUE", "block")?.originalValue, "maybe");
assert.equal(find(0, "PERSON_NAME_COMPONENTS", "mask")?.severity, "error");
assert.equal(find(0, "GENDER", "review")?.requiresReview, true);
assert.equal(find(1, "AGE", "block")?.reason.includes("0-120"), true);
assert.equal(find(1, "PACK_YEARS", "block")?.severity, "error");
assert.equal(find(1, "SMOKING", "block")?.normalizedValue, "");
assert.equal(find(1, "PATIENT_ID", "block")?.reason.includes("PII"), true);
assert.equal(find(1, "GENDER", "block")?.severity, "error");
assert.equal(find(2, "PACK_YEARS", "review")?.severity, "warning");
assert.equal(find(2, "LUNG_CANCER_RESULT", "review")?.requiresReview, true);
assert.equal(find(2, "PATIENT_ID", "review")?.requiresReview, true);
assert.equal(find(3, "AGE", "block")?.severity, "error");
assert.equal(find(3, "ALCOHOL_CONSUMPTION", "standardize")?.normalizedValue, "Heavy/Yes");

const normalizedSmoking = find(0, "SMOKING", "standardize");
assert.equal(normalizedSmoking, undefined);

const fakeStatisticalAnomalies = [
  {
    id: "gender-low-frequency",
    rowIndex: 2,
    column: "GENDER",
    value: "FEMALE",
    suggestedValue: "M",
    reason: "Low frequency category; suggest mode.",
    severity: "low",
  },
  {
    id: "gender-invalid",
    rowIndex: 1,
    column: "GENDER",
    value: "X",
    suggestedValue: "M",
    reason: "Low frequency category; suggest mode.",
    severity: "low",
  },
  {
    id: "age-missing",
    rowIndex: 0,
    column: "Age",
    value: "",
    suggestedValue: "55",
    reason: "Missing value; suggest median.",
    severity: "high",
  },
  {
    id: "age-illegal",
    rowIndex: 3,
    column: "Age",
    value: "999",
    suggestedValue: "55",
    reason: "Outlier; suggest median.",
    severity: "medium",
  },
];

const prioritized = prioritizeAnomaliesWithLungCancerRules(
  parsed,
  fakeStatisticalAnomalies,
  result,
);

assert.equal(
  prioritized.some((item) => item.column === "GENDER"),
  false,
);
const ageMissingCandidate = prioritized.find((item) => item.id === "age-missing");
assert.equal(ageMissingCandidate?.suggestedAction, "review");
assert.equal(ageMissingCandidate?.requiresReview, true);
assert.equal(
  prioritized.some((item) => item.id === "age-illegal"),
  false,
);

const demoRows = Array.from({ length: 72 }, (_, index) => ({
  GENDER: index % 2 === 0 ? "M" : "F",
  AGE: String(55 + (index % 10)),
  SMOKING: index % 3 === 0 ? "1" : "2",
  YELLOW_FINGERS: "2",
  ANXIETY: "1",
  PEER_PRESSURE: "2",
  "CHRONIC DISEASE": "1",
  "FATIGUE ": "2",
  "ALLERGY ": "1",
  WHEEZING: "2",
  "ALCOHOL CONSUMING": "1",
  COUGHING: "2",
  "SHORTNESS OF BREATH": "2",
  "SWALLOWING DIFFICULTY": "1",
  "CHEST PAIN": "2",
  LUNG_CANCER: index % 2 === 0 ? "YES" : "NO",
}));

const demoParsed = {
  headers: [
    "GENDER",
    "AGE",
    "SMOKING",
    "YELLOW_FINGERS",
    "ANXIETY",
    "PEER_PRESSURE",
    "CHRONIC DISEASE",
    "FATIGUE ",
    "ALLERGY ",
    "WHEEZING",
    "ALCOHOL CONSUMING",
    "COUGHING",
    "SHORTNESS OF BREATH",
    "SWALLOWING DIFFICULTY",
    "CHEST PAIN",
    "LUNG_CANCER",
  ],
  rows: demoRows,
};

const demoStandardized = standardizeLungCancerCsv(demoParsed);
assert.equal(
  demoStandardized.fieldMap.get("LUNG_CANCER_RESULT")?.originalHeader,
  "LUNG_CANCER",
);
assert.equal(
  demoStandardized.fieldMap.get("COPD_OR_CHRONIC_DISEASE")?.originalHeader,
  "CHRONIC DISEASE",
);
assert.equal(
  demoStandardized.fieldMap.get("ALCOHOL_CONSUMPTION")?.originalHeader,
  "ALCOHOL CONSUMING",
);

const demoFindings = runLungCancerQualityControl(demoParsed);
const demoIssues = demoFindings.filter(
  (item) =>
    item.severity !== "info" &&
    item.suggestedAction !== "standardize" &&
    item.suggestedAction !== "pass",
);
assert.equal(
  demoFindings.some((item) => item.column === "PATIENT_ID"),
  false,
);
assert.equal(
  demoFindings.some(
    (item) => item.suggestedAction === "block" && item.originalValue === "1",
  ),
  false,
);
assert.ok(
  demoFindings.filter((item) => item.severity === "info").length > demoIssues.length,
);
assert.ok(demoIssues.length < 120);

console.log(`lung-cancer-rules tests passed: ${result.length} QC findings`);
