ALTER TABLE "field_governance_rules"
  ADD COLUMN IF NOT EXISTS "error_expression" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "exception_expression" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "normal_expression" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "suggestion_value" TEXT NOT NULL DEFAULT '';
