import type { Metadata } from "next";
import Link from "next/link";
import { Bot, CircleSlash } from "lucide-react";
import { ApiErrorState } from "@/components/operation-state";
import { PageHeader } from "@/components/page-header";
import { RiskBadge } from "@/components/run-badges";
import { Timestamp } from "@/components/timestamp";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ConsoleApiError, getAgentCatalog } from "@/lib/api-client";

export const metadata: Metadata = { title: "Agents" };

export default async function AgentsPage() {
  const loaded = await loadAgents();
  if (loaded.error)
    return (
      <ApiErrorState
        message={loaded.error.message}
        requestId={loaded.error.requestId}
        offline={loaded.error.statusCode === 503}
      />
    );
  const agents = loaded.data.agents;
  const neverRun = agents.filter((agent) => agent.stats.totalRuns === 0).length;
  return (
    <>
      <PageHeader
        eyebrow="Agent registry"
        title="AI workforce"
        description={`${agents.length} agent${agents.length === 1 ? "" : "s"} registered${neverRun ? ` · ${neverRun} never run` : ""}.`}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => {
          const agentNeverRun = agent.stats.totalRuns === 0;
          const latestState = agent.stats.latestRunState;
          const health = !agent.active
            ? "Inactive"
            : latestState === "FAILED"
              ? "Needs review"
              : latestState === "WAITING_FOR_APPROVAL"
                ? "Awaiting approval"
              : latestState === "ESCALATED"
                ? "Escalated"
                : latestState && latestState !== "COMPLETED"
                  ? "Running"
              : agentNeverRun
                ? "Never run"
                : "Healthy";
          const healthClass = !agent.active
            ? "border-border text-muted-foreground"
            : latestState === "FAILED" || latestState === "ESCALATED"
              ? "border-status-warning text-status-warning"
              : latestState === "WAITING_FOR_APPROVAL"
                ? "border-status-warning text-status-warning"
              : latestState && latestState !== "COMPLETED"
                ? "border-primary text-primary"
              : agentNeverRun
                ? "border-border text-muted-foreground"
                : "border-status-success text-status-success";
          return (
            <Link
              key={agent.agentId}
              href={`/agents/${encodeURIComponent(agent.agentId)}`}
              className="group"
            >
              <Card className="surface-card h-full overflow-hidden transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/60 group-hover:shadow-md">
                <CardContent className="pt-5">
                  <div className="flex justify-between gap-3">
                    <span
                      className={`flex size-10 items-center justify-center rounded-xl shadow-sm ${
                        agent.active
                          ? "agent-orb text-primary-foreground shadow-primary/20"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {agent.active ? (
                        <Bot className="size-4" />
                      ) : (
                        <CircleSlash className="size-4" />
                      )}
                    </span>
                    <div className="flex flex-col items-end gap-1.5">
                      <Badge variant="outline" className={healthClass}>
                        {health}
                      </Badge>
                      <RiskBadge riskTier={agent.riskTier} />
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-semibold">{agent.agentName}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {agent.agentId}
                    {agent.agentVersion ? ` · v${agent.agentVersion}` : ""}
                  </p>
                  {agent.purpose && (
                    <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                      {agent.purpose}
                    </p>
                  )}
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t pt-4 text-sm">
                    <span className="flex flex-col gap-0.5">
                      <b>{agent.stats.totalRuns}</b> runs
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <b>{agent.stats.active}</b> active
                    </span>
                    <span
                      className={`flex flex-col gap-0.5 ${agent.stats.failed ? "text-status-danger" : ""}`}
                    >
                      <b>{agent.stats.failed}</b> failed
                    </span>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground">
                    Owner {agent.ownerName} · Last run{" "}
                    {agent.stats.lastRunAt ? (
                      <Timestamp value={agent.stats.lastRunAt} />
                    ) : (
                      "never"
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </>
  );
}

async function loadAgents() {
  try {
    return { data: await getAgentCatalog(), error: null };
  } catch (error) {
    if (error instanceof ConsoleApiError) return { data: null, error };
    throw error;
  }
}
