import {
  type FieldDictionary,
  type MedicalDomain,
  type NormalizationFieldSpec,
} from "~/lib/medical-normalization/types";

export const NATIONAL_DATA_DICTIONARY_SOURCE =
  "全国医院数据上报管理方案-医疗数据字典（试行）/最终归一化处理文件.docx";

export const genderDictionary: FieldDictionary = {
  dictionaryId: "GB_T_2261_1_2003_SEX",
  name: "人的性别代码",
  source: NATIONAL_DATA_DICTIONARY_SOURCE,
  entries: [
    { code: "0", meaning: "未知的性别", aliases: ["未知", "unknown"] },
    { code: "1", meaning: "男性", aliases: ["男", "male", "m", "man"] },
    { code: "2", meaning: "女性", aliases: ["女", "female", "f", "woman"] },
    { code: "9", meaning: "未说明的性别", aliases: ["未说明", "不详"] },
  ],
};

export const yesNoDictionary: FieldDictionary = {
  dictionaryId: "BOOL_YN_1_0",
  name: "二分类是否代码",
  source: "项目肺癌质控规则库",
  entries: [
    { code: "1", meaning: "是", aliases: ["yes", "y", "true", "阳性", "positive", "有"] },
    { code: "0", meaning: "否", aliases: ["no", "n", "false", "阴性", "negative", "无"] },
  ],
};

export const lungCancerResultDictionary: FieldDictionary = {
  dictionaryId: "LUNG_CANCER_RESULT_1_0",
  name: "肺癌结果代码",
  source: "项目肺癌质控规则库",
  entries: [
    { code: "1", meaning: "阳性", aliases: ["positive", "yes", "y", "true", "是", "确诊", "患病"] },
    { code: "0", meaning: "阴性", aliases: ["negative", "no", "n", "false", "否", "未患病"] },
  ],
};

export const drinkingBehaviorDictionary: FieldDictionary = {
  dictionaryId: "HEALTH_BEHAVIOR_DRINKING",
  name: "健康相关行为/饮酒状态代码",
  source: "项目业务扩展字典",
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
  entries: [
    { code: "0", meaning: "无", aliases: ["否", "no", "none", "negative"] },
    { code: "1", meaning: "低", aliases: ["low", "轻度"] },
    { code: "2", meaning: "中", aliases: ["medium", "mid", "中度"] },
    { code: "3", meaning: "高", aliases: ["high", "重度"] },
  ],
};

export const lungCancerFieldSpecs: NormalizationFieldSpec[] = [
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
    canonical: "GENDER",
    displayName: "性别",
    group: "demographic",
    aliases: ["gender", "sex", "性别"],
    dictionary: genderDictionary,
  },
  {
    canonical: "AGE",
    displayName: "年龄",
    group: "demographic",
    aliases: ["age", "年龄", "患者年龄"],
  },
  {
    canonical: "LUNG_CANCER_RESULT",
    displayName: "肺癌结果",
    group: "diagnosis",
    aliases: ["lung_cancer", "lung_cancer_result", "result", "肺癌", "肺癌结果", "诊断结果"],
    dictionary: lungCancerResultDictionary,
  },
  {
    canonical: "SYMPTOM_CODE",
    displayName: "症状/主诉",
    group: "symptom",
    aliases: ["symptom", "symptoms", "chief_complaint", "主诉", "症状", "症状代码"],
    dictionary: symptomDictionary,
  },
  {
    canonical: "SMOKING",
    displayName: "吸烟",
    group: "risk_factor",
    aliases: ["smoking", "smokes", "吸烟", "是否吸烟"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "PACK_YEARS",
    displayName: "包年",
    group: "risk_factor",
    aliases: ["pack_years", "pack_year", "packyears", "包年", "吸烟包年"],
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
    dictionary: yesNoDictionary,
  },
  {
    canonical: "SECONDHAND_SMOKE_EXPOSURE",
    displayName: "二手烟暴露",
    group: "exposure",
    aliases: ["secondhand_smoke_exposure", "second_hand_smoke_exposure", "二手烟", "二手烟暴露"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "COPD_OR_CHRONIC_DISEASE",
    displayName: "慢阻肺/慢性病",
    group: "clinical",
    aliases: ["copd_or_chronic_disease", "copd_diagnosis", "chronic_disease", "慢阻肺", "慢性病"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "FAMILY_HISTORY",
    displayName: "家族史",
    group: "risk_factor",
    aliases: ["family_history", "家族史", "肿瘤家族史"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "COUGHING",
    displayName: "咳嗽",
    group: "symptom",
    aliases: ["coughing", "cough", "咳嗽"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "SHORTNESS_OF_BREATH",
    displayName: "气短",
    group: "symptom",
    aliases: ["shortness_of_breath", "气短", "呼吸困难"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "CHEST_PAIN",
    displayName: "胸痛",
    group: "symptom",
    aliases: ["chest_pain", "胸痛"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "WHEEZING",
    displayName: "喘息",
    group: "symptom",
    aliases: ["wheezing", "喘息", "哮鸣"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "FATIGUE",
    displayName: "乏力",
    group: "symptom",
    aliases: ["fatigue", "乏力", "疲劳"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "SWALLOWING_DIFFICULTY",
    displayName: "吞咽困难",
    group: "symptom",
    aliases: ["swallowing_difficulty", "吞咽困难"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "YELLOW_FINGERS",
    displayName: "黄手指",
    group: "symptom",
    aliases: ["yellow_fingers", "黄手指"],
    dictionary: yesNoDictionary,
  },
  {
    canonical: "DIAGNOSIS_BASIS",
    displayName: "diagnosis basis",
    group: "diagnosis",
    aliases: [
      "diagnosis_basis",
      "diagnostic_basis",
      "diagnosis_evidence",
      "ct",
      "chest_ct",
      "诊断依据",
      "诊断证据",
      "检查依据",
      "胸部ct",
      "病理检查",
    ],
  },
  {
    canonical: "DIAGNOSIS_TYPE",
    displayName: "diagnosis type",
    group: "diagnosis",
    aliases: [
      "diagnosis_type",
      "diagnostic_type",
      "诊断类型",
      "主要诊断",
      "病理诊断",
      "门诊诊断",
      "出院诊断",
    ],
  },
  {
    canonical: "DEPARTMENT_CODE",
    displayName: "department",
    group: "administrative",
    aliases: [
      "department",
      "department_code",
      "dept",
      "科室",
      "科室代码",
      "就诊科室",
      "呼吸内科",
      "胸外科",
      "肿瘤科",
      "病理科",
    ],
  },
  {
    canonical: "RADIOTHERAPY",
    displayName: "radiotherapy",
    group: "clinical",
    aliases: ["radiotherapy", "radio_therapy", "放疗", "放射治疗"],
  },
  {
    canonical: "CHEMOTHERAPY",
    displayName: "chemotherapy",
    group: "clinical",
    aliases: ["chemotherapy", "chemo", "化疗"],
  },
  {
    canonical: "DIAGNOSIS_MATCH_STATUS",
    displayName: "diagnosis match status",
    group: "clinical",
    aliases: [
      "diagnosis_match_status",
      "diagnosis_match",
      "诊断符合情况",
      "诊断符合",
    ],
  },
];

export function getDomainFieldSpecs(domain: MedicalDomain) {
  if (domain === "lung_cancer") return lungCancerFieldSpecs;
  return [];
}
