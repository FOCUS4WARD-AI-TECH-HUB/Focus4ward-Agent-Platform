import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import {
  ArrowLeft,
  CircleCheck,
  CircleDashed,
  LockKeyhole,
} from "lucide-react";
import { ApiErrorState } from "@/components/operation-state";
import { RiskBadge, RunStatusBadge } from "@/components/run-badges";
import { shortId } from "@/components/run-table";
import { Timestamp } from "@/components/timestamp";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConsoleApiError, getRun } from "@/lib/api-client";
import { getConsoleIdentity } from "@/lib/identity";
import { ApprovalDecisionActions } from "./approval-decision";

export const metadata: Metadata = { title: "Run detail" };

export default async function RunDetailPage({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = await params;
  if (!z.uuid().safeParse(runId).success) notFound();

  const loaded = await loadRun(runId);
  if (loaded.error) {
    if (loaded.error.statusCode === 404) notFound();
    return (
      <>
        <Button variant="ghost" size="sm" asChild className="mb-4 -ms-2">
          <Link href="/runs">
            <ArrowLeft /> Back to runs
          </Link>
        </Button>
        <ApiErrorState
          message={loaded.error.message}
          requestId={loaded.error.requestId}
          offline={loaded.error.statusCode === 503}
        />
      </>
    );
  }
  const detail = loaded.data;
  const { run } = detail;
  const identity = await getConsoleIdentity();
  const canDecideApprovals = identity.permissions.includes("approvals:write");
  return (
    <>
      <Button variant="ghost" size="sm" asChild className="mb-4 -ms-2">
        <Link href="/runs">
          <ArrowLeft /> Back to runs
        </Link>
      </Button>
      <header className="mb-6 flex flex-col justify-between gap-4 border-b pb-6 xl:flex-row xl:items-end">
        <div className="min-w-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Workflow run
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
              {shortId(run.runId)}
            </h1>
            <RunStatusBadge state={run.state} />
            <RiskBadge riskTier={run.riskTier} />
          </div>
          <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
            {run.runId}
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          Started <Timestamp value={run.startedAt} />
        </div>
      </header>

      {detail.redactedFields.length > 0 && (
        <Alert className="mb-6 border-status-warning/30 bg-status-warning/5">
          <LockKeyhole className="text-status-warning" aria-hidden="true" />
          <AlertTitle>Sensitive fields are redacted</AlertTitle>
          <AlertDescription>
            Your role can inspect this run, but not sensitive error and audit
            payloads. Redacted fields are marked below.
          </AlertDescription>
        </Alert>
      )}

      <section
        aria-label="Run metadata"
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        <MetadataCard
          label="Agent"
          value={run.agentName}
          detail={`${run.agentId} · v${run.agentVersion}`}
        />
        <MetadataCard
          label="Owner"
          value={run.agentOwner}
          detail={run.source}
        />
        <MetadataCard
          label="Event"
          value={run.eventType}
          detail={run.eventId}
          mono
        />
        <MetadataCard
          label="Correlation"
          value={run.correlationId ?? "Not assigned"}
          detail={run.currentSourceRevision ?? "No source revision"}
          mono
        />
      </section>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Agent trace</CardTitle>
        </CardHeader>
        <CardContent>
          <ol
            className="relative ms-3 border-s"
            aria-label="Agent execution trace"
          >
            <TimelineItem
              title="Run received"
              state="RECEIVED"
              occurredAt={run.startedAt}
              actor={run.source}
            />
            {detail.steps.map((step) => (
              <TimelineItem
                key={step.stepId}
                title={step.stepType}
                state={step.state}
                occurredAt={step.occurredAt}
                actor={`${step.actor} · attempt ${step.attempt}`}
                failed={step.state === "FAILED"}
              />
            ))}
            {run.completedAt && (
              <TimelineItem
                title={`Run ${run.state.toLowerCase()}`}
                state={run.state}
                occurredAt={run.completedAt}
                actor="runtime"
                complete
              />
            )}
          </ol>
        </CardContent>
      </Card>

      <Tabs defaultValue="output" className="mt-6">
        <TabsList variant="line" className="max-w-full overflow-x-auto">
          <TabsTrigger value="output">
            Output <Count value={detail.outputs.length} />
          </TabsTrigger>
          <TabsTrigger value="steps">
            Steps <Count value={detail.steps.length} />
          </TabsTrigger>
          <TabsTrigger value="approvals">
            Approvals <Count value={detail.approvals.length} />
          </TabsTrigger>
          <TabsTrigger value="actions">
            Actions <Count value={detail.actions.length} />
          </TabsTrigger>
          <TabsTrigger value="audit">
            Audit <Count value={detail.audit.length} />
          </TabsTrigger>
        </TabsList>
        <TabsContent value="output" className="pt-4">
          <OutputList outputs={detail.outputs} />
        </TabsContent>
        <TabsContent value="steps" className="pt-4">
          <StepsTable steps={detail.steps} />
        </TabsContent>
        <TabsContent value="approvals" className="pt-4">
          <ApprovalsTable
            runId={run.runId}
            approvals={detail.approvals}
            canDecide={canDecideApprovals}
          />
        </TabsContent>
        <TabsContent value="actions" className="pt-4">
          <ActionsTable actions={detail.actions} />
        </TabsContent>
        <TabsContent value="audit" className="pt-4">
          <AuditList
            entries={detail.audit}
            redacted={detail.redactedFields.includes("audit[].detail")}
          />
        </TabsContent>
      </Tabs>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Error detail</CardTitle>
        </CardHeader>
        <CardContent>
          {detail.redactedFields.includes("run.errorDetail") ? (
            <Redacted />
          ) : run.errorDetail ? (
            <JsonBlock value={run.errorDetail} />
          ) : (
            <p className="text-sm text-muted-foreground">
              No error detail recorded.
            </p>
          )}
        </CardContent>
      </Card>
    </>
  );
}

async function loadRun(runId: string) {
  try {
    return { data: await getRun(runId), error: null };
  } catch (error) {
    if (!(error instanceof ConsoleApiError)) throw error;
    return { data: null, error };
  }
}

function MetadataCard({
  label,
  value,
  detail,
  mono = false,
}: {
  label: string;
  value: string;
  detail: string;
  mono?: boolean;
}) {
  return (
    <Card>
      <CardContent className="pt-5">
        <div className="text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </div>
        <div
          className={`mt-2 truncate text-sm font-medium ${mono ? "font-mono" : ""}`}
        >
          {value}
        </div>
        <div
          className={`mt-1 truncate text-xs text-muted-foreground ${mono ? "font-mono" : ""}`}
        >
          {detail}
        </div>
      </CardContent>
    </Card>
  );
}

function TimelineItem({
  title,
  state,
  occurredAt,
  actor,
  failed = false,
  complete = false,
}: {
  title: string;
  state: string;
  occurredAt: string;
  actor: string;
  failed?: boolean;
  complete?: boolean;
}) {
  const Icon = complete ? CircleCheck : CircleDashed;
  return (
    <li className="relative mb-6 ms-6 last:mb-0">
      <span
        className={`absolute -start-[2.15rem] flex size-5 items-center justify-center rounded-full bg-background ${failed ? "text-status-danger" : complete ? "text-status-success" : "text-primary"}`}
      >
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
        <div>
          <div className="text-sm font-medium">{title}</div>
          <div className="mt-1 font-mono text-xs text-muted-foreground">
            {state} · {actor}
          </div>
        </div>
        <Timestamp value={occurredAt} />
      </div>
    </li>
  );
}

function Count({ value }: { value: number }) {
  return (
    <span className="rounded-full bg-muted px-1.5 font-mono text-[10px] text-muted-foreground">
      {value}
    </span>
  );
}

type Detail = Awaited<ReturnType<typeof getRun>>;

/**
 * What this run actually produced — previously nowhere in the console.
 * Mail-shaped agents only ever delivered content to a mail catcher, and
 * draft-only agents discarded the drafted body after logging just the
 * subject, so a run could complete successfully with no way to see its
 * output anywhere. See docs/adrs/0009-persist-run-output.md.
 */
function OutputList({ outputs }: { outputs: Detail["outputs"] }) {
  if (outputs.length === 0)
    return (
      <TabEmpty text="No output recorded yet for this run. If it's still waiting for approval or in progress, check back once it advances." />
    );
  return (
    <div className="space-y-4">
      {outputs.map((output) => (
        <Card key={output.outputId} className="surface-card overflow-hidden">
          <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <Badge variant="outline" className="mb-2 font-mono text-xs uppercase">
                {output.kind.replace(/_/g, " ")}
              </Badge>
              <CardTitle className="text-base">{output.subject ?? "(no subject)"}</CardTitle>
            </div>
            <div className="shrink-0 text-end text-xs text-muted-foreground">
              <Timestamp value={output.createdAt} />
              {output.model && (
                <div className="mt-1 font-mono">
                  {output.model} · {output.totalTokens ?? 0} tokens
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <OutputBody body={output.body} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/**
 * Renders HTML-shaped output inside a fully sandboxed iframe (no scripts,
 * no same-origin access, no forms/popups — `sandbox=""` is the empty,
 * maximally-restrictive value) so a model-drafted body can never execute
 * anything in the console, while still showing what it actually looks like
 * rather than raw markup. Plain-text output renders as-is.
 */
function OutputBody({ body }: { body: string | null }) {
  if (!body) {
    return <p className="text-sm text-muted-foreground">No content recorded.</p>;
  }
  if (/^\s*</.test(body)) {
    // Explicit color-scheme + inline colors: without them, Chromium's
    // auto-dark-mode inversion for an unstyled sandboxed document (opaque
    // origin, no stylesheet of its own) can render white-on-white against
    // this console's dark theme — the content is present in the DOM, just
    // invisible. Forcing light mode here makes the preview immune to the
    // parent page's theme regardless of which browser renders it.
    const srcDoc = `<!doctype html><html><head><meta name="color-scheme" content="light"><style>body{margin:0;padding:12px;color:#111;background:#fff;font-family:system-ui,sans-serif;}</style></head><body>${body}</body></html>`;
    return (
      <iframe
        title="Generated output preview"
        sandbox=""
        srcDoc={srcDoc}
        className="h-72 w-full rounded-lg border bg-white"
      />
    );
  }
  return (
    <pre className="max-h-72 overflow-auto rounded-lg bg-muted p-3 text-sm leading-6 whitespace-pre-wrap">
      {body}
    </pre>
  );
}

function StepsTable({ steps }: { steps: Detail["steps"] }) {
  if (steps.length === 0)
    return <TabEmpty text="No workflow steps recorded." />;
  return (
    <TableFrame>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Sequence</TableHead>
            <TableHead>Step</TableHead>
            <TableHead>State</TableHead>
            <TableHead>Actor</TableHead>
            <TableHead>Occurred</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {steps.map((step) => (
            <TableRow key={step.stepId}>
              <TableCell className="font-mono text-xs">
                {step.sequence}.{step.attempt}
              </TableCell>
              <TableCell>{step.stepType}</TableCell>
              <TableCell>
                <Badge variant="outline">{step.state}</Badge>
              </TableCell>
              <TableCell>{step.actor}</TableCell>
              <TableCell>
                <Timestamp value={step.occurredAt} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableFrame>
  );
}

function ApprovalsTable({
  runId,
  approvals,
  canDecide,
}: {
  runId: string;
  approvals: Detail["approvals"];
  canDecide: boolean;
}) {
  if (approvals.length === 0)
    return <TabEmpty text="This run did not require an approval." />;
  return (
    <TableFrame>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Reason</TableHead>
            <TableHead>Required role</TableHead>
            <TableHead>Decision</TableHead>
            <TableHead>Expires</TableHead>
            {canDecide && <TableHead className="text-end">Action</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {approvals.map((approval) => (
            <TableRow key={approval.approvalId}>
              <TableCell>{approval.reason}</TableCell>
              <TableCell>{approval.requiredRole ?? "Any approver"}</TableCell>
              <TableCell>
                <Badge variant="outline">
                  {approval.decision ?? "PENDING"}
                </Badge>
              </TableCell>
              <TableCell>
                <Timestamp value={approval.expiresAt} />
              </TableCell>
              {canDecide && (
                <TableCell className="text-end">
                  {approval.decision === null && (
                    <ApprovalDecisionActions
                      runId={runId}
                      approvalId={approval.approvalId}
                    />
                  )}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableFrame>
  );
}

function ActionsTable({ actions }: { actions: Detail["actions"] }) {
  if (actions.length === 0)
    return <TabEmpty text="No connector actions recorded." />;
  return (
    <TableFrame>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Connector</TableHead>
            <TableHead>Operation</TableHead>
            <TableHead>Target</TableHead>
            <TableHead>State</TableHead>
            <TableHead>Requested</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {actions.map((action) => (
            <TableRow key={action.actionId}>
              <TableCell>{action.connector}</TableCell>
              <TableCell className="font-mono text-xs">
                {action.operation}
              </TableCell>
              <TableCell className="max-w-56 truncate">
                {action.target}
              </TableCell>
              <TableCell>
                <Badge variant="outline">{action.state}</Badge>
              </TableCell>
              <TableCell>
                <Timestamp value={action.requestedAt} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableFrame>
  );
}

function AuditList({
  entries,
  redacted,
}: {
  entries: Detail["audit"];
  redacted: boolean;
}) {
  if (entries.length === 0)
    return <TabEmpty text="No audit events recorded." />;
  return (
    <Card>
      <CardContent className="divide-y pt-2">
        {entries.map((entry) => (
          <article key={entry.auditId} className="py-4">
            <div className="flex flex-col justify-between gap-2 sm:flex-row">
              <div>
                <div className="text-sm font-medium">{entry.action}</div>
                <div className="mt-1 font-mono text-xs text-muted-foreground">
                  {entry.actor} · {entry.environment}
                </div>
              </div>
              <Timestamp value={entry.occurredAt} />
            </div>
            {redacted ? (
              <div className="mt-3">
                <Redacted />
              </div>
            ) : entry.detail ? (
              <div className="mt-3">
                <JsonBlock value={entry.detail} />
              </div>
            ) : null}
          </article>
        ))}
      </CardContent>
    </Card>
  );
}

function Redacted() {
  return (
    <div className="inline-flex items-center gap-2 rounded-md border border-status-warning/30 bg-status-warning/5 px-3 py-2 text-xs text-status-warning">
      <LockKeyhole className="size-3" /> Redacted · requires runs:read:sensitive
    </div>
  );
}
function JsonBlock({ value }: { value: Record<string, unknown> }) {
  return (
    <pre className="max-h-72 overflow-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}
function TableFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">{children}</div>
  );
}
function TabEmpty({ text }: { text: string }) {
  return (
    <Card>
      <CardContent className="py-10 text-center text-sm text-muted-foreground">
        {text}
      </CardContent>
    </Card>
  );
}
