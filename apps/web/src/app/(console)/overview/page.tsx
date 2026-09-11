import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  Bot,
  CheckCircle2,
  CircleAlert,
  Clock3,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { AutoRefresh } from "@/components/auto-refresh";
import { ApiErrorState, EmptyState } from "@/components/operation-state";
import { PageHeader } from "@/components/page-header";
import { RunTable } from "@/components/run-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConsoleApiError, getOverview } from "@/lib/api-client";
import { RUN_STATE_LABELS } from "@/lib/presentation";

export const metadata: Metadata = { title: "Overview" };

const windows = ["24h", "7d", "30d"] as const;

export default async function OverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ window?: string }>;
}) {
  const params = await searchParams;
  const window = windows.includes(params.window as (typeof windows)[number])
    ? (params.window as (typeof windows)[number])
    : "24h";

  const loaded = await loadOverview(window);
  if (loaded.error) {
    return (
      <>
        <PageHeader
          eyebrow="Control plane"
          title="Operational overview"
          description="Live execution health and agent activity across the governed runtime."
        />
        <ApiErrorState
          message={loaded.error.message}
          requestId={loaded.error.requestId}
          offline={loaded.error.statusCode === 503}
        />
      </>
    );
  }
  const overview = loaded.data;
  const maxState = Math.max(...overview.byState.map((item) => item.count), 1);
  const successRate = overview.totals.runs
    ? Math.round((overview.totals.completed / overview.totals.runs) * 100)
    : 0;
  const attentionCount =
    overview.totals.waitingApproval + overview.totals.failed;
  const fleetHeadline = attentionCount
    ? "Fleet needs attention"
    : "Fleet operating normally";
  return (
    <>
      <PageHeader
        eyebrow="Focus4ward agent control center"
        title="Your AI workforce at a glance"
        description="Live execution health, agent activity, and work that needs your attention. Values are scoped to the selected window."
        actions={
          <>
            <div
              className="flex rounded-lg border bg-card p-0.5"
              aria-label="Overview window"
            >
              {windows.map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={window === item ? "secondary" : "ghost"}
                  asChild
                >
                  <Link href={`/overview?window=${item}`}>{item}</Link>
                </Button>
              ))}
            </div>
            <AutoRefresh />
          </>
        }
      />

      <section
        className="surface-card relative overflow-hidden rounded-xl border px-5 py-5 sm:px-6"
        aria-label="Fleet summary"
      >
        <div className="metric-grid pointer-events-none absolute inset-0 opacity-15" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="agent-orb flex size-10 items-center justify-center rounded-xl text-primary-foreground shadow-lg shadow-primary/20">
              <Sparkles className="size-5" />
            </span>
            <div>
              <p className="font-medium">{fleetHeadline}</p>
              <p className="text-sm text-muted-foreground">
                {overview.totals.active} agents are working across the governed
                runtime.
              </p>
            </div>
          </div>
          <div className="flex gap-6 border-t pt-4 sm:border-l sm:border-t-0 sm:pt-0 sm:ps-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Success rate
              </p>
              <p className="mt-1 font-mono text-xl font-semibold">
                {successRate}%
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Attention
              </p>
              <p className="mt-1 font-mono text-xl font-semibold">
                {attentionCount}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Run health"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5"
      >
        <MetricCard
          label="Total runs"
          value={overview.totals.runs}
          icon={Activity}
        />
        <MetricCard
          label="Active"
          value={overview.totals.active}
          icon={PlayCircle}
          tone="info"
        />
        <MetricCard
          label="Success rate"
          value={successRate}
          suffix="%"
          icon={CheckCircle2}
          tone="success"
        />
        <MetricCard
          label="Failed"
          value={overview.totals.failed}
          icon={CircleAlert}
          tone="danger"
        />
        <MetricCard
          label="Waiting approval"
          value={overview.totals.waitingApproval}
          icon={Clock3}
          tone="warning"
        />
      </section>

      {(overview.totals.waitingApproval > 0 || overview.totals.failed > 0) && (
        <Card className="mt-6 border-status-warning/30 bg-status-warning/5">
          <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">Needs attention</p>
              <p className="text-sm text-muted-foreground">
                {overview.totals.waitingApproval} approvals waiting ·{" "}
                {overview.totals.failed} failed runs
              </p>
            </div>
            <Button size="sm" asChild>
              <Link
                href={
                  overview.totals.waitingApproval > 0
                    ? "/approvals"
                    : "/runs?state=FAILED"
                }
              >
                Review all
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>State distribution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {overview.byState.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No run state data in this window.
              </p>
            ) : (
              overview.byState.map((item) => (
                <div key={item.state}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span>{RUN_STATE_LABELS[item.state]}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{
                        width: `${Math.max((item.count / maxState) * 100, 3)}%`,
                      }}
                    />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Agent activity</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/agents">View fleet</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-1">
            {overview.byAgent.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No agent activity in this window.
              </p>
            ) : (
              overview.byAgent.map((agent) => (
                <div
                  key={agent.agentId}
                  className="flex items-center gap-3 border-b py-3 last:border-0"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <Bot className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">
                      {agent.agentName}
                    </div>
                    <div className="font-mono text-xs text-muted-foreground">
                      {agent.agentId}
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="font-mono text-sm font-semibold">
                      {agent.count}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {agent.active} active · {agent.failed} failed
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <section className="mt-6" aria-labelledby="recent-runs-heading">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 id="recent-runs-heading" className="text-lg font-semibold">
              Recent runs
            </h2>
            <p className="text-sm text-muted-foreground">
              The ten latest runs in this window.
            </p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/runs">View all runs</Link>
          </Button>
        </div>
        {overview.recentRuns.length > 0 ? (
          <RunTable runs={overview.recentRuns} />
        ) : (
          <EmptyState />
        )}
      </section>
    </>
  );
}

async function loadOverview(window: "24h" | "7d" | "30d") {
  try {
    return { data: await getOverview(window), error: null };
  } catch (error) {
    if (!(error instanceof ConsoleApiError)) throw error;
    return { data: null, error };
  }
}

function MetricCard({
  label,
  value,
  icon: Icon,
  tone = "neutral",
  suffix = "",
}: {
  label: string;
  value: number;
  icon: typeof Activity;
  tone?: "neutral" | "success" | "danger" | "warning" | "info";
  suffix?: string;
}) {
  const toneClass = {
    neutral: "text-foreground",
    success: "text-status-success",
    danger: "text-status-danger",
    warning: "text-status-warning",
    info: "text-status-info",
  }[tone];
  return (
    <Card className="surface-card relative overflow-hidden">
      <div className="metric-grid pointer-events-none absolute inset-0 opacity-20" />
      <CardContent className="relative pt-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          {label}
          <Icon className={`size-4 ${toneClass}`} aria-hidden="true" />
        </div>
        <div
          className={`mt-4 font-mono text-3xl font-semibold tracking-tight ${toneClass}`}
        >
          {value.toLocaleString()}
          {suffix}
        </div>
      </CardContent>
    </Card>
  );
}
