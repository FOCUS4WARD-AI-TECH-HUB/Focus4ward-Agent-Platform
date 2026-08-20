import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MailThread
 *
 */
export type MailThreadModel = runtime.Types.Result.DefaultSelection<Prisma.$MailThreadPayload>;
export type AggregateMailThread = {
    _count: MailThreadCountAggregateOutputType | null;
    _min: MailThreadMinAggregateOutputType | null;
    _max: MailThreadMaxAggregateOutputType | null;
};
export type MailThreadMinAggregateOutputType = {
    threadId: string | null;
    mailboxId: string | null;
    subject: string | null;
};
export type MailThreadMaxAggregateOutputType = {
    threadId: string | null;
    mailboxId: string | null;
    subject: string | null;
};
export type MailThreadCountAggregateOutputType = {
    threadId: number;
    mailboxId: number;
    subject: number;
    participants: number;
    _all: number;
};
export type MailThreadMinAggregateInputType = {
    threadId?: true;
    mailboxId?: true;
    subject?: true;
};
export type MailThreadMaxAggregateInputType = {
    threadId?: true;
    mailboxId?: true;
    subject?: true;
};
export type MailThreadCountAggregateInputType = {
    threadId?: true;
    mailboxId?: true;
    subject?: true;
    participants?: true;
    _all?: true;
};
export type MailThreadAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailThread to aggregate.
     */
    where?: Prisma.MailThreadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailThreads to fetch.
     */
    orderBy?: Prisma.MailThreadOrderByWithRelationInput | Prisma.MailThreadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MailThreadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailThreads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailThreads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MailThreads
    **/
    _count?: true | MailThreadCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MailThreadMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MailThreadMaxAggregateInputType;
};
export type GetMailThreadAggregateType<T extends MailThreadAggregateArgs> = {
    [P in keyof T & keyof AggregateMailThread]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMailThread[P]> : Prisma.GetScalarType<T[P], AggregateMailThread[P]>;
};
export type MailThreadGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailThreadWhereInput;
    orderBy?: Prisma.MailThreadOrderByWithAggregationInput | Prisma.MailThreadOrderByWithAggregationInput[];
    by: Prisma.MailThreadScalarFieldEnum[] | Prisma.MailThreadScalarFieldEnum;
    having?: Prisma.MailThreadScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MailThreadCountAggregateInputType | true;
    _min?: MailThreadMinAggregateInputType;
    _max?: MailThreadMaxAggregateInputType;
};
export type MailThreadGroupByOutputType = {
    threadId: string;
    mailboxId: string;
    subject: string | null;
    participants: runtime.JsonValue | null;
    _count: MailThreadCountAggregateOutputType | null;
    _min: MailThreadMinAggregateOutputType | null;
    _max: MailThreadMaxAggregateOutputType | null;
};
export type GetMailThreadGroupByPayload<T extends MailThreadGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MailThreadGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MailThreadGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MailThreadGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MailThreadGroupByOutputType[P]>;
}>>;
export type MailThreadWhereInput = {
    AND?: Prisma.MailThreadWhereInput | Prisma.MailThreadWhereInput[];
    OR?: Prisma.MailThreadWhereInput[];
    NOT?: Prisma.MailThreadWhereInput | Prisma.MailThreadWhereInput[];
    threadId?: Prisma.StringFilter<"MailThread"> | string;
    mailboxId?: Prisma.StringFilter<"MailThread"> | string;
    subject?: Prisma.StringNullableFilter<"MailThread"> | string | null;
    participants?: Prisma.JsonNullableFilter<"MailThread">;
    mailbox?: Prisma.XOR<Prisma.MailboxConnectionScalarRelationFilter, Prisma.MailboxConnectionWhereInput>;
    messages?: Prisma.MailMessageListRelationFilter;
};
export type MailThreadOrderByWithRelationInput = {
    threadId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    subject?: Prisma.SortOrderInput | Prisma.SortOrder;
    participants?: Prisma.SortOrderInput | Prisma.SortOrder;
    mailbox?: Prisma.MailboxConnectionOrderByWithRelationInput;
    messages?: Prisma.MailMessageOrderByRelationAggregateInput;
};
export type MailThreadWhereUniqueInput = Prisma.AtLeast<{
    threadId?: string;
    AND?: Prisma.MailThreadWhereInput | Prisma.MailThreadWhereInput[];
    OR?: Prisma.MailThreadWhereInput[];
    NOT?: Prisma.MailThreadWhereInput | Prisma.MailThreadWhereInput[];
    mailboxId?: Prisma.StringFilter<"MailThread"> | string;
    subject?: Prisma.StringNullableFilter<"MailThread"> | string | null;
    participants?: Prisma.JsonNullableFilter<"MailThread">;
    mailbox?: Prisma.XOR<Prisma.MailboxConnectionScalarRelationFilter, Prisma.MailboxConnectionWhereInput>;
    messages?: Prisma.MailMessageListRelationFilter;
}, "threadId">;
export type MailThreadOrderByWithAggregationInput = {
    threadId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    subject?: Prisma.SortOrderInput | Prisma.SortOrder;
    participants?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MailThreadCountOrderByAggregateInput;
    _max?: Prisma.MailThreadMaxOrderByAggregateInput;
    _min?: Prisma.MailThreadMinOrderByAggregateInput;
};
export type MailThreadScalarWhereWithAggregatesInput = {
    AND?: Prisma.MailThreadScalarWhereWithAggregatesInput | Prisma.MailThreadScalarWhereWithAggregatesInput[];
    OR?: Prisma.MailThreadScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MailThreadScalarWhereWithAggregatesInput | Prisma.MailThreadScalarWhereWithAggregatesInput[];
    threadId?: Prisma.StringWithAggregatesFilter<"MailThread"> | string;
    mailboxId?: Prisma.StringWithAggregatesFilter<"MailThread"> | string;
    subject?: Prisma.StringNullableWithAggregatesFilter<"MailThread"> | string | null;
    participants?: Prisma.JsonNullableWithAggregatesFilter<"MailThread">;
};
export type MailThreadCreateInput = {
    threadId?: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mailbox: Prisma.MailboxConnectionCreateNestedOneWithoutThreadsInput;
    messages?: Prisma.MailMessageCreateNestedManyWithoutThreadInput;
};
export type MailThreadUncheckedCreateInput = {
    threadId?: string;
    mailboxId: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    messages?: Prisma.MailMessageUncheckedCreateNestedManyWithoutThreadInput;
};
export type MailThreadUpdateInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mailbox?: Prisma.MailboxConnectionUpdateOneRequiredWithoutThreadsNestedInput;
    messages?: Prisma.MailMessageUpdateManyWithoutThreadNestedInput;
};
export type MailThreadUncheckedUpdateInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    messages?: Prisma.MailMessageUncheckedUpdateManyWithoutThreadNestedInput;
};
export type MailThreadCreateManyInput = {
    threadId?: string;
    mailboxId: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type MailThreadUpdateManyMutationInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type MailThreadUncheckedUpdateManyInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type MailThreadListRelationFilter = {
    every?: Prisma.MailThreadWhereInput;
    some?: Prisma.MailThreadWhereInput;
    none?: Prisma.MailThreadWhereInput;
};
export type MailThreadOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MailThreadCountOrderByAggregateInput = {
    threadId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    participants?: Prisma.SortOrder;
};
export type MailThreadMaxOrderByAggregateInput = {
    threadId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
};
export type MailThreadMinOrderByAggregateInput = {
    threadId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
};
export type MailThreadNullableScalarRelationFilter = {
    is?: Prisma.MailThreadWhereInput | null;
    isNot?: Prisma.MailThreadWhereInput | null;
};
export type MailThreadCreateNestedManyWithoutMailboxInput = {
    create?: Prisma.XOR<Prisma.MailThreadCreateWithoutMailboxInput, Prisma.MailThreadUncheckedCreateWithoutMailboxInput> | Prisma.MailThreadCreateWithoutMailboxInput[] | Prisma.MailThreadUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailThreadCreateOrConnectWithoutMailboxInput | Prisma.MailThreadCreateOrConnectWithoutMailboxInput[];
    createMany?: Prisma.MailThreadCreateManyMailboxInputEnvelope;
    connect?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
};
export type MailThreadUncheckedCreateNestedManyWithoutMailboxInput = {
    create?: Prisma.XOR<Prisma.MailThreadCreateWithoutMailboxInput, Prisma.MailThreadUncheckedCreateWithoutMailboxInput> | Prisma.MailThreadCreateWithoutMailboxInput[] | Prisma.MailThreadUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailThreadCreateOrConnectWithoutMailboxInput | Prisma.MailThreadCreateOrConnectWithoutMailboxInput[];
    createMany?: Prisma.MailThreadCreateManyMailboxInputEnvelope;
    connect?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
};
export type MailThreadUpdateManyWithoutMailboxNestedInput = {
    create?: Prisma.XOR<Prisma.MailThreadCreateWithoutMailboxInput, Prisma.MailThreadUncheckedCreateWithoutMailboxInput> | Prisma.MailThreadCreateWithoutMailboxInput[] | Prisma.MailThreadUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailThreadCreateOrConnectWithoutMailboxInput | Prisma.MailThreadCreateOrConnectWithoutMailboxInput[];
    upsert?: Prisma.MailThreadUpsertWithWhereUniqueWithoutMailboxInput | Prisma.MailThreadUpsertWithWhereUniqueWithoutMailboxInput[];
    createMany?: Prisma.MailThreadCreateManyMailboxInputEnvelope;
    set?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    disconnect?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    delete?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    connect?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    update?: Prisma.MailThreadUpdateWithWhereUniqueWithoutMailboxInput | Prisma.MailThreadUpdateWithWhereUniqueWithoutMailboxInput[];
    updateMany?: Prisma.MailThreadUpdateManyWithWhereWithoutMailboxInput | Prisma.MailThreadUpdateManyWithWhereWithoutMailboxInput[];
    deleteMany?: Prisma.MailThreadScalarWhereInput | Prisma.MailThreadScalarWhereInput[];
};
export type MailThreadUncheckedUpdateManyWithoutMailboxNestedInput = {
    create?: Prisma.XOR<Prisma.MailThreadCreateWithoutMailboxInput, Prisma.MailThreadUncheckedCreateWithoutMailboxInput> | Prisma.MailThreadCreateWithoutMailboxInput[] | Prisma.MailThreadUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailThreadCreateOrConnectWithoutMailboxInput | Prisma.MailThreadCreateOrConnectWithoutMailboxInput[];
    upsert?: Prisma.MailThreadUpsertWithWhereUniqueWithoutMailboxInput | Prisma.MailThreadUpsertWithWhereUniqueWithoutMailboxInput[];
    createMany?: Prisma.MailThreadCreateManyMailboxInputEnvelope;
    set?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    disconnect?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    delete?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    connect?: Prisma.MailThreadWhereUniqueInput | Prisma.MailThreadWhereUniqueInput[];
    update?: Prisma.MailThreadUpdateWithWhereUniqueWithoutMailboxInput | Prisma.MailThreadUpdateWithWhereUniqueWithoutMailboxInput[];
    updateMany?: Prisma.MailThreadUpdateManyWithWhereWithoutMailboxInput | Prisma.MailThreadUpdateManyWithWhereWithoutMailboxInput[];
    deleteMany?: Prisma.MailThreadScalarWhereInput | Prisma.MailThreadScalarWhereInput[];
};
export type MailThreadCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.MailThreadCreateWithoutMessagesInput, Prisma.MailThreadUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.MailThreadCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.MailThreadWhereUniqueInput;
};
export type MailThreadUpdateOneWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.MailThreadCreateWithoutMessagesInput, Prisma.MailThreadUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.MailThreadCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.MailThreadUpsertWithoutMessagesInput;
    disconnect?: Prisma.MailThreadWhereInput | boolean;
    delete?: Prisma.MailThreadWhereInput | boolean;
    connect?: Prisma.MailThreadWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MailThreadUpdateToOneWithWhereWithoutMessagesInput, Prisma.MailThreadUpdateWithoutMessagesInput>, Prisma.MailThreadUncheckedUpdateWithoutMessagesInput>;
};
export type MailThreadCreateWithoutMailboxInput = {
    threadId?: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    messages?: Prisma.MailMessageCreateNestedManyWithoutThreadInput;
};
export type MailThreadUncheckedCreateWithoutMailboxInput = {
    threadId?: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    messages?: Prisma.MailMessageUncheckedCreateNestedManyWithoutThreadInput;
};
export type MailThreadCreateOrConnectWithoutMailboxInput = {
    where: Prisma.MailThreadWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailThreadCreateWithoutMailboxInput, Prisma.MailThreadUncheckedCreateWithoutMailboxInput>;
};
export type MailThreadCreateManyMailboxInputEnvelope = {
    data: Prisma.MailThreadCreateManyMailboxInput | Prisma.MailThreadCreateManyMailboxInput[];
    skipDuplicates?: boolean;
};
export type MailThreadUpsertWithWhereUniqueWithoutMailboxInput = {
    where: Prisma.MailThreadWhereUniqueInput;
    update: Prisma.XOR<Prisma.MailThreadUpdateWithoutMailboxInput, Prisma.MailThreadUncheckedUpdateWithoutMailboxInput>;
    create: Prisma.XOR<Prisma.MailThreadCreateWithoutMailboxInput, Prisma.MailThreadUncheckedCreateWithoutMailboxInput>;
};
export type MailThreadUpdateWithWhereUniqueWithoutMailboxInput = {
    where: Prisma.MailThreadWhereUniqueInput;
    data: Prisma.XOR<Prisma.MailThreadUpdateWithoutMailboxInput, Prisma.MailThreadUncheckedUpdateWithoutMailboxInput>;
};
export type MailThreadUpdateManyWithWhereWithoutMailboxInput = {
    where: Prisma.MailThreadScalarWhereInput;
    data: Prisma.XOR<Prisma.MailThreadUpdateManyMutationInput, Prisma.MailThreadUncheckedUpdateManyWithoutMailboxInput>;
};
export type MailThreadScalarWhereInput = {
    AND?: Prisma.MailThreadScalarWhereInput | Prisma.MailThreadScalarWhereInput[];
    OR?: Prisma.MailThreadScalarWhereInput[];
    NOT?: Prisma.MailThreadScalarWhereInput | Prisma.MailThreadScalarWhereInput[];
    threadId?: Prisma.StringFilter<"MailThread"> | string;
    mailboxId?: Prisma.StringFilter<"MailThread"> | string;
    subject?: Prisma.StringNullableFilter<"MailThread"> | string | null;
    participants?: Prisma.JsonNullableFilter<"MailThread">;
};
export type MailThreadCreateWithoutMessagesInput = {
    threadId?: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mailbox: Prisma.MailboxConnectionCreateNestedOneWithoutThreadsInput;
};
export type MailThreadUncheckedCreateWithoutMessagesInput = {
    threadId?: string;
    mailboxId: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type MailThreadCreateOrConnectWithoutMessagesInput = {
    where: Prisma.MailThreadWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailThreadCreateWithoutMessagesInput, Prisma.MailThreadUncheckedCreateWithoutMessagesInput>;
};
export type MailThreadUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.MailThreadUpdateWithoutMessagesInput, Prisma.MailThreadUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.MailThreadCreateWithoutMessagesInput, Prisma.MailThreadUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.MailThreadWhereInput;
};
export type MailThreadUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.MailThreadWhereInput;
    data: Prisma.XOR<Prisma.MailThreadUpdateWithoutMessagesInput, Prisma.MailThreadUncheckedUpdateWithoutMessagesInput>;
};
export type MailThreadUpdateWithoutMessagesInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mailbox?: Prisma.MailboxConnectionUpdateOneRequiredWithoutThreadsNestedInput;
};
export type MailThreadUncheckedUpdateWithoutMessagesInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type MailThreadCreateManyMailboxInput = {
    threadId?: string;
    subject?: string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type MailThreadUpdateWithoutMailboxInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    messages?: Prisma.MailMessageUpdateManyWithoutThreadNestedInput;
};
export type MailThreadUncheckedUpdateWithoutMailboxInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    messages?: Prisma.MailMessageUncheckedUpdateManyWithoutThreadNestedInput;
};
export type MailThreadUncheckedUpdateManyWithoutMailboxInput = {
    threadId?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    participants?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
/**
 * Count Type MailThreadCountOutputType
 */
export type MailThreadCountOutputType = {
    messages: number;
};
export type MailThreadCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    messages?: boolean | MailThreadCountOutputTypeCountMessagesArgs;
};
/**
 * MailThreadCountOutputType without action
 */
export type MailThreadCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThreadCountOutputType
     */
    select?: Prisma.MailThreadCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * MailThreadCountOutputType without action
 */
export type MailThreadCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailMessageWhereInput;
};
export type MailThreadSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    threadId?: boolean;
    mailboxId?: boolean;
    subject?: boolean;
    participants?: boolean;
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
    messages?: boolean | Prisma.MailThread$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.MailThreadCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailThread"]>;
export type MailThreadSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    threadId?: boolean;
    mailboxId?: boolean;
    subject?: boolean;
    participants?: boolean;
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailThread"]>;
export type MailThreadSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    threadId?: boolean;
    mailboxId?: boolean;
    subject?: boolean;
    participants?: boolean;
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailThread"]>;
export type MailThreadSelectScalar = {
    threadId?: boolean;
    mailboxId?: boolean;
    subject?: boolean;
    participants?: boolean;
};
export type MailThreadOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"threadId" | "mailboxId" | "subject" | "participants", ExtArgs["result"]["mailThread"]>;
export type MailThreadInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
    messages?: boolean | Prisma.MailThread$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.MailThreadCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MailThreadIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
};
export type MailThreadIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
};
export type $MailThreadPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MailThread";
    objects: {
        mailbox: Prisma.$MailboxConnectionPayload<ExtArgs>;
        messages: Prisma.$MailMessagePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        threadId: string;
        mailboxId: string;
        subject: string | null;
        participants: runtime.JsonValue | null;
    }, ExtArgs["result"]["mailThread"]>;
    composites: {};
};
export type MailThreadGetPayload<S extends boolean | null | undefined | MailThreadDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MailThreadPayload, S>;
export type MailThreadCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MailThreadFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MailThreadCountAggregateInputType | true;
};
export interface MailThreadDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MailThread'];
        meta: {
            name: 'MailThread';
        };
    };
    /**
     * Find zero or one MailThread that matches the filter.
     * @param {MailThreadFindUniqueArgs} args - Arguments to find a MailThread
     * @example
     * // Get one MailThread
     * const mailThread = await prisma.mailThread.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MailThreadFindUniqueArgs>(args: Prisma.SelectSubset<T, MailThreadFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MailThread that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MailThreadFindUniqueOrThrowArgs} args - Arguments to find a MailThread
     * @example
     * // Get one MailThread
     * const mailThread = await prisma.mailThread.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MailThreadFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MailThreadFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailThread that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailThreadFindFirstArgs} args - Arguments to find a MailThread
     * @example
     * // Get one MailThread
     * const mailThread = await prisma.mailThread.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MailThreadFindFirstArgs>(args?: Prisma.SelectSubset<T, MailThreadFindFirstArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailThread that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailThreadFindFirstOrThrowArgs} args - Arguments to find a MailThread
     * @example
     * // Get one MailThread
     * const mailThread = await prisma.mailThread.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MailThreadFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MailThreadFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MailThreads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailThreadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MailThreads
     * const mailThreads = await prisma.mailThread.findMany()
     *
     * // Get first 10 MailThreads
     * const mailThreads = await prisma.mailThread.findMany({ take: 10 })
     *
     * // Only select the `threadId`
     * const mailThreadWithThreadIdOnly = await prisma.mailThread.findMany({ select: { threadId: true } })
     *
     */
    findMany<T extends MailThreadFindManyArgs>(args?: Prisma.SelectSubset<T, MailThreadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MailThread.
     * @param {MailThreadCreateArgs} args - Arguments to create a MailThread.
     * @example
     * // Create one MailThread
     * const MailThread = await prisma.mailThread.create({
     *   data: {
     *     // ... data to create a MailThread
     *   }
     * })
     *
     */
    create<T extends MailThreadCreateArgs>(args: Prisma.SelectSubset<T, MailThreadCreateArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MailThreads.
     * @param {MailThreadCreateManyArgs} args - Arguments to create many MailThreads.
     * @example
     * // Create many MailThreads
     * const mailThread = await prisma.mailThread.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MailThreadCreateManyArgs>(args?: Prisma.SelectSubset<T, MailThreadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MailThreads and returns the data saved in the database.
     * @param {MailThreadCreateManyAndReturnArgs} args - Arguments to create many MailThreads.
     * @example
     * // Create many MailThreads
     * const mailThread = await prisma.mailThread.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MailThreads and only return the `threadId`
     * const mailThreadWithThreadIdOnly = await prisma.mailThread.createManyAndReturn({
     *   select: { threadId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MailThreadCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MailThreadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MailThread.
     * @param {MailThreadDeleteArgs} args - Arguments to delete one MailThread.
     * @example
     * // Delete one MailThread
     * const MailThread = await prisma.mailThread.delete({
     *   where: {
     *     // ... filter to delete one MailThread
     *   }
     * })
     *
     */
    delete<T extends MailThreadDeleteArgs>(args: Prisma.SelectSubset<T, MailThreadDeleteArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MailThread.
     * @param {MailThreadUpdateArgs} args - Arguments to update one MailThread.
     * @example
     * // Update one MailThread
     * const mailThread = await prisma.mailThread.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MailThreadUpdateArgs>(args: Prisma.SelectSubset<T, MailThreadUpdateArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MailThreads.
     * @param {MailThreadDeleteManyArgs} args - Arguments to filter MailThreads to delete.
     * @example
     * // Delete a few MailThreads
     * const { count } = await prisma.mailThread.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MailThreadDeleteManyArgs>(args?: Prisma.SelectSubset<T, MailThreadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailThreads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailThreadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MailThreads
     * const mailThread = await prisma.mailThread.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MailThreadUpdateManyArgs>(args: Prisma.SelectSubset<T, MailThreadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailThreads and returns the data updated in the database.
     * @param {MailThreadUpdateManyAndReturnArgs} args - Arguments to update many MailThreads.
     * @example
     * // Update many MailThreads
     * const mailThread = await prisma.mailThread.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MailThreads and only return the `threadId`
     * const mailThreadWithThreadIdOnly = await prisma.mailThread.updateManyAndReturn({
     *   select: { threadId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends MailThreadUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MailThreadUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MailThread.
     * @param {MailThreadUpsertArgs} args - Arguments to update or create a MailThread.
     * @example
     * // Update or create a MailThread
     * const mailThread = await prisma.mailThread.upsert({
     *   create: {
     *     // ... data to create a MailThread
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MailThread we want to update
     *   }
     * })
     */
    upsert<T extends MailThreadUpsertArgs>(args: Prisma.SelectSubset<T, MailThreadUpsertArgs<ExtArgs>>): Prisma.Prisma__MailThreadClient<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MailThreads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailThreadCountArgs} args - Arguments to filter MailThreads to count.
     * @example
     * // Count the number of MailThreads
     * const count = await prisma.mailThread.count({
     *   where: {
     *     // ... the filter for the MailThreads we want to count
     *   }
     * })
    **/
    count<T extends MailThreadCountArgs>(args?: Prisma.Subset<T, MailThreadCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MailThreadCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MailThread.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailThreadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MailThreadAggregateArgs>(args: Prisma.Subset<T, MailThreadAggregateArgs>): Prisma.PrismaPromise<GetMailThreadAggregateType<T>>;
    /**
     * Group by MailThread.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailThreadGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends MailThreadGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MailThreadGroupByArgs['orderBy'];
    } : {
        orderBy?: MailThreadGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MailThreadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMailThreadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MailThread model
     */
    readonly fields: MailThreadFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MailThread.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MailThreadClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    mailbox<T extends Prisma.MailboxConnectionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailboxConnectionDefaultArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    messages<T extends Prisma.MailThread$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailThread$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the MailThread model
 */
export interface MailThreadFieldRefs {
    readonly threadId: Prisma.FieldRef<"MailThread", 'String'>;
    readonly mailboxId: Prisma.FieldRef<"MailThread", 'String'>;
    readonly subject: Prisma.FieldRef<"MailThread", 'String'>;
    readonly participants: Prisma.FieldRef<"MailThread", 'Json'>;
}
/**
 * MailThread findUnique
 */
export type MailThreadFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * Filter, which MailThread to fetch.
     */
    where: Prisma.MailThreadWhereUniqueInput;
};
/**
 * MailThread findUniqueOrThrow
 */
export type MailThreadFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * Filter, which MailThread to fetch.
     */
    where: Prisma.MailThreadWhereUniqueInput;
};
/**
 * MailThread findFirst
 */
export type MailThreadFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * Filter, which MailThread to fetch.
     */
    where?: Prisma.MailThreadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailThreads to fetch.
     */
    orderBy?: Prisma.MailThreadOrderByWithRelationInput | Prisma.MailThreadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailThreads.
     */
    cursor?: Prisma.MailThreadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailThreads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailThreads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailThreads.
     */
    distinct?: Prisma.MailThreadScalarFieldEnum | Prisma.MailThreadScalarFieldEnum[];
};
/**
 * MailThread findFirstOrThrow
 */
export type MailThreadFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * Filter, which MailThread to fetch.
     */
    where?: Prisma.MailThreadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailThreads to fetch.
     */
    orderBy?: Prisma.MailThreadOrderByWithRelationInput | Prisma.MailThreadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailThreads.
     */
    cursor?: Prisma.MailThreadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailThreads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailThreads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailThreads.
     */
    distinct?: Prisma.MailThreadScalarFieldEnum | Prisma.MailThreadScalarFieldEnum[];
};
/**
 * MailThread findMany
 */
export type MailThreadFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * Filter, which MailThreads to fetch.
     */
    where?: Prisma.MailThreadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailThreads to fetch.
     */
    orderBy?: Prisma.MailThreadOrderByWithRelationInput | Prisma.MailThreadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MailThreads.
     */
    cursor?: Prisma.MailThreadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailThreads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailThreads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailThreads.
     */
    distinct?: Prisma.MailThreadScalarFieldEnum | Prisma.MailThreadScalarFieldEnum[];
};
/**
 * MailThread create
 */
export type MailThreadCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * The data needed to create a MailThread.
     */
    data: Prisma.XOR<Prisma.MailThreadCreateInput, Prisma.MailThreadUncheckedCreateInput>;
};
/**
 * MailThread createMany
 */
export type MailThreadCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MailThreads.
     */
    data: Prisma.MailThreadCreateManyInput | Prisma.MailThreadCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MailThread createManyAndReturn
 */
export type MailThreadCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * The data used to create many MailThreads.
     */
    data: Prisma.MailThreadCreateManyInput | Prisma.MailThreadCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * MailThread update
 */
export type MailThreadUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * The data needed to update a MailThread.
     */
    data: Prisma.XOR<Prisma.MailThreadUpdateInput, Prisma.MailThreadUncheckedUpdateInput>;
    /**
     * Choose, which MailThread to update.
     */
    where: Prisma.MailThreadWhereUniqueInput;
};
/**
 * MailThread updateMany
 */
export type MailThreadUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MailThreads.
     */
    data: Prisma.XOR<Prisma.MailThreadUpdateManyMutationInput, Prisma.MailThreadUncheckedUpdateManyInput>;
    /**
     * Filter which MailThreads to update
     */
    where?: Prisma.MailThreadWhereInput;
    /**
     * Limit how many MailThreads to update.
     */
    limit?: number;
};
/**
 * MailThread updateManyAndReturn
 */
export type MailThreadUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * The data used to update MailThreads.
     */
    data: Prisma.XOR<Prisma.MailThreadUpdateManyMutationInput, Prisma.MailThreadUncheckedUpdateManyInput>;
    /**
     * Filter which MailThreads to update
     */
    where?: Prisma.MailThreadWhereInput;
    /**
     * Limit how many MailThreads to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * MailThread upsert
 */
export type MailThreadUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * The filter to search for the MailThread to update in case it exists.
     */
    where: Prisma.MailThreadWhereUniqueInput;
    /**
     * In case the MailThread found by the `where` argument doesn't exist, create a new MailThread with this data.
     */
    create: Prisma.XOR<Prisma.MailThreadCreateInput, Prisma.MailThreadUncheckedCreateInput>;
    /**
     * In case the MailThread was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MailThreadUpdateInput, Prisma.MailThreadUncheckedUpdateInput>;
};
/**
 * MailThread delete
 */
export type MailThreadDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
    /**
     * Filter which MailThread to delete.
     */
    where: Prisma.MailThreadWhereUniqueInput;
};
/**
 * MailThread deleteMany
 */
export type MailThreadDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailThreads to delete
     */
    where?: Prisma.MailThreadWhereInput;
    /**
     * Limit how many MailThreads to delete.
     */
    limit?: number;
};
/**
 * MailThread.messages
 */
export type MailThread$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailMessage
     */
    select?: Prisma.MailMessageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailMessage
     */
    omit?: Prisma.MailMessageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailMessageInclude<ExtArgs> | null;
    where?: Prisma.MailMessageWhereInput;
    orderBy?: Prisma.MailMessageOrderByWithRelationInput | Prisma.MailMessageOrderByWithRelationInput[];
    cursor?: Prisma.MailMessageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MailMessageScalarFieldEnum | Prisma.MailMessageScalarFieldEnum[];
};
/**
 * MailThread without action
 */
export type MailThreadDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailThread
     */
    select?: Prisma.MailThreadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailThread
     */
    omit?: Prisma.MailThreadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailThreadInclude<ExtArgs> | null;
};
