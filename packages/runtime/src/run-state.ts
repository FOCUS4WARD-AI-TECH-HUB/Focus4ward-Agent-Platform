import type { RunStatus } from "@f4w/contracts";

const allowedTransitions = {
  RECEIVED: ["VALIDATING", "CANCELLED"],
  VALIDATING: ["PROCESSING", "FAILED", "REJECTED", "CANCELLED"],
  PROCESSING: [
    "WAITING_FOR_APPROVAL",
    "EXECUTING",
    "FAILED",
    "ESCALATED",
    "CANCELLED",
  ],
  WAITING_FOR_APPROVAL: [
    "APPROVED",
    "REJECTED",
    "FAILED",
    "ESCALATED",
    "CANCELLED",
  ],
  APPROVED: ["EXECUTING", "FAILED", "CANCELLED"],
  EXECUTING: ["VERIFYING", "FAILED", "ESCALATED"],
  VERIFYING: ["COMPLETED", "FAILED", "ESCALATED"],
  COMPLETED: [],
  REJECTED: [],
  FAILED: [
    "VALIDATING",
    "PROCESSING",
    "EXECUTING",
    "VERIFYING",
    "ESCALATED",
    "CANCELLED",
  ],
  ESCALATED: [
    "PROCESSING",
    "WAITING_FOR_APPROVAL",
    "APPROVED",
    "EXECUTING",
    "FAILED",
    "CANCELLED",
  ],
  CANCELLED: [],
} as const satisfies Record<RunStatus, readonly RunStatus[]>;

export function canTransitionRun(current: RunStatus, next: RunStatus): boolean {
  return (
    current === next ||
    allowedTransitions[current].some((state) => state === next)
  );
}

export function assertRunTransition(current: RunStatus, next: RunStatus): void {
  if (!canTransitionRun(current, next)) {
    throw new Error(`Illegal workflow run transition: ${current} -> ${next}`);
  }
}
