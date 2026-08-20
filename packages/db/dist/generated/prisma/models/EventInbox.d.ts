import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model EventInbox
 *
 */
export type EventInboxModel = runtime.Types.Result.DefaultSelection<Prisma.$EventInboxPayload>;
export type AggregateEventInbox = {
    _count: EventInboxCountAggregateOutputType | null;
    _min: EventInboxMinAggregateOutputType | null;
    _max: EventInboxMaxAggregateOutputType | null;
};
export type EventInboxMinAggregateOutputType = {
    eventId: string | null;
    source: string | null;
    eventType: string | null;
    dedupeKey: string | null;
    payloadRef: string | null;
    rawHash: string | null;
    receivedAt: Date | null;
    verifiedAt: Date | null;
    state: $Enums.EventState | null;
};
export type EventInboxMaxAggregateOutputType = {
    eventId: string | null;
    source: string | null;
    eventType: string | null;
    dedupeKey: string | null;
    payloadRef: string | null;
    rawHash: string | null;
    receivedAt: Date | null;
    verifiedAt: Date | null;
    state: $Enums.EventState | null;
};
export type EventInboxCountAggregateOutputType = {
    eventId: number;
    source: number;
    eventType: number;
    dedupeKey: number;
    payload: number;
    payloadRef: number;
    rawHash: number;
    receivedAt: number;
    verifiedAt: number;
    state: number;
    _all: number;
};
export type EventInboxMinAggregateInputType = {
    eventId?: true;
    source?: true;
    eventType?: true;
    dedupeKey?: true;
    payloadRef?: true;
    rawHash?: true;
    receivedAt?: true;
    verifiedAt?: true;
    state?: true;
};
export type EventInboxMaxAggregateInputType = {
    eventId?: true;
    source?: true;
    eventType?: true;
    dedupeKey?: true;
    payloadRef?: true;
    rawHash?: true;
    receivedAt?: true;
    verifiedAt?: true;
    state?: true;
};
export type EventInboxCountAggregateInputType = {
    eventId?: true;
    source?: true;
    eventType?: true;
    dedupeKey?: true;
    payload?: true;
    payloadRef?: true;
    rawHash?: true;
    receivedAt?: true;
    verifiedAt?: true;
    state?: true;
    _all?: true;
};
export type EventInboxAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which EventInbox to aggregate.
     */
    where?: Prisma.EventInboxWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EventInboxes to fetch.
     */
    orderBy?: Prisma.EventInboxOrderByWithRelationInput | Prisma.EventInboxOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.EventInboxWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EventInboxes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EventInboxes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned EventInboxes
    **/
    _count?: true | EventInboxCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EventInboxMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EventInboxMaxAggregateInputType;
};
export type GetEventInboxAggregateType<T extends EventInboxAggregateArgs> = {
    [P in keyof T & keyof AggregateEventInbox]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEventInbox[P]> : Prisma.GetScalarType<T[P], AggregateEventInbox[P]>;
};
export type EventInboxGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventInboxWhereInput;
    orderBy?: Prisma.EventInboxOrderByWithAggregationInput | Prisma.EventInboxOrderByWithAggregationInput[];
    by: Prisma.EventInboxScalarFieldEnum[] | Prisma.EventInboxScalarFieldEnum;
    having?: Prisma.EventInboxScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EventInboxCountAggregateInputType | true;
    _min?: EventInboxMinAggregateInputType;
    _max?: EventInboxMaxAggregateInputType;
};
export type EventInboxGroupByOutputType = {
    eventId: string;
    source: string;
    eventType: string;
    dedupeKey: string;
    payload: runtime.JsonValue | null;
    payloadRef: string | null;
    rawHash: string;
    receivedAt: Date;
    verifiedAt: Date | null;
    state: $Enums.EventState;
    _count: EventInboxCountAggregateOutputType | null;
    _min: EventInboxMinAggregateOutputType | null;
    _max: EventInboxMaxAggregateOutputType | null;
};
export type GetEventInboxGroupByPayload<T extends EventInboxGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EventInboxGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EventInboxGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EventInboxGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EventInboxGroupByOutputType[P]>;
}>>;
export type EventInboxWhereInput = {
    AND?: Prisma.EventInboxWhereInput | Prisma.EventInboxWhereInput[];
    OR?: Prisma.EventInboxWhereInput[];
    NOT?: Prisma.EventInboxWhereInput | Prisma.EventInboxWhereInput[];
    eventId?: Prisma.StringFilter<"EventInbox"> | string;
    source?: Prisma.StringFilter<"EventInbox"> | string;
    eventType?: Prisma.StringFilter<"EventInbox"> | string;
    dedupeKey?: Prisma.StringFilter<"EventInbox"> | string;
    payload?: Prisma.JsonNullableFilter<"EventInbox">;
    payloadRef?: Prisma.StringNullableFilter<"EventInbox"> | string | null;
    rawHash?: Prisma.StringFilter<"EventInbox"> | string;
    receivedAt?: Prisma.DateTimeFilter<"EventInbox"> | Date | string;
    verifiedAt?: Prisma.DateTimeNullableFilter<"EventInbox"> | Date | string | null;
    state?: Prisma.EnumEventStateFilter<"EventInbox"> | $Enums.EventState;
    run?: Prisma.XOR<Prisma.AgentRunNullableScalarRelationFilter, Prisma.AgentRunWhereInput> | null;
};
export type EventInboxOrderByWithRelationInput = {
    eventId?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payload?: Prisma.SortOrderInput | Prisma.SortOrder;
    payloadRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    state?: Prisma.SortOrder;
    run?: Prisma.AgentRunOrderByWithRelationInput;
};
export type EventInboxWhereUniqueInput = Prisma.AtLeast<{
    eventId?: string;
    source_dedupeKey?: Prisma.EventInboxSourceDedupeKeyCompoundUniqueInput;
    AND?: Prisma.EventInboxWhereInput | Prisma.EventInboxWhereInput[];
    OR?: Prisma.EventInboxWhereInput[];
    NOT?: Prisma.EventInboxWhereInput | Prisma.EventInboxWhereInput[];
    source?: Prisma.StringFilter<"EventInbox"> | string;
    eventType?: Prisma.StringFilter<"EventInbox"> | string;
    dedupeKey?: Prisma.StringFilter<"EventInbox"> | string;
    payload?: Prisma.JsonNullableFilter<"EventInbox">;
    payloadRef?: Prisma.StringNullableFilter<"EventInbox"> | string | null;
    rawHash?: Prisma.StringFilter<"EventInbox"> | string;
    receivedAt?: Prisma.DateTimeFilter<"EventInbox"> | Date | string;
    verifiedAt?: Prisma.DateTimeNullableFilter<"EventInbox"> | Date | string | null;
    state?: Prisma.EnumEventStateFilter<"EventInbox"> | $Enums.EventState;
    run?: Prisma.XOR<Prisma.AgentRunNullableScalarRelationFilter, Prisma.AgentRunWhereInput> | null;
}, "eventId" | "source_dedupeKey">;
export type EventInboxOrderByWithAggregationInput = {
    eventId?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payload?: Prisma.SortOrderInput | Prisma.SortOrder;
    payloadRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    state?: Prisma.SortOrder;
    _count?: Prisma.EventInboxCountOrderByAggregateInput;
    _max?: Prisma.EventInboxMaxOrderByAggregateInput;
    _min?: Prisma.EventInboxMinOrderByAggregateInput;
};
export type EventInboxScalarWhereWithAggregatesInput = {
    AND?: Prisma.EventInboxScalarWhereWithAggregatesInput | Prisma.EventInboxScalarWhereWithAggregatesInput[];
    OR?: Prisma.EventInboxScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EventInboxScalarWhereWithAggregatesInput | Prisma.EventInboxScalarWhereWithAggregatesInput[];
    eventId?: Prisma.StringWithAggregatesFilter<"EventInbox"> | string;
    source?: Prisma.StringWithAggregatesFilter<"EventInbox"> | string;
    eventType?: Prisma.StringWithAggregatesFilter<"EventInbox"> | string;
    dedupeKey?: Prisma.StringWithAggregatesFilter<"EventInbox"> | string;
    payload?: Prisma.JsonNullableWithAggregatesFilter<"EventInbox">;
    payloadRef?: Prisma.StringNullableWithAggregatesFilter<"EventInbox"> | string | null;
    rawHash?: Prisma.StringWithAggregatesFilter<"EventInbox"> | string;
    receivedAt?: Prisma.DateTimeWithAggregatesFilter<"EventInbox"> | Date | string;
    verifiedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"EventInbox"> | Date | string | null;
    state?: Prisma.EnumEventStateWithAggregatesFilter<"EventInbox"> | $Enums.EventState;
};
export type EventInboxCreateInput = {
    eventId?: string;
    source: string;
    eventType: string;
    dedupeKey: string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: string | null;
    rawHash: string;
    receivedAt?: Date | string;
    verifiedAt?: Date | string | null;
    state?: $Enums.EventState;
    run?: Prisma.AgentRunCreateNestedOneWithoutEventInput;
};
export type EventInboxUncheckedCreateInput = {
    eventId?: string;
    source: string;
    eventType: string;
    dedupeKey: string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: string | null;
    rawHash: string;
    receivedAt?: Date | string;
    verifiedAt?: Date | string | null;
    state?: $Enums.EventState;
    run?: Prisma.AgentRunUncheckedCreateNestedOneWithoutEventInput;
};
export type EventInboxUpdateInput = {
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    state?: Prisma.EnumEventStateFieldUpdateOperationsInput | $Enums.EventState;
    run?: Prisma.AgentRunUpdateOneWithoutEventNestedInput;
};
export type EventInboxUncheckedUpdateInput = {
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    state?: Prisma.EnumEventStateFieldUpdateOperationsInput | $Enums.EventState;
    run?: Prisma.AgentRunUncheckedUpdateOneWithoutEventNestedInput;
};
export type EventInboxCreateManyInput = {
    eventId?: string;
    source: string;
    eventType: string;
    dedupeKey: string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: string | null;
    rawHash: string;
    receivedAt?: Date | string;
    verifiedAt?: Date | string | null;
    state?: $Enums.EventState;
};
export type EventInboxUpdateManyMutationInput = {
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    state?: Prisma.EnumEventStateFieldUpdateOperationsInput | $Enums.EventState;
};
export type EventInboxUncheckedUpdateManyInput = {
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    state?: Prisma.EnumEventStateFieldUpdateOperationsInput | $Enums.EventState;
};
export type EventInboxSourceDedupeKeyCompoundUniqueInput = {
    source: string;
    dedupeKey: string;
};
export type EventInboxCountOrderByAggregateInput = {
    eventId?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    payloadRef?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
};
export type EventInboxMaxOrderByAggregateInput = {
    eventId?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payloadRef?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
};
export type EventInboxMinOrderByAggregateInput = {
    eventId?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payloadRef?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
};
export type EventInboxScalarRelationFilter = {
    is?: Prisma.EventInboxWhereInput;
    isNot?: Prisma.EventInboxWhereInput;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type EnumEventStateFieldUpdateOperationsInput = {
    set?: $Enums.EventState;
};
export type EventInboxCreateNestedOneWithoutRunInput = {
    create?: Prisma.XOR<Prisma.EventInboxCreateWithoutRunInput, Prisma.EventInboxUncheckedCreateWithoutRunInput>;
    connectOrCreate?: Prisma.EventInboxCreateOrConnectWithoutRunInput;
    connect?: Prisma.EventInboxWhereUniqueInput;
};
export type EventInboxUpdateOneRequiredWithoutRunNestedInput = {
    create?: Prisma.XOR<Prisma.EventInboxCreateWithoutRunInput, Prisma.EventInboxUncheckedCreateWithoutRunInput>;
    connectOrCreate?: Prisma.EventInboxCreateOrConnectWithoutRunInput;
    upsert?: Prisma.EventInboxUpsertWithoutRunInput;
    connect?: Prisma.EventInboxWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EventInboxUpdateToOneWithWhereWithoutRunInput, Prisma.EventInboxUpdateWithoutRunInput>, Prisma.EventInboxUncheckedUpdateWithoutRunInput>;
};
export type EventInboxCreateWithoutRunInput = {
    eventId?: string;
    source: string;
    eventType: string;
    dedupeKey: string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: string | null;
    rawHash: string;
    receivedAt?: Date | string;
    verifiedAt?: Date | string | null;
    state?: $Enums.EventState;
};
export type EventInboxUncheckedCreateWithoutRunInput = {
    eventId?: string;
    source: string;
    eventType: string;
    dedupeKey: string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: string | null;
    rawHash: string;
    receivedAt?: Date | string;
    verifiedAt?: Date | string | null;
    state?: $Enums.EventState;
};
export type EventInboxCreateOrConnectWithoutRunInput = {
    where: Prisma.EventInboxWhereUniqueInput;
    create: Prisma.XOR<Prisma.EventInboxCreateWithoutRunInput, Prisma.EventInboxUncheckedCreateWithoutRunInput>;
};
export type EventInboxUpsertWithoutRunInput = {
    update: Prisma.XOR<Prisma.EventInboxUpdateWithoutRunInput, Prisma.EventInboxUncheckedUpdateWithoutRunInput>;
    create: Prisma.XOR<Prisma.EventInboxCreateWithoutRunInput, Prisma.EventInboxUncheckedCreateWithoutRunInput>;
    where?: Prisma.EventInboxWhereInput;
};
export type EventInboxUpdateToOneWithWhereWithoutRunInput = {
    where?: Prisma.EventInboxWhereInput;
    data: Prisma.XOR<Prisma.EventInboxUpdateWithoutRunInput, Prisma.EventInboxUncheckedUpdateWithoutRunInput>;
};
export type EventInboxUpdateWithoutRunInput = {
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    state?: Prisma.EnumEventStateFieldUpdateOperationsInput | $Enums.EventState;
};
export type EventInboxUncheckedUpdateWithoutRunInput = {
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    payloadRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    state?: Prisma.EnumEventStateFieldUpdateOperationsInput | $Enums.EventState;
};
export type EventInboxSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    eventId?: boolean;
    source?: boolean;
    eventType?: boolean;
    dedupeKey?: boolean;
    payload?: boolean;
    payloadRef?: boolean;
    rawHash?: boolean;
    receivedAt?: boolean;
    verifiedAt?: boolean;
    state?: boolean;
    run?: boolean | Prisma.EventInbox$runArgs<ExtArgs>;
}, ExtArgs["result"]["eventInbox"]>;
export type EventInboxSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    eventId?: boolean;
    source?: boolean;
    eventType?: boolean;
    dedupeKey?: boolean;
    payload?: boolean;
    payloadRef?: boolean;
    rawHash?: boolean;
    receivedAt?: boolean;
    verifiedAt?: boolean;
    state?: boolean;
}, ExtArgs["result"]["eventInbox"]>;
export type EventInboxSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    eventId?: boolean;
    source?: boolean;
    eventType?: boolean;
    dedupeKey?: boolean;
    payload?: boolean;
    payloadRef?: boolean;
    rawHash?: boolean;
    receivedAt?: boolean;
    verifiedAt?: boolean;
    state?: boolean;
}, ExtArgs["result"]["eventInbox"]>;
export type EventInboxSelectScalar = {
    eventId?: boolean;
    source?: boolean;
    eventType?: boolean;
    dedupeKey?: boolean;
    payload?: boolean;
    payloadRef?: boolean;
    rawHash?: boolean;
    receivedAt?: boolean;
    verifiedAt?: boolean;
    state?: boolean;
};
export type EventInboxOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"eventId" | "source" | "eventType" | "dedupeKey" | "payload" | "payloadRef" | "rawHash" | "receivedAt" | "verifiedAt" | "state", ExtArgs["result"]["eventInbox"]>;
export type EventInboxInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    run?: boolean | Prisma.EventInbox$runArgs<ExtArgs>;
};
export type EventInboxIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type EventInboxIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $EventInboxPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EventInbox";
    objects: {
        run: Prisma.$AgentRunPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        eventId: string;
        source: string;
        eventType: string;
        dedupeKey: string;
        payload: runtime.JsonValue | null;
        payloadRef: string | null;
        rawHash: string;
        receivedAt: Date;
        verifiedAt: Date | null;
        state: $Enums.EventState;
    }, ExtArgs["result"]["eventInbox"]>;
    composites: {};
};
export type EventInboxGetPayload<S extends boolean | null | undefined | EventInboxDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EventInboxPayload, S>;
export type EventInboxCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EventInboxFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EventInboxCountAggregateInputType | true;
};
export interface EventInboxDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EventInbox'];
        meta: {
            name: 'EventInbox';
        };
    };
    /**
     * Find zero or one EventInbox that matches the filter.
     * @param {EventInboxFindUniqueArgs} args - Arguments to find a EventInbox
     * @example
     * // Get one EventInbox
     * const eventInbox = await prisma.eventInbox.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EventInboxFindUniqueArgs>(args: Prisma.SelectSubset<T, EventInboxFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one EventInbox that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EventInboxFindUniqueOrThrowArgs} args - Arguments to find a EventInbox
     * @example
     * // Get one EventInbox
     * const eventInbox = await prisma.eventInbox.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EventInboxFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EventInboxFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first EventInbox that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventInboxFindFirstArgs} args - Arguments to find a EventInbox
     * @example
     * // Get one EventInbox
     * const eventInbox = await prisma.eventInbox.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EventInboxFindFirstArgs>(args?: Prisma.SelectSubset<T, EventInboxFindFirstArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first EventInbox that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventInboxFindFirstOrThrowArgs} args - Arguments to find a EventInbox
     * @example
     * // Get one EventInbox
     * const eventInbox = await prisma.eventInbox.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EventInboxFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EventInboxFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more EventInboxes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventInboxFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EventInboxes
     * const eventInboxes = await prisma.eventInbox.findMany()
     *
     * // Get first 10 EventInboxes
     * const eventInboxes = await prisma.eventInbox.findMany({ take: 10 })
     *
     * // Only select the `eventId`
     * const eventInboxWithEventIdOnly = await prisma.eventInbox.findMany({ select: { eventId: true } })
     *
     */
    findMany<T extends EventInboxFindManyArgs>(args?: Prisma.SelectSubset<T, EventInboxFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a EventInbox.
     * @param {EventInboxCreateArgs} args - Arguments to create a EventInbox.
     * @example
     * // Create one EventInbox
     * const EventInbox = await prisma.eventInbox.create({
     *   data: {
     *     // ... data to create a EventInbox
     *   }
     * })
     *
     */
    create<T extends EventInboxCreateArgs>(args: Prisma.SelectSubset<T, EventInboxCreateArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many EventInboxes.
     * @param {EventInboxCreateManyArgs} args - Arguments to create many EventInboxes.
     * @example
     * // Create many EventInboxes
     * const eventInbox = await prisma.eventInbox.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends EventInboxCreateManyArgs>(args?: Prisma.SelectSubset<T, EventInboxCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many EventInboxes and returns the data saved in the database.
     * @param {EventInboxCreateManyAndReturnArgs} args - Arguments to create many EventInboxes.
     * @example
     * // Create many EventInboxes
     * const eventInbox = await prisma.eventInbox.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many EventInboxes and only return the `eventId`
     * const eventInboxWithEventIdOnly = await prisma.eventInbox.createManyAndReturn({
     *   select: { eventId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends EventInboxCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EventInboxCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a EventInbox.
     * @param {EventInboxDeleteArgs} args - Arguments to delete one EventInbox.
     * @example
     * // Delete one EventInbox
     * const EventInbox = await prisma.eventInbox.delete({
     *   where: {
     *     // ... filter to delete one EventInbox
     *   }
     * })
     *
     */
    delete<T extends EventInboxDeleteArgs>(args: Prisma.SelectSubset<T, EventInboxDeleteArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one EventInbox.
     * @param {EventInboxUpdateArgs} args - Arguments to update one EventInbox.
     * @example
     * // Update one EventInbox
     * const eventInbox = await prisma.eventInbox.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends EventInboxUpdateArgs>(args: Prisma.SelectSubset<T, EventInboxUpdateArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more EventInboxes.
     * @param {EventInboxDeleteManyArgs} args - Arguments to filter EventInboxes to delete.
     * @example
     * // Delete a few EventInboxes
     * const { count } = await prisma.eventInbox.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends EventInboxDeleteManyArgs>(args?: Prisma.SelectSubset<T, EventInboxDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more EventInboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventInboxUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EventInboxes
     * const eventInbox = await prisma.eventInbox.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends EventInboxUpdateManyArgs>(args: Prisma.SelectSubset<T, EventInboxUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more EventInboxes and returns the data updated in the database.
     * @param {EventInboxUpdateManyAndReturnArgs} args - Arguments to update many EventInboxes.
     * @example
     * // Update many EventInboxes
     * const eventInbox = await prisma.eventInbox.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more EventInboxes and only return the `eventId`
     * const eventInboxWithEventIdOnly = await prisma.eventInbox.updateManyAndReturn({
     *   select: { eventId: true },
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
    updateManyAndReturn<T extends EventInboxUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EventInboxUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one EventInbox.
     * @param {EventInboxUpsertArgs} args - Arguments to update or create a EventInbox.
     * @example
     * // Update or create a EventInbox
     * const eventInbox = await prisma.eventInbox.upsert({
     *   create: {
     *     // ... data to create a EventInbox
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EventInbox we want to update
     *   }
     * })
     */
    upsert<T extends EventInboxUpsertArgs>(args: Prisma.SelectSubset<T, EventInboxUpsertArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of EventInboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventInboxCountArgs} args - Arguments to filter EventInboxes to count.
     * @example
     * // Count the number of EventInboxes
     * const count = await prisma.eventInbox.count({
     *   where: {
     *     // ... the filter for the EventInboxes we want to count
     *   }
     * })
    **/
    count<T extends EventInboxCountArgs>(args?: Prisma.Subset<T, EventInboxCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EventInboxCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a EventInbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventInboxAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EventInboxAggregateArgs>(args: Prisma.Subset<T, EventInboxAggregateArgs>): Prisma.PrismaPromise<GetEventInboxAggregateType<T>>;
    /**
     * Group by EventInbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventInboxGroupByArgs} args - Group by arguments.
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
    groupBy<T extends EventInboxGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EventInboxGroupByArgs['orderBy'];
    } : {
        orderBy?: EventInboxGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EventInboxGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventInboxGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the EventInbox model
     */
    readonly fields: EventInboxFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for EventInbox.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__EventInboxClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    run<T extends Prisma.EventInbox$runArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EventInbox$runArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the EventInbox model
 */
export interface EventInboxFieldRefs {
    readonly eventId: Prisma.FieldRef<"EventInbox", 'String'>;
    readonly source: Prisma.FieldRef<"EventInbox", 'String'>;
    readonly eventType: Prisma.FieldRef<"EventInbox", 'String'>;
    readonly dedupeKey: Prisma.FieldRef<"EventInbox", 'String'>;
    readonly payload: Prisma.FieldRef<"EventInbox", 'Json'>;
    readonly payloadRef: Prisma.FieldRef<"EventInbox", 'String'>;
    readonly rawHash: Prisma.FieldRef<"EventInbox", 'String'>;
    readonly receivedAt: Prisma.FieldRef<"EventInbox", 'DateTime'>;
    readonly verifiedAt: Prisma.FieldRef<"EventInbox", 'DateTime'>;
    readonly state: Prisma.FieldRef<"EventInbox", 'EventState'>;
}
/**
 * EventInbox findUnique
 */
export type EventInboxFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * Filter, which EventInbox to fetch.
     */
    where: Prisma.EventInboxWhereUniqueInput;
};
/**
 * EventInbox findUniqueOrThrow
 */
export type EventInboxFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * Filter, which EventInbox to fetch.
     */
    where: Prisma.EventInboxWhereUniqueInput;
};
/**
 * EventInbox findFirst
 */
export type EventInboxFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * Filter, which EventInbox to fetch.
     */
    where?: Prisma.EventInboxWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EventInboxes to fetch.
     */
    orderBy?: Prisma.EventInboxOrderByWithRelationInput | Prisma.EventInboxOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EventInboxes.
     */
    cursor?: Prisma.EventInboxWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EventInboxes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EventInboxes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EventInboxes.
     */
    distinct?: Prisma.EventInboxScalarFieldEnum | Prisma.EventInboxScalarFieldEnum[];
};
/**
 * EventInbox findFirstOrThrow
 */
export type EventInboxFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * Filter, which EventInbox to fetch.
     */
    where?: Prisma.EventInboxWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EventInboxes to fetch.
     */
    orderBy?: Prisma.EventInboxOrderByWithRelationInput | Prisma.EventInboxOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EventInboxes.
     */
    cursor?: Prisma.EventInboxWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EventInboxes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EventInboxes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EventInboxes.
     */
    distinct?: Prisma.EventInboxScalarFieldEnum | Prisma.EventInboxScalarFieldEnum[];
};
/**
 * EventInbox findMany
 */
export type EventInboxFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * Filter, which EventInboxes to fetch.
     */
    where?: Prisma.EventInboxWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EventInboxes to fetch.
     */
    orderBy?: Prisma.EventInboxOrderByWithRelationInput | Prisma.EventInboxOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing EventInboxes.
     */
    cursor?: Prisma.EventInboxWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EventInboxes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EventInboxes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EventInboxes.
     */
    distinct?: Prisma.EventInboxScalarFieldEnum | Prisma.EventInboxScalarFieldEnum[];
};
/**
 * EventInbox create
 */
export type EventInboxCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * The data needed to create a EventInbox.
     */
    data: Prisma.XOR<Prisma.EventInboxCreateInput, Prisma.EventInboxUncheckedCreateInput>;
};
/**
 * EventInbox createMany
 */
export type EventInboxCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many EventInboxes.
     */
    data: Prisma.EventInboxCreateManyInput | Prisma.EventInboxCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * EventInbox createManyAndReturn
 */
export type EventInboxCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * The data used to create many EventInboxes.
     */
    data: Prisma.EventInboxCreateManyInput | Prisma.EventInboxCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * EventInbox update
 */
export type EventInboxUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * The data needed to update a EventInbox.
     */
    data: Prisma.XOR<Prisma.EventInboxUpdateInput, Prisma.EventInboxUncheckedUpdateInput>;
    /**
     * Choose, which EventInbox to update.
     */
    where: Prisma.EventInboxWhereUniqueInput;
};
/**
 * EventInbox updateMany
 */
export type EventInboxUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update EventInboxes.
     */
    data: Prisma.XOR<Prisma.EventInboxUpdateManyMutationInput, Prisma.EventInboxUncheckedUpdateManyInput>;
    /**
     * Filter which EventInboxes to update
     */
    where?: Prisma.EventInboxWhereInput;
    /**
     * Limit how many EventInboxes to update.
     */
    limit?: number;
};
/**
 * EventInbox updateManyAndReturn
 */
export type EventInboxUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * The data used to update EventInboxes.
     */
    data: Prisma.XOR<Prisma.EventInboxUpdateManyMutationInput, Prisma.EventInboxUncheckedUpdateManyInput>;
    /**
     * Filter which EventInboxes to update
     */
    where?: Prisma.EventInboxWhereInput;
    /**
     * Limit how many EventInboxes to update.
     */
    limit?: number;
};
/**
 * EventInbox upsert
 */
export type EventInboxUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * The filter to search for the EventInbox to update in case it exists.
     */
    where: Prisma.EventInboxWhereUniqueInput;
    /**
     * In case the EventInbox found by the `where` argument doesn't exist, create a new EventInbox with this data.
     */
    create: Prisma.XOR<Prisma.EventInboxCreateInput, Prisma.EventInboxUncheckedCreateInput>;
    /**
     * In case the EventInbox was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.EventInboxUpdateInput, Prisma.EventInboxUncheckedUpdateInput>;
};
/**
 * EventInbox delete
 */
export type EventInboxDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
    /**
     * Filter which EventInbox to delete.
     */
    where: Prisma.EventInboxWhereUniqueInput;
};
/**
 * EventInbox deleteMany
 */
export type EventInboxDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which EventInboxes to delete
     */
    where?: Prisma.EventInboxWhereInput;
    /**
     * Limit how many EventInboxes to delete.
     */
    limit?: number;
};
/**
 * EventInbox.run
 */
export type EventInbox$runArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: Prisma.AgentRunSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: Prisma.AgentRunOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentRunInclude<ExtArgs> | null;
    where?: Prisma.AgentRunWhereInput;
};
/**
 * EventInbox without action
 */
export type EventInboxDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventInbox
     */
    select?: Prisma.EventInboxSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EventInbox
     */
    omit?: Prisma.EventInboxOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EventInboxInclude<ExtArgs> | null;
};
