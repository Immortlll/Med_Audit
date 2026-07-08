CREATE TABLE "quality_audit_events" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "task_id" UUID NOT NULL,
    "event_type" VARCHAR(60) NOT NULL,
    "upload_batch_id" VARCHAR(120),
    "source_file_name" TEXT,
    "source_sheet" VARCHAR(255),
    "source_row_number" INTEGER,
    "source_record_id" VARCHAR(255),
    "original_field" TEXT,
    "standard_field" VARCHAR(255),
    "original_value" TEXT,
    "suggested_value" TEXT,
    "final_value" TEXT,
    "original_code" VARCHAR(120),
    "standard_code" VARCHAR(120),
    "code_system" VARCHAR(120),
    "code_version" VARCHAR(120),
    "value_set" TEXT,
    "mapping_rule_id" VARCHAR(255),
    "mapping_rule_version" VARCHAR(120),
    "evidence_reference_ids" JSONB,
    "source_document" TEXT,
    "source_section" TEXT,
    "operation_source" VARCHAR(60) NOT NULL DEFAULT 'rule_auto_mapping',
    "operation_type" VARCHAR(80) NOT NULL,
    "review_status" VARCHAR(40) NOT NULL DEFAULT 'pending',
    "review_decision" VARCHAR(60),
    "reviewer_id" VARCHAR(120),
    "reviewed_at" TIMESTAMPTZ(6),
    "review_comment" TEXT,
    "parent_event_id" UUID,
    "payload" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quality_audit_events_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "idx_quality_audit_events_task_row" ON "quality_audit_events"("task_id", "source_row_number");
CREATE INDEX "idx_quality_audit_events_task_field" ON "quality_audit_events"("task_id", "original_field");
CREATE INDEX "idx_quality_audit_events_mapping_rule" ON "quality_audit_events"("mapping_rule_id");

ALTER TABLE "quality_audit_events"
ADD CONSTRAINT "quality_audit_events_task_id_fkey"
FOREIGN KEY ("task_id") REFERENCES "travel_tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;
