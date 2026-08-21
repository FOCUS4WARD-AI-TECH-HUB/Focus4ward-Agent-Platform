import type { RunListQuery } from "@f4w/contracts";
import {
  actionLedger,
  agentDefinitions,
  agentVersions,
  approvalDecisions,
  approvalRequests,
  auditEvents,
  eventInbox,
  workflowRuns,
  workflowSteps,
  type Database,
} from "@f4w/db";
import { and, desc, eq, lt, or, type SQL } from "drizzle-orm";

interface RunCursor {
  startedAt: string;
  runId: string;
}

export class WorkflowRunNotFoundError extends Error {
  constructor(runId: string) {
    super(`Workflow run ${runId} does not exist`);
    this.name = "WorkflowRunNotFoundError";
  }
}

export class InvalidRunCursorError extends Error {
  constructor() {
    super("Run cursor is invalid or expired");
    this.name = "InvalidRunCursorError";
  }
}

export class RunQueryService {
  constructor(private readonly database: Database) {}

  async list(query: RunListQuery) {
    const cursor = query.cursor ? decodeCursor(query.cursor) : undefined;
    const conditions: SQL[] = [];

    if (query.state) {
      conditions.push(eq(workflowRuns.state, query.state));
    }

    if (cursor) {
      const startedAt = new Date(cursor.startedAt);
      conditions.push(
        or(
          lt(workflowRuns.startedAt, startedAt),
          and(
            eq(workflowRuns.startedAt, startedAt),
            lt(workflowRuns.runId, cursor.runId),
          ),
        )!,
      );
    }

    const rows = await this.database
      .select({
        runId: workflowRuns.runId,
        eventId: workflowRuns.eventId,
        eventType: eventInbox.eventType,
        agentId: agentDefinitions.agentId,
        agentName: agentDefinitions.name,
        agentVersion: agentVersions.version,
        state: workflowRuns.state,
        riskTier: workflowRuns.riskTier,
        correlationId: workflowRuns.correlationId,
        startedAt: workflowRuns.startedAt,
        completedAt: workflowRuns.completedAt,
        errorClass: workflowRuns.errorClass,
      })
      .from(workflowRuns)
      .innerJoin(eventInbox, eq(workflowRuns.eventId, eventInbox.eventId))
      .innerJoin(
        agentVersions,
        eq(workflowRuns.agentVersionId, agentVersions.agentVersionId),
      )
      .innerJoin(
        agentDefinitions,
        eq(agentVersions.agentId, agentDefinitions.agentId),
      )
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(workflowRuns.startedAt), desc(workflowRuns.runId))
      .limit(query.limit + 1);

    const hasNextPage = rows.length > query.limit;
    const page = hasNextPage ? rows.slice(0, query.limit) : rows;
    const last = page.at(-1);

    return {
      items: page.map(serializeRunSummary),
      next_cursor:
        hasNextPage && last
          ? encodeCursor({
              startedAt: last.startedAt.toISOString(),
              runId: last.runId,
            })
          : null,
    };
  }

  async get(runId: string) {
    const [run] = await this.database
      .select({
        runId: workflowRuns.runId,
        eventId: workflowRuns.eventId,
        eventType: eventInbox.eventType,
        source: eventInbox.source,
        agentId: agentDefinitions.agentId,
        agentName: agentDefinitions.name,
        agentVersion: agentVersions.version,
        state: workflowRuns.state,
        riskTier: workflowRuns.riskTier,
        correlationId: workflowRuns.correlationId,
        startedAt: workflowRuns.startedAt,
        completedAt: workflowRuns.completedAt,
        currentSourceRevision: workflowRuns.currentSourceRevision,
        errorClass: workflowRuns.errorClass,
        errorDetail: workflowRuns.errorDetail,
      })
      .from(workflowRuns)
      .innerJoin(eventInbox, eq(workflowRuns.eventId, eventInbox.eventId))
      .innerJoin(
        agentVersions,
        eq(workflowRuns.agentVersionId, agentVersions.agentVersionId),
      )
      .innerJoin(
        agentDefinitions,
        eq(agentVersions.agentId, agentDefinitions.agentId),
      )
      .where(eq(workflowRuns.runId, runId))
      .limit(1);

    if (!run) {
      throw new WorkflowRunNotFoundError(runId);
    }

    const [steps, approvals, actions, audit] = await Promise.all([
      this.database
        .select()
        .from(workflowSteps)
        .where(eq(workflowSteps.runId, runId))
        .orderBy(workflowSteps.sequence, workflowSteps.attempt),
      this.database
        .select({
          approvalId: approvalRequests.approvalId,
          actionHash: approvalRequests.actionHash,
          contextRevision: approvalRequests.contextRevision,
          riskTier: approvalRequests.riskTier,
          reason: approvalRequests.reason,
          requiredRole: approvalRequests.requiredRole,
          requiredUserId: approvalRequests.requiredUserId,
          expiresAt: approvalRequests.expiresAt,
          createdAt: approvalRequests.createdAt,
          decision: approvalDecisions.decision,
          decisionActor: approvalDecisions.actor,
          decidedAt: approvalDecisions.decidedAt,
        })
        .from(approvalRequests)
        .leftJoin(
          approvalDecisions,
          eq(approvalRequests.approvalId, approvalDecisions.approvalId),
        )
        .where(eq(approvalRequests.runId, runId)),
      this.database
        .select()
        .from(actionLedger)
        .where(eq(actionLedger.runId, runId))
        .orderBy(actionLedger.requestedAt),
      this.database
        .select()
        .from(auditEvents)
        .where(eq(auditEvents.runId, runId))
        .orderBy(auditEvents.occurredAt),
    ]);

    return {
      run: {
        ...run,
        startedAt: run.startedAt.toISOString(),
        completedAt: run.completedAt?.toISOString() ?? null,
      },
      steps: steps.map((step) => ({
        ...step,
        occurredAt: step.occurredAt.toISOString(),
      })),
      approvals: approvals.map((approval) => ({
        ...approval,
        expiresAt: approval.expiresAt.toISOString(),
        createdAt: approval.createdAt.toISOString(),
        decidedAt: approval.decidedAt?.toISOString() ?? null,
      })),
      actions: actions.map((action) => ({
        ...action,
        requestedAt: action.requestedAt.toISOString(),
        verifiedAt: action.verifiedAt?.toISOString() ?? null,
      })),
      audit: audit.map((entry) => ({
        ...entry,
        occurredAt: entry.occurredAt.toISOString(),
      })),
    };
  }
}

function serializeRunSummary(run: {
  startedAt: Date;
  completedAt: Date | null;
  [key: string]: unknown;
}) {
  return {
    ...run,
    startedAt: run.startedAt.toISOString(),
    completedAt: run.completedAt?.toISOString() ?? null,
  };
}

function encodeCursor(cursor: RunCursor): string {
  return Buffer.from(JSON.stringify(cursor)).toString("base64url");
}

function decodeCursor(encoded: string): RunCursor {
  try {
    const value = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as Partial<RunCursor>;
    if (
      typeof value.startedAt !== "string" ||
      Number.isNaN(Date.parse(value.startedAt)) ||
      typeof value.runId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        value.runId,
      )
    ) {
      throw new InvalidRunCursorError();
    }
    return { startedAt: value.startedAt, runId: value.runId };
  } catch (error) {
    if (error instanceof InvalidRunCursorError) {
      throw error;
    }
    throw new InvalidRunCursorError();
  }
}
