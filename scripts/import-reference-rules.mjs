import fs from "node:fs";
import path from "node:path";
import process from "node:process";

import { PrismaClient } from "../generated/prisma/index.js";

const DOMAIN = "lung_cancer";
const SOURCE_NAME = "医保接口字段规则库";
const CODE_VERSION = "reference_rules_20260704_attachment";

const GROUP_BY_SECTION = {
  "C.2": "insurance_cross_table",
  "C.3": "imaging_metadata",
  "C.5": "pathology_interface",
};

const RULE_ROWS = [
  {
    label: "字段定义",
    suffix: "definition",
    ruleCategory: "field_definition",
    ruleType: "interface_field",
    severity: "info",
    suggestedAction: "pass",
    requiresReview: false,
  },
  {
    label: "明确错误值",
    suffix: "explicit_error",
    ruleCategory: "explicit_error",
    ruleType: "interface_field_qc",
    severity: "error",
    suggestedAction: "block",
    requiresReview: true,
  },
  {
    label: "需人工复核值",
    suffix: "manual_review",
    ruleCategory: "manual_review_required",
    ruleType: "interface_field_qc",
    severity: "warning",
    suggestedAction: "review",
    requiresReview: true,
  },
  {
    label: "待标准化值",
    suffix: "standardization",
    ruleCategory: "value_standardization",
    ruleType: "interface_field_qc",
    severity: "info",
    suggestedAction: "standardize",
    requiresReview: false,
  },
  {
    label: "标准可用值",
    suffix: "standard_usable",
    ruleCategory: "standard_usable",
    ruleType: "interface_field_qc",
    severity: "info",
    suggestedAction: "pass",
    requiresReview: false,
  },
];

function usage() {
  return [
    "Usage:",
    "  node scripts/import-reference-rules.mjs <pasted-text.txt> [--dry-run] [--json]",
    "",
    "The input should use field blocks with bullets such as:",
    "  • 英文字段名：FIELD_NAME（原始字段示例：alias / alias2）",
    "  • 中文意思：...",
    "  • 明确错误值：...",
  ].join("\n");
}

function parseArgs(argv) {
  const flags = new Set(argv.filter((arg) => arg.startsWith("--")));
  const inputPath = argv.find((arg) => !arg.startsWith("--"));
  if (!inputPath || flags.has("--help") || flags.has("-h")) {
    return { help: true, flags };
  }
  return {
    inputPath: path.resolve(inputPath),
    dryRun: flags.has("--dry-run"),
    json: flags.has("--json"),
    flags,
  };
}

function parseBullet(line) {
  const match = /^•\s*([^：:]+)[：:]\s*(.*)$/.exec(line);
  if (!match) return null;
  return {
    key: match[1].trim(),
    value: match[2].trim(),
  };
}

function isSection(line) {
  return /^C\.\d+\s+/.test(line);
}

function parseSection(line) {
  const match = /^(C\.\d+)\s+(.+)$/.exec(line);
  if (!match) return null;
  return {
    code: match[1],
    title: match[2],
  };
}

function isFieldName(line, nextLine) {
  return (
    /^[A-Z][A-Z0-9_]{1,}$/.test(line) &&
    /^•\s*英文字段名[：:]/.test(nextLine ?? "")
  );
}

function parseAliases(value) {
  const match = /原始字段示例[：:]\s*([^）)]+)/.exec(value);
  if (!match) return [];
  return match[1]
    .split(/[\/、,，]/)
    .map((item) => item.trim())
    .filter((item) => item && item !== "…" && item !== "...");
}

function parseReferenceMap(lines) {
  const references = new Map();
  for (const line of lines) {
    const match = /^\[(R\d+)]\s*(.+)$/.exec(line);
    if (match) references.set(match[1], match[2].trim());
  }
  return references;
}

function parseReferenceCodes(value = "") {
  return [...value.matchAll(/\[(R\d+)]/g)].map((match) => match[1]);
}

function parseFieldBlocks(text) {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const references = parseReferenceMap(lines);
  const blocks = [];
  let section = null;
  let current = null;
  let lastBulletKey = "";

  function finishCurrent() {
    if (current) blocks.push(current);
    current = null;
    lastBulletKey = "";
  }

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (isSection(line)) {
      finishCurrent();
      section = parseSection(line);
      continue;
    }

    if (isFieldName(line, lines[index + 1])) {
      finishCurrent();
      current = {
        field: line,
        section,
        bullets: {},
        aliases: [],
      };
      continue;
    }

    if (!current) continue;

    const bullet = parseBullet(line);
    if (bullet) {
      current.bullets[bullet.key] = bullet.value;
      lastBulletKey = bullet.key;
      if (bullet.key === "英文字段名") {
        current.aliases = parseAliases(bullet.value);
      }
      continue;
    }

    if (lastBulletKey) {
      current.bullets[lastBulletKey] =
        `${current.bullets[lastBulletKey]} ${line}`.trim();
    }
  }

  finishCurrent();
  return { blocks, references };
}

function sectionGroup(section) {
  if (!section) return "medical_interface";
  return (
    GROUP_BY_SECTION[section.code] ??
    section.code.toLowerCase().replaceAll(".", "_")
  );
}

function buildEvidence(block, references) {
  const refs = parseReferenceCodes(block.bullets["主要依据"]);
  const referenceText = refs
    .map((code) => `[${code}] ${references.get(code) ?? ""}`.trim())
    .join("；");
  return [
    block.bullets["对项目的作用"]
      ? `对项目的作用：${block.bullets["对项目的作用"]}`
      : "",
    block.bullets["权威编码与映射规则"]
      ? `权威编码与映射规则：${block.bullets["权威编码与映射规则"]}`
      : "",
    referenceText
      ? `主要依据：${referenceText}`
      : (block.bullets["主要依据"] ?? ""),
  ]
    .filter(Boolean)
    .join("\n");
}

function buildRows(blocks, references, sourceDocument) {
  const rows = [];
  for (const block of blocks) {
    const field = block.field;
    const sourceSection = block.section
      ? `${block.section.code} ${block.section.title} / ${field}`
      : field;
    const aliases = {
      originalFieldExamples: block.aliases,
      recommendedDataType: block.bullets["建议数据类型"] ?? "",
      projectRole: block.bullets["对项目的作用"] ?? "",
      mappingRule: block.bullets["权威编码与映射规则"] ?? "",
      sourceRefs: parseReferenceCodes(block.bullets["主要依据"]),
    };
    const evidence = buildEvidence(block, references);
    const base = {
      domain: DOMAIN,
      canonicalField: field,
      fieldZhName: block.bullets["中文意思"] ?? null,
      fieldGroup: sectionGroup(block.section),
      sourceName: SOURCE_NAME,
      sourceDocument,
      sourceSection,
      codeSystem: "medical_insurance_interface",
      codeVersion: CODE_VERSION,
      aliases,
      evidence,
    };

    for (const rule of RULE_ROWS) {
      const value =
        rule.label === "字段定义"
          ? block.bullets["中文意思"]
          : block.bullets[rule.label];
      if (!value) continue;

      rows.push({
        ...base,
        ruleId: `interface_field:${field}:${rule.suffix}`,
        ruleCategory: rule.ruleCategory,
        ruleType: rule.ruleType,
        originalValue:
          rule.ruleCategory === "explicit_error" ||
          rule.ruleCategory === "manual_review_required"
            ? value
            : null,
        standardValue:
          rule.ruleCategory === "field_definition"
            ? (block.bullets["建议数据类型"] ?? null)
            : rule.ruleCategory === "value_standardization" ||
                rule.ruleCategory === "standard_usable"
              ? value
              : null,
        standardMeaning: block.bullets["中文意思"] ?? value,
        severity: rule.severity,
        severityBasis:
          rule.ruleCategory === "field_definition"
            ? (block.bullets["对项目的作用"] ?? value)
            : value,
        suggestedAction: rule.suggestedAction,
        requiresReview: rule.requiresReview,
      });
    }
  }
  return rows;
}

async function importRows(rows) {
  const prisma = new PrismaClient();
  try {
    let upserted = 0;
    for (const row of rows) {
      await prisma.referenceRule.upsert({
        where: { ruleId: row.ruleId },
        update: row,
        create: row,
      });
      upserted += 1;
    }
    return upserted;
  } finally {
    await prisma.$disconnect();
  }
}

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  console.log(usage());
  process.exit(args.inputPath ? 0 : 1);
}

const text = fs.readFileSync(args.inputPath, "utf8");
const { blocks, references } = parseFieldBlocks(text);
const rows = buildRows(blocks, references, path.basename(args.inputPath));

if (args.json) {
  console.log(
    JSON.stringify(
      { fieldCount: blocks.length, rowCount: rows.length, rows },
      null,
      2,
    ),
  );
} else {
  console.log(
    `Parsed ${blocks.length} field blocks into ${rows.length} reference_rules rows.`,
  );
  console.log(`Source: ${args.inputPath}`);
}

if (args.dryRun) {
  if (!args.json) {
    console.log("Dry run only; no database writes.");
  }
  process.exit(0);
}

try {
  const upserted = await importRows(rows);
  console.log(`Upserted ${upserted} reference_rules rows.`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("Failed to import reference_rules.");
  console.error(message);
  process.exit(1);
}
