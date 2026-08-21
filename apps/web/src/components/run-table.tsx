import type { RunSummary } from "@f4w/contracts";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RiskBadge, RunStatusBadge } from "@/components/run-badges";
import { Timestamp } from "@/components/timestamp";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function RunTable({ runs }: { runs: readonly RunSummary[] }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Run</TableHead>
            <TableHead>Agent</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="hidden xl:table-cell">Risk</TableHead>
            <TableHead className="hidden md:table-cell">Started</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Open</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {runs.map((run) => (
            <TableRow key={run.runId}>
              <TableCell>
                <Link
                  href={`/runs/${run.runId}`}
                  className="font-mono text-xs font-medium hover:underline"
                >
                  {shortId(run.runId)}
                </Link>
                <div className="mt-1 max-w-52 truncate text-xs text-muted-foreground">
                  {run.eventType}
                </div>
              </TableCell>
              <TableCell>
                <div className="font-medium">{run.agentName}</div>
                <div className="text-xs text-muted-foreground">
                  v{run.agentVersion} · {run.agentOwner}
                </div>
              </TableCell>
              <TableCell>
                <RunStatusBadge state={run.state} />
              </TableCell>
              <TableCell className="hidden xl:table-cell">
                <RiskBadge riskTier={run.riskTier} />
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <Timestamp value={run.startedAt} />
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon-sm" asChild>
                  <Link
                    href={`/runs/${run.runId}`}
                    aria-label={`Open run ${run.runId}`}
                  >
                    <ArrowUpRight />
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function shortId(value: string) {
  return `${value.slice(0, 8)}…${value.slice(-4)}`;
}
