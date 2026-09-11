"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { decideApproval, type DecisionState } from "./approval-actions";

const initialDecisionState: DecisionState = {};

export function ApprovalDecisionActions({
  runId,
  approvalId,
}: {
  runId: string;
  approvalId: string;
}) {
  const [approveState, approveAction, approvePending] = useActionState(
    decideApproval.bind(null, runId, approvalId, "APPROVED"),
    initialDecisionState,
  );
  const [rejectState, rejectAction, rejectPending] = useActionState(
    decideApproval.bind(null, runId, approvalId, "REJECTED"),
    initialDecisionState,
  );
  const pending = approvePending || rejectPending;
  const error = approveState.error ?? rejectState.error;

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex gap-2">
        <form action={approveAction}>
          <Button size="sm" type="submit" disabled={pending}>
            {approvePending ? "Approving…" : "Approve"}
          </Button>
        </form>
        <form action={rejectAction}>
          <Button
            size="sm"
            variant="destructive"
            type="submit"
            disabled={pending}
          >
            {rejectPending ? "Rejecting…" : "Reject"}
          </Button>
        </form>
      </div>
      {error && (
        <p role="alert" className="max-w-56 text-end text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
