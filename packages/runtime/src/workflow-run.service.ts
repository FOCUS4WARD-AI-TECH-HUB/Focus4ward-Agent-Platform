import type { RunStatus } from "@f4w/contracts";
import {
  auditEvents,
  outboxEvents,
  workflowRuns,
  workflowSteps,
  type Database,
} from "@f4w/db";
import { eq, max } from "drizzle-orm";
import { assertRunTransition } from "./run-state";

export class WorkflowRunService {
  constructor(private readonly database: Database) {}

  async transition(
    runId: string,
    next: RunStatus,
    stepType: string,
    actor: string,
  ): Promise<void> {
    await this.database.transaction(async (transaction) => {
      const [run] = await transaction
        .select({ state: workflowRuns.state })
        .from(workflowRuns)
        .where(eq(workflowRuns.runId, runId))
        .for("update")
        .limit(1);

      if (!run) {
        throw new Error(`Workflow run ${runId} does not exist`);
      }

      if (run.state === next) {
        return;
      }

      assertRunTransition(run.state, next);

      const [lastStep] = await transaction
        .select({ sequence: max(workflowSteps.sequence) })
        .from(workflowSteps)
        .where(eq(workflowSteps.runId, runId));

      await transaction
        .update(workflowRuns)
        .set({
          state: next,
          completedAt: next === "COMPLETED" ? new Date() : undefined,
        })
        .where(eq(workflowRuns.runId, runId));

      await transaction.insert(workflowSteps).values({
        runId,
        sequence: (lastStep?.sequence ?? 0) + 1,
        stepType,
        state: "SUCCEEDED",
        actor,
      });

      await transaction.insert(auditEvents).values({
        runId,
        actor,
        action: "workflow.run.transitioned",
        target: runId,
        environment: process.env.DEPLOYMENT_ENV ?? "local",
        detail: { previousState: run.state, nextState: next, stepType },
      });

      await transaction.insert(outboxEvents).values({
        eventType: "workflow.run.state_changed",
        aggregateType: "workflow_run",
        aggregateId: runId,
        payload: { runId, previousState: run.state, nextState: next },
      });
    });
  }
}
