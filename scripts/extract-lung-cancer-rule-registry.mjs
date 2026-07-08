import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const defaultDocx = path.resolve(
  root,
  "..",
  "数据库",
  "肺癌医学数据标准化与质控规则_含权威编码映射_审查稿.docx",
);
const inputPath = process.argv[2] ? path.resolve(process.argv[2]) : defaultDocx;
const outputPath = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(root, "src", "lib", "medical-normalization", "rule-registry.json");

function readZipEntry(buffer, entryName) {
  const nameBuffer = Buffer.from(entryName);
  let offset = 0;
  while (offset < buffer.length) {
    const signature = buffer.readUInt32LE(offset);
    if (signature !== 0x04034b50) {
      offset += 1;
      continue;
    }
    const method = buffer.readUInt16LE(offset + 8);
    const compressedSize = buffer.readUInt32LE(offset + 18);
    const fileNameLength = buffer.readUInt16LE(offset + 26);
    const extraLength = buffer.readUInt16LE(offset + 28);
    const fileNameStart = offset + 30;
    const fileNameEnd = fileNameStart + fileNameLength;
    const currentName = buffer.subarray(fileNameStart, fileNameEnd);
    const dataStart = fileNameEnd + extraLength;
    const dataEnd = dataStart + compressedSize;

    if (currentName.equals(nameBuffer)) {
      const data = buffer.subarray(dataStart, dataEnd);
      if (method === 0) return data;
      if (method === 8) return zlib.inflateRawSync(data);
      throw new Error(`Unsupported ZIP compression method: ${method}`);
    }

    offset = dataEnd;
  }
  throw new Error(`DOCX entry not found: ${entryName}`);
}

function decodeXmlText(xml) {
  return xml
    .replaceAll("</w:p>", "\n")
    .replace(/<[^>]+>/g, "")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", "\"")
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseAliases(line) {
  const match = line.match(/原始字段示例：([^）)]+)/);
  if (!match) return [];
  return match[1]
    .split(/\s*\/\s*/)
    .map((alias) => alias.trim())
    .filter(Boolean);
}

function parseReferenceIds(value) {
  return [...value.matchAll(/\[R\d+\]/g)].map((match) => match[0]);
}

function parseFields(lines) {
  const fields = [];
  let current = null;

  for (const line of lines) {
    const title = line.match(/^(\d+)\.\s+([A-Z0-9_]+)$/);
    if (title) {
      if (current) fields.push(current);
      current = {
        order: Number(title[1]),
        standardField: title[2],
        aliases: [],
        zhName: "",
        significance: "",
        explicitErrorRange: "",
        manualReviewRange: "",
        standardizationRange: "",
        codingRule: "",
        standardUsableRange: "",
        suggestion: "",
        evidenceReferenceIds: [],
      };
      continue;
    }
    if (!current) continue;

    if (line.startsWith("• 英文字段名：")) {
      current.aliases = parseAliases(line);
    } else if (line.startsWith("• 中文意思：")) {
      current.zhName = line.replace("• 中文意思：", "").trim();
    } else if (line.startsWith("• 对肺癌的影响：")) {
      current.significance = line.replace("• 对肺癌的影响：", "").trim();
    } else if (line.startsWith("• 明确错误值：")) {
      current.explicitErrorRange = line.replace("• 明确错误值：", "").trim();
    } else if (line.startsWith("• 需人工复核值：")) {
      current.manualReviewRange = line.replace("• 需人工复核值：", "").trim();
    } else if (line.startsWith("• 待标准化值：")) {
      current.standardizationRange = line.replace("• 待标准化值：", "").trim();
    } else if (line.startsWith("• 权威编码与映射规则：")) {
      current.codingRule = line.replace("• 权威编码与映射规则：", "").trim();
    } else if (line.startsWith("• 标准可用值：")) {
      current.standardUsableRange = line.replace("• 标准可用值：", "").trim();
    } else if (line.startsWith("• 系统审查建议：")) {
      current.suggestion = line.replace("• 系统审查建议：", "").trim();
    } else if (line.startsWith("• 主要依据：")) {
      current.evidenceReferenceIds = parseReferenceIds(line);
    }
  }

  if (current) fields.push(current);
  return fields;
}

function parseReferences(lines) {
  const references = {};
  for (const line of lines) {
    const match = line.match(/^(\[R\d+\])\s*(.+)$/);
    if (!match) continue;
    references[match[1]] = {
      referenceId: match[1],
      title: match[2].replace(/：打开官方文件$/, "").trim(),
    };
  }
  return references;
}

if (!fs.existsSync(inputPath)) {
  throw new Error(`Rule DOCX not found: ${inputPath}`);
}

const docx = fs.readFileSync(inputPath);
const documentXml = readZipEntry(docx, "word/document.xml").toString("utf8");
const lines = decodeXmlText(documentXml);
const fields = parseFields(lines);
const references = parseReferences(lines);

const registry = {
  sourceDocument: inputPath,
  generatedAt: new Date().toISOString(),
  ruleVersion: "2026-07-03-coding-review",
  fields,
  references,
};

fs.writeFileSync(outputPath, `${JSON.stringify(registry, null, 2)}\n`, "utf8");
console.log(
  `Extracted ${fields.length} fields and ${
    Object.keys(references).length
  } references to ${outputPath}`,
);
