import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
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
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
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
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    /**
     * Connect with the database
     */
    $connect(): runtime.Types.Utils.JsPromise<void>;
    /**
     * Disconnect from the database
     */
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    /**
       * Executes a prepared raw query and returns the number of affected rows.
       * @example
       * ```
       * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
       * ```
       *
       * Read more in our [docs](https://pris.ly/d/raw-queries).
       */
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Executes a raw query and returns the number of affected rows.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Performs a prepared raw query and returns the `SELECT` data.
     * @example
     * ```
     * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Performs a raw query and returns the `SELECT` data.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
     * @example
     * ```
     * const [george, bob, alice] = await prisma.$transaction([
     *   prisma.user.create({ data: { name: 'George' } }),
     *   prisma.user.create({ data: { name: 'Bob' } }),
     *   prisma.user.create({ data: { name: 'Alice' } }),
     * ])
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
     */
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    /**
 * `prisma.agentDefinition`: Exposes CRUD operations for the **AgentDefinition** model.
  * Example usage:
  * ```ts
  * // Fetch zero or more AgentDefinitions
  * const agentDefinitions = await prisma.agentDefinition.findMany()
  * ```
  */
    get agentDefinition(): Prisma.AgentDefinitionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.agentVersion`: Exposes CRUD operations for the **AgentVersion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AgentVersions
      * const agentVersions = await prisma.agentVersion.findMany()
      * ```
      */
    get agentVersion(): Prisma.AgentVersionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.eventInbox`: Exposes CRUD operations for the **EventInbox** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more EventInboxes
      * const eventInboxes = await prisma.eventInbox.findMany()
      * ```
      */
    get eventInbox(): Prisma.EventInboxDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.agentRun`: Exposes CRUD operations for the **AgentRun** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AgentRuns
      * const agentRuns = await prisma.agentRun.findMany()
      * ```
      */
    get agentRun(): Prisma.AgentRunDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.agentStep`: Exposes CRUD operations for the **AgentStep** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AgentSteps
      * const agentSteps = await prisma.agentStep.findMany()
      * ```
      */
    get agentStep(): Prisma.AgentStepDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.approval`: Exposes CRUD operations for the **Approval** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Approvals
      * const approvals = await prisma.approval.findMany()
      * ```
      */
    get approval(): Prisma.ApprovalDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.actionLedger`: Exposes CRUD operations for the **ActionLedger** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ActionLedgers
      * const actionLedgers = await prisma.actionLedger.findMany()
      * ```
      */
    get actionLedger(): Prisma.ActionLedgerDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.outboxEvent`: Exposes CRUD operations for the **OutboxEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more OutboxEvents
      * const outboxEvents = await prisma.outboxEvent.findMany()
      * ```
      */
    get outboxEvent(): Prisma.OutboxEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.auditEvent`: Exposes CRUD operations for the **AuditEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AuditEvents
      * const auditEvents = await prisma.auditEvent.findMany()
      * ```
      */
    get auditEvent(): Prisma.AuditEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.connectorConnection`: Exposes CRUD operations for the **ConnectorConnection** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ConnectorConnections
      * const connectorConnections = await prisma.connectorConnection.findMany()
      * ```
      */
    get connectorConnection(): Prisma.ConnectorConnectionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.connectorCursor`: Exposes CRUD operations for the **ConnectorCursor** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ConnectorCursors
      * const connectorCursors = await prisma.connectorCursor.findMany()
      * ```
      */
    get connectorCursor(): Prisma.ConnectorCursorDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mailboxConnection`: Exposes CRUD operations for the **MailboxConnection** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MailboxConnections
      * const mailboxConnections = await prisma.mailboxConnection.findMany()
      * ```
      */
    get mailboxConnection(): Prisma.MailboxConnectionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mailWebhookDelivery`: Exposes CRUD operations for the **MailWebhookDelivery** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MailWebhookDeliveries
      * const mailWebhookDeliveries = await prisma.mailWebhookDelivery.findMany()
      * ```
      */
    get mailWebhookDelivery(): Prisma.MailWebhookDeliveryDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mailThread`: Exposes CRUD operations for the **MailThread** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MailThreads
      * const mailThreads = await prisma.mailThread.findMany()
      * ```
      */
    get mailThread(): Prisma.MailThreadDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mailMessage`: Exposes CRUD operations for the **MailMessage** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MailMessages
      * const mailMessages = await prisma.mailMessage.findMany()
      * ```
      */
    get mailMessage(): Prisma.MailMessageDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mailDraft`: Exposes CRUD operations for the **MailDraft** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MailDrafts
      * const mailDrafts = await prisma.mailDraft.findMany()
      * ```
      */
    get mailDraft(): Prisma.MailDraftDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mailSend`: Exposes CRUD operations for the **MailSend** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MailSends
      * const mailSends = await prisma.mailSend.findMany()
      * ```
      */
    get mailSend(): Prisma.MailSendDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.incident`: Exposes CRUD operations for the **Incident** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Incidents
      * const incidents = await prisma.incident.findMany()
      * ```
      */
    get incident(): Prisma.IncidentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.backupRecord`: Exposes CRUD operations for the **BackupRecord** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more BackupRecords
      * const backupRecords = await prisma.backupRecord.findMany()
      * ```
      */
    get backupRecord(): Prisma.BackupRecordDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.user`: Exposes CRUD operations for the **User** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Users
      * const users = await prisma.user.findMany()
      * ```
      */
    get user(): Prisma.UserDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.serviceIdentity`: Exposes CRUD operations for the **ServiceIdentity** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ServiceIdentities
      * const serviceIdentities = await prisma.serviceIdentity.findMany()
      * ```
      */
    get serviceIdentity(): Prisma.ServiceIdentityDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
