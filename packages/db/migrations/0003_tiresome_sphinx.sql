CREATE TABLE "runtime"."run_output" (
	"output_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"kind" text NOT NULL,
	"subject" text,
	"body" text,
	"model" text,
	"total_tokens" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "runtime"."run_output" ADD CONSTRAINT "run_output_run_id_workflow_run_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "runtime"."workflow_run"("run_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "run_output_run_created_idx" ON "runtime"."run_output" USING btree ("run_id","created_at");