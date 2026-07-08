import { type ParsedCsv } from "~/lib/csv";

export type MedicalDomain = "lung_cancer";

export type NormalizationAction =
  | "extract"
  | "standardize_header"
  | "encode_value"
  | "candidate_code"
  | "review"
  | "block";

export type NormalizationSeverity = "info" | "low" | "warning" | "error";

export type RuleSourceMetadata = {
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

export type DictionaryEntry = {
  code: string;
  meaning: string;
  aliases?: string[];
  description?: string;
};

export type FieldDictionary = RuleSourceMetadata & {
  dictionaryId: string;
  name: string;
  source: string;
  valueSet?: string;
  entries: DictionaryEntry[];
};

export type NormalizationFieldSpec = {
  canonical: string;
  displayName: string;
  group:
    | "identity"
    | "demographic"
    | "diagnosis"
    | "risk_factor"
    | "symptom"
    | "exposure"
    | "clinical"
    | "administrative"
    | "imaging"
    | "pathology"
    | "staging"
    | "treatment"
    | "follow_up";
  aliases: string[];
  dictionary?: FieldDictionary;
  required?: boolean;
  pii?: boolean;
};

export type CandidateCodeAction =
  | "auto_candidate"
  | "review_candidate"
  | "no_candidate";

export type CandidateCodeSystem =
  | "national_dictionary"
  | "project_extension"
  | "future_rule_table";

export type CandidateCodeMapping = RuleSourceMetadata & {
  rowIndex: number;
  field: string;
  canonicalField: string;
  originalValue: string;
  normalizedMeaning: string;
  candidateCode: string;
  codeSystem: CandidateCodeSystem;
  sourceName: string;
  confidence: "high" | "medium" | "low";
  action: CandidateCodeAction;
  reason: string;
  requiresReview: boolean;
};

export type ExtractedField = {
  canonical: string;
  displayName: string;
  group: NormalizationFieldSpec["group"];
  sourceHeaders: string[];
  primaryHeader: string;
  dictionaryId?: string;
};

export type NormalizationFinding = RuleSourceMetadata & {
  id: string;
  rowIndex: number;
  column: string;
  canonicalField: string;
  value: string;
  suggestedValue: string;
  normalizedValue: string;
  reason: string;
  severity: NormalizationSeverity;
  suggestedAction: NormalizationAction;
  requiresReview: boolean;
  evidence: string;
  ruleSource: string;
  ruleKey: string;
  rule: string;
  ruleExplain: string;
};

export type MedicalNormalizationResult = {
  domain: MedicalDomain;
  extractedFields: ExtractedField[];
  candidateCodeMappings: CandidateCodeMapping[];
  findings: NormalizationFinding[];
  normalizedPreview: ParsedCsv;
};
