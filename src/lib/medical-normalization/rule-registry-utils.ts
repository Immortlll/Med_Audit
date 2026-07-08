import ruleRegistry from "~/lib/medical-normalization/rule-registry.json";

export type RegistryField = (typeof ruleRegistry.fields)[number];

export function findRegistryField(standardField?: string) {
  if (!standardField) return null;
  return (
    ruleRegistry.fields.find((field) => field.standardField === standardField) ??
    null
  );
}

export function expandReferenceIds(referenceIds?: string[]) {
  const ids = referenceIds?.length ? referenceIds : [];
  if (ids.length === 0) return "规则库未声明，待人工确认";
  return ids
    .map((id) => {
      const reference =
        ruleRegistry.references[id as keyof typeof ruleRegistry.references];
      return reference ? `${id} ${reference.title}` : `${id} 规则库未解析到资料名称`;
    })
    .join("；");
}

export function sourceForStandardField(standardField?: string) {
  const field = findRegistryField(standardField);
  return expandReferenceIds(field?.evidenceReferenceIds);
}

export function codingRuleForStandardField(standardField?: string) {
  const field = findRegistryField(standardField);
  return field?.codingRule || "规则库未声明，待人工确认";
}

export function ruleVersion() {
  return ruleRegistry.ruleVersion;
}
