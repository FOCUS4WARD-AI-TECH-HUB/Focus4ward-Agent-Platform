-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "auth";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "connectors";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "mail";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "ops";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "runtime";

-- CreateEnum
CREATE TYPE "runtime"."AgentRiskTier" AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- CreateEnum
CREATE TYPE "runtime"."AgentVersionStatus" AS ENUM ('DRAFT', 'ACTIVE', 'RETIRED');

-- CreateEnum
CREATE TYPE "runtime"."EventState" AS ENUM ('RECEIVED', 'QUARANTINED', 'CONSUMED', 'REJECTED');

-- CreateEnum
CREATE TYPE "runtime"."RunStatus" AS ENUM ('RECEIVED', 'VALIDATING', 'CONTEXT_PENDING', 'REASONING', 'POLICY_CHECK', 'WAITING_APPROVAL', 'APPROVED', 'EXECUTING', 'VERIFYING', 'COMPLETED', 'FAILED', 'UNKNOWN', 'REJECTED', 'CANCELLED', 'ESCALATED');

-- CreateEnum
CREATE TYPE "runtime"."StepStatus" AS ENUM ('PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'UNKNOWN', 'COMPENSATED');

-- CreateEnum
CREATE TYPE "runtime"."ApprovalDecision" AS ENUM ('APPROVED', 'EDITED', 'REJECTED', 'ESCALATED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "runtime"."ActionOutcome" AS ENUM ('SUCCEEDED', 'FAILED', 'UNKNOWN', 'COMPENSATED');

-- CreateTable
CREATE TABLE "runtime"."agent_definition" (
    "agent_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "owner_name" TEXT NOT NULL,
    "escalation_to" TEXT,
    "risk_tier" "runtime"."AgentRiskTier" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agent_definition_pkey" PRIMARY KEY ("agent_id")
);

-- CreateTable
CREATE TABLE "runtime"."agent_version" (
    "id" TEXT NOT NULL,
    "agent_id" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "status" "runtime"."AgentVersionStatus" NOT NULL DEFAULT 'DRAFT',
    "definition" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agent_version_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "runtime"."event_inbox" (
    "event_id" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "dedupe_key" TEXT NOT NULL,
    "payload" JSONB,
    "payload_ref" TEXT,
    "raw_hash" TEXT NOT NULL,
    "received_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "verified_at" TIMESTAMP(3),
    "state" "runtime"."EventState" NOT NULL DEFAULT 'RECEIVED',

    CONSTRAINT "event_inbox_pkey" PRIMARY KEY ("event_id")
);

-- CreateTable
CREATE TABLE "runtime"."agent_run" (
    "run_id" TEXT NOT NULL,
    "agent_version_id" TEXT NOT NULL,
    "event_id" TEXT NOT NULL,
    "status" "runtime"."RunStatus" NOT NULL DEFAULT 'RECEIVED',
    "owner_name" TEXT NOT NULL,
    "correlation_key" TEXT,
    "started_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMP(3),
    "error_detail" JSONB,
    "cost_cents" INTEGER,

    CONSTRAINT "agent_run_pkey" PRIMARY KEY ("run_id")
);

-- CreateTable
CREATE TABLE "runtime"."agent_step" (
    "step_id" TEXT NOT NULL,
    "run_id" TEXT NOT NULL,
    "step_order" INTEGER NOT NULL,
    "action_version" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "status" "runtime"."StepStatus" NOT NULL DEFAULT 'PENDING',
    "attempt" INTEGER NOT NULL DEFAULT 1,
    "input_ref" TEXT,
    "output_ref" TEXT,
    "started_at" TIMESTAMP(3),
    "completed_at" TIMESTAMP(3),

    CONSTRAINT "agent_step_pkey" PRIMARY KEY ("step_id")
);

-- CreateTable
CREATE TABLE "runtime"."approval" (
    "approval_id" TEXT NOT NULL,
    "run_id" TEXT NOT NULL,
    "action_hash" TEXT NOT NULL,
    "required_role" TEXT,
    "required_user_id" TEXT,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "decision" "runtime"."ApprovalDecision",
    "decided_by" TEXT,
    "decided_at" TIMESTAMP(3),
    "reason" TEXT,

    CONSTRAINT "approval_pkey" PRIMARY KEY ("approval_id")
);

-- CreateTable
CREATE TABLE "runtime"."action_ledger" (
    "idempotency_key" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "target" TEXT NOT NULL,
    "request_hash" TEXT NOT NULL,
    "state" "runtime"."ActionOutcome" NOT NULL DEFAULT 'UNKNOWN',
    "provider_id" TEXT,
    "result" JSONB,
    "evidence_ref" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "action_ledger_pkey" PRIMARY KEY ("idempotency_key")
);

-- CreateTable
CREATE TABLE "runtime"."outbox_event" (
    "event_id" TEXT NOT NULL,
    "aggregate" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "published_at" TIMESTAMP(3),
    "attempts" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "outbox_event_pkey" PRIMARY KEY ("event_id")
);

-- CreateTable
CREATE TABLE "runtime"."audit_event" (
    "audit_id" TEXT NOT NULL,
    "actor" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "target" TEXT,
    "run_id" TEXT,
    "occurred_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "detail" JSONB,
    "evidence_hash" TEXT,

    CONSTRAINT "audit_event_pkey" PRIMARY KEY ("audit_id")
);

-- CreateTable
CREATE TABLE "connectors"."connector_connection" (
    "connection_id" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "resource" TEXT NOT NULL,
    "owner_name" TEXT NOT NULL,
    "capabilities" JSONB NOT NULL,
    "secret_ref" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "expires_at" TIMESTAMP(3),

    CONSTRAINT "connector_connection_pkey" PRIMARY KEY ("connection_id")
);

-- CreateTable
CREATE TABLE "connectors"."connector_cursor" (
    "id" TEXT NOT NULL,
    "connection_id" TEXT NOT NULL,
    "cursor_type" TEXT NOT NULL,
    "cursor_value" TEXT NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "connector_cursor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mail"."mailbox_connection" (
    "mailbox_id" TEXT NOT NULL,
    "environment" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "operations" JSONB NOT NULL,
    "secret_ref" TEXT NOT NULL,
    "cursor" JSONB,
    "owner_name" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',

    CONSTRAINT "mailbox_connection_pkey" PRIMARY KEY ("mailbox_id")
);

-- CreateTable
CREATE TABLE "mail"."mail_webhook_delivery" (
    "delivery_id" TEXT NOT NULL,
    "mailbox_id" TEXT NOT NULL,
    "received_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "auth_result" TEXT NOT NULL,
    "raw_hash" TEXT NOT NULL,
    "provider_event_id" TEXT,
    "linked_event_id" TEXT,

    CONSTRAINT "mail_webhook_delivery_pkey" PRIMARY KEY ("delivery_id")
);

-- CreateTable
CREATE TABLE "mail"."mail_thread" (
    "thread_id" TEXT NOT NULL,
    "mailbox_id" TEXT NOT NULL,
    "subject" TEXT,
    "participants" JSONB,

    CONSTRAINT "mail_thread_pkey" PRIMARY KEY ("thread_id")
);

-- CreateTable
CREATE TABLE "mail"."mail_message" (
    "message_id" TEXT NOT NULL,
    "mailbox_id" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "rfc_message_id" TEXT NOT NULL,
    "thread_id" TEXT,
    "headers" JSONB,
    "body_ref" TEXT,
    "received_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mail_message_pkey" PRIMARY KEY ("message_id")
);

-- CreateTable
CREATE TABLE "mail"."mail_draft" (
    "draft_id" TEXT NOT NULL,
    "message_id" TEXT,
    "run_id" TEXT,
    "recipients" JSONB NOT NULL,
    "subject" TEXT NOT NULL,
    "body_hash" TEXT NOT NULL,
    "attachment_hashes" JSONB,
    "action_hash" TEXT NOT NULL,
    "approval_id" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',

    CONSTRAINT "mail_draft_pkey" PRIMARY KEY ("draft_id")
);

-- CreateTable
CREATE TABLE "mail"."mail_send" (
    "send_id" TEXT NOT NULL,
    "draft_id" TEXT NOT NULL,
    "action_hash" TEXT NOT NULL,
    "provider_result" JSONB,
    "sent_at" TIMESTAMP(3),
    "verified_state" TEXT NOT NULL DEFAULT 'unknown',

    CONSTRAINT "mail_send_pkey" PRIMARY KEY ("send_id")
);

-- CreateTable
CREATE TABLE "ops"."incident" (
    "incident_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "opened_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolved_at" TIMESTAMP(3),
    "detail" JSONB,

    CONSTRAINT "incident_pkey" PRIMARY KEY ("incident_id")
);

-- CreateTable
CREATE TABLE "ops"."backup_record" (
    "backup_id" TEXT NOT NULL,
    "taken_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "checksum" TEXT NOT NULL,
    "offsite" BOOLEAN NOT NULL DEFAULT false,
    "restore_tested_at" TIMESTAMP(3),

    CONSTRAINT "backup_record_pkey" PRIMARY KEY ("backup_id")
);

-- CreateTable
CREATE TABLE "auth"."user" (
    "user_id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "mfa_enabled" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "auth"."service_identity" (
    "service_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "secret_ref" TEXT NOT NULL,
    "scopes" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "service_identity_pkey" PRIMARY KEY ("service_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "agent_version_agent_id_version_key" ON "runtime"."agent_version"("agent_id", "version");

-- CreateIndex
CREATE UNIQUE INDEX "event_inbox_source_dedupe_key_key" ON "runtime"."event_inbox"("source", "dedupe_key");

-- CreateIndex
CREATE UNIQUE INDEX "agent_run_event_id_key" ON "runtime"."agent_run"("event_id");

-- CreateIndex
CREATE INDEX "agent_run_status_started_at_idx" ON "runtime"."agent_run"("status", "started_at");

-- CreateIndex
CREATE UNIQUE INDEX "agent_step_run_id_step_order_action_version_key" ON "runtime"."agent_step"("run_id", "step_order", "action_version");

-- CreateIndex
CREATE INDEX "approval_required_user_id_expires_at_idx" ON "runtime"."approval"("required_user_id", "expires_at");

-- CreateIndex
CREATE INDEX "outbox_event_published_at_idx" ON "runtime"."outbox_event"("published_at");

-- CreateIndex
CREATE UNIQUE INDEX "mailbox_connection_environment_address_key" ON "mail"."mailbox_connection"("environment", "address");

-- CreateIndex
CREATE UNIQUE INDEX "mail_webhook_delivery_mailbox_id_raw_hash_key" ON "mail"."mail_webhook_delivery"("mailbox_id", "raw_hash");

-- CreateIndex
CREATE INDEX "mail_message_rfc_message_id_idx" ON "mail"."mail_message"("rfc_message_id");

-- CreateIndex
CREATE UNIQUE INDEX "mail_message_mailbox_id_provider_id_key" ON "mail"."mail_message"("mailbox_id", "provider_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "auth"."user"("email");

-- AddForeignKey
ALTER TABLE "runtime"."agent_version" ADD CONSTRAINT "agent_version_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "runtime"."agent_definition"("agent_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "runtime"."agent_run" ADD CONSTRAINT "agent_run_agent_version_id_fkey" FOREIGN KEY ("agent_version_id") REFERENCES "runtime"."agent_version"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "runtime"."agent_run" ADD CONSTRAINT "agent_run_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "runtime"."event_inbox"("event_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "runtime"."agent_step" ADD CONSTRAINT "agent_step_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "runtime"."agent_run"("run_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "runtime"."approval" ADD CONSTRAINT "approval_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "runtime"."agent_run"("run_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "runtime"."audit_event" ADD CONSTRAINT "audit_event_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "runtime"."agent_run"("run_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "connectors"."connector_cursor" ADD CONSTRAINT "connector_cursor_connection_id_fkey" FOREIGN KEY ("connection_id") REFERENCES "connectors"."connector_connection"("connection_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mail"."mail_webhook_delivery" ADD CONSTRAINT "mail_webhook_delivery_mailbox_id_fkey" FOREIGN KEY ("mailbox_id") REFERENCES "mail"."mailbox_connection"("mailbox_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mail"."mail_thread" ADD CONSTRAINT "mail_thread_mailbox_id_fkey" FOREIGN KEY ("mailbox_id") REFERENCES "mail"."mailbox_connection"("mailbox_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mail"."mail_message" ADD CONSTRAINT "mail_message_mailbox_id_fkey" FOREIGN KEY ("mailbox_id") REFERENCES "mail"."mailbox_connection"("mailbox_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mail"."mail_message" ADD CONSTRAINT "mail_message_thread_id_fkey" FOREIGN KEY ("thread_id") REFERENCES "mail"."mail_thread"("thread_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mail"."mail_draft" ADD CONSTRAINT "mail_draft_message_id_fkey" FOREIGN KEY ("message_id") REFERENCES "mail"."mail_message"("message_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mail"."mail_send" ADD CONSTRAINT "mail_send_draft_id_fkey" FOREIGN KEY ("draft_id") REFERENCES "mail"."mail_draft"("draft_id") ON DELETE RESTRICT ON UPDATE CASCADE;
