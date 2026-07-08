import ruleRegistry from "~/lib/medical-normalization/rule-registry.json";
import {
  type FieldDictionary,
  type MedicalDomain,
  type NormalizationFieldSpec,
} from "~/lib/medical-normalization/types";

type RegistryField = (typeof ruleRegistry.fields)[number];

export const NATIONAL_DATA_DICTIONARY_SOURCE =
  "全国医院数据上报管理方案-医疗数据字典（试行）/最终归一化处理文件.docx";

const RULE_REGISTRY_SOURCE =
  "肺癌医学数据标准化与质控规则_含权威编码映射_审查稿.docx";
const RULE_VERSION = ruleRegistry.ruleVersion;

export const genderDictionary: FieldDictionary = {
  dictionaryId: "GB_T_2261_1_SEX",
  name: "人的性别代码",
  source: NATIONAL_DATA_DICTIONARY_SOURCE,
  sourceDocument: RULE_REGISTRY_SOURCE,
  sourceSection: "SEX_CODE",
  codeVersion: "GB/T 2261.1",
  valueSet: "GB/T 2261.1 人的性别代码：0未知，1男性，2女性，9未说明",
  entries: [
    { code: "0", meaning: "未知的性别", aliases: ["未知", "unknown"] },
    { code: "1", meaning: "男性", aliases: ["男", "male", "m", "man"] },
    { code: "2", meaning: "女性", aliases: ["女", "female", "f", "woman"] },
    { code: "9", meaning: "未说明的性别", aliases: ["未说明", "不详", "not stated"] },
  ],
};

export const ctYesNoDictionary: FieldDictionary = {
  dictionaryId: "CT01_00_002_YN",
  name: "CT01.00.002 是否代码",
  source: NATIONAL_DATA_DICTIONARY_SOURCE,
  sourceDocument: RULE_REGISTRY_SOURCE,
  sourceSection: "权威编码映射总原则",
  codeVersion: "规则库版本 " + RULE_VERSION,
  valueSet: "CT01.00.002 是否代码：1=是，2=否",
  entries: [
    { code: "1", meaning: "是", aliases: ["yes", "y", "true", "阳性", "positive", "有"] },
    { code: "2", meaning: "否", aliases: ["no", "n", "false", "阴性", "negative", "无"] },
  ],
};

export const lungCancerDiagnosisStatusDictionary: FieldDictionary = {
  dictionaryId: "LUNG_CANCER_DIAGNOSIS_STATUS_CT01_00_002",
  name: "肺癌诊断状态二分类映射",
  source: RULE_REGISTRY_SOURCE,
  sourceDocument: RULE_REGISTRY_SOURCE,
  sourceSection: "LUNG_CANCER_DIAGNOSIS_STATUS",
  codeVersion: "规则库版本 " + RULE_VERSION,
  valueSet:
    "CT01.00.002 是否代码：1=是，2=否；疑似/待排/既往史/不详不得强制映射",
  entries: [
    {
      code: "1",
      meaning: "是",
      aliases: ["positive", "yes", "y", "true", "是", "确诊", "阳性", "患病"],
    },
    {
      code: "2",
      meaning: "否",
      aliases: ["negative", "no", "n", "false", "否", "未确诊", "阴性", "未患病"],
    },
  ],
};

export const drinkingBehaviorDictionary: FieldDictionary = {
  dictionaryId: "HEALTH_BEHAVIOR_DRINKING",
  name: "健康相关行为/饮酒状态代码",
  source: "项目业务扩展字典",
  sourceDocument: RULE_REGISTRY_SOURCE,
  sourceSection: "规则库未声明，待人工确认",
  codeVersion: "项目扩展字典@" + RULE_VERSION,
  valueSet: "机构受控词表：DRINKING_STATUS@" + RULE_VERSION,
  entries: [
    { code: "0", meaning: "不饮酒", aliases: ["不喝酒", "无饮酒", "none", "no"] },
    { code: "1", meaning: "偶尔饮酒", aliases: ["偶饮", "少量饮酒", "light"] },
    { code: "2", meaning: "经常饮酒", aliases: ["常饮", "regular"] },
    { code: "3", meaning: "大量饮酒", aliases: ["重度饮酒", "heavy", "heavy drinking"] },
  ],
};

export const symptomDictionary: FieldDictionary = {
  dictionaryId: "GENERAL_SYMPTOM_01",
  name: "通用症状/主诉代码",
  source: NATIONAL_DATA_DICTIONARY_SOURCE,
  sourceDocument: RULE_REGISTRY_SOURCE,
  sourceSection: "症状字段",
  codeVersion: "规则库版本 " + RULE_VERSION,
  valueSet: "机构受控词表：SYMPTOM_CODE@" + RULE_VERSION,
  entries: [
    { code: "0104", meaning: "胸闷", aliases: ["chest tightness"] },
    { code: "0105", meaning: "胸痛", aliases: ["chest pain"] },
    { code: "0106", meaning: "咳嗽", aliases: ["cough", "coughing"] },
    { code: "0107", meaning: "咳痰", aliases: ["sputum", "expectoration"] },
    { code: "0108", meaning: "呼吸困难", aliases: ["气短", "shortness of breath", "dyspnea"] },
    { code: "0109", meaning: "多饮", aliases: ["polydipsia"] },
    { code: "0111", meaning: "体重下降", aliases: ["weight loss"] },
    { code: "0112", meaning: "乏力", aliases: ["fatigue"] },
    { code: "0116", meaning: "消瘦", aliases: ["wasting", "emaciation"] },
    { code: "0123", meaning: "发热", aliases: ["fever"] },
    { code: "0199", meaning: "其他", aliases: ["other"] },
  ],
};

export const exposureLevelDictionary: FieldDictionary = {
  dictionaryId: "EXPOSURE_LEVEL",
  name: "暴露水平代码",
  source: "项目肺癌质控规则库",
  sourceDocument: RULE_REGISTRY_SOURCE,
  sourceSection: "规则库未声明，待人工确认",
  codeVersion: "项目扩展字典@" + RULE_VERSION,
  valueSet: "机构受控词表：EXPOSURE_LEVEL@" + RULE_VERSION,
  entries: [
    { code: "0", meaning: "无", aliases: ["否", "no", "none", "negative"] },
    { code: "1", meaning: "低", aliases: ["low", "轻度"] },
    { code: "2", meaning: "中", aliases: ["medium", "mid", "中度"] },
    { code: "3", meaning: "高", aliases: ["high", "重度"] },
  ],
};

function unique(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

function displayNameFor(field: RegistryField) {
  return field.zhName || field.standardField;
}

function inferGroup(field: RegistryField): NormalizationFieldSpec["group"] {
  const name = field.standardField;
  if (name.includes("SEX") || name === "AGE") return "demographic";
  if (name.includes("SMOK") || name.includes("EXPOSURE") || name.includes("FAMILY")) return "risk_factor";
  if (
    [
      "COUGH",
      "HEMOPTYSIS",
      "SPUTUM",
      "CHEST_PAIN",
      "DYSPNEA",
      "HOARSENESS",
      "WEIGHT_LOSS",
      "FEVER",
      "FATIGUE",
    ].includes(name)
  ) {
    return "symptom";
  }
  if (name.includes("IMAGING") || name.includes("NODULE") || name.includes("PLEURAL")) return "imaging";
  if (
    name.includes("PATHOLOGY") ||
    name.includes("HISTO") ||
    name.includes("INVASION") ||
    name.includes("MARGIN") ||
    name.includes("STAS")
  ) {
    return "pathology";
  }
  if (name.includes("TNM") || name.includes("STAGE") || name.includes("METASTASIS")) return "staging";
  if (name.includes("THERAPY") || name.includes("SURGERY") || name.includes("TREATMENT")) return "treatment";
  if (name.includes("FOLLOW_UP") || name.includes("SURVIVAL") || name.includes("RESPONSE") || name.includes("ADVERSE")) return "follow_up";
  if (name.includes("DIAGNOSIS") || name.includes("TUMOR")) return "diagnosis";
  return "clinical";
}

function dictionaryFor(standardField: string): FieldDictionary | undefined {
  if (standardField === "SEX_CODE") return genderDictionary;
  if (standardField === "LUNG_CANCER_DIAGNOSIS_STATUS") {
    return lungCancerDiagnosisStatusDictionary;
  }
  if (
    [
      "COPD_STATUS",
      "FIRST_DEGREE_FAMILY_HISTORY",
      "COUGH",
      "HEMOPTYSIS",
      "SPUTUM",
      "CHEST_PAIN",
      "DYSPNEA",
      "HOARSENESS",
      "WEIGHT_LOSS",
      "FEVER",
      "FATIGUE",
      "PATHOLOGY_STATUS",
      "PLEURAL_EFFUSION_STATUS",
      "PLEURAL_INVASION",
      "LYMPHOVASCULAR_INVASION",
      "PERINEURAL_INVASION",
      "STAS_STATUS",
      "SURGICAL_MARGIN_STATUS",
    ].includes(standardField)
  ) {
    return ctYesNoDictionary;
  }
  return undefined;
}

const registryFieldSpecs: NormalizationFieldSpec[] = ruleRegistry.fields.map(
  (field) => ({
    canonical: field.standardField,
    displayName: displayNameFor(field),
    group: inferGroup(field),
    aliases: field.aliases,
    dictionary: dictionaryFor(field.standardField),
  }),
);

const compatibilityFieldSpecs: NormalizationFieldSpec[] = [
  {
    canonical: "PATIENT_ID",
    displayName: "患者匿名标识",
    group: "identity",
    aliases: ["patient_id", "patientid", "患者id", "患者编号", "匿名编号"],
    required: true,
    pii: false,
  },
  {
    canonical: "PERSON_NAME_COMPONENTS",
    displayName: "姓名信息",
    group: "identity",
    aliases: ["name", "surname", "姓名", "患者姓名"],
    pii: true,
  },
  {
    canonical: "SYMPTOM_CODE",
    displayName: "症状/主诉",
    group: "symptom",
    aliases: ["symptom", "symptoms", "chief_complaint", "主诉", "症状", "症状代码"],
    dictionary: symptomDictionary,
  },
  {
    canonical: "ALCOHOL_CONSUMPTION",
    displayName: "饮酒",
    group: "risk_factor",
    aliases: ["alcohol_consumption", "alcohol_consuming", "alcohol", "alkhol", "饮酒", "饮酒状态"],
    dictionary: drinkingBehaviorDictionary,
  },
  {
    canonical: "RADON_EXPOSURE",
    displayName: "氡暴露",
    group: "exposure",
    aliases: ["radon_exposure", "氡暴露"],
    dictionary: exposureLevelDictionary,
  },
  {
    canonical: "ASBESTOS_EXPOSURE",
    displayName: "石棉暴露",
    group: "exposure",
    aliases: ["asbestos_exposure", "石棉暴露"],
    dictionary: ctYesNoDictionary,
  },
  {
    canonical: "SECONDHAND_SMOKE_EXPOSURE",
    displayName: "二手烟暴露",
    group: "exposure",
    aliases: ["secondhand_smoke_exposure", "second_hand_smoke_exposure", "二手烟", "二手烟暴露"],
    dictionary: ctYesNoDictionary,
  },
  {
    canonical: "SHORTNESS_OF_BREATH",
    displayName: "气短",
    group: "symptom",
    aliases: ["shortness_of_breath", "气短", "呼吸困难"],
    dictionary: ctYesNoDictionary,
  },
  {
    canonical: "YELLOW_FINGERS",
    displayName: "黄手指",
    group: "symptom",
    aliases: ["yellow_fingers", "黄手指"],
    dictionary: ctYesNoDictionary,
  },
  {
    canonical: "DIAGNOSIS_MATCH_STATUS",
    displayName: "diagnosis match status",
    group: "clinical",
    aliases: ["diagnosis_match_status", "diagnosis_match", "诊断符合情况", "诊断符合"],
  },
];

export const lungCancerFieldSpecs: NormalizationFieldSpec[] = [
  ...registryFieldSpecs.map((spec) => ({
    ...spec,
    aliases: unique([spec.canonical, spec.displayName, ...spec.aliases]),
  })),
  ...compatibilityFieldSpecs.filter(
    (spec) =>
      !registryFieldSpecs.some(
        (registrySpec) => registrySpec.canonical === spec.canonical,
      ),
  ),
];

export function getDomainFieldSpecs(domain: MedicalDomain) {
  if (domain === "lung_cancer") return lungCancerFieldSpecs;
  return [];
}
