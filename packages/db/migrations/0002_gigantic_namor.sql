CREATE INDEX "agent_definition_owner_idx" ON "runtime"."agent_definition" USING btree ("owner_name");--> statement-breakpoint
CREATE INDEX "workflow_run_agent_started_idx" ON "runtime"."workflow_run" USING btree ("agent_version_id","started_at");--> statement-breakpoint
CREATE INDEX "workflow_run_correlation_idx" ON "runtime"."workflow_run" USING btree ("correlation_id");