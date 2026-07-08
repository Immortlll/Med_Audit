export const SIMPLIFIED_QUALITY_CSV_HEADERS = [
  "行号",
  "原始属性",
  "统一后的属性名称",
  "原始值",
  "标准值",
  "编码",
  "来源",
  "动作",
] as const;

export function escapeQualityCsvCell(value: string) {
  if (!/[",\r\n]/.test(value)) return value;
  return `"${value.replaceAll('"', '""')}"`;
}

export function stringifyQualityCsvRows(rows: string[][]) {
  return `${[
    SIMPLIFIED_QUALITY_CSV_HEADERS.join(","),
    ...rows.map((row) => row.map(escapeQualityCsvCell).join(",")),
  ].join("\r\n")}\r\n`;
}
