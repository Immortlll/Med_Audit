type CsvRow = Record<string, string>;

type ParsedCsv = {
  headers: string[];
  rows: CsvRow[];
};

export type LungCancerSuggestedAction =
  | "pass"
  | "standardize"
  | "review"
  | "block"
  | "mask"
  | "exclude_from_lung_cancer_judgement";

export type LungCancerSeverity = "error" | "warning" | "info";

export type LungCancerFinding = {
  id: string;
  rowIndex: number;
  column: string;
  value: string;
  suggestedValue: string;
  suggestedAction: LungCancerSuggestedAction;
  evidence: string;
  severity: LungCancerSeverity;
  requiresReview: boolean;
  originalValue: string;
  normalizedValue: string;
  reason: string;
  ruleType: "lung_cancer_rule";
  ruleSource: string;
  sourceDocument?: string;
  sourceSection?: string;
  codeVersion?: string;
  mappingRuleId?: string;
  ruleCategory?: string;
  severityBasis?: string;
  ruleKey: string;
  rule: string;
  ruleExplain: string;
};

type CanonicalField =
  | "LUNG_CANCER_RESULT"
  | "AGE"
  | "SMOKING"
  | "PACK_YEARS"
  | "RADON_EXPOSURE"
  | "ASBESTOS_EXPOSURE"
  | "SECONDHAND_SMOKE_EXPOSURE"
  | "COPD_OR_CHRONIC_DISEASE"
  | "FAMILY_HISTORY"
  | "COUGHING"
  | "SHORTNESS_OF_BREATH"
  | "CHEST_PAIN"
  | "WHEEZING"
  | "FATIGUE"
  | "SWALLOWING_DIFFICULTY"
  | "YELLOW_FINGERS"
  | "ALCOHOL_CONSUMPTION"
  | "GENDER"
  | "AREAQ"
  | "ALLERGY"
  | "ANXIETY"
  | "PEER_PRESSURE"
  | "PATIENT_ID"
  | "PERSON_NAME_COMPONENTS";

type FieldMatch = {
  canonical: CanonicalField;
  originalHeader: string;
  originalHeaders: string[];
};

type StandardizedCsv = {
  headers: CanonicalField[];
  fieldMap: Map<CanonicalField, FieldMatch>;
  rows: Array<Partial<Record<CanonicalField, string>>>;
  rawRows: CsvRow[];
};

type NormalizedValue = {
  normalized: string;
  valid: boolean;
  standardizable: boolean;
};

const RULE_SOURCE = "附件《肺癌规则(1).docx》";
const EVIDENCE = `来自${RULE_SOURCE}的肺癌字段规则`;
const RULE_CODE_VERSION = "built_in_20260704";

const FIELD_ALIASES: Record<string, CanonicalField> = {
  LUNG_CANCER_RESULT: "LUNG_CANCER_RESULT",
  LUNG_CANCER: "LUNG_CANCER_RESULT",
  LUNG_CANCER_DIAGNOSIS: "LUNG_CANCER_RESULT",
  RESULT: "LUNG_CANCER_RESULT",
  AGE: "AGE",
  SMOKING: "SMOKING",
  SMOKES: "SMOKING",
  PACK_YEARS: "PACK_YEARS",
  PACK_YEAR: "PACK_YEARS",
  PACKYEARS: "PACK_YEARS",
  RADON_EXPOSURE: "RADON_EXPOSURE",
  ASBESTOS_EXPOSURE: "ASBESTOS_EXPOSURE",
  SECONDHAND_SMOKE_EXPOSURE: "SECONDHAND_SMOKE_EXPOSURE",
  SECOND_HAND_SMOKE_EXPOSURE: "SECONDHAND_SMOKE_EXPOSURE",
  COPD_OR_CHRONIC_DISEASE: "COPD_OR_CHRONIC_DISEASE",
  COPD_DIAGNOSIS: "COPD_OR_CHRONIC_DISEASE",
  CHRONIC_DISEASE: "COPD_OR_CHRONIC_DISEASE",
  FAMILY_HISTORY: "FAMILY_HISTORY",
  COUGHING: "COUGHING",
  SHORTNESS_OF_BREATH: "SHORTNESS_OF_BREATH",
  CHEST_PAIN: "CHEST_PAIN",
  WHEEZING: "WHEEZING",
  FATIGUE: "FATIGUE",
  SWALLOWING_DIFFICULTY: "SWALLOWING_DIFFICULTY",
  YELLOW_FINGERS: "YELLOW_FINGERS",
  ALCOHOL_CONSUMPTION: "ALCOHOL_CONSUMPTION",
  ALCOHOL_CONSUMING: "ALCOHOL_CONSUMPTION",
  ALKHOL: "ALCOHOL_CONSUMPTION",
  GENDER: "GENDER",
  AREAQ: "AREAQ",
  AREA_Q: "AREAQ",
  ALLERGY: "ALLERGY",
  ANXIETY: "ANXIETY",
  PEER_PRESSURE: "PEER_PRESSURE",
  PATIENT_ID: "PATIENT_ID",
  NAME: "PERSON_NAME_COMPONENTS",
  SURNAME: "PERSON_NAME_COMPONENTS",
  PERSON_NAME_COMPONENTS: "PERSON_NAME_COMPONENTS",
};

const BINARY_FIELDS = new Set<CanonicalField>([
  "ASBESTOS_EXPOSURE",
  "SECONDHAND_SMOKE_EXPOSURE",
  "COPD_OR_CHRONIC_DISEASE",
  "FAMILY_HISTORY",
  "COUGHING",
  "SHORTNESS_OF_BREATH",
  "CHEST_PAIN",
  "WHEEZING",
  "FATIGUE",
  "SWALLOWING_DIFFICULTY",
  "YELLOW_FINGERS",
  "ALLERGY",
  "ANXIETY",
  "PEER_PRESSURE",
]);

const RISK_FIELDS: CanonicalField[] = [
  "SMOKING",
  "PACK_YEARS",
  "SECONDHAND_SMOKE_EXPOSURE",
  "RADON_EXPOSURE",
  "ASBESTOS_EXPOSURE",
  "COPD_OR_CHRONIC_DISEASE",
  "FAMILY_HISTORY",
];

const MAJOR_SYMPTOM_FIELDS: CanonicalField[] = [
  "COUGHING",
  "SHORTNESS_OF_BREATH",
  "CHEST_PAIN",
  "WHEEZING",
];

const ALL_SYMPTOM_FIELDS: CanonicalField[] = [
  ...MAJOR_SYMPTOM_FIELDS,
  "FATIGUE",
  "SWALLOWING_DIFFICULTY",
];

const MEDICAL_CRITICAL_FIELDS = new Set<CanonicalField>([
  "AGE",
  "LUNG_CANCER_RESULT",
  "SMOKING",
  "PACK_YEARS",
  "RADON_EXPOSURE",
  "ASBESTOS_EXPOSURE",
  "SECONDHAND_SMOKE_EXPOSURE",
  "COPD_OR_CHRONIC_DISEASE",
  "FAMILY_HISTORY",
  ...ALL_SYMPTOM_FIELDS,
]);

const DICTIONARY_FIELDS = new Set<CanonicalField>([
  "LUNG_CANCER_RESULT",
  "GENDER",
  "RADON_EXPOSURE",
  "ALCOHOL_CONSUMPTION",
  ...BINARY_FIELDS,
]);

type AnalysisLikeAnomaly = {
  id: string;
  rowIndex: number;
  column: string;
  value: string;
  suggestedValue: string;
  reason: string;
  severity: "low" | "medium" | "high" | "info" | "warning" | "error";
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
  ruleCategory?: string;
  severityBasis?: string;
  ruleKey?: string;
  rule?: string;
  ruleExplain?: string;
};

export function standardizeLungCancerCsv(data: ParsedCsv): StandardizedCsv {
  const fieldMap = new Map<CanonicalField, FieldMatch>();

  for (const header of data.headers) {
    const canonical = canonicalizeHeader(header);
    if (!canonical) continue;
    const current = fieldMap.get(canonical);
    if (current) {
      current.originalHeaders.push(header);
    } else {
      fieldMap.set(canonical, {
        canonical,
        originalHeader: header,
        originalHeaders: [header],
      });
    }
  }

  const rows = data.rows.map((row) => {
    const standardized: Partial<Record<CanonicalField, string>> = {};
    for (const [canonical, match] of fieldMap) {
      const values = match.originalHeaders
        .map((header) => row[header] ?? "")
        .filter((value) => value.trim() !== "");
      standardized[canonical] = values[0] ?? "";
    }
    return standardized;
  });

  return {
    headers: [...fieldMap.keys()],
    fieldMap,
    rows,
    rawRows: data.rows,
  };
}

export function runLungCancerQualityControl(data: ParsedCsv) {
  const standardized = standardizeLungCancerCsv(data);
  const findings: LungCancerFinding[] = [];
  const availableFields = new Set(standardized.headers);

  for (const [rowIndex, row] of standardized.rows.entries()) {
    addHeaderStandardizationFindings(findings, standardized, rowIndex);
    addFieldLevelFindings(findings, row, rowIndex);
    addCrossFieldFindings(findings, row, rowIndex, availableFields);
  }

  addAliasConflictFindings(findings, standardized);
  addPatientConflictFindings(findings, standardized);

  return mergeFindings(findings);
}

export function prioritizeAnomaliesWithLungCancerRules<
  T extends AnalysisLikeAnomaly,
>(data: ParsedCsv, anomalies: T[], lungFindings: LungCancerFinding[]) {
  const standardized = standardizeLungCancerCsv(data);
  const canonicalByHeader = new Map<string, CanonicalField>();
  for (const [canonical, match] of standardized.fieldMap) {
    for (const header of match.originalHeaders) {
      canonicalByHeader.set(header, canonical);
    }
  }

  const findingsByCell = new Map<string, LungCancerFinding[]>();
  for (const finding of lungFindings) {
    const canonical = canonicalizeHeader(finding.column);
    if (!canonical) continue;
    const key = `${finding.rowIndex}:${canonical}`;
    findingsByCell.set(key, [...(findingsByCell.get(key) ?? []), finding]);
  }

  const prioritized: T[] = [];
  for (const anomaly of anomalies) {
    if (anomaly.ruleType === "lung_cancer_rule") {
      prioritized.push(anomaly);
      continue;
    }
    if (
      anomaly.ruleKey ||
      anomaly.ruleType === "custom_rule" ||
      anomaly.ruleType === "ai_review"
    ) {
      prioritized.push({
        ...anomaly,
        ruleType: anomaly.ruleType ?? "custom_rule",
      });
      continue;
    }

    const canonical =
      canonicalByHeader.get(anomaly.column) ??
      canonicalizeHeader(anomaly.column);
    const statistical = {
      ...anomaly,
      ruleType: "statistical" as const,
      originalValue: anomaly.originalValue ?? anomaly.value,
      evidence:
        anomaly.evidence ?? "统计分析候选值；肺癌规则和字段字典优先级更高。",
    };

    if (!canonical) {
      prioritized.push(statistical);
      continue;
    }

    const cellFindings =
      findingsByCell.get(`${anomaly.rowIndex}:${canonical}`) ?? [];
    const hasBlockingRule = cellFindings.some(
      (finding) =>
        finding.suggestedAction === "block" ||
        finding.suggestedAction === "mask",
    );
    const isMissingStatisticalValue = !String(anomaly.value ?? "").trim();
    if (DICTIONARY_FIELDS.has(canonical)) {
      if (isMissingStatisticalValue) {
        prioritized.push({
          ...statistical,
          suggestedAction: "review",
          severity: statistical.severity === "low" ? "info" : "warning",
          requiresReview: true,
          reason: `${statistical.reason}（该字段属于肺癌规则字典字段，统计众数只能作为低可信候选，不能默认自动覆盖。）`,
        });
      }
      continue;
    }

    const retainAgeMissingCandidate =
      canonical === "AGE" &&
      !String(anomaly.value ?? "").trim() &&
      Boolean(anomaly.suggestedValue);

    if (hasBlockingRule) {
      continue;
    }

    if (MEDICAL_CRITICAL_FIELDS.has(canonical) || retainAgeMissingCandidate) {
      prioritized.push({
        ...statistical,
        suggestedAction: "review",
        severity: statistical.severity === "low" ? "info" : "warning",
        requiresReview: true,
        reason: `${statistical.reason}（该字段属于肺癌规则质控关注字段，统计值只能作为低可信候选，不能默认自动覆盖。）`,
      });
      continue;
    }

    prioritized.push(statistical);
  }

  return prioritized;
}

export function canonicalizeHeader(header: string): CanonicalField | null {
  const trimmed = header.trim();
  const normalized = trimmed
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();
  return FIELD_ALIASES[normalized] ?? null;
}

function addHeaderStandardizationFindings(
  findings: LungCancerFinding[],
  standardized: StandardizedCsv,
  rowIndex: number,
) {
  if (rowIndex !== 0) return;
  for (const [canonical, match] of standardized.fieldMap) {
    const hasAlias =
      match.originalHeader.trim().toUpperCase() !== canonical ||
      match.originalHeaders.length > 1;
    if (!hasAlias) continue;
    findings.push(
      makeFinding({
        rowIndex,
        column: canonical,
        raw: match.originalHeaders.join(" | "),
        normalized: canonical,
        action:
          canonical === "PERSON_NAME_COMPONENTS"
            ? "exclude_from_lung_cancer_judgement"
            : "standardize",
        severity: "info",
        requiresReview: false,
        reason:
          canonical === "PERSON_NAME_COMPONENTS"
            ? "Name/Surname are recognized as privacy identifiers and excluded from lung cancer medical judgement."
            : `Header alias normalized to ${canonical}; original CSV header is kept unchanged.`,
        suggestedValue: canonical === "PERSON_NAME_COMPONENTS" ? "" : canonical,
      }),
    );
  }
}

function addFieldLevelFindings(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  checkPatientId(findings, row, rowIndex);
  checkPersonName(findings, row, rowIndex);
  checkAge(findings, row, rowIndex);
  checkPackYears(findings, row, rowIndex);
  checkSmoking(findings, row, rowIndex);
  checkLungCancerResult(findings, row, rowIndex);
  checkAreaQ(findings, row, rowIndex);
  checkAlcohol(findings, row, rowIndex);
  checkRadon(findings, row, rowIndex);
  checkGender(findings, row, rowIndex);

  for (const field of BINARY_FIELDS) {
    checkBinaryField(findings, row, rowIndex, field);
  }
}

function checkPatientId(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  if (!("PATIENT_ID" in row)) return;
  const raw = row.PATIENT_ID ?? "";
  if (!raw.trim()) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PATIENT_ID",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "PATIENT_ID is required for traceability and duplicate/conflict review.",
      }),
    );
    return;
  }

  if (containsSensitiveIdentifier(raw)) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PATIENT_ID",
        raw: "[REDACTED_PII]",
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "PATIENT_ID appears to contain PII such as phone, email, or national ID; replace with anonymous ID before use.",
      }),
    );
  } else if (raw.trim().startsWith("-")) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PATIENT_ID",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason: "PATIENT_ID cannot be a negative identifier.",
      }),
    );
  }
}

function checkPersonName(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.PERSON_NAME_COMPONENTS ?? "";
  if (!raw.trim()) return;
  findings.push(
    makeFinding({
      rowIndex,
      column: "PERSON_NAME_COMPONENTS",
      raw: containsSensitiveIdentifier(raw)
        ? "[REDACTED_PII]"
        : "[REDACTED_NAME]",
      action: "mask",
      severity: "error",
      requiresReview: true,
      reason:
        "Person name components are direct identifiers, must be masked or isolated, and must not participate in lung cancer medical judgement.",
    }),
  );
}

function checkAge(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.AGE ?? "";
  if (!raw.trim()) {
    if ((row.LUNG_CANCER_RESULT ?? "").trim()) {
      findings.push(
        makeFinding({
          rowIndex,
          column: "AGE",
          raw,
          action: "review",
          severity: "warning",
          requiresReview: true,
          reason:
            "AGE is missing while lung cancer result is present; supplement or verify manually.",
        }),
      );
    }
    return;
  }

  const age = Number(raw);
  if (!Number.isFinite(age) || !Number.isInteger(age)) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "AGE",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason: "AGE must be a numeric integer in the 0-120 range.",
      }),
    );
    return;
  }
  if (age < 0 || age > 120) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "AGE",
        raw,
        normalized: String(age),
        action: "block",
        severity: "error",
        requiresReview: true,
        reason: "AGE is outside the allowed 0-120 range.",
      }),
    );
  } else if (age >= 100) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "AGE",
        raw,
        normalized: String(age),
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason: "AGE is in the 100-120 range and should be manually reviewed.",
      }),
    );
  }
}

function checkPackYears(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.PACK_YEARS ?? "";
  if (!raw.trim()) return;
  const packYears = Number(raw);
  if (!Number.isFinite(packYears)) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PACK_YEARS",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason: "PACK_YEARS must be numeric.",
      }),
    );
  } else if (packYears < 0) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PACK_YEARS",
        raw,
        normalized: String(packYears),
        action: "block",
        severity: "error",
        requiresReview: true,
        reason: "PACK_YEARS cannot be negative.",
      }),
    );
  } else if (packYears > 300) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PACK_YEARS",
        raw,
        normalized: String(packYears),
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "PACK_YEARS is above 300 and is implausible without special documentation.",
      }),
    );
  } else if (packYears >= 100) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PACK_YEARS",
        raw,
        normalized: String(packYears),
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason:
          "PACK_YEARS is at least 100 and should be manually reviewed as an extreme exposure value.",
      }),
    );
  }
}

function checkSmoking(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.SMOKING ?? "";
  if (!raw.trim()) return;
  const numeric = Number(raw);
  if (Number.isFinite(numeric)) {
    if (numeric < 0) {
      findings.push(
        makeFinding({
          rowIndex,
          column: "SMOKING",
          raw,
          normalized: String(numeric),
          action: "block",
          severity: "error",
          requiresReview: true,
          reason: "SMOKING cannot be negative.",
        }),
      );
    } else if (numeric > 200) {
      findings.push(
        makeFinding({
          rowIndex,
          column: "SMOKING",
          raw,
          normalized: String(numeric),
          action: "block",
          severity: "error",
          requiresReview: true,
          reason: "SMOKING daily amount is above 200 without unit explanation.",
        }),
      );
    } else if (numeric > 60) {
      findings.push(
        makeFinding({
          rowIndex,
          column: "SMOKING",
          raw,
          normalized: String(numeric),
          action: "review",
          severity: "warning",
          requiresReview: true,
          reason:
            "SMOKING daily amount is unusually high and should be manually reviewed.",
        }),
      );
    }
    return;
  }

  const binary = normalizeBinary(raw);
  if (!binary.valid) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "SMOKING",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "SMOKING uses an illegal binary code or non-numeric smoking amount.",
      }),
    );
  } else {
    addStandardization(findings, rowIndex, "SMOKING", raw, binary.normalized);
  }
}

function checkLungCancerResult(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.LUNG_CANCER_RESULT ?? "";
  if (!raw.trim()) return;
  const result = normalizeResult(raw);
  if (!result.valid) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "LUNG_CANCER_RESULT",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "LUNG_CANCER_RESULT contains an illegal code; allowed result encodings are Yes/No, 1/0, or positive/negative equivalents.",
      }),
    );
  } else {
    addStandardization(
      findings,
      rowIndex,
      "LUNG_CANCER_RESULT",
      raw,
      result.normalized,
    );
  }
}

function checkAreaQ(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.AREAQ ?? "";
  if (!raw.trim()) return;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 1 || value > 10) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "AREAQ",
        raw,
        normalized: Number.isFinite(value) ? String(value) : "",
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "AREAQ is treated as a 1-10 score unless a data dictionary says otherwise.",
      }),
    );
  }
}

function checkAlcohol(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.ALCOHOL_CONSUMPTION ?? "";
  if (!raw.trim()) return;
  const value = raw.trim().toLowerCase();
  const category = new Map([
    ["none", "None"],
    ["no", "None"],
    ["moderate", "Moderate"],
    ["heavy", "Heavy"],
  ]).get(value);
  if (category) {
    addStandardization(
      findings,
      rowIndex,
      "ALCOHOL_CONSUMPTION",
      raw,
      category,
    );
    return;
  }
  const binary = normalizeBinary(raw);
  if (binary.valid && binary.normalized) {
    addStandardization(
      findings,
      rowIndex,
      "ALCOHOL_CONSUMPTION",
      raw,
      binary.normalized === "Yes" ? "Heavy/Yes" : "None/No",
    );
    return;
  }
  const numeric = Number(raw);
  if (!Number.isFinite(numeric) || numeric < 0 || numeric > 8) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "ALCOHOL_CONSUMPTION",
        raw,
        normalized: Number.isFinite(numeric) ? String(numeric) : "",
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "ALCOHOL_CONSUMPTION must be None/Moderate/Heavy, a standard binary code, or a defined 0-8 score.",
      }),
    );
  }
}

function checkRadon(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.RADON_EXPOSURE ?? "";
  if (!raw.trim()) return;
  const normalized = normalizeRadon(raw);
  if (!normalized.valid) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "RADON_EXPOSURE",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "RADON_EXPOSURE must be Low/Medium/High or a standard binary code.",
      }),
    );
  } else {
    addStandardization(
      findings,
      rowIndex,
      "RADON_EXPOSURE",
      raw,
      normalized.normalized,
    );
  }
}

function checkGender(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
) {
  const raw = row.GENDER ?? "";
  if (!raw.trim()) return;
  const normalized = normalizeGender(raw);
  if (!normalized.valid) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "GENDER",
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason:
          "GENDER contains an unknown code outside Male/Female, M/F, or documented equivalents.",
      }),
    );
  } else {
    addStandardization(
      findings,
      rowIndex,
      "GENDER",
      raw,
      normalized.normalized,
    );
  }
}

function checkBinaryField(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
  field: CanonicalField,
) {
  const raw = row[field] ?? "";
  if (!raw.trim()) return;
  const normalized = normalizeBinary(raw);
  if (!normalized.valid) {
    findings.push(
      makeFinding({
        rowIndex,
        column: field,
        raw,
        action: "block",
        severity: "error",
        requiresReview: true,
        reason: `${field} contains an illegal binary code.`,
      }),
    );
  } else {
    addStandardization(findings, rowIndex, field, raw, normalized.normalized);
  }
}

function addCrossFieldFindings(
  findings: LungCancerFinding[],
  row: Partial<Record<CanonicalField, string>>,
  rowIndex: number,
  availableFields: Set<CanonicalField>,
) {
  const result = normalizeResult(row.LUNG_CANCER_RESULT ?? "");
  const isPositive = result.valid && result.normalized === "Positive";
  const isNegative = result.valid && result.normalized === "Negative";
  const age = parseFiniteNumber(row.AGE);
  const packYears = parseFiniteNumber(row.PACK_YEARS);
  const smoking = getSmokingState(row.SMOKING);
  const yellowFingers = normalizeBinary(row.YELLOW_FINGERS ?? "");
  const availableRiskFields = RISK_FIELDS.filter((field) =>
    availableFields.has(field),
  );
  const availableMajorSymptomFields = MAJOR_SYMPTOM_FIELDS.filter((field) =>
    availableFields.has(field),
  );

  if (isPositive && age !== null && age >= 0 && age < 30) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "AGE",
        raw: row.AGE ?? "",
        normalized: String(age),
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason:
          "Lung cancer result is positive while AGE is below 30; this is a cross-field medical anomaly for manual review, not a diagnosis.",
      }),
    );
  }

  if (isPositive && !String(row.GENDER ?? "").trim()) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "GENDER",
        raw: row.GENDER ?? "",
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason:
          "Lung cancer result is positive but GENDER is missing; verify the source record before downstream cohort analysis.",
      }),
    );
  }

  if (age !== null && age < 18 && packYears !== null && packYears > 0) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "PACK_YEARS",
        raw: row.PACK_YEARS ?? "",
        normalized: String(packYears),
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason: "AGE is below 18 while PACK_YEARS is positive.",
      }),
    );
  }

  if (smoking === "No" && packYears !== null && packYears > 0) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "SMOKING",
        raw: row.SMOKING ?? "",
        normalized: "No",
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason:
          "SMOKING is No but PACK_YEARS is positive; review unless this means former smoking.",
      }),
    );
  }

  if (
    smoking === "No" &&
    yellowFingers.valid &&
    yellowFingers.normalized === "Yes"
  ) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "YELLOW_FINGERS",
        raw: row.YELLOW_FINGERS ?? "",
        normalized: "Yes",
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason: "YELLOW_FINGERS is Yes while SMOKING is No.",
      }),
    );
  }

  if (
    isPositive &&
    availableRiskFields.length + availableMajorSymptomFields.length >= 4 &&
    allNoOrMissing(row, [
      ...availableRiskFields,
      ...availableMajorSymptomFields,
    ])
  ) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "LUNG_CANCER_RESULT",
        raw: row.LUNG_CANCER_RESULT ?? "",
        normalized: "Positive",
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason:
          "Lung cancer result is positive while smoking, exposures, chronic disease, family history, and major symptoms are all No or missing.",
      }),
    );
  }

  if (
    isPositive &&
    availableRiskFields.length >= 3 &&
    missingCount(row, availableRiskFields) >= 3
  ) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "LUNG_CANCER_RESULT",
        raw: row.LUNG_CANCER_RESULT ?? "",
        normalized: "Positive",
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason:
          "Positive lung cancer record is missing several key risk fields; supplement or manually verify.",
      }),
    );
  }

  const riskScore = countPositive(row, [
    "SECONDHAND_SMOKE_EXPOSURE",
    "RADON_EXPOSURE",
    "ASBESTOS_EXPOSURE",
    "COPD_OR_CHRONIC_DISEASE",
    "FAMILY_HISTORY",
  ]);
  const symptomScore = countPositive(row, ALL_SYMPTOM_FIELDS);
  const heavySmoking =
    (packYears !== null && packYears >= 20) ||
    getSmokingAmount(row.SMOKING) >= 20;
  if (isNegative && heavySmoking && riskScore >= 2 && symptomScore >= 2) {
    findings.push(
      makeFinding({
        rowIndex,
        column: "LUNG_CANCER_RESULT",
        raw: row.LUNG_CANCER_RESULT ?? "",
        normalized: "Negative",
        action: "review",
        severity: "warning",
        requiresReview: true,
        reason:
          "Lung cancer result is negative while heavy smoking, multiple exposures, and multiple typical symptoms coexist.",
      }),
    );
  }
}

function addAliasConflictFindings(
  findings: LungCancerFinding[],
  standardized: StandardizedCsv,
) {
  for (const [canonical, match] of standardized.fieldMap) {
    if (match.originalHeaders.length < 2) continue;
    for (const [rowIndex, rawRow] of standardized.rawRows.entries()) {
      const values = match.originalHeaders
        .map((header) => rawRow[header] ?? "")
        .filter((value) => value.trim() !== "");
      if (
        new Set(values.map((value) => value.trim().toLowerCase())).size <= 1
      ) {
        continue;
      }
      findings.push(
        makeFinding({
          rowIndex,
          column: canonical,
          raw: values.join(" | "),
          action: "review",
          severity: "warning",
          requiresReview: true,
          reason: `${canonical} has multiple source columns mapped to the same rule field with conflicting values.`,
        }),
      );
    }
  }
}

function addPatientConflictFindings(
  findings: LungCancerFinding[],
  standardized: StandardizedCsv,
) {
  const byPatient = new Map<
    string,
    Array<{ rowIndex: number; row: Partial<Record<CanonicalField, string>> }>
  >();
  standardized.rows.forEach((row, rowIndex) => {
    const patientId = (row.PATIENT_ID ?? "").trim();
    if (!patientId || containsSensitiveIdentifier(patientId)) return;
    byPatient.set(patientId, [
      ...(byPatient.get(patientId) ?? []),
      { rowIndex, row },
    ]);
  });

  for (const records of byPatient.values()) {
    if (records.length < 2) continue;
    for (const { rowIndex, row } of records) {
      findings.push(
        makeFinding({
          rowIndex,
          column: "PATIENT_ID",
          raw: row.PATIENT_ID ?? "",
          action: "review",
          severity: "warning",
          requiresReview: true,
          reason:
            "The same PATIENT_ID appears in multiple rows; confirm whether these are duplicate records or separate visits before applying patient-level rules.",
        }),
      );
    }
    for (const field of ["GENDER", "LUNG_CANCER_RESULT"] as CanonicalField[]) {
      const normalized = new Set(
        records
          .map(({ row }) =>
            field === "GENDER"
              ? normalizeGender(row[field] ?? "").normalized
              : normalizeResult(row[field] ?? "").normalized,
          )
          .filter(Boolean),
      );
      if (normalized.size > 1) {
        for (const { rowIndex, row } of records) {
          findings.push(
            makeFinding({
              rowIndex,
              column: field,
              raw: row[field] ?? "",
              action: field === "GENDER" ? "block" : "review",
              severity: field === "GENDER" ? "error" : "warning",
              requiresReview: true,
              reason: `Same PATIENT_ID has conflicting ${field} values across records.`,
            }),
          );
        }
      }
    }

    const ages = records
      .map(({ row }) => parseFiniteNumber(row.AGE))
      .filter((age): age is number => age !== null);
    if (ages.length >= 2 && Math.max(...ages) - Math.min(...ages) > 5) {
      for (const { rowIndex, row } of records) {
        findings.push(
          makeFinding({
            rowIndex,
            column: "AGE",
            raw: row.AGE ?? "",
            action: "review",
            severity: "warning",
            requiresReview: true,
            reason:
              "Same PATIENT_ID has an AGE spread greater than 5 years across records.",
          }),
        );
      }
    }
  }
}

function addStandardization(
  findings: LungCancerFinding[],
  rowIndex: number,
  field: CanonicalField,
  raw: string,
  normalized: string,
) {
  if (!raw.trim()) return;
  if (raw.trim() === normalized) return;
  const criticalNote = MEDICAL_CRITICAL_FIELDS.has(field)
    ? " Medical critical fields are not automatically imputed or clinically corrected."
    : "";
  findings.push(
    makeFinding({
      rowIndex,
      column: field,
      raw,
      normalized,
      action: "standardize",
      severity: "info",
      requiresReview: false,
      reason: `${field} value can be interpreted as ${normalized}; original value is not overwritten unless the user chooses standardization.${criticalNote}`,
      suggestedValue: normalized,
    }),
  );
}

function categoryForAction(action: LungCancerSuggestedAction) {
  if (action === "block" || action === "mask") return "explicit_error";
  if (action === "review") return "manual_review_required";
  if (action === "standardize") return "value_standardization";
  if (action === "pass") return "standard_usable";
  return "quality_control";
}

function makeFinding(input: {
  rowIndex: number;
  column: CanonicalField;
  raw: string;
  normalized?: string;
  action: LungCancerSuggestedAction;
  severity: LungCancerSeverity;
  requiresReview: boolean;
  reason: string;
  suggestedValue?: string;
}): LungCancerFinding {
  const normalized = input.normalized ?? "";
  return {
    id: `lung:${input.rowIndex}:${input.column}:${input.action}:${input.reason.slice(0, 36)}`,
    rowIndex: input.rowIndex,
    column: input.column,
    value: input.raw,
    suggestedValue: input.suggestedValue ?? "",
    suggestedAction: input.action,
    evidence: EVIDENCE,
    severity: input.severity,
    requiresReview: input.requiresReview,
    originalValue: input.raw,
    normalizedValue: normalized,
    reason: input.reason,
    ruleType: "lung_cancer_rule",
    ruleSource: RULE_SOURCE,
    sourceDocument: RULE_SOURCE,
    sourceSection: "lung cancer quality control rules",
    codeVersion: RULE_CODE_VERSION,
    mappingRuleId: `lung_qc:${input.column}:${input.action}`,
    ruleCategory: categoryForAction(input.action),
    severityBasis: input.reason,
    ruleKey: input.column,
    rule: "Lung cancer CSV quality control rule library",
    ruleExplain:
      "Identifies illegal codes, impossible values, cross-field conflicts, suspected medical data anomalies, and privacy risks. It does not diagnose lung cancer.",
  };
}

function normalizeBinary(raw: string): NormalizedValue {
  const value = raw.trim().toLowerCase();
  if (!value) return { normalized: "", valid: true, standardizable: false };
  const yes = new Set([
    "yes",
    "y",
    "true",
    "1",
    "2",
    "是",
    "陽性",
    "阳性",
    "positive",
  ]);
  const no = new Set([
    "no",
    "n",
    "false",
    "0",
    "否",
    "陰性",
    "阴性",
    "negative",
  ]);
  if (yes.has(value)) {
    return { normalized: "Yes", valid: true, standardizable: raw !== "Yes" };
  }
  if (no.has(value)) {
    return { normalized: "No", valid: true, standardizable: raw !== "No" };
  }
  return { normalized: "", valid: false, standardizable: false };
}

function normalizeResult(raw: string): NormalizedValue {
  const value = raw.trim().toLowerCase();
  if (!value) return { normalized: "", valid: true, standardizable: false };
  const positive = new Set([
    "yes",
    "y",
    "true",
    "1",
    "是",
    "陽性",
    "阳性",
    "positive",
  ]);
  const negative = new Set([
    "no",
    "n",
    "false",
    "0",
    "否",
    "陰性",
    "阴性",
    "negative",
  ]);
  if (positive.has(value)) {
    return {
      normalized: "Positive",
      valid: true,
      standardizable: raw !== "Positive",
    };
  }
  if (negative.has(value)) {
    return {
      normalized: "Negative",
      valid: true,
      standardizable: raw !== "Negative",
    };
  }
  return { normalized: "", valid: false, standardizable: false };
}

function normalizeRadon(raw: string): NormalizedValue {
  const value = raw.trim().toLowerCase();
  const category = new Map([
    ["low", "Low"],
    ["medium", "Medium"],
    ["mid", "Medium"],
    ["high", "High"],
    ["低", "Low"],
    ["中", "Medium"],
    ["高", "High"],
  ]).get(value);
  if (category) {
    return {
      normalized: category,
      valid: true,
      standardizable: raw !== category,
    };
  }
  return normalizeBinary(raw);
}

function normalizeGender(raw: string): NormalizedValue {
  const value = raw.trim().toLowerCase();
  const male = new Set(["male", "m", "man", "男"]);
  const female = new Set(["female", "f", "woman", "女"]);
  if (male.has(value)) {
    return { normalized: "Male", valid: true, standardizable: raw !== "Male" };
  }
  if (female.has(value)) {
    return {
      normalized: "Female",
      valid: true,
      standardizable: raw !== "Female",
    };
  }
  return { normalized: "", valid: false, standardizable: false };
}

function getSmokingState(raw = "") {
  const binary = normalizeBinary(raw);
  if (binary.valid && binary.normalized) return binary.normalized;
  const numeric = Number(raw);
  if (Number.isFinite(numeric)) return numeric > 0 ? "Yes" : "No";
  return "";
}

function getSmokingAmount(raw = "") {
  const numeric = Number(raw);
  return Number.isFinite(numeric) ? numeric : 0;
}

function parseFiniteNumber(raw?: string) {
  if (!raw?.trim()) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

function allNoOrMissing(
  row: Partial<Record<CanonicalField, string>>,
  fields: CanonicalField[],
) {
  return fields.every((field) => {
    const raw = row[field] ?? "";
    if (!raw.trim()) return true;
    if (field === "PACK_YEARS") {
      const value = Number(raw);
      return Number.isFinite(value) && value === 0;
    }
    if (field === "SMOKING") return getSmokingState(raw) !== "Yes";
    if (field === "RADON_EXPOSURE") {
      const radon = normalizeRadon(raw);
      return (
        !radon.valid || radon.normalized === "No" || radon.normalized === "Low"
      );
    }
    const binary = normalizeBinary(raw);
    return binary.valid && binary.normalized !== "Yes";
  });
}

function missingCount(
  row: Partial<Record<CanonicalField, string>>,
  fields: CanonicalField[],
) {
  return fields.filter((field) => !(row[field] ?? "").trim()).length;
}

function countPositive(
  row: Partial<Record<CanonicalField, string>>,
  fields: CanonicalField[],
) {
  return fields.filter((field) => {
    const raw = row[field] ?? "";
    if (field === "RADON_EXPOSURE") {
      const radon = normalizeRadon(raw);
      return radon.valid && radon.normalized === "High";
    }
    const binary = normalizeBinary(raw);
    return binary.valid && binary.normalized === "Yes";
  }).length;
}

function containsSensitiveIdentifier(raw: string) {
  const value = raw.trim();
  return (
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(value) ||
    /(?:\+?86[-\s]?)?1[3-9]\d{9}/.test(value) ||
    /\b\d{17}[\dXx]\b/.test(value)
  );
}

function mergeFindings(findings: LungCancerFinding[]) {
  return [
    ...new Map(findings.map((finding) => [finding.id, finding])).values(),
  ].sort((first, second) =>
    first.rowIndex === second.rowIndex
      ? first.column.localeCompare(second.column)
      : first.rowIndex - second.rowIndex,
  );
}
