import { type ParsedCsv } from "~/lib/csv";
import {
  getDomainFieldSpecs,
  NATIONAL_DATA_DICTIONARY_SOURCE,
} from "~/lib/medical-normalization/dictionaries";
import {
  CORE_CANDIDATE_FIELDS,
  findCandidateRule,
  type CandidateRuleEntry,
} from "~/lib/medical-normalization/candidate-rules";
import { extractDomainFields } from "~/lib/medical-normalization/header";
import {
  codingRuleForStandardField,
  findRegistryField,
  ruleVersion,
} from "~/lib/medical-normalization/rule-registry-utils";
import { encodeByDictionary } from "~/lib/medical-normalization/value-normalizer";
import {
  type CandidateCodeMapping,
  type FieldDictionary,
  type MedicalDomain,
  type MedicalNormalizationResult,
  type NormalizationFinding,
} from "~/lib/medical-normalization/types";

const BUILT_IN_CODE_VERSION = "built_in_20260704";
const FIELD_ALIAS_SOURCE_DOCUMENT =
  "肺癌医学数据标准化与质控规则_含权威编码映射_审查稿.docx";

type SourceMetadata = Pick<
  NormalizationFinding,
  | "sourceDocument"
  | "sourceSection"
  | "codeVersion"
  | "mappingRuleId"
  | "mappingRuleVersion"
  | "valueSet"
  | "evidenceReferenceIds"
  | "ruleCategory"
  | "severityBasis"
>;

function makeFinding(
  input: Omit<NormalizationFinding, "id" | "evidence" | "rule" | "ruleExplain">,
): NormalizationFinding {
  return {
    ...input,
    id: `normalize:${input.rowIndex}:${input.canonicalField}:${input.suggestedAction}:${input.value}`,
    evidence: [
      `${input.ruleSource}; field=${input.canonicalField}`,
      input.mappingRuleId ? `mappingRuleId=${input.mappingRuleId}` : "",
      input.sourceDocument ? `sourceDocument=${input.sourceDocument}` : "",
    ]
      .filter(Boolean)
      .join("; "),
    rule: "Medical data normalization and candidate coding",
    ruleExplain:
      "Map source fields into disease-domain canonical fields, then generate candidate codes or unified-value suggestions from the current rule table. This is not final医保编码审核.",
  };
}

function dictionaryCodeSystem(
  source: string,
  dictionary?: FieldDictionary,
): CandidateCodeMapping["codeSystem"] {
  return source === NATIONAL_DATA_DICTIONARY_SOURCE ||
    dictionary?.dictionaryId.startsWith("CT01_") ||
    dictionary?.dictionaryId.startsWith("GB_T_")
    ? "national_dictionary"
    : "project_extension";
}

function dictionaryCodeVersion(dictionary: FieldDictionary) {
  if (dictionary.codeVersion) return dictionary.codeVersion;
  return dictionary.source === NATIONAL_DATA_DICTIONARY_SOURCE
    ? "trial"
    : BUILT_IN_CODE_VERSION;
}

function fieldAliasMetadata(canonicalField: string): SourceMetadata {
  const registryField = findRegistryField(canonicalField);
  return {
    sourceDocument: FIELD_ALIAS_SOURCE_DOCUMENT,
    sourceSection: canonicalField,
    codeVersion: ruleVersion(),
    mappingRuleId: `field_alias:${canonicalField}`,
    mappingRuleVersion: ruleVersion(),
    valueSet: codingRuleForStandardField(canonicalField),
    evidenceReferenceIds: registryField?.evidenceReferenceIds,
    ruleCategory: "field_normalization",
    severityBasis:
      "Header alias was recognized and the original CSV header is retained for audit.",
  };
}

function dictionaryMetadata(
  dictionary: FieldDictionary,
  code: string,
  ruleCategory: string,
  severityBasis: string,
): SourceMetadata {
  return {
    sourceDocument: dictionary.sourceDocument ?? dictionary.source,
    sourceSection: dictionary.sourceSection ?? dictionary.name,
    codeVersion: dictionaryCodeVersion(dictionary),
    mappingRuleId: `${dictionary.dictionaryId}:${code}`,
    mappingRuleVersion: dictionary.codeVersion ?? BUILT_IN_CODE_VERSION,
    valueSet: dictionary.valueSet,
    ruleCategory,
    severityBasis,
  };
}

function candidateRuleMetadata(
  rule: CandidateRuleEntry,
  severityBasis: string,
): SourceMetadata {
  return {
    sourceDocument: rule.sourceDocument,
    sourceSection: rule.sourceSection ?? rule.sourceName,
    codeVersion: rule.codeVersion,
    mappingRuleId: rule.mappingRuleId,
    ruleCategory: rule.ruleCategory ?? "candidate_code_mapping",
    severityBasis: rule.severityBasis ?? severityBasis,
  };
}

function dedupeMappings(mappings: CandidateCodeMapping[]) {
  return [
    ...new Map(
      mappings.map((mapping) => [
        `${mapping.rowIndex}:${mapping.canonicalField}:${mapping.originalValue}:${mapping.candidateCode}`,
        mapping,
      ]),
    ).values(),
  ];
}

export function runMedicalNormalization(
  data: ParsedCsv,
  domain: MedicalDomain = "lung_cancer",
): MedicalNormalizationResult {
  const specs = getDomainFieldSpecs(domain);
  const specByCanonical = new Map(specs.map((spec) => [spec.canonical, spec]));
  const extractedFields = extractDomainFields(data.headers, domain);
  const normalizedHeaders = [...data.headers];
  const normalizedRows = data.rows.map((row) => ({ ...row }));
  const findings: NormalizationFinding[] = [];
  const candidateCodeMappings: CandidateCodeMapping[] = [];

  for (const field of extractedFields) {
    if (field.primaryHeader !== field.canonical) {
      findings.push(
        makeFinding({
          rowIndex: 0,
          column: field.primaryHeader,
          canonicalField: field.canonical,
          value: field.primaryHeader,
          suggestedValue: field.canonical,
          normalizedValue: field.canonical,
          reason: `Field "${field.primaryHeader}" is recognized as "${field.canonical}" and enters the lung-cancer normalization pool.`,
          severity: "info",
          suggestedAction: "standardize_header",
          requiresReview: false,
          ruleSource: "field alias table",
          ruleKey: field.canonical,
          ...fieldAliasMetadata(field.canonical),
        }),
      );
    }

    const spec = specByCanonical.get(field.canonical);

    for (const sourceHeader of field.sourceHeaders) {
      for (const [rowIndex, row] of data.rows.entries()) {
        const raw = row[sourceHeader] ?? "";
        if (!raw.trim()) continue;

        if (spec?.dictionary) {
          const encoded = encodeByDictionary(raw, spec.dictionary);
          if (encoded.matched && !encoded.alreadyCode) {
            const requiresReview = !CORE_CANDIDATE_FIELDS.has(field.canonical);
            const metadata = dictionaryMetadata(
              spec.dictionary,
              encoded.code,
              "candidate_code_mapping",
              requiresReview
                ? "Dictionary match is outside the core auto-candidate set and requires manual review."
                : "Dictionary match is in the core candidate set and can be emitted as a candidate code.",
            );
            const mapping: CandidateCodeMapping = {
              rowIndex,
              field: sourceHeader,
              canonicalField: field.canonical,
              originalValue: raw,
              normalizedMeaning: encoded.meaning,
              candidateCode: encoded.code,
              codeSystem: dictionaryCodeSystem(
                spec.dictionary.source,
                spec.dictionary,
              ),
              sourceName: spec.dictionary.name,
              confidence: "high",
              action: requiresReview ? "review_candidate" : "auto_candidate",
              reason: `Value "${raw}" matches dictionary "${spec.dictionary.name}", candidate code "${encoded.code}" generated.`,
              requiresReview,
              ...metadata,
            };
            candidateCodeMappings.push(mapping);
            normalizedRows[rowIndex]![sourceHeader] = encoded.code;

            findings.push(
              makeFinding({
                rowIndex,
                column: sourceHeader,
                canonicalField: field.canonical,
                value: raw,
                suggestedValue: encoded.code,
                normalizedValue: `${encoded.meaning} -> ${encoded.code}`,
                reason: mapping.reason,
                severity: mapping.requiresReview ? "warning" : "low",
                suggestedAction: "candidate_code",
                requiresReview: mapping.requiresReview,
                ruleSource: spec.dictionary.source,
                ruleKey: spec.dictionary.dictionaryId,
                ...metadata,
              }),
            );
            continue;
          }

          if (!encoded.matched && CORE_CANDIDATE_FIELDS.has(field.canonical)) {
            const metadata = dictionaryMetadata(
              spec.dictionary,
              "unmatched",
              "manual_review_required",
              "Core candidate coding field did not match the current dictionary; manual review is required before coding.",
            );
            findings.push(
              makeFinding({
                rowIndex,
                column: sourceHeader,
                canonicalField: field.canonical,
                value: raw,
                suggestedValue: "",
                normalizedValue: "",
                reason: `Value "${raw}" did not match dictionary "${spec.dictionary.name}"; manual review is required before candidate coding.`,
                severity: "warning",
                suggestedAction: "review",
                requiresReview: true,
                ruleSource: spec.dictionary.source,
                ruleKey: spec.dictionary.dictionaryId,
                ...metadata,
              }),
            );
          }
        }

        const candidateRule = findCandidateRule(field.canonical, raw);
        if (!candidateRule) continue;

        const metadata = candidateRuleMetadata(
          candidateRule,
          candidateRule.requiresReview
            ? "Candidate rule metadata requires manual review."
            : "Candidate rule matched the built-in candidate rule table.",
        );
        const mapping: CandidateCodeMapping = {
          rowIndex,
          field: sourceHeader,
          canonicalField: field.canonical,
          originalValue: raw,
          normalizedMeaning: candidateRule.normalizedMeaning,
          candidateCode: candidateRule.candidateCode,
          codeSystem: candidateRule.codeSystem,
          sourceName: candidateRule.sourceName,
          confidence: candidateRule.confidence ?? "high",
          action: candidateRule.requiresReview
            ? "review_candidate"
            : "auto_candidate",
          reason: `Value "${raw}" matches core candidate rule "${candidateRule.sourceName}", candidate code "${candidateRule.candidateCode}" generated.`,
          requiresReview: Boolean(candidateRule.requiresReview),
          ...metadata,
        };
        candidateCodeMappings.push(mapping);
        findings.push(
          makeFinding({
            rowIndex,
            column: sourceHeader,
            canonicalField: field.canonical,
            value: raw,
            suggestedValue: candidateRule.candidateCode,
            normalizedValue: `${candidateRule.normalizedMeaning} -> ${candidateRule.candidateCode}`,
            reason: mapping.reason,
            severity: mapping.requiresReview ? "warning" : "low",
            suggestedAction: "candidate_code",
            requiresReview: mapping.requiresReview,
            ruleSource: candidateRule.sourceName,
            ruleKey: field.canonical,
            ...metadata,
          }),
        );
      }
    }
  }

  return {
    domain,
    extractedFields,
    candidateCodeMappings: dedupeMappings(candidateCodeMappings),
    findings: [
      ...new Map(findings.map((finding) => [finding.id, finding])).values(),
    ],
    normalizedPreview: {
      headers: normalizedHeaders,
      rows: normalizedRows,
    },
  };
}
