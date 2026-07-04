import { type CandidateCodeSystem } from "~/lib/medical-normalization/types";

export type CandidateRuleEntry = {
  canonicalField: string;
  originalValue: string;
  normalizedMeaning: string;
  candidateCode: string;
  codeSystem: CandidateCodeSystem;
  sourceName: string;
  aliases?: string[];
  confidence?: "high" | "medium" | "low";
  requiresReview?: boolean;
};

export const CORE_CANDIDATE_FIELDS = new Set([
  "GENDER",
  "LUNG_CANCER_RESULT",
  "SYMPTOM_CODE",
  "DIAGNOSIS_BASIS",
  "DIAGNOSIS_TYPE",
  "DEPARTMENT_CODE",
  "RADIOTHERAPY",
  "CHEMOTHERAPY",
  "DIAGNOSIS_MATCH_STATUS",
]);

export function normalizeCandidateText(value: string) {
  return value
    .trim()
    .replace(/\s+/g, "")
    .replace(/[，。；;:：、/\\()（）_\-]/g, "")
    .toLowerCase();
}

// First-version built-ins. Later, replace/merge this return value with the
// uploaded rule table without changing the pipeline contract.
export function getCandidateRuleTable(): CandidateRuleEntry[] {
  return [
    {
      canonicalField: "LUNG_CANCER_RESULT",
      originalValue: "positive",
      normalizedMeaning: "阳性",
      candidateCode: "1",
      codeSystem: "project_extension",
      sourceName: "肺癌项目候选编码规则",
      aliases: ["阳性", "是", "yes", "true", "确诊", "患病", "肺癌"],
    },
    {
      canonicalField: "LUNG_CANCER_RESULT",
      originalValue: "negative",
      normalizedMeaning: "阴性",
      candidateCode: "0",
      codeSystem: "project_extension",
      sourceName: "肺癌项目候选编码规则",
      aliases: ["阴性", "否", "no", "false", "未患病", "未见肺癌"],
    },
    {
      canonicalField: "DIAGNOSIS_BASIS",
      originalValue: "CT",
      normalizedMeaning: "计算机 X 线断层摄影",
      candidateCode: "201",
      codeSystem: "national_dictionary",
      sourceName: "CT05.01.001 诊断依据代码",
      aliases: ["计算机x线断层摄影", "计算机X线断层摄影", "胸部CT", "ct"],
    },
    {
      canonicalField: "DIAGNOSIS_BASIS",
      originalValue: "pathology",
      normalizedMeaning: "病理检查",
      candidateCode: "207",
      codeSystem: "national_dictionary",
      sourceName: "CT05.01.001 诊断依据代码",
      aliases: ["病理", "病理检查", "病理诊断"],
    },
    {
      canonicalField: "DIAGNOSIS_BASIS",
      originalValue: "endoscopy",
      normalizedMeaning: "内镜检查",
      candidateCode: "208",
      codeSystem: "national_dictionary",
      sourceName: "CT05.01.001 诊断依据代码",
      aliases: ["内镜", "内镜检查", "支气管镜"],
    },
    {
      canonicalField: "DIAGNOSIS_TYPE",
      originalValue: "main diagnosis",
      normalizedMeaning: "主要诊断",
      candidateCode: "12",
      codeSystem: "national_dictionary",
      sourceName: "CV5502.20 住院患者疾病诊断类型代码",
      aliases: ["主要诊断", "主诊断"],
    },
    {
      canonicalField: "DIAGNOSIS_TYPE",
      originalValue: "pathological diagnosis",
      normalizedMeaning: "病理诊断",
      candidateCode: "9",
      codeSystem: "national_dictionary",
      sourceName: "CV5502.20 住院患者疾病诊断类型代码",
      aliases: ["病理诊断"],
    },
    {
      canonicalField: "DEPARTMENT_CODE",
      originalValue: "respiratory medicine",
      normalizedMeaning: "呼吸内科专业",
      candidateCode: "A03.01",
      codeSystem: "national_dictionary",
      sourceName: "医疗机构诊疗科目代码",
      aliases: ["呼吸内科", "呼吸内科专业"],
    },
    {
      canonicalField: "DEPARTMENT_CODE",
      originalValue: "thoracic surgery",
      normalizedMeaning: "胸外科专业",
      candidateCode: "A04.05",
      codeSystem: "national_dictionary",
      sourceName: "医疗机构诊疗科目代码",
      aliases: ["胸外科", "胸外科专业"],
    },
    {
      canonicalField: "DEPARTMENT_CODE",
      originalValue: "oncology",
      normalizedMeaning: "肿瘤科",
      candidateCode: "A19",
      codeSystem: "national_dictionary",
      sourceName: "医疗机构诊疗科目代码",
      aliases: ["肿瘤科"],
    },
    {
      canonicalField: "DEPARTMENT_CODE",
      originalValue: "pathology department",
      normalizedMeaning: "病理科",
      candidateCode: "A31",
      codeSystem: "national_dictionary",
      sourceName: "医疗机构诊疗科目代码",
      aliases: ["病理科"],
    },
    {
      canonicalField: "DEPARTMENT_CODE",
      originalValue: "ct diagnosis",
      normalizedMeaning: "CT 诊断专业",
      candidateCode: "A32.02",
      codeSystem: "national_dictionary",
      sourceName: "医疗机构诊疗科目代码",
      aliases: ["CT诊断", "CT诊断专业", "ct诊断"],
    },
    {
      canonicalField: "RADIOTHERAPY",
      originalValue: "radiotherapy",
      normalizedMeaning: "放疗",
      candidateCode: "06",
      codeSystem: "national_dictionary",
      sourceName: "医院感染/风险因素相关代码",
      aliases: ["放疗", "放射治疗"],
    },
    {
      canonicalField: "CHEMOTHERAPY",
      originalValue: "chemotherapy",
      normalizedMeaning: "化疗",
      candidateCode: "07",
      codeSystem: "national_dictionary",
      sourceName: "医院感染/风险因素相关代码",
      aliases: ["化疗"],
    },
    {
      canonicalField: "DIAGNOSIS_MATCH_STATUS",
      originalValue: "match",
      normalizedMeaning: "符合",
      candidateCode: "1",
      codeSystem: "national_dictionary",
      sourceName: "诊断符合情况代码",
      aliases: ["符合"],
    },
    {
      canonicalField: "DIAGNOSIS_MATCH_STATUS",
      originalValue: "mismatch",
      normalizedMeaning: "不符合",
      candidateCode: "2",
      codeSystem: "national_dictionary",
      sourceName: "诊断符合情况代码",
      aliases: ["不符合"],
    },
  ];
}

export function findCandidateRule(
  canonicalField: string,
  rawValue: string,
  rules = getCandidateRuleTable(),
) {
  const normalizedRaw = normalizeCandidateText(rawValue);
  return rules.find((rule) => {
    if (rule.canonicalField !== canonicalField) return false;
    const candidates = [
      rule.originalValue,
      rule.normalizedMeaning,
      rule.candidateCode,
      ...(rule.aliases ?? []),
    ];
    return candidates.some(
      (candidate) => normalizeCandidateText(candidate) === normalizedRaw,
    );
  });
}
