import { type FieldDictionary } from "~/lib/medical-normalization/types";

function normalizeText(value: string) {
  return value
    .trim()
    .replace(/\s+/g, "")
    .replace(/[，。；;:：、]/g, "")
    .toLowerCase();
}

export function encodeByDictionary(value: string, dictionary: FieldDictionary) {
  const raw = value.trim();
  if (!raw) {
    return {
      matched: false,
      alreadyCode: false,
      code: "",
      meaning: "",
    };
  }

  const normalized = normalizeText(raw);
  for (const entry of dictionary.entries) {
    if (normalizeText(entry.code) === normalized) {
      return {
        matched: true,
        alreadyCode: true,
        code: entry.code,
        meaning: entry.meaning,
      };
    }

    const candidates = [entry.meaning, ...(entry.aliases ?? [])];
    if (candidates.some((candidate) => normalizeText(candidate) === normalized)) {
      return {
        matched: true,
        alreadyCode: false,
        code: entry.code,
        meaning: entry.meaning,
      };
    }
  }

  return {
    matched: false,
    alreadyCode: false,
    code: "",
    meaning: "",
  };
}
