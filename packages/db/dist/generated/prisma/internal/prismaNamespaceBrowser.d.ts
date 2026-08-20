import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models';
export type * from './prismaNamespace';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client/runtime/client").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client/runtime/client").AnyNullClass;
export declare const ModelName: {
    readonly AgentDefinition: "AgentDefinition";
    readonly AgentVersion: "AgentVersion";
    readonly EventInbox: "EventInbox";
    readonly AgentRun: "AgentRun";
    readonly AgentStep: "AgentStep";
    readonly Approval: "Approval";
    readonly ActionLedger: "ActionLedger";
    readonly OutboxEvent: "OutboxEvent";
    readonly AuditEvent: "AuditEvent";
    readonly ConnectorConnection: "ConnectorConnection";
    readonly ConnectorCursor: "ConnectorCursor";
    readonly MailboxConnection: "MailboxConnection";
    readonly MailWebhookDelivery: "MailWebhookDelivery";
    readonly MailThread: "MailThread";
    readonly MailMessage: "MailMessage";
    readonly MailDraft: "MailDraft";
    readonly MailSend: "MailSend";
    readonly Incident: "Incident";
    readonly BackupRecord: "BackupRecord";
    readonly User: "User";
    readonly ServiceIdentity: "ServiceIdentity";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const AgentDefinitionScalarFieldEnum: {
    readonly agentId: "agentId";
    readonly name: "name";
    readonly ownerName: "ownerName";
    readonly escalationTo: "escalationTo";
    readonly riskTier: "riskTier";
    readonly createdAt: "createdAt";
};
export type AgentDefinitionScalarFieldEnum = (typeof AgentDefinitionScalarFieldEnum)[keyof typeof AgentDefinitionScalarFieldEnum];
export declare const AgentVersionScalarFieldEnum: {
    readonly id: "id";
    readonly agentId: "agentId";
    readonly version: "version";
    readonly status: "status";
    readonly definition: "definition";
    readonly createdAt: "createdAt";
};
export type AgentVersionScalarFieldEnum = (typeof AgentVersionScalarFieldEnum)[keyof typeof AgentVersionScalarFieldEnum];
export declare const EventInboxScalarFieldEnum: {
    readonly eventId: "eventId";
    readonly source: "source";
    readonly eventType: "eventType";
    readonly dedupeKey: "dedupeKey";
    readonly payload: "payload";
    readonly payloadRef: "payloadRef";
    readonly rawHash: "rawHash";
    readonly receivedAt: "receivedAt";
    readonly verifiedAt: "verifiedAt";
    readonly state: "state";
};
export type EventInboxScalarFieldEnum = (typeof EventInboxScalarFieldEnum)[keyof typeof EventInboxScalarFieldEnum];
export declare const AgentRunScalarFieldEnum: {
    readonly runId: "runId";
    readonly agentVersionId: "agentVersionId";
    readonly eventId: "eventId";
    readonly status: "status";
    readonly ownerName: "ownerName";
    readonly correlationKey: "correlationKey";
    readonly startedAt: "startedAt";
    readonly completedAt: "completedAt";
    readonly errorDetail: "errorDetail";
    readonly costCents: "costCents";
};
export type AgentRunScalarFieldEnum = (typeof AgentRunScalarFieldEnum)[keyof typeof AgentRunScalarFieldEnum];
export declare const AgentStepScalarFieldEnum: {
    readonly stepId: "stepId";
    readonly runId: "runId";
    readonly stepOrder: "stepOrder";
    readonly actionVersion: "actionVersion";
    readonly type: "type";
    readonly status: "status";
    readonly attempt: "attempt";
    readonly inputRef: "inputRef";
    readonly outputRef: "outputRef";
    readonly startedAt: "startedAt";
    readonly completedAt: "completedAt";
};
export type AgentStepScalarFieldEnum = (typeof AgentStepScalarFieldEnum)[keyof typeof AgentStepScalarFieldEnum];
export declare const ApprovalScalarFieldEnum: {
    readonly approvalId: "approvalId";
    readonly runId: "runId";
    readonly actionHash: "actionHash";
    readonly requiredRole: "requiredRole";
    readonly requiredUserId: "requiredUserId";
    readonly expiresAt: "expiresAt";
    readonly decision: "decision";
    readonly decidedBy: "decidedBy";
    readonly decidedAt: "decidedAt";
    readonly reason: "reason";
};
export type ApprovalScalarFieldEnum = (typeof ApprovalScalarFieldEnum)[keyof typeof ApprovalScalarFieldEnum];
export declare const ActionLedgerScalarFieldEnum: {
    readonly idempotencyKey: "idempotencyKey";
    readonly provider: "provider";
    readonly target: "target";
    readonly requestHash: "requestHash";
    readonly state: "state";
    readonly providerId: "providerId";
    readonly result: "result";
    readonly evidenceRef: "evidenceRef";
    readonly createdAt: "createdAt";
};
export type ActionLedgerScalarFieldEnum = (typeof ActionLedgerScalarFieldEnum)[keyof typeof ActionLedgerScalarFieldEnum];
export declare const OutboxEventScalarFieldEnum: {
    readonly eventId: "eventId";
    readonly aggregate: "aggregate";
    readonly type: "type";
    readonly payload: "payload";
    readonly createdAt: "createdAt";
    readonly publishedAt: "publishedAt";
    readonly attempts: "attempts";
};
export type OutboxEventScalarFieldEnum = (typeof OutboxEventScalarFieldEnum)[keyof typeof OutboxEventScalarFieldEnum];
export declare const AuditEventScalarFieldEnum: {
    readonly auditId: "auditId";
    readonly actor: "actor";
    readonly action: "action";
    readonly target: "target";
    readonly runId: "runId";
    readonly occurredAt: "occurredAt";
    readonly detail: "detail";
    readonly evidenceHash: "evidenceHash";
};
export type AuditEventScalarFieldEnum = (typeof AuditEventScalarFieldEnum)[keyof typeof AuditEventScalarFieldEnum];
export declare const ConnectorConnectionScalarFieldEnum: {
    readonly connectionId: "connectionId";
    readonly provider: "provider";
    readonly resource: "resource";
    readonly ownerName: "ownerName";
    readonly capabilities: "capabilities";
    readonly secretRef: "secretRef";
    readonly status: "status";
    readonly expiresAt: "expiresAt";
};
export type ConnectorConnectionScalarFieldEnum = (typeof ConnectorConnectionScalarFieldEnum)[keyof typeof ConnectorConnectionScalarFieldEnum];
export declare const ConnectorCursorScalarFieldEnum: {
    readonly id: "id";
    readonly connectionId: "connectionId";
    readonly cursorType: "cursorType";
    readonly cursorValue: "cursorValue";
    readonly updatedAt: "updatedAt";
};
export type ConnectorCursorScalarFieldEnum = (typeof ConnectorCursorScalarFieldEnum)[keyof typeof ConnectorCursorScalarFieldEnum];
export declare const MailboxConnectionScalarFieldEnum: {
    readonly mailboxId: "mailboxId";
    readonly environment: "environment";
    readonly address: "address";
    readonly provider: "provider";
    readonly operations: "operations";
    readonly secretRef: "secretRef";
    readonly cursor: "cursor";
    readonly ownerName: "ownerName";
    readonly status: "status";
};
export type MailboxConnectionScalarFieldEnum = (typeof MailboxConnectionScalarFieldEnum)[keyof typeof MailboxConnectionScalarFieldEnum];
export declare const MailWebhookDeliveryScalarFieldEnum: {
    readonly deliveryId: "deliveryId";
    readonly mailboxId: "mailboxId";
    readonly receivedAt: "receivedAt";
    readonly authResult: "authResult";
    readonly rawHash: "rawHash";
    readonly providerEventId: "providerEventId";
    readonly linkedEventId: "linkedEventId";
};
export type MailWebhookDeliveryScalarFieldEnum = (typeof MailWebhookDeliveryScalarFieldEnum)[keyof typeof MailWebhookDeliveryScalarFieldEnum];
export declare const MailThreadScalarFieldEnum: {
    readonly threadId: "threadId";
    readonly mailboxId: "mailboxId";
    readonly subject: "subject";
    readonly participants: "participants";
};
export type MailThreadScalarFieldEnum = (typeof MailThreadScalarFieldEnum)[keyof typeof MailThreadScalarFieldEnum];
export declare const MailMessageScalarFieldEnum: {
    readonly messageId: "messageId";
    readonly mailboxId: "mailboxId";
    readonly providerId: "providerId";
    readonly rfcMessageId: "rfcMessageId";
    readonly threadId: "threadId";
    readonly headers: "headers";
    readonly bodyRef: "bodyRef";
    readonly receivedAt: "receivedAt";
};
export type MailMessageScalarFieldEnum = (typeof MailMessageScalarFieldEnum)[keyof typeof MailMessageScalarFieldEnum];
export declare const MailDraftScalarFieldEnum: {
    readonly draftId: "draftId";
    readonly messageId: "messageId";
    readonly runId: "runId";
    readonly recipients: "recipients";
    readonly subject: "subject";
    readonly bodyHash: "bodyHash";
    readonly attachmentHashes: "attachmentHashes";
    readonly actionHash: "actionHash";
    readonly approvalId: "approvalId";
    readonly status: "status";
};
export type MailDraftScalarFieldEnum = (typeof MailDraftScalarFieldEnum)[keyof typeof MailDraftScalarFieldEnum];
export declare const MailSendScalarFieldEnum: {
    readonly sendId: "sendId";
    readonly draftId: "draftId";
    readonly actionHash: "actionHash";
    readonly providerResult: "providerResult";
    readonly sentAt: "sentAt";
    readonly verifiedState: "verifiedState";
};
export type MailSendScalarFieldEnum = (typeof MailSendScalarFieldEnum)[keyof typeof MailSendScalarFieldEnum];
export declare const IncidentScalarFieldEnum: {
    readonly incidentId: "incidentId";
    readonly title: "title";
    readonly severity: "severity";
    readonly openedAt: "openedAt";
    readonly resolvedAt: "resolvedAt";
    readonly detail: "detail";
};
export type IncidentScalarFieldEnum = (typeof IncidentScalarFieldEnum)[keyof typeof IncidentScalarFieldEnum];
export declare const BackupRecordScalarFieldEnum: {
    readonly backupId: "backupId";
    readonly takenAt: "takenAt";
    readonly checksum: "checksum";
    readonly offsite: "offsite";
    readonly restoreTestedAt: "restoreTestedAt";
};
export type BackupRecordScalarFieldEnum = (typeof BackupRecordScalarFieldEnum)[keyof typeof BackupRecordScalarFieldEnum];
export declare const UserScalarFieldEnum: {
    readonly userId: "userId";
    readonly email: "email";
    readonly name: "name";
    readonly role: "role";
    readonly mfaEnabled: "mfaEnabled";
    readonly createdAt: "createdAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const ServiceIdentityScalarFieldEnum: {
    readonly serviceId: "serviceId";
    readonly name: "name";
    readonly secretRef: "secretRef";
    readonly scopes: "scopes";
    readonly createdAt: "createdAt";
};
export type ServiceIdentityScalarFieldEnum = (typeof ServiceIdentityScalarFieldEnum)[keyof typeof ServiceIdentityScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client/runtime/client").DbNullClass;
    readonly JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client/runtime/client").DbNullClass;
    readonly JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
    readonly AnyNull: import("@prisma/client/runtime/client").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
