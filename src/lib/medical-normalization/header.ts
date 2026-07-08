import {
  type ExtractedField,
  type MedicalDomain,
  type NormalizationFieldSpec,
} from "~/lib/medical-normalization/types";
import { getDomainFieldSpecs } from "~/lib/medical-normalization/dictionaries";

export function normalizeHeaderKey(value: string) {
  return value
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9\u4e00-\u9fa5]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

export function buildFieldMatcher(specs: NormalizationFieldSpec[]) {
  const matcher = new Map<string, NormalizationFieldSpec>();
  for (const spec of specs) {
    matcher.set(normalizeHeaderKey(spec.canonical), spec);
    matcher.set(normalizeHeaderKey(spec.displayName), spec);
    for (const alias of spec.aliases) {
      matcher.set(normalizeHeaderKey(alias), spec);
    }
  }
  return matcher;
}

export function resolveDomainFieldSpec(header: string, domain: MedicalDomain) {
  const specs = getDomainFieldSpecs(domain);
  const matcher = buildFieldMatcher(specs);
  return matcher.get(normalizeHeaderKey(header)) ?? null;
}

export function canonicalizeDomainHeader(
  header: string,
  domain: MedicalDomain = "lung_cancer",
) {
  return resolveDomainFieldSpec(header, domain)?.canonical ?? null;
}

export function extractDomainFields(headers: string[], domain: MedicalDomain) {
  const specs = getDomainFieldSpecs(domain);
  const matcher = buildFieldMatcher(specs);
  const byCanonical = new Map<string, ExtractedField>();

  for (const header of headers) {
    const spec = matcher.get(normalizeHeaderKey(header));
    if (!spec) continue;

    const existing = byCanonical.get(spec.canonical);
    if (existing) {
      existing.sourceHeaders.push(header);
      continue;
    }

    byCanonical.set(spec.canonical, {
      canonical: spec.canonical,
      displayName: spec.displayName,
      group: spec.group,
      sourceHeaders: [header],
      primaryHeader: header,
      dictionaryId: spec.dictionary?.dictionaryId,
    });
  }

  return [...byCanonical.values()];
}
