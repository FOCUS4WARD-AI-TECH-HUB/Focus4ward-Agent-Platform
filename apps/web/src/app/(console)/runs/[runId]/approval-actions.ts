"use server";

import { revalidatePath } from "next/cache";
import { approveRun, ConsoleApiError, rejectRun } from "@/lib/api-client";
import { getConsoleIdentity } from "@/lib/identity";

export interface DecisionState {
  error?: string;
}

/**
 * Approve or reject a run's pending approval. Bound with (runId, approvalId,
 * decision) from the client before being passed to useActionState, per
 * Next.js's "passing additional arguments" pattern.
 *
 * Permission is re-checked here rather than trusted from the rendered
 * button being hidden — render-time gating is not a security boundary
 * (the action route is reachable to anyone who can send the same POST).
 */
export async function decideApproval(
  runId: string,
  approvalId: string,
  decision: "APPROVED" | "REJECTED",
  _prevState: DecisionState,
  formData: FormData,
): Promise<DecisionState> {
  const identity = await getConsoleIdentity();
  if (!identity.permissions.includes("approvals:write")) {
    return { error: "Your role cannot decide approvals." };
  }

  const rawComment = formData.get("comment");
  const comment =
    typeof rawComment === "string" && rawComment.trim().length > 0
      ? rawComment.trim()
      : undefined;

  try {
    if (decision === "APPROVED") {
      await approveRun(approvalId, comment);
    } else {
      await rejectRun(approvalId, comment);
    }
  } catch (error) {
    if (error instanceof ConsoleApiError) {
      return { error: error.message };
    }
    throw error;
  }

  revalidatePath(`/runs/${runId}`);
  return {};
}
