import type {
  OperationsOverviewResponse,
  OperationsWindow,
  RunDetailResponse,
  RunListQuery,
  RunListResponse,
} from "@f4w/contracts";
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
import {
  and,
  count,
  desc,
  eq,
  gte,
  inArray,
  lte,
  lt,
  or,
  sql,
  type SQL,
} from "drizzle-orm";

interface RunCursor {
  startedAt: string;
  runId: string;
}

const ACTIVE_RUN_STATES = [
  "RECEIVED",
  "VALIDATING",
  "PROCESSING",
  "WAITING_FOR_APPROVAL",
  "APPROVED",
  "EXECUTING",
  "VERIFYING",
  "ESCALATED",
] as const;

const WINDOW_MILLISECONDS: Record<OperationsWindow, number> = {
  "24h": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
};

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

  async list(query: RunListQuery): Promise<RunListResponse> {
    const cursor = query.cursor ? decodeCursor(query.cursor) : undefined;
    const conditions: SQL[] = [];

    if (query.state) {
      conditions.push(eq(workflowRuns.state, query.state));
    }

    if (query.agent_id) {
      conditions.push(eq(agentDefinitions.agentId, query.agent_id));
    }

    if (query.owner) {
      conditions.push(eq(agentDefinitions.ownerName, query.owner));
    }

    if (query.started_from) {
      conditions.push(
        gte(workflowRuns.startedAt, new Date(query.started_from)),
      );
    }

    if (query.started_to) {
      conditions.push(lte(workflowRuns.startedAt, new Date(query.started_to)));
    }

    if (query.correlation_id) {
      conditions.push(eq(workflowRuns.correlationId, query.correlation_id));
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
        agentOwner: agentDefinitions.ownerName,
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

  async get(
    runId: string,
    includeSensitive = true,
  ): Promise<RunDetailResponse> {
    const [run] = await this.database
      .select({
        runId: workflowRuns.runId,
        eventId: workflowRuns.eventId,
        eventType: eventInbox.eventType,
        source: eventInbox.source,
        agentId: agentDefinitions.agentId,
        agentName: agentDefinitions.name,
        agentOwner: agentDefinitions.ownerName,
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
        errorDetail: includeSensitive ? run.errorDetail : null,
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
        detail: includeSensitive ? entry.detail : null,
      })),
      redactedFields: includeSensitive
        ? []
        : ["run.errorDetail", "audit[].detail"],
    };
  }

  async overview(
    window: OperationsWindow,
    now = new Date(),
  ): Promise<OperationsOverviewResponse> {
    const startedFrom = new Date(now.getTime() - WINDOW_MILLISECONDS[window]);
    const withinWindow = gte(workflowRuns.startedAt, startedFrom);

    const [totalsRows, stateRows, agentRows, recentRuns] = await Promise.all([
      this.database
        .select({
          runs: count(workflowRuns.runId),
          active:
            sql<number>`count(*) filter (where ${inArray(workflowRuns.state, [...ACTIVE_RUN_STATES])})`.mapWith(
              Number,
            ),
          completed:
            sql<number>`count(*) filter (where ${workflowRuns.state} = 'COMPLETED')`.mapWith(
              Number,
            ),
          failed:
            sql<number>`count(*) filter (where ${workflowRuns.state} = 'FAILED')`.mapWith(
              Number,
            ),
          waitingApproval:
            sql<number>`count(*) filter (where ${workflowRuns.state} = 'WAITING_FOR_APPROVAL')`.mapWith(
              Number,
            ),
        })
        .from(workflowRuns)
        .where(withinWindow),
      this.database
        .select({ state: workflowRuns.state, count: count(workflowRuns.runId) })
        .from(workflowRuns)
        .where(withinWindow)
        .groupBy(workflowRuns.state)
        .orderBy(desc(count(workflowRuns.runId))),
      this.database
        .select({
          agentId: agentDefinitions.agentId,
          agentName: agentDefinitions.name,
          count: count(workflowRuns.runId),
          failed:
            sql<number>`count(*) filter (where ${workflowRuns.state} = 'FAILED')`.mapWith(
              Number,
            ),
          active:
            sql<number>`count(*) filter (where ${inArray(workflowRuns.state, [...ACTIVE_RUN_STATES])})`.mapWith(
              Number,
            ),
        })
        .from(workflowRuns)
        .innerJoin(
          agentVersions,
          eq(workflowRuns.agentVersionId, agentVersions.agentVersionId),
        )
        .innerJoin(
          agentDefinitions,
          eq(agentVersions.agentId, agentDefinitions.agentId),
        )
        .where(withinWindow)
        .groupBy(agentDefinitions.agentId, agentDefinitions.name)
        .orderBy(desc(count(workflowRuns.runId))),
      this.list({
        limit: 10,
        started_from: startedFrom.toISOString(),
      }),
    ]);

    const totals = totalsRows[0] ?? {
      runs: 0,
      active: 0,
      completed: 0,
      failed: 0,
      waitingApproval: 0,
    };

    return {
      generatedAt: now.toISOString(),
      window,
      totals,
      byState: stateRows,
      byAgent: agentRows,
      recentRuns: recentRuns.items,
    };
  }
}

function serializeRunSummary<
  T extends {
    startedAt: Date;
    completedAt: Date | null;
  },
>(run: T) {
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
