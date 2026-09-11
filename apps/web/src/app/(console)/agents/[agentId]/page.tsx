import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { ApiErrorState } from "@/components/operation-state";
import { PageHeader } from "@/components/page-header";
import { RiskBadge } from "@/components/run-badges";
import { RunTable } from "@/components/run-table";
import { Timestamp } from "@/components/timestamp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConsoleApiError, getAgentCatalog, getRuns } from "@/lib/api-client";

export const metadata: Metadata = { title: "Agent detail" };

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ agentId: string }>;
}) {
  const { agentId } = await params;
  const [catalogLoaded, runsLoaded] = await Promise.all([
    loadCatalog(),
    loadRuns(agentId),
  ]);

  if (catalogLoaded.error)
    return (
      <ApiErrorState
        message={catalogLoaded.error.message}
        requestId={catalogLoaded.error.requestId}
        offline={catalogLoaded.error.statusCode === 503}
      />
    );
  const agent = catalogLoaded.data.agents.find((item) => item.agentId === agentId);
  if (!agent) notFound();

  const runs = runsLoaded.error ? null : runsLoaded.data;

  return (
    <>
      <Button variant="ghost" size="sm" asChild className="mb-4 -ms-2">
        <Link href="/agents">
          <ArrowLeft /> Back to agents
        </Link>
      </Button>
      <PageHeader
        eyebrow="Agent registry"
        title={agent.agentName}
        description={`${agent.agentId} · owned by ${agent.ownerName}`}
        actions={
          <>
            <Badge variant="outline" className={agent.active ? "border-status-success text-status-success" : "text-muted-foreground"}>
              {agent.active ? "Active" : "Inactive"}
            </Badge>
            <RiskBadge riskTier={agent.riskTier} />
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Version" value={agent.agentVersion ? `v${agent.agentVersion} · ${agent.versionStatus ?? "unknown"}` : "No active version"} />
        <Metric
          label="Success rate"
          value={
            agent.stats.totalRuns
              ? `${Math.round((agent.stats.completed / agent.stats.totalRuns) * 100)}%`
              : "No runs yet"
          }
        />
        <Metric label="Total runs" value={String(agent.stats.totalRuns)} />
        <Metric label="Failures" value={String(agent.stats.failed)} />
      </section>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Agent configuration</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Purpose</p>
            <p className="mt-2 text-sm">{agent.purpose ?? "No purpose recorded on this agent version."}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Allowed effects</p>
            {agent.allowedEffects.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {agent.allowedEffects.map((effect) => (
                  <Badge key={effect} variant="outline" className="font-mono text-xs">
                    {effect}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                None — this agent performs no external effect (observe/draft only).
              </p>
            )}
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Escalation owner</p>
            <p className="mt-2 text-sm">{agent.escalationOwner ?? "Not assigned"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Version released</p>
            <p className="mt-2 text-sm">
              {agent.releasedAt ? <Timestamp value={agent.releasedAt} /> : "Not released"}
            </p>
          </div>
        </CardContent>
      </Card>

      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold">Recent runs</h2>
            <p className="text-sm text-muted-foreground">
              {runs ? `The latest ${runs.items.length} runs for this agent.` : "Run history is unavailable."}
            </p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/runs?agent_id=${encodeURIComponent(agentId)}`}>
              View all runs
            </Link>
          </Button>
        </div>
        {runs && runs.items.length > 0 ? (
          <RunTable runs={runs.items} />
        ) : (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              {runs ? "This agent has not run yet." : "Run history could not be loaded."}
            </CardContent>
          </Card>
        )}
      </section>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="pt-5">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="mt-2 text-xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}

async function loadCatalog() {
  try {
    return { data: await getAgentCatalog(), error: null };
  } catch (error) {
    if (error instanceof ConsoleApiError) return { data: null, error };
    throw error;
  }
}

async function loadRuns(agentId: string) {
  const params = new URLSearchParams({ agent_id: agentId, limit: "50" });
  try {
    return { data: await getRuns(params), error: null };
  } catch (error) {
    if (error instanceof ConsoleApiError) return { data: null, error };
    throw error;
  }
}
