CREATE TABLE IF NOT EXISTS "reference_rules" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "rule_id" VARCHAR(120) NOT NULL,
    "domain" VARCHAR(100) NOT NULL DEFAULT 'lung_cancer',
    "canonical_field" VARCHAR(200) NOT NULL,
    "field_zh_name" VARCHAR(200),
    "field_group" VARCHAR(100),
    "rule_category" VARCHAR(100),
    "rule_type" VARCHAR(100),
    "original_value" TEXT,
    "standard_value" TEXT,
    "standard_meaning" TEXT,
    "code" VARCHAR(120),
    "code_system" VARCHAR(120),
    "code_version" VARCHAR(120),
    "source_name" TEXT NOT NULL,
    "source_document" TEXT,
    "source_section" TEXT,
    "severity" VARCHAR(50),
    "severity_basis" TEXT,
    "suggested_action" VARCHAR(50),
    "requires_review" BOOLEAN NOT NULL DEFAULT false,
    "aliases" JSONB,
    "evidence" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reference_rules_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "reference_rules_rule_id_key"
ON "reference_rules"("rule_id");

CREATE INDEX IF NOT EXISTS "idx_reference_rules_field"
ON "reference_rules"("domain", "canonical_field");

CREATE INDEX IF NOT EXISTS "idx_reference_rules_category"
ON "reference_rules"("domain", "rule_category");
