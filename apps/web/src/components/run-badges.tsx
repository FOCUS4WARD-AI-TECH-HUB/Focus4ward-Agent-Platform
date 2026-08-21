import type { AgentRiskTier, RunStatus } from "@f4w/contracts";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { RISK_LABELS, RUN_STATE_LABELS, stateTone } from "@/lib/presentation";

const toneClasses = {
  success: "border-status-success/30 bg-status-success/10 text-status-success",
  danger: "border-status-danger/30 bg-status-danger/10 text-status-danger",
  warning: "border-status-warning/30 bg-status-warning/10 text-status-warning",
  info: "border-status-info/30 bg-status-info/10 text-status-info",
  neutral: "border-border bg-muted text-muted-foreground",
};

export function RunStatusBadge({ state }: { state: RunStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", toneClasses[stateTone(state)])}
    >
      {RUN_STATE_LABELS[state]}
    </Badge>
  );
}

export function RiskBadge({ riskTier }: { riskTier: AgentRiskTier }) {
  const elevated =
    riskTier === "TIER_3_EXTERNAL_SENSITIVE" ||
    riskTier === "TIER_4_MONEY_CONTRACT_LEGAL";
  return (
    <Badge
      variant="outline"
      className={cn(
        "whitespace-nowrap font-normal",
        elevated
          ? "border-status-warning/30 text-status-warning"
          : "text-muted-foreground",
      )}
    >
      {RISK_LABELS[riskTier]}
    </Badge>
  );
}
