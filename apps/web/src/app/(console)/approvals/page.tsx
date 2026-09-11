import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { ApiErrorState, EmptyState } from "@/components/operation-state";
import { PageHeader } from "@/components/page-header";
import { RiskBadge } from "@/components/run-badges";
import { Timestamp } from "@/components/timestamp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConsoleApiError, getPendingApprovals } from "@/lib/api-client";

export const metadata: Metadata = { title: "Approvals" };

export default async function ApprovalsPage() {
  const loaded = await loadApprovals();
  if (loaded.error)
    return (
      <ApiErrorState
        message={loaded.error.message}
        requestId={loaded.error.requestId}
        offline={loaded.error.statusCode === 503}
      />
    );
  const approvals = loaded.data;
  return (
    <>
      <PageHeader
        eyebrow="Execution"
        title="Approval center"
        description={`${approvals.length} action${approvals.length === 1 ? "" : "s"} awaiting a governed decision.`}
      />
      {approvals.length === 0 ? (
        <EmptyState
          title="No pending approvals"
          description="New actions requiring review will appear here."
        />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {approvals.map((approval) => (
            <Card
              key={approval.approvalId}
              className="surface-card relative overflow-hidden"
            >
              <div className="absolute inset-y-0 start-0 w-1 bg-status-warning" />
              <CardContent className="pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 font-medium">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-status-warning/10">
                      <ShieldAlert className="size-4 text-status-warning" />
                    </span>
                    Action approval
                  </div>
                  <RiskBadge riskTier={approval.riskTier} />
                </div>
                <p className="mt-4 text-base font-semibold">
                  {approval.reason}
                </p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  Run {approval.runId}
                </p>
                <div className="mt-5 flex items-end justify-between gap-3 text-xs text-muted-foreground">
                  <span>
                    Requested <Timestamp value={approval.createdAt} />
                  </span>
                  <span>
                    Expires <Timestamp value={approval.expiresAt} />
                  </span>
                </div>
                <div className="mt-5 border-t pt-4">
                  <Button size="sm" asChild>
                    <Link href={`/runs/${approval.runId}`}>
                      Review action <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

async function loadApprovals() {
  try {
    return { data: await getPendingApprovals(), error: null };
  } catch (error) {
    if (error instanceof ConsoleApiError) return { data: null, error };
    throw error;
  }
}
