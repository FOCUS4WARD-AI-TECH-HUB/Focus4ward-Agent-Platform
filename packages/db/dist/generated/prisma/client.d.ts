import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class";
import * as Prisma from "./internal/prismaNamespace";
export * as $Enums from './enums';
export * from "./enums";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more AgentDefinitions
 * const agentDefinitions = await prisma.agentDefinition.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model AgentDefinition
 *
 */
export type AgentDefinition = Prisma.AgentDefinitionModel;
/**
 * Model AgentVersion
 *
 */
export type AgentVersion = Prisma.AgentVersionModel;
/**
 * Model EventInbox
 *
 */
export type EventInbox = Prisma.EventInboxModel;
/**
 * Model AgentRun
 *
 */
export type AgentRun = Prisma.AgentRunModel;
/**
 * Model AgentStep
 *
 */
export type AgentStep = Prisma.AgentStepModel;
/**
 * Model Approval
 *
 */
export type Approval = Prisma.ApprovalModel;
/**
 * Model ActionLedger
 *
 */
export type ActionLedger = Prisma.ActionLedgerModel;
/**
 * Model OutboxEvent
 *
 */
export type OutboxEvent = Prisma.OutboxEventModel;
/**
 * Model AuditEvent
 *
 */
export type AuditEvent = Prisma.AuditEventModel;
/**
 * Model ConnectorConnection
 *
 */
export type ConnectorConnection = Prisma.ConnectorConnectionModel;
/**
 * Model ConnectorCursor
 *
 */
export type ConnectorCursor = Prisma.ConnectorCursorModel;
/**
 * Model MailboxConnection
 *
 */
export type MailboxConnection = Prisma.MailboxConnectionModel;
/**
 * Model MailWebhookDelivery
 *
 */
export type MailWebhookDelivery = Prisma.MailWebhookDeliveryModel;
/**
 * Model MailThread
 *
 */
export type MailThread = Prisma.MailThreadModel;
/**
 * Model MailMessage
 *
 */
export type MailMessage = Prisma.MailMessageModel;
/**
 * Model MailDraft
 *
 */
export type MailDraft = Prisma.MailDraftModel;
/**
 * Model MailSend
 *
 */
export type MailSend = Prisma.MailSendModel;
/**
 * Model Incident
 *
 */
export type Incident = Prisma.IncidentModel;
/**
 * Model BackupRecord
 *
 */
export type BackupRecord = Prisma.BackupRecordModel;
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model ServiceIdentity
 *
 */
export type ServiceIdentity = Prisma.ServiceIdentityModel;
