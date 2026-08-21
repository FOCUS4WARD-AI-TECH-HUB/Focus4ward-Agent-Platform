-- Custom SQL migration file, put your code below! --
CREATE UNIQUE INDEX "agent_version_one_active_per_agent_uq"
  ON "runtime"."agent_version" ("agent_id")
  WHERE "status" = 'ACTIVE';

ALTER TABLE "runtime"."approval_request"
  ADD CONSTRAINT "approval_request_id_action_hash_uq"
  UNIQUE ("approval_id", "action_hash");

ALTER TABLE "runtime"."action_ledger"
  ADD CONSTRAINT "action_ledger_exact_approval_fk"
  FOREIGN KEY ("approval_id", "action_hash")
  REFERENCES "runtime"."approval_request" ("approval_id", "action_hash")
  ON DELETE RESTRICT;

CREATE OR REPLACE FUNCTION "runtime"."reject_mutation"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION '% is append-only; % is forbidden', TG_TABLE_NAME, TG_OP
    USING ERRCODE = '55000';
END;
$$;

CREATE TRIGGER "workflow_step_append_only"
  BEFORE UPDATE OR DELETE ON "runtime"."workflow_step"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."reject_mutation"();

CREATE TRIGGER "approval_request_append_only"
  BEFORE UPDATE OR DELETE ON "runtime"."approval_request"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."reject_mutation"();

CREATE TRIGGER "approval_decision_append_only"
  BEFORE UPDATE OR DELETE ON "runtime"."approval_decision_record"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."reject_mutation"();

CREATE TRIGGER "audit_event_append_only"
  BEFORE UPDATE OR DELETE ON "runtime"."audit_event"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."reject_mutation"();

CREATE OR REPLACE FUNCTION "runtime"."enforce_event_inbox_mutation"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF ROW(NEW."event_id", NEW."event_type", NEW."occurred_at", NEW."received_at",
         NEW."source", NEW."source_account", NEW."source_object_id", NEW."dedupe_key",
         NEW."correlation_id", NEW."schema_version", NEW."payload_ref",
         NEW."payload_sha256", NEW."sensitivity", NEW."signature_verified",
         NEW."trace_id", NEW."accepted_envelope")
     IS DISTINCT FROM
     ROW(OLD."event_id", OLD."event_type", OLD."occurred_at", OLD."received_at",
         OLD."source", OLD."source_account", OLD."source_object_id", OLD."dedupe_key",
         OLD."correlation_id", OLD."schema_version", OLD."payload_ref",
         OLD."payload_sha256", OLD."sensitivity", OLD."signature_verified",
         OLD."trace_id", OLD."accepted_envelope") THEN
    RAISE EXCEPTION 'accepted event envelopes are immutable'
      USING ERRCODE = '55000';
  END IF;

  IF NEW."state" = OLD."state" THEN
    RETURN NEW;
  END IF;

  IF NOT (
    (OLD."state" = 'RECEIVED' AND NEW."state" IN ('QUARANTINED', 'CONSUMED', 'REJECTED')) OR
    (OLD."state" = 'QUARANTINED' AND NEW."state" IN ('CONSUMED', 'REJECTED'))
  ) THEN
    RAISE EXCEPTION 'illegal event state transition: % -> %', OLD."state", NEW."state"
      USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER "event_inbox_guard"
  BEFORE UPDATE ON "runtime"."event_inbox"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."enforce_event_inbox_mutation"();

CREATE OR REPLACE FUNCTION "runtime"."enforce_agent_version_mutation"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF ROW(NEW."agent_version_id", NEW."agent_id", NEW."version", NEW."config_hash",
         NEW."definition", NEW."created_at")
     IS DISTINCT FROM
     ROW(OLD."agent_version_id", OLD."agent_id", OLD."version", OLD."config_hash",
         OLD."definition", OLD."created_at") THEN
    RAISE EXCEPTION 'released agent version definitions are immutable'
      USING ERRCODE = '55000';
  END IF;

  IF NEW."status" <> OLD."status" AND NOT (
    (OLD."status" = 'DRAFT' AND NEW."status" IN ('ACTIVE', 'RETIRED')) OR
    (OLD."status" = 'ACTIVE' AND NEW."status" = 'RETIRED')
  ) THEN
    RAISE EXCEPTION 'illegal agent version transition: % -> %', OLD."status", NEW."status"
      USING ERRCODE = '23514';
  END IF;

  IF NEW."status" = 'ACTIVE' AND NEW."released_at" IS NULL THEN
    RAISE EXCEPTION 'an active agent version requires released_at'
      USING ERRCODE = '23514';
  END IF;

  IF OLD."released_at" IS NOT NULL AND NEW."released_at" IS DISTINCT FROM OLD."released_at" THEN
    RAISE EXCEPTION 'released_at is immutable once set'
      USING ERRCODE = '55000';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER "agent_version_guard"
  BEFORE UPDATE ON "runtime"."agent_version"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."enforce_agent_version_mutation"();

CREATE OR REPLACE FUNCTION "runtime"."enforce_workflow_run_transition"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW."state" = OLD."state" THEN
    RETURN NEW;
  END IF;

  IF NOT (
    (OLD."state" = 'RECEIVED' AND NEW."state" IN ('VALIDATING', 'CANCELLED')) OR
    (OLD."state" = 'VALIDATING' AND NEW."state" IN ('PROCESSING', 'FAILED', 'REJECTED', 'CANCELLED')) OR
    (OLD."state" = 'PROCESSING' AND NEW."state" IN ('WAITING_FOR_APPROVAL', 'EXECUTING', 'FAILED', 'ESCALATED', 'CANCELLED')) OR
    (OLD."state" = 'WAITING_FOR_APPROVAL' AND NEW."state" IN ('APPROVED', 'REJECTED', 'FAILED', 'ESCALATED', 'CANCELLED')) OR
    (OLD."state" = 'APPROVED' AND NEW."state" IN ('EXECUTING', 'FAILED', 'CANCELLED')) OR
    (OLD."state" = 'EXECUTING' AND NEW."state" IN ('VERIFYING', 'FAILED', 'ESCALATED')) OR
    (OLD."state" = 'VERIFYING' AND NEW."state" IN ('COMPLETED', 'FAILED', 'ESCALATED')) OR
    (OLD."state" = 'FAILED' AND NEW."state" IN ('VALIDATING', 'PROCESSING', 'EXECUTING', 'VERIFYING', 'ESCALATED', 'CANCELLED')) OR
    (OLD."state" = 'ESCALATED' AND NEW."state" IN ('PROCESSING', 'WAITING_FOR_APPROVAL', 'APPROVED', 'EXECUTING', 'FAILED', 'CANCELLED'))
  ) THEN
    RAISE EXCEPTION 'illegal workflow run transition: % -> %', OLD."state", NEW."state"
      USING ERRCODE = '23514';
  END IF;

  IF NEW."state" = 'COMPLETED' AND NEW."completed_at" IS NULL THEN
    RAISE EXCEPTION 'completed workflow runs require completed_at'
      USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER "workflow_run_state_guard"
  BEFORE UPDATE ON "runtime"."workflow_run"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."enforce_workflow_run_transition"();

CREATE OR REPLACE FUNCTION "runtime"."enforce_approval_decision"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  request_expiry timestamptz;
BEGIN
  SELECT "expires_at" INTO request_expiry
    FROM "runtime"."approval_request"
    WHERE "approval_id" = NEW."approval_id"
    FOR SHARE;

  IF NEW."decision" IN ('APPROVED', 'EDITED') AND NEW."decided_at" > request_expiry THEN
    RAISE EXCEPTION 'expired approval requests cannot authorize actions'
      USING ERRCODE = '23514';
  END IF;

  IF NEW."decision" = 'EXPIRED' AND NEW."decided_at" < request_expiry THEN
    RAISE EXCEPTION 'approval request has not expired'
      USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER "approval_decision_guard"
  BEFORE INSERT ON "runtime"."approval_decision_record"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."enforce_approval_decision"();

CREATE OR REPLACE FUNCTION "runtime"."enforce_action_ledger"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  approval_is_valid boolean;
BEGIN
  IF TG_OP = 'UPDATE' AND NEW."state" <> OLD."state" AND NOT (
    (OLD."state" = 'PENDING' AND NEW."state" IN ('SUCCEEDED', 'FAILED', 'UNKNOWN')) OR
    (OLD."state" = 'FAILED' AND NEW."state" = 'COMPENSATED') OR
    (OLD."state" = 'UNKNOWN' AND NEW."state" IN ('SUCCEEDED', 'FAILED', 'COMPENSATED'))
  ) THEN
    RAISE EXCEPTION 'illegal action transition: % -> %', OLD."state", NEW."state"
      USING ERRCODE = '23514';
  END IF;

  IF NEW."risk_tier" IN ('TIER_3_EXTERNAL_SENSITIVE', 'TIER_4_MONEY_CONTRACT_LEGAL')
     AND NEW."state" <> 'PENDING' THEN
    SELECT EXISTS (
      SELECT 1
      FROM "runtime"."approval_request" request
      JOIN "runtime"."approval_decision_record" decision
        ON decision."approval_id" = request."approval_id"
      WHERE request."approval_id" = NEW."approval_id"
        AND request."action_hash" = NEW."action_hash"
        AND request."expires_at" >= CURRENT_TIMESTAMP
        AND decision."decision" IN ('APPROVED', 'EDITED')
    ) INTO approval_is_valid;

    IF NOT approval_is_valid THEN
      RAISE EXCEPTION 'protected action requires a current exact-action approval'
        USING ERRCODE = '42501';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER "action_ledger_guard"
  BEFORE INSERT OR UPDATE ON "runtime"."action_ledger"
  FOR EACH ROW EXECUTE FUNCTION "runtime"."enforce_action_ledger"();
