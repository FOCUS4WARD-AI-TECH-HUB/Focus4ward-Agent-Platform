CREATE SCHEMA "connectors";
--> statement-breakpoint
CREATE SCHEMA "ops";
--> statement-breakpoint
CREATE SCHEMA "runtime";
--> statement-breakpoint
CREATE TYPE "runtime"."action_outcome" AS ENUM('PENDING', 'SUCCEEDED', 'FAILED', 'UNKNOWN', 'COMPENSATED');--> statement-breakpoint
CREATE TYPE "runtime"."agent_risk_tier" AS ENUM('TIER_1_OBSERVE_DRAFT', 'TIER_2_INTERNAL_EFFECT', 'TIER_3_EXTERNAL_SENSITIVE', 'TIER_4_MONEY_CONTRACT_LEGAL');--> statement-breakpoint
CREATE TYPE "runtime"."agent_version_status" AS ENUM('DRAFT', 'ACTIVE', 'RETIRED');--> statement-breakpoint
CREATE TYPE "runtime"."approval_decision" AS ENUM('APPROVED', 'EDITED', 'REJECTED', 'ESCALATED', 'EXPIRED');--> statement-breakpoint
CREATE TYPE "runtime"."event_state" AS ENUM('RECEIVED', 'QUARANTINED', 'CONSUMED', 'REJECTED');--> statement-breakpoint
CREATE TYPE "runtime"."run_status" AS ENUM('RECEIVED', 'VALIDATING', 'PROCESSING', 'WAITING_FOR_APPROVAL', 'APPROVED', 'EXECUTING', 'VERIFYING', 'COMPLETED', 'REJECTED', 'FAILED', 'ESCALATED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "runtime"."sensitivity_level" AS ENUM('PUBLIC', 'INTERNAL', 'CONFIDENTIAL', 'RESTRICTED');--> statement-breakpoint
CREATE TYPE "runtime"."step_status" AS ENUM('PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'UNKNOWN', 'COMPENSATED');--> statement-breakpoint
CREATE TABLE "runtime"."action_ledger" (
	"action_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"approval_id" uuid,
	"connector" text NOT NULL,
	"operation" text NOT NULL,
	"target" text NOT NULL,
	"idempotency_key" text NOT NULL,
	"action_hash" text NOT NULL,
	"risk_tier" "runtime"."agent_risk_tier" NOT NULL,
	"state" "runtime"."action_outcome" DEFAULT 'PENDING' NOT NULL,
	"provider_id" text,
	"result_ref" text,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"verified_at" timestamp with time zone,
	CONSTRAINT "action_ledger_action_hash_ck" CHECK ("runtime"."action_ledger"."action_hash" ~ '^[a-f0-9]{64}$')
);
--> statement-breakpoint
CREATE TABLE "runtime"."agent_definition" (
	"agent_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"owner_name" text NOT NULL,
	"escalation_owner" text,
	"risk_tier" "runtime"."agent_risk_tier" NOT NULL,
	"active" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "runtime"."agent_version" (
	"agent_version_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"agent_id" text NOT NULL,
	"version" integer NOT NULL,
	"status" "runtime"."agent_version_status" DEFAULT 'DRAFT' NOT NULL,
	"config_hash" text NOT NULL,
	"definition" jsonb NOT NULL,
	"released_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "agent_version_positive_ck" CHECK ("runtime"."agent_version"."version" > 0)
);
--> statement-breakpoint
CREATE TABLE "runtime"."approval_decision_record" (
	"decision_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"approval_id" uuid NOT NULL,
	"actor" text NOT NULL,
	"decision" "runtime"."approval_decision" NOT NULL,
	"decided_at" timestamp with time zone DEFAULT now() NOT NULL,
	"comment" text,
	"edited_output_ref" text
);
--> statement-breakpoint
CREATE TABLE "runtime"."approval_request" (
	"approval_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"action_hash" text NOT NULL,
	"action" jsonb NOT NULL,
	"action_ref" text,
	"context_revision" text NOT NULL,
	"risk_tier" "runtime"."agent_risk_tier" NOT NULL,
	"reason" text NOT NULL,
	"required_role" text,
	"required_user_id" uuid,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "approval_request_action_hash_ck" CHECK ("runtime"."approval_request"."action_hash" ~ '^[a-f0-9]{64}$')
);
--> statement-breakpoint
CREATE TABLE "runtime"."artifact" (
	"artifact_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid,
	"artifact_type" text NOT NULL,
	"uri" text NOT NULL,
	"sha256" text NOT NULL,
	"sensitivity" "runtime"."sensitivity_level" NOT NULL,
	"retention_class" text NOT NULL,
	"source_revision" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "artifact_sha256_ck" CHECK ("runtime"."artifact"."sha256" ~ '^[a-f0-9]{64}$')
);
--> statement-breakpoint
CREATE TABLE "runtime"."audit_event" (
	"audit_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid,
	"actor" text NOT NULL,
	"action" text NOT NULL,
	"target" text,
	"environment" text NOT NULL,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	"detail" jsonb,
	"evidence_hash" text,
	"trace_id" text
);
--> statement-breakpoint
CREATE TABLE "runtime"."business_record_link" (
	"link_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"system" text NOT NULL,
	"object_type" text NOT NULL,
	"object_id" text NOT NULL,
	"revision" text,
	"url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "connectors"."connector_connection" (
	"connection_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"environment" text NOT NULL,
	"provider" text NOT NULL,
	"resource" text NOT NULL,
	"owner_name" text NOT NULL,
	"capabilities" jsonb NOT NULL,
	"secret_ref" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"expires_at" timestamp with time zone,
	"last_verified_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "connectors"."connector_cursor" (
	"cursor_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"connection_id" uuid NOT NULL,
	"scope" text NOT NULL,
	"cursor" text NOT NULL,
	"expires_at" timestamp with time zone,
	"last_verified_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "runtime"."cost_ledger" (
	"cost_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"provider" text NOT NULL,
	"unit" text NOT NULL,
	"quantity" numeric(20, 6) NOT NULL,
	"amount" numeric(20, 6) NOT NULL,
	"currency" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "cost_ledger_quantity_ck" CHECK ("runtime"."cost_ledger"."quantity" >= 0),
	CONSTRAINT "cost_ledger_amount_ck" CHECK ("runtime"."cost_ledger"."amount" >= 0)
);
--> statement-breakpoint
CREATE TABLE "runtime"."escalation" (
	"escalation_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"owner" text NOT NULL,
	"reason" text NOT NULL,
	"severity" text NOT NULL,
	"due_at" timestamp with time zone NOT NULL,
	"resolved_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "runtime"."evaluation_result" (
	"evaluation_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"agent_version_id" uuid NOT NULL,
	"prompt_version_id" uuid,
	"case_id" text NOT NULL,
	"grader" text NOT NULL,
	"score" numeric(8, 5) NOT NULL,
	"passed" boolean NOT NULL,
	"evidence_ref" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "runtime"."event_inbox" (
	"event_id" text PRIMARY KEY NOT NULL,
	"event_type" text NOT NULL,
	"occurred_at" timestamp with time zone NOT NULL,
	"received_at" timestamp with time zone NOT NULL,
	"source" text NOT NULL,
	"source_account" text NOT NULL,
	"source_object_id" text NOT NULL,
	"dedupe_key" text NOT NULL,
	"correlation_id" text,
	"schema_version" text NOT NULL,
	"payload_ref" text NOT NULL,
	"payload_sha256" text NOT NULL,
	"sensitivity" "runtime"."sensitivity_level" NOT NULL,
	"signature_verified" boolean NOT NULL,
	"trace_id" text NOT NULL,
	"state" "runtime"."event_state" DEFAULT 'RECEIVED' NOT NULL,
	"accepted_envelope" jsonb NOT NULL,
	CONSTRAINT "event_inbox_chronology_ck" CHECK ("runtime"."event_inbox"."received_at" >= "runtime"."event_inbox"."occurred_at"),
	CONSTRAINT "event_inbox_payload_sha256_ck" CHECK ("runtime"."event_inbox"."payload_sha256" ~ '^[a-f0-9]{64}$'),
	CONSTRAINT "event_inbox_trace_id_ck" CHECK ("runtime"."event_inbox"."trace_id" ~ '^[a-f0-9]{32}$')
);
--> statement-breakpoint
CREATE TABLE "ops"."incident" (
	"incident_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid,
	"severity" text NOT NULL,
	"category" text NOT NULL,
	"owner" text NOT NULL,
	"title" text NOT NULL,
	"detail" jsonb,
	"opened_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_at" timestamp with time zone,
	"postmortem_ref" text
);
--> statement-breakpoint
CREATE TABLE "runtime"."outbox_event" (
	"outbox_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"event_type" text NOT NULL,
	"aggregate_type" text NOT NULL,
	"aggregate_id" text NOT NULL,
	"payload" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"published_at" timestamp with time zone,
	"attempts" integer DEFAULT 0 NOT NULL,
	"last_error" text,
	CONSTRAINT "outbox_event_attempts_ck" CHECK ("runtime"."outbox_event"."attempts" >= 0)
);
--> statement-breakpoint
CREATE TABLE "runtime"."prompt_version" (
	"prompt_version_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"version" integer NOT NULL,
	"template_hash" text NOT NULL,
	"output_schema" jsonb NOT NULL,
	"eval_set_ref" text NOT NULL,
	"status" "runtime"."agent_version_status" DEFAULT 'DRAFT' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "runtime"."trigger_subscription" (
	"subscription_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"agent_version_id" uuid NOT NULL,
	"event_type" text NOT NULL,
	"source" text,
	"active" boolean DEFAULT true NOT NULL,
	"external_id" text,
	"expires_at" timestamp with time zone,
	"cursor" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "runtime"."workflow_run" (
	"run_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"event_id" text NOT NULL,
	"agent_version_id" uuid NOT NULL,
	"state" "runtime"."run_status" DEFAULT 'RECEIVED' NOT NULL,
	"risk_tier" "runtime"."agent_risk_tier" NOT NULL,
	"correlation_id" text,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"completed_at" timestamp with time zone,
	"current_source_revision" text,
	"error_class" text,
	"error_detail" jsonb
);
--> statement-breakpoint
CREATE TABLE "runtime"."workflow_step" (
	"step_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"sequence" integer NOT NULL,
	"attempt" integer DEFAULT 1 NOT NULL,
	"step_type" text NOT NULL,
	"state" "runtime"."step_status" DEFAULT 'PENDING' NOT NULL,
	"input_hash" text,
	"output_hash" text,
	"evidence_ref" text,
	"error_class" text,
	"actor" text NOT NULL,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workflow_step_sequence_ck" CHECK ("runtime"."workflow_step"."sequence" >= 0),
	CONSTRAINT "workflow_step_attempt_ck" CHECK ("runtime"."workflow_step"."attempt" > 0)
);
--> statement-breakpoint
ALTER TABLE "runtime"."action_ledger" ADD CONSTRAINT "action_ledger_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."action_ledger" ADD CONSTRAINT "action_ledger_approval_id_approval_request_approval_id_fk" FOREIGN KEY ("approval_id") REFERENCES "runtime"."approval_request"("approval_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."agent_version" ADD CONSTRAINT "agent_version_agent_id_agent_definition_agent_id_fk" FOREIGN KEY ("agent_id") REFERENCES "runtime"."agent_definition"("agent_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."approval_decision_record" ADD CONSTRAINT "approval_decision_record_approval_id_approval_request_approval_id_fk" FOREIGN KEY ("approval_id") REFERENCES "runtime"."approval_request"("approval_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."approval_request" ADD CONSTRAINT "approval_request_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."artifact" ADD CONSTRAINT "artifact_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."audit_event" ADD CONSTRAINT "audit_event_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."business_record_link" ADD CONSTRAINT "business_record_link_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "connectors"."connector_cursor" ADD CONSTRAINT "connector_cursor_connection_id_connector_connection_connection_id_fk" FOREIGN KEY ("connection_id") REFERENCES "connectors"."connector_connection"("connection_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."cost_ledger" ADD CONSTRAINT "cost_ledger_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."escalation" ADD CONSTRAINT "escalation_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."evaluation_result" ADD CONSTRAINT "evaluation_result_agent_version_id_agent_version_agent_version_id_fk" FOREIGN KEY ("agent_version_id") REFERENCES "runtime"."agent_version"("agent_version_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."evaluation_result" ADD CONSTRAINT "evaluation_result_prompt_version_id_prompt_version_prompt_version_id_fk" FOREIGN KEY ("prompt_version_id") REFERENCES "runtime"."prompt_version"("prompt_version_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."trigger_subscription" ADD CONSTRAINT "trigger_subscription_agent_version_id_agent_version_agent_version_id_fk" FOREIGN KEY ("agent_version_id") REFERENCES "runtime"."agent_version"("agent_version_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."workflow_run" ADD CONSTRAINT "workflow_run_event_id_event_inbox_event_id_fk" FOREIGN KEY ("event_id") REFERENCES "runtime"."event_inbox"("event_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."workflow_run" ADD CONSTRAINT "workflow_run_agent_version_id_agent_version_agent_version_id_fk" FOREIGN KEY ("agent_version_id") REFERENCES "runtime"."agent_version"("agent_version_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runtime"."workflow_step" ADD CONSTRAINT "workflow_step_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "action_ledger_connector_operation_key_uq" ON "runtime"."action_ledger" USING btree ("connector","operation","idempotency_key");--> statement-breakpoint
CREATE UNIQUE INDEX "agent_version_agent_version_uq" ON "runtime"."agent_version" USING btree ("agent_id","version");--> statement-breakpoint
CREATE UNIQUE INDEX "approval_decision_one_per_request_uq" ON "runtime"."approval_decision_record" USING btree ("approval_id");--> statement-breakpoint
CREATE UNIQUE INDEX "approval_request_run_action_uq" ON "runtime"."approval_request" USING btree ("run_id","action_hash");--> statement-breakpoint
CREATE INDEX "approval_request_queue_idx" ON "runtime"."approval_request" USING btree ("required_user_id","expires_at");--> statement-breakpoint
CREATE UNIQUE INDEX "artifact_uri_revision_uq" ON "runtime"."artifact" USING btree ("uri","source_revision");--> statement-breakpoint
CREATE INDEX "audit_event_run_time_idx" ON "runtime"."audit_event" USING btree ("run_id","occurred_at");--> statement-breakpoint
CREATE UNIQUE INDEX "business_record_link_run_object_uq" ON "runtime"."business_record_link" USING btree ("run_id","system","object_type","object_id");--> statement-breakpoint
CREATE UNIQUE INDEX "connector_connection_environment_resource_uq" ON "connectors"."connector_connection" USING btree ("environment","provider","resource");--> statement-breakpoint
CREATE UNIQUE INDEX "connector_cursor_connection_scope_uq" ON "connectors"."connector_cursor" USING btree ("connection_id","scope");--> statement-breakpoint
CREATE UNIQUE INDEX "evaluation_result_version_case_grader_uq" ON "runtime"."evaluation_result" USING btree ("agent_version_id","case_id","grader");--> statement-breakpoint
CREATE UNIQUE INDEX "event_inbox_source_dedupe_uq" ON "runtime"."event_inbox" USING btree ("source","dedupe_key");--> statement-breakpoint
CREATE INDEX "event_inbox_dispatch_idx" ON "runtime"."event_inbox" USING btree ("state","received_at");--> statement-breakpoint
CREATE INDEX "outbox_event_unpublished_idx" ON "runtime"."outbox_event" USING btree ("published_at","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "prompt_version_name_version_uq" ON "runtime"."prompt_version" USING btree ("name","version");--> statement-breakpoint
CREATE UNIQUE INDEX "trigger_subscription_version_event_source_uq" ON "runtime"."trigger_subscription" USING btree ("agent_version_id","event_type","source");--> statement-breakpoint
CREATE INDEX "trigger_subscription_dispatch_idx" ON "runtime"."trigger_subscription" USING btree ("event_type","source","active");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_run_event_agent_version_uq" ON "runtime"."workflow_run" USING btree ("event_id","agent_version_id");--> statement-breakpoint
CREATE INDEX "workflow_run_operations_idx" ON "runtime"."workflow_run" USING btree ("state","started_at");--> statement-breakpoint
CREATE UNIQUE INDEX "workflow_step_run_sequence_attempt_uq" ON "runtime"."workflow_step" USING btree ("run_id","sequence","attempt");