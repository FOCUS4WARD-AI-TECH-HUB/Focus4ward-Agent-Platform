import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models";
import { type PrismaClient } from "./class";
export type * from '../models';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
/**
 * Prisma Errors
 */
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
/**
 * Re-export of sql-template-tag
 */
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
/**
 * Decimal.js
 */
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
/**
* Extensions
*/
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
/**
 * Prisma Client JS version: 7.9.1
 * Query Engine version: e922089b7d7502aff4249d5da3420f6fa55fc6ad
 */
export declare const prismaVersion: PrismaVersion;
/**
 * Utility Types
 */
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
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
export declare const DbNull: runtime.DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: runtime.JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
/**
 * Subset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
 */
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
/**
 * Resolved type of the argument passed to the `PrismaClient` constructor.
 *
 * When called without a narrower options type (the common case), this resolves
 * to `PrismaClientOptions` directly, which produces a clear TypeScript error
 * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
 * the argument is missing or incomplete. When the user supplies a narrower
 * options type (e.g. via a literal), it falls back to `Subset` to keep
 * filtering out unknown properties.
 */
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
/**
 * SelectSubset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
 * Additionally, it validates, if both select and include are present. If the case, it errors.
 */
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
/**
 * Subset + Intersection
 * @desc From `T` pick properties that exist in `U` and intersect `K`
 */
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
/**
 * XOR is needed to have a real mutually exclusive union type
 * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
 */
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
/**
 * Is T a Record?
 */
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
/**
 * If it's T[], return T
 */
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
/**
 * From ts-toolbelt
 */
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
/** Helper Types for "Merge" **/
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
/** End Helper Types for "Merge" **/
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
/**
 * Convert tuple to union
 */
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
/**
 * Like `Pick`, but additionally can also accept an array of keys
 */
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
/**
 * Exclude all keys with underscores
 */
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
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
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "agentDefinition" | "agentVersion" | "eventInbox" | "agentRun" | "agentStep" | "approval" | "actionLedger" | "outboxEvent" | "auditEvent" | "connectorConnection" | "connectorCursor" | "mailboxConnection" | "mailWebhookDelivery" | "mailThread" | "mailMessage" | "mailDraft" | "mailSend" | "incident" | "backupRecord" | "user" | "serviceIdentity";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        AgentDefinition: {
            payload: Prisma.$AgentDefinitionPayload<ExtArgs>;
            fields: Prisma.AgentDefinitionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AgentDefinitionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AgentDefinitionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>;
                };
                findFirst: {
                    args: Prisma.AgentDefinitionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AgentDefinitionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>;
                };
                findMany: {
                    args: Prisma.AgentDefinitionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>[];
                };
                create: {
                    args: Prisma.AgentDefinitionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>;
                };
                createMany: {
                    args: Prisma.AgentDefinitionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AgentDefinitionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>[];
                };
                delete: {
                    args: Prisma.AgentDefinitionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>;
                };
                update: {
                    args: Prisma.AgentDefinitionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>;
                };
                deleteMany: {
                    args: Prisma.AgentDefinitionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AgentDefinitionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AgentDefinitionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>[];
                };
                upsert: {
                    args: Prisma.AgentDefinitionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentDefinitionPayload>;
                };
                aggregate: {
                    args: Prisma.AgentDefinitionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAgentDefinition>;
                };
                groupBy: {
                    args: Prisma.AgentDefinitionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentDefinitionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AgentDefinitionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentDefinitionCountAggregateOutputType> | number;
                };
            };
        };
        AgentVersion: {
            payload: Prisma.$AgentVersionPayload<ExtArgs>;
            fields: Prisma.AgentVersionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AgentVersionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AgentVersionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>;
                };
                findFirst: {
                    args: Prisma.AgentVersionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AgentVersionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>;
                };
                findMany: {
                    args: Prisma.AgentVersionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>[];
                };
                create: {
                    args: Prisma.AgentVersionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>;
                };
                createMany: {
                    args: Prisma.AgentVersionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AgentVersionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>[];
                };
                delete: {
                    args: Prisma.AgentVersionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>;
                };
                update: {
                    args: Prisma.AgentVersionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>;
                };
                deleteMany: {
                    args: Prisma.AgentVersionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AgentVersionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AgentVersionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>[];
                };
                upsert: {
                    args: Prisma.AgentVersionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentVersionPayload>;
                };
                aggregate: {
                    args: Prisma.AgentVersionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAgentVersion>;
                };
                groupBy: {
                    args: Prisma.AgentVersionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentVersionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AgentVersionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentVersionCountAggregateOutputType> | number;
                };
            };
        };
        EventInbox: {
            payload: Prisma.$EventInboxPayload<ExtArgs>;
            fields: Prisma.EventInboxFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EventInboxFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EventInboxFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>;
                };
                findFirst: {
                    args: Prisma.EventInboxFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EventInboxFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>;
                };
                findMany: {
                    args: Prisma.EventInboxFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>[];
                };
                create: {
                    args: Prisma.EventInboxCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>;
                };
                createMany: {
                    args: Prisma.EventInboxCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EventInboxCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>[];
                };
                delete: {
                    args: Prisma.EventInboxDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>;
                };
                update: {
                    args: Prisma.EventInboxUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>;
                };
                deleteMany: {
                    args: Prisma.EventInboxDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EventInboxUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EventInboxUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>[];
                };
                upsert: {
                    args: Prisma.EventInboxUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventInboxPayload>;
                };
                aggregate: {
                    args: Prisma.EventInboxAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEventInbox>;
                };
                groupBy: {
                    args: Prisma.EventInboxGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EventInboxGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EventInboxCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EventInboxCountAggregateOutputType> | number;
                };
            };
        };
        AgentRun: {
            payload: Prisma.$AgentRunPayload<ExtArgs>;
            fields: Prisma.AgentRunFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AgentRunFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AgentRunFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>;
                };
                findFirst: {
                    args: Prisma.AgentRunFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AgentRunFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>;
                };
                findMany: {
                    args: Prisma.AgentRunFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>[];
                };
                create: {
                    args: Prisma.AgentRunCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>;
                };
                createMany: {
                    args: Prisma.AgentRunCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AgentRunCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>[];
                };
                delete: {
                    args: Prisma.AgentRunDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>;
                };
                update: {
                    args: Prisma.AgentRunUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>;
                };
                deleteMany: {
                    args: Prisma.AgentRunDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AgentRunUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AgentRunUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>[];
                };
                upsert: {
                    args: Prisma.AgentRunUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentRunPayload>;
                };
                aggregate: {
                    args: Prisma.AgentRunAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAgentRun>;
                };
                groupBy: {
                    args: Prisma.AgentRunGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentRunGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AgentRunCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentRunCountAggregateOutputType> | number;
                };
            };
        };
        AgentStep: {
            payload: Prisma.$AgentStepPayload<ExtArgs>;
            fields: Prisma.AgentStepFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AgentStepFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AgentStepFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>;
                };
                findFirst: {
                    args: Prisma.AgentStepFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AgentStepFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>;
                };
                findMany: {
                    args: Prisma.AgentStepFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>[];
                };
                create: {
                    args: Prisma.AgentStepCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>;
                };
                createMany: {
                    args: Prisma.AgentStepCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AgentStepCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>[];
                };
                delete: {
                    args: Prisma.AgentStepDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>;
                };
                update: {
                    args: Prisma.AgentStepUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>;
                };
                deleteMany: {
                    args: Prisma.AgentStepDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AgentStepUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AgentStepUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>[];
                };
                upsert: {
                    args: Prisma.AgentStepUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AgentStepPayload>;
                };
                aggregate: {
                    args: Prisma.AgentStepAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAgentStep>;
                };
                groupBy: {
                    args: Prisma.AgentStepGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentStepGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AgentStepCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AgentStepCountAggregateOutputType> | number;
                };
            };
        };
        Approval: {
            payload: Prisma.$ApprovalPayload<ExtArgs>;
            fields: Prisma.ApprovalFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ApprovalFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ApprovalFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>;
                };
                findFirst: {
                    args: Prisma.ApprovalFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ApprovalFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>;
                };
                findMany: {
                    args: Prisma.ApprovalFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>[];
                };
                create: {
                    args: Prisma.ApprovalCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>;
                };
                createMany: {
                    args: Prisma.ApprovalCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ApprovalCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>[];
                };
                delete: {
                    args: Prisma.ApprovalDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>;
                };
                update: {
                    args: Prisma.ApprovalUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>;
                };
                deleteMany: {
                    args: Prisma.ApprovalDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ApprovalUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ApprovalUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>[];
                };
                upsert: {
                    args: Prisma.ApprovalUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ApprovalPayload>;
                };
                aggregate: {
                    args: Prisma.ApprovalAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateApproval>;
                };
                groupBy: {
                    args: Prisma.ApprovalGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ApprovalGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ApprovalCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ApprovalCountAggregateOutputType> | number;
                };
            };
        };
        ActionLedger: {
            payload: Prisma.$ActionLedgerPayload<ExtArgs>;
            fields: Prisma.ActionLedgerFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ActionLedgerFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ActionLedgerFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>;
                };
                findFirst: {
                    args: Prisma.ActionLedgerFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ActionLedgerFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>;
                };
                findMany: {
                    args: Prisma.ActionLedgerFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>[];
                };
                create: {
                    args: Prisma.ActionLedgerCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>;
                };
                createMany: {
                    args: Prisma.ActionLedgerCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ActionLedgerCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>[];
                };
                delete: {
                    args: Prisma.ActionLedgerDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>;
                };
                update: {
                    args: Prisma.ActionLedgerUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>;
                };
                deleteMany: {
                    args: Prisma.ActionLedgerDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ActionLedgerUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ActionLedgerUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>[];
                };
                upsert: {
                    args: Prisma.ActionLedgerUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ActionLedgerPayload>;
                };
                aggregate: {
                    args: Prisma.ActionLedgerAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateActionLedger>;
                };
                groupBy: {
                    args: Prisma.ActionLedgerGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ActionLedgerGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ActionLedgerCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ActionLedgerCountAggregateOutputType> | number;
                };
            };
        };
        OutboxEvent: {
            payload: Prisma.$OutboxEventPayload<ExtArgs>;
            fields: Prisma.OutboxEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.OutboxEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.OutboxEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                findFirst: {
                    args: Prisma.OutboxEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.OutboxEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                findMany: {
                    args: Prisma.OutboxEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>[];
                };
                create: {
                    args: Prisma.OutboxEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                createMany: {
                    args: Prisma.OutboxEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.OutboxEventCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>[];
                };
                delete: {
                    args: Prisma.OutboxEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                update: {
                    args: Prisma.OutboxEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                deleteMany: {
                    args: Prisma.OutboxEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.OutboxEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.OutboxEventUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>[];
                };
                upsert: {
                    args: Prisma.OutboxEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                aggregate: {
                    args: Prisma.OutboxEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateOutboxEvent>;
                };
                groupBy: {
                    args: Prisma.OutboxEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OutboxEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.OutboxEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OutboxEventCountAggregateOutputType> | number;
                };
            };
        };
        AuditEvent: {
            payload: Prisma.$AuditEventPayload<ExtArgs>;
            fields: Prisma.AuditEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuditEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuditEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>;
                };
                findFirst: {
                    args: Prisma.AuditEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuditEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>;
                };
                findMany: {
                    args: Prisma.AuditEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>[];
                };
                create: {
                    args: Prisma.AuditEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>;
                };
                createMany: {
                    args: Prisma.AuditEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AuditEventCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>[];
                };
                delete: {
                    args: Prisma.AuditEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>;
                };
                update: {
                    args: Prisma.AuditEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>;
                };
                deleteMany: {
                    args: Prisma.AuditEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuditEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AuditEventUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>[];
                };
                upsert: {
                    args: Prisma.AuditEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditEventPayload>;
                };
                aggregate: {
                    args: Prisma.AuditEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuditEvent>;
                };
                groupBy: {
                    args: Prisma.AuditEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuditEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditEventCountAggregateOutputType> | number;
                };
            };
        };
        ConnectorConnection: {
            payload: Prisma.$ConnectorConnectionPayload<ExtArgs>;
            fields: Prisma.ConnectorConnectionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ConnectorConnectionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ConnectorConnectionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>;
                };
                findFirst: {
                    args: Prisma.ConnectorConnectionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ConnectorConnectionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>;
                };
                findMany: {
                    args: Prisma.ConnectorConnectionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>[];
                };
                create: {
                    args: Prisma.ConnectorConnectionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>;
                };
                createMany: {
                    args: Prisma.ConnectorConnectionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ConnectorConnectionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>[];
                };
                delete: {
                    args: Prisma.ConnectorConnectionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>;
                };
                update: {
                    args: Prisma.ConnectorConnectionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>;
                };
                deleteMany: {
                    args: Prisma.ConnectorConnectionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ConnectorConnectionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ConnectorConnectionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>[];
                };
                upsert: {
                    args: Prisma.ConnectorConnectionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorConnectionPayload>;
                };
                aggregate: {
                    args: Prisma.ConnectorConnectionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateConnectorConnection>;
                };
                groupBy: {
                    args: Prisma.ConnectorConnectionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConnectorConnectionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ConnectorConnectionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConnectorConnectionCountAggregateOutputType> | number;
                };
            };
        };
        ConnectorCursor: {
            payload: Prisma.$ConnectorCursorPayload<ExtArgs>;
            fields: Prisma.ConnectorCursorFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ConnectorCursorFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ConnectorCursorFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>;
                };
                findFirst: {
                    args: Prisma.ConnectorCursorFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ConnectorCursorFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>;
                };
                findMany: {
                    args: Prisma.ConnectorCursorFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>[];
                };
                create: {
                    args: Prisma.ConnectorCursorCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>;
                };
                createMany: {
                    args: Prisma.ConnectorCursorCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ConnectorCursorCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>[];
                };
                delete: {
                    args: Prisma.ConnectorCursorDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>;
                };
                update: {
                    args: Prisma.ConnectorCursorUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>;
                };
                deleteMany: {
                    args: Prisma.ConnectorCursorDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ConnectorCursorUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ConnectorCursorUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>[];
                };
                upsert: {
                    args: Prisma.ConnectorCursorUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ConnectorCursorPayload>;
                };
                aggregate: {
                    args: Prisma.ConnectorCursorAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateConnectorCursor>;
                };
                groupBy: {
                    args: Prisma.ConnectorCursorGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConnectorCursorGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ConnectorCursorCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConnectorCursorCountAggregateOutputType> | number;
                };
            };
        };
        MailboxConnection: {
            payload: Prisma.$MailboxConnectionPayload<ExtArgs>;
            fields: Prisma.MailboxConnectionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MailboxConnectionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MailboxConnectionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>;
                };
                findFirst: {
                    args: Prisma.MailboxConnectionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MailboxConnectionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>;
                };
                findMany: {
                    args: Prisma.MailboxConnectionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>[];
                };
                create: {
                    args: Prisma.MailboxConnectionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>;
                };
                createMany: {
                    args: Prisma.MailboxConnectionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MailboxConnectionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>[];
                };
                delete: {
                    args: Prisma.MailboxConnectionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>;
                };
                update: {
                    args: Prisma.MailboxConnectionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>;
                };
                deleteMany: {
                    args: Prisma.MailboxConnectionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MailboxConnectionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MailboxConnectionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>[];
                };
                upsert: {
                    args: Prisma.MailboxConnectionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailboxConnectionPayload>;
                };
                aggregate: {
                    args: Prisma.MailboxConnectionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMailboxConnection>;
                };
                groupBy: {
                    args: Prisma.MailboxConnectionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailboxConnectionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MailboxConnectionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailboxConnectionCountAggregateOutputType> | number;
                };
            };
        };
        MailWebhookDelivery: {
            payload: Prisma.$MailWebhookDeliveryPayload<ExtArgs>;
            fields: Prisma.MailWebhookDeliveryFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MailWebhookDeliveryFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MailWebhookDeliveryFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>;
                };
                findFirst: {
                    args: Prisma.MailWebhookDeliveryFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MailWebhookDeliveryFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>;
                };
                findMany: {
                    args: Prisma.MailWebhookDeliveryFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>[];
                };
                create: {
                    args: Prisma.MailWebhookDeliveryCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>;
                };
                createMany: {
                    args: Prisma.MailWebhookDeliveryCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MailWebhookDeliveryCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>[];
                };
                delete: {
                    args: Prisma.MailWebhookDeliveryDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>;
                };
                update: {
                    args: Prisma.MailWebhookDeliveryUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>;
                };
                deleteMany: {
                    args: Prisma.MailWebhookDeliveryDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MailWebhookDeliveryUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MailWebhookDeliveryUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>[];
                };
                upsert: {
                    args: Prisma.MailWebhookDeliveryUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailWebhookDeliveryPayload>;
                };
                aggregate: {
                    args: Prisma.MailWebhookDeliveryAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMailWebhookDelivery>;
                };
                groupBy: {
                    args: Prisma.MailWebhookDeliveryGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailWebhookDeliveryGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MailWebhookDeliveryCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailWebhookDeliveryCountAggregateOutputType> | number;
                };
            };
        };
        MailThread: {
            payload: Prisma.$MailThreadPayload<ExtArgs>;
            fields: Prisma.MailThreadFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MailThreadFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MailThreadFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>;
                };
                findFirst: {
                    args: Prisma.MailThreadFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MailThreadFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>;
                };
                findMany: {
                    args: Prisma.MailThreadFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>[];
                };
                create: {
                    args: Prisma.MailThreadCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>;
                };
                createMany: {
                    args: Prisma.MailThreadCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MailThreadCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>[];
                };
                delete: {
                    args: Prisma.MailThreadDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>;
                };
                update: {
                    args: Prisma.MailThreadUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>;
                };
                deleteMany: {
                    args: Prisma.MailThreadDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MailThreadUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MailThreadUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>[];
                };
                upsert: {
                    args: Prisma.MailThreadUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailThreadPayload>;
                };
                aggregate: {
                    args: Prisma.MailThreadAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMailThread>;
                };
                groupBy: {
                    args: Prisma.MailThreadGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailThreadGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MailThreadCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailThreadCountAggregateOutputType> | number;
                };
            };
        };
        MailMessage: {
            payload: Prisma.$MailMessagePayload<ExtArgs>;
            fields: Prisma.MailMessageFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MailMessageFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MailMessageFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>;
                };
                findFirst: {
                    args: Prisma.MailMessageFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MailMessageFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>;
                };
                findMany: {
                    args: Prisma.MailMessageFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>[];
                };
                create: {
                    args: Prisma.MailMessageCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>;
                };
                createMany: {
                    args: Prisma.MailMessageCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MailMessageCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>[];
                };
                delete: {
                    args: Prisma.MailMessageDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>;
                };
                update: {
                    args: Prisma.MailMessageUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>;
                };
                deleteMany: {
                    args: Prisma.MailMessageDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MailMessageUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MailMessageUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>[];
                };
                upsert: {
                    args: Prisma.MailMessageUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailMessagePayload>;
                };
                aggregate: {
                    args: Prisma.MailMessageAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMailMessage>;
                };
                groupBy: {
                    args: Prisma.MailMessageGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailMessageGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MailMessageCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailMessageCountAggregateOutputType> | number;
                };
            };
        };
        MailDraft: {
            payload: Prisma.$MailDraftPayload<ExtArgs>;
            fields: Prisma.MailDraftFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MailDraftFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MailDraftFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>;
                };
                findFirst: {
                    args: Prisma.MailDraftFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MailDraftFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>;
                };
                findMany: {
                    args: Prisma.MailDraftFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>[];
                };
                create: {
                    args: Prisma.MailDraftCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>;
                };
                createMany: {
                    args: Prisma.MailDraftCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MailDraftCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>[];
                };
                delete: {
                    args: Prisma.MailDraftDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>;
                };
                update: {
                    args: Prisma.MailDraftUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>;
                };
                deleteMany: {
                    args: Prisma.MailDraftDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MailDraftUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MailDraftUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>[];
                };
                upsert: {
                    args: Prisma.MailDraftUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailDraftPayload>;
                };
                aggregate: {
                    args: Prisma.MailDraftAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMailDraft>;
                };
                groupBy: {
                    args: Prisma.MailDraftGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailDraftGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MailDraftCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailDraftCountAggregateOutputType> | number;
                };
            };
        };
        MailSend: {
            payload: Prisma.$MailSendPayload<ExtArgs>;
            fields: Prisma.MailSendFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MailSendFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MailSendFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>;
                };
                findFirst: {
                    args: Prisma.MailSendFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MailSendFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>;
                };
                findMany: {
                    args: Prisma.MailSendFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>[];
                };
                create: {
                    args: Prisma.MailSendCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>;
                };
                createMany: {
                    args: Prisma.MailSendCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MailSendCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>[];
                };
                delete: {
                    args: Prisma.MailSendDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>;
                };
                update: {
                    args: Prisma.MailSendUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>;
                };
                deleteMany: {
                    args: Prisma.MailSendDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MailSendUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MailSendUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>[];
                };
                upsert: {
                    args: Prisma.MailSendUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MailSendPayload>;
                };
                aggregate: {
                    args: Prisma.MailSendAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMailSend>;
                };
                groupBy: {
                    args: Prisma.MailSendGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailSendGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MailSendCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MailSendCountAggregateOutputType> | number;
                };
            };
        };
        Incident: {
            payload: Prisma.$IncidentPayload<ExtArgs>;
            fields: Prisma.IncidentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.IncidentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.IncidentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>;
                };
                findFirst: {
                    args: Prisma.IncidentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.IncidentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>;
                };
                findMany: {
                    args: Prisma.IncidentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>[];
                };
                create: {
                    args: Prisma.IncidentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>;
                };
                createMany: {
                    args: Prisma.IncidentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.IncidentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>[];
                };
                delete: {
                    args: Prisma.IncidentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>;
                };
                update: {
                    args: Prisma.IncidentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>;
                };
                deleteMany: {
                    args: Prisma.IncidentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.IncidentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.IncidentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>[];
                };
                upsert: {
                    args: Prisma.IncidentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IncidentPayload>;
                };
                aggregate: {
                    args: Prisma.IncidentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateIncident>;
                };
                groupBy: {
                    args: Prisma.IncidentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IncidentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.IncidentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IncidentCountAggregateOutputType> | number;
                };
            };
        };
        BackupRecord: {
            payload: Prisma.$BackupRecordPayload<ExtArgs>;
            fields: Prisma.BackupRecordFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BackupRecordFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BackupRecordFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>;
                };
                findFirst: {
                    args: Prisma.BackupRecordFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BackupRecordFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>;
                };
                findMany: {
                    args: Prisma.BackupRecordFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>[];
                };
                create: {
                    args: Prisma.BackupRecordCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>;
                };
                createMany: {
                    args: Prisma.BackupRecordCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.BackupRecordCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>[];
                };
                delete: {
                    args: Prisma.BackupRecordDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>;
                };
                update: {
                    args: Prisma.BackupRecordUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>;
                };
                deleteMany: {
                    args: Prisma.BackupRecordDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BackupRecordUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.BackupRecordUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>[];
                };
                upsert: {
                    args: Prisma.BackupRecordUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BackupRecordPayload>;
                };
                aggregate: {
                    args: Prisma.BackupRecordAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBackupRecord>;
                };
                groupBy: {
                    args: Prisma.BackupRecordGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BackupRecordGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BackupRecordCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BackupRecordCountAggregateOutputType> | number;
                };
            };
        };
        User: {
            payload: Prisma.$UserPayload<ExtArgs>;
            fields: Prisma.UserFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findFirst: {
                    args: Prisma.UserFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findMany: {
                    args: Prisma.UserFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                create: {
                    args: Prisma.UserCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                createMany: {
                    args: Prisma.UserCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                delete: {
                    args: Prisma.UserDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                update: {
                    args: Prisma.UserUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                deleteMany: {
                    args: Prisma.UserDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                upsert: {
                    args: Prisma.UserUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                aggregate: {
                    args: Prisma.UserAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser>;
                };
                groupBy: {
                    args: Prisma.UserGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserCountAggregateOutputType> | number;
                };
            };
        };
        ServiceIdentity: {
            payload: Prisma.$ServiceIdentityPayload<ExtArgs>;
            fields: Prisma.ServiceIdentityFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ServiceIdentityFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ServiceIdentityFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>;
                };
                findFirst: {
                    args: Prisma.ServiceIdentityFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ServiceIdentityFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>;
                };
                findMany: {
                    args: Prisma.ServiceIdentityFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>[];
                };
                create: {
                    args: Prisma.ServiceIdentityCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>;
                };
                createMany: {
                    args: Prisma.ServiceIdentityCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ServiceIdentityCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>[];
                };
                delete: {
                    args: Prisma.ServiceIdentityDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>;
                };
                update: {
                    args: Prisma.ServiceIdentityUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>;
                };
                deleteMany: {
                    args: Prisma.ServiceIdentityDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ServiceIdentityUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ServiceIdentityUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>[];
                };
                upsert: {
                    args: Prisma.ServiceIdentityUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ServiceIdentityPayload>;
                };
                aggregate: {
                    args: Prisma.ServiceIdentityAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateServiceIdentity>;
                };
                groupBy: {
                    args: Prisma.ServiceIdentityGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ServiceIdentityGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ServiceIdentityCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ServiceIdentityCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
/**
 * Enums
 */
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
    readonly JsonNull: runtime.JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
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
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
/**
 * Field references
 */
/**
 * Reference to a field of type 'String'
 */
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
/**
 * Reference to a field of type 'String[]'
 */
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
/**
 * Reference to a field of type 'AgentRiskTier'
 */
export type EnumAgentRiskTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AgentRiskTier'>;
/**
 * Reference to a field of type 'AgentRiskTier[]'
 */
export type ListEnumAgentRiskTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AgentRiskTier[]'>;
/**
 * Reference to a field of type 'DateTime'
 */
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
/**
 * Reference to a field of type 'DateTime[]'
 */
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
/**
 * Reference to a field of type 'Int'
 */
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
/**
 * Reference to a field of type 'Int[]'
 */
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
/**
 * Reference to a field of type 'AgentVersionStatus'
 */
export type EnumAgentVersionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AgentVersionStatus'>;
/**
 * Reference to a field of type 'AgentVersionStatus[]'
 */
export type ListEnumAgentVersionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AgentVersionStatus[]'>;
/**
 * Reference to a field of type 'Json'
 */
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
/**
 * Reference to a field of type 'QueryMode'
 */
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
/**
 * Reference to a field of type 'EventState'
 */
export type EnumEventStateFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EventState'>;
/**
 * Reference to a field of type 'EventState[]'
 */
export type ListEnumEventStateFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EventState[]'>;
/**
 * Reference to a field of type 'RunStatus'
 */
export type EnumRunStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunStatus'>;
/**
 * Reference to a field of type 'RunStatus[]'
 */
export type ListEnumRunStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RunStatus[]'>;
/**
 * Reference to a field of type 'StepStatus'
 */
export type EnumStepStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StepStatus'>;
/**
 * Reference to a field of type 'StepStatus[]'
 */
export type ListEnumStepStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StepStatus[]'>;
/**
 * Reference to a field of type 'ApprovalDecision'
 */
export type EnumApprovalDecisionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ApprovalDecision'>;
/**
 * Reference to a field of type 'ApprovalDecision[]'
 */
export type ListEnumApprovalDecisionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ApprovalDecision[]'>;
/**
 * Reference to a field of type 'ActionOutcome'
 */
export type EnumActionOutcomeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ActionOutcome'>;
/**
 * Reference to a field of type 'ActionOutcome[]'
 */
export type ListEnumActionOutcomeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ActionOutcome[]'>;
/**
 * Reference to a field of type 'Boolean'
 */
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
/**
 * Reference to a field of type 'Float'
 */
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
/**
 * Reference to a field of type 'Float[]'
 */
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
/**
 * Batch Payload for updateMany & deleteMany & createMany
 */
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
/**
 * Options common to all variants of `PrismaClientOptions`, regardless of whether you connect to your database through a driver adapter or through Prisma Accelerate.
 */
export interface PrismaClientBaseOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     *
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     *
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: GlobalOmitConfig;
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[];
    /**
     * Optional maximum size for the query plan cache. If not provided, a default size will be used.
     * A value of `0` can be used to disable the cache entirely. A higher cache size can improve
     * performance for applications that execute a large number of unique queries, while a smaller
     * cache size can reduce memory usage.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   queryPlanCacheMaxSize: 100,
     * })
     * ```
     */
    queryPlanCacheMaxSize?: number;
}
/**
 * `PrismaClient` options for connecting to your database through Prisma Accelerate instead of a driver adapter.
 *
 * Learn more: https://pris.ly/d/accelerate
 */
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     *
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl: string;
    adapter?: never;
}
/**
 * `PrismaClient` options for connecting to your database through a driver adapter. This is the common case in Prisma 7.
 *
 * Learn more: https://pris.ly/d/driver-adapters
 */
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     *
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     *
     * Learn more: https://pris.ly/d/driver-adapters
     *
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     *
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
/**
 * Options passed to the `PrismaClient` constructor.
 *
 * A driver adapter (or, alternatively, a Prisma Accelerate URL) is **required**. See {@link PrismaClientOptionsWithAdapter} and {@link PrismaClientOptionsWithAccelerateUrl} for the two variants. All other properties live in {@link PrismaClientBaseOptions} and are optional.
 *
 * Learn more about driver adapters: https://pris.ly/d/driver-adapters
 */
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    agentDefinition?: Prisma.AgentDefinitionOmit;
    agentVersion?: Prisma.AgentVersionOmit;
    eventInbox?: Prisma.EventInboxOmit;
    agentRun?: Prisma.AgentRunOmit;
    agentStep?: Prisma.AgentStepOmit;
    approval?: Prisma.ApprovalOmit;
    actionLedger?: Prisma.ActionLedgerOmit;
    outboxEvent?: Prisma.OutboxEventOmit;
    auditEvent?: Prisma.AuditEventOmit;
    connectorConnection?: Prisma.ConnectorConnectionOmit;
    connectorCursor?: Prisma.ConnectorCursorOmit;
    mailboxConnection?: Prisma.MailboxConnectionOmit;
    mailWebhookDelivery?: Prisma.MailWebhookDeliveryOmit;
    mailThread?: Prisma.MailThreadOmit;
    mailMessage?: Prisma.MailMessageOmit;
    mailDraft?: Prisma.MailDraftOmit;
    mailSend?: Prisma.MailSendOmit;
    incident?: Prisma.IncidentOmit;
    backupRecord?: Prisma.BackupRecordOmit;
    user?: Prisma.UserOmit;
    serviceIdentity?: Prisma.ServiceIdentityOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
/**
 * `PrismaClient` proxy available in interactive transactions.
 */
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
