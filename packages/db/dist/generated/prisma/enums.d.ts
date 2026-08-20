export declare const AgentRiskTier: {
    readonly LOW: "LOW";
    readonly MEDIUM: "MEDIUM";
    readonly HIGH: "HIGH";
};
export type AgentRiskTier = (typeof AgentRiskTier)[keyof typeof AgentRiskTier];
export declare const AgentVersionStatus: {
    readonly DRAFT: "DRAFT";
    readonly ACTIVE: "ACTIVE";
    readonly RETIRED: "RETIRED";
};
export type AgentVersionStatus = (typeof AgentVersionStatus)[keyof typeof AgentVersionStatus];
export declare const EventState: {
    readonly RECEIVED: "RECEIVED";
    readonly QUARANTINED: "QUARANTINED";
    readonly CONSUMED: "CONSUMED";
    readonly REJECTED: "REJECTED";
};
export type EventState = (typeof EventState)[keyof typeof EventState];
export declare const RunStatus: {
    readonly RECEIVED: "RECEIVED";
    readonly VALIDATING: "VALIDATING";
    readonly CONTEXT_PENDING: "CONTEXT_PENDING";
    readonly REASONING: "REASONING";
    readonly POLICY_CHECK: "POLICY_CHECK";
    readonly WAITING_APPROVAL: "WAITING_APPROVAL";
    readonly APPROVED: "APPROVED";
    readonly EXECUTING: "EXECUTING";
    readonly VERIFYING: "VERIFYING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly UNKNOWN: "UNKNOWN";
    readonly REJECTED: "REJECTED";
    readonly CANCELLED: "CANCELLED";
    readonly ESCALATED: "ESCALATED";
};
export type RunStatus = (typeof RunStatus)[keyof typeof RunStatus];
export declare const StepStatus: {
    readonly PENDING: "PENDING";
    readonly RUNNING: "RUNNING";
    readonly SUCCEEDED: "SUCCEEDED";
    readonly FAILED: "FAILED";
    readonly UNKNOWN: "UNKNOWN";
    readonly COMPENSATED: "COMPENSATED";
};
export type StepStatus = (typeof StepStatus)[keyof typeof StepStatus];
export declare const ApprovalDecision: {
    readonly APPROVED: "APPROVED";
    readonly EDITED: "EDITED";
    readonly REJECTED: "REJECTED";
    readonly ESCALATED: "ESCALATED";
    readonly EXPIRED: "EXPIRED";
};
export type ApprovalDecision = (typeof ApprovalDecision)[keyof typeof ApprovalDecision];
export declare const ActionOutcome: {
    readonly SUCCEEDED: "SUCCEEDED";
    readonly FAILED: "FAILED";
    readonly UNKNOWN: "UNKNOWN";
    readonly COMPENSATED: "COMPENSATED";
};
export type ActionOutcome = (typeof ActionOutcome)[keyof typeof ActionOutcome];
