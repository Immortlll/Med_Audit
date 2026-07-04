import { type ParsedCsv } from "~/lib/csv";
import {
  getDomainFieldSpecs,
  NATIONAL_DATA_DICTIONARY_SOURCE,
} from "~/lib/medical-normalization/dictionaries";
import {
  CORE_CANDIDATE_FIELDS,
  findCandidateRule,
} from "~/lib/medical-normalization/candidate-rules";
import { extractDomainFields } from "~/lib/medical-normalization/header";
import { encodeByDictionary } from "~/lib/medical-normalization/value-normalizer";
import {
  type CandidateCodeMapping,
  type MedicalDomain,
  type MedicalNormalizationResult,
  type NormalizationFinding,
} from "~/lib/medical-normalization/types";

function makeFinding(
  input: Omit<NormalizationFinding, "id" | "evidence" | "rule" | "ruleExplain">,
): NormalizationFinding {
  return {
    ...input,
    id: `normalize:${input.rowIndex}:${input.canonicalField}:${input.suggestedAction}:${input.value}`,
    evidence: `${input.ruleSource}; field=${input.canonicalField}`,
    rule: "Medical data normalization and candidate coding",
    ruleExplain:
      "Map source fields into disease-domain canonical fields, then generate candidate codes or unified-value suggestions from the current rule table. This is not final医保编码审核.",
  };
}

function dictionaryCodeSystem(source: string): CandidateCodeMapping["codeSystem"] {
  return source === NATIONAL_DATA_DICTIONARY_SOURCE
    ? "national_dictionary"
    : "project_extension";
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
        }),
      );
    }

    const spec = specByCanonical.get(field.canonical);

    for (const [rowIndex, row] of data.rows.entries()) {
      const raw = field.sourceHeaders
        .map((header) => row[header] ?? "")
        .find((value) => value.trim());
      if (!raw) continue;

      if (spec?.dictionary) {
        const encoded = encodeByDictionary(raw, spec.dictionary);
        if (encoded.matched && !encoded.alreadyCode) {
          const mapping: CandidateCodeMapping = {
            rowIndex,
            field: field.primaryHeader,
            canonicalField: field.canonical,
            originalValue: raw,
            normalizedMeaning: encoded.meaning,
            candidateCode: encoded.code,
            codeSystem: dictionaryCodeSystem(spec.dictionary.source),
            sourceName: spec.dictionary.name,
            confidence: "high",
            action: CORE_CANDIDATE_FIELDS.has(field.canonical)
              ? "auto_candidate"
              : "review_candidate",
            reason: `Value "${raw}" matches dictionary "${spec.dictionary.name}", candidate code "${encoded.code}" generated.`,
            requiresReview: !CORE_CANDIDATE_FIELDS.has(field.canonical),
          };
          candidateCodeMappings.push(mapping);

          for (const header of field.sourceHeaders) {
            if ((normalizedRows[rowIndex]?.[header] ?? "").trim() === raw.trim()) {
              normalizedRows[rowIndex]![header] = encoded.code;
              break;
            }
          }

          findings.push(
            makeFinding({
              rowIndex,
              column: field.primaryHeader,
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
            }),
          );
          continue;
        }

        if (!encoded.matched && CORE_CANDIDATE_FIELDS.has(field.canonical)) {
          findings.push(
            makeFinding({
              rowIndex,
              column: field.primaryHeader,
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
            }),
          );
        }
      }

      const candidateRule = findCandidateRule(field.canonical, raw);
      if (!candidateRule) continue;

      const mapping: CandidateCodeMapping = {
        rowIndex,
        field: field.primaryHeader,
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
      };
      candidateCodeMappings.push(mapping);
      findings.push(
        makeFinding({
          rowIndex,
          column: field.primaryHeader,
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
        }),
      );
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
