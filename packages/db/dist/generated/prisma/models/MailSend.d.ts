import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MailSend
 *
 */
export type MailSendModel = runtime.Types.Result.DefaultSelection<Prisma.$MailSendPayload>;
export type AggregateMailSend = {
    _count: MailSendCountAggregateOutputType | null;
    _min: MailSendMinAggregateOutputType | null;
    _max: MailSendMaxAggregateOutputType | null;
};
export type MailSendMinAggregateOutputType = {
    sendId: string | null;
    draftId: string | null;
    actionHash: string | null;
    sentAt: Date | null;
    verifiedState: string | null;
};
export type MailSendMaxAggregateOutputType = {
    sendId: string | null;
    draftId: string | null;
    actionHash: string | null;
    sentAt: Date | null;
    verifiedState: string | null;
};
export type MailSendCountAggregateOutputType = {
    sendId: number;
    draftId: number;
    actionHash: number;
    providerResult: number;
    sentAt: number;
    verifiedState: number;
    _all: number;
};
export type MailSendMinAggregateInputType = {
    sendId?: true;
    draftId?: true;
    actionHash?: true;
    sentAt?: true;
    verifiedState?: true;
};
export type MailSendMaxAggregateInputType = {
    sendId?: true;
    draftId?: true;
    actionHash?: true;
    sentAt?: true;
    verifiedState?: true;
};
export type MailSendCountAggregateInputType = {
    sendId?: true;
    draftId?: true;
    actionHash?: true;
    providerResult?: true;
    sentAt?: true;
    verifiedState?: true;
    _all?: true;
};
export type MailSendAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailSend to aggregate.
     */
    where?: Prisma.MailSendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailSends to fetch.
     */
    orderBy?: Prisma.MailSendOrderByWithRelationInput | Prisma.MailSendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MailSendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailSends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailSends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MailSends
    **/
    _count?: true | MailSendCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MailSendMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MailSendMaxAggregateInputType;
};
export type GetMailSendAggregateType<T extends MailSendAggregateArgs> = {
    [P in keyof T & keyof AggregateMailSend]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMailSend[P]> : Prisma.GetScalarType<T[P], AggregateMailSend[P]>;
};
export type MailSendGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailSendWhereInput;
    orderBy?: Prisma.MailSendOrderByWithAggregationInput | Prisma.MailSendOrderByWithAggregationInput[];
    by: Prisma.MailSendScalarFieldEnum[] | Prisma.MailSendScalarFieldEnum;
    having?: Prisma.MailSendScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MailSendCountAggregateInputType | true;
    _min?: MailSendMinAggregateInputType;
    _max?: MailSendMaxAggregateInputType;
};
export type MailSendGroupByOutputType = {
    sendId: string;
    draftId: string;
    actionHash: string;
    providerResult: runtime.JsonValue | null;
    sentAt: Date | null;
    verifiedState: string;
    _count: MailSendCountAggregateOutputType | null;
    _min: MailSendMinAggregateOutputType | null;
    _max: MailSendMaxAggregateOutputType | null;
};
export type GetMailSendGroupByPayload<T extends MailSendGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MailSendGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MailSendGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MailSendGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MailSendGroupByOutputType[P]>;
}>>;
export type MailSendWhereInput = {
    AND?: Prisma.MailSendWhereInput | Prisma.MailSendWhereInput[];
    OR?: Prisma.MailSendWhereInput[];
    NOT?: Prisma.MailSendWhereInput | Prisma.MailSendWhereInput[];
    sendId?: Prisma.StringFilter<"MailSend"> | string;
    draftId?: Prisma.StringFilter<"MailSend"> | string;
    actionHash?: Prisma.StringFilter<"MailSend"> | string;
    providerResult?: Prisma.JsonNullableFilter<"MailSend">;
    sentAt?: Prisma.DateTimeNullableFilter<"MailSend"> | Date | string | null;
    verifiedState?: Prisma.StringFilter<"MailSend"> | string;
    draft?: Prisma.XOR<Prisma.MailDraftScalarRelationFilter, Prisma.MailDraftWhereInput>;
};
export type MailSendOrderByWithRelationInput = {
    sendId?: Prisma.SortOrder;
    draftId?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    providerResult?: Prisma.SortOrderInput | Prisma.SortOrder;
    sentAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    verifiedState?: Prisma.SortOrder;
    draft?: Prisma.MailDraftOrderByWithRelationInput;
};
export type MailSendWhereUniqueInput = Prisma.AtLeast<{
    sendId?: string;
    AND?: Prisma.MailSendWhereInput | Prisma.MailSendWhereInput[];
    OR?: Prisma.MailSendWhereInput[];
    NOT?: Prisma.MailSendWhereInput | Prisma.MailSendWhereInput[];
    draftId?: Prisma.StringFilter<"MailSend"> | string;
    actionHash?: Prisma.StringFilter<"MailSend"> | string;
    providerResult?: Prisma.JsonNullableFilter<"MailSend">;
    sentAt?: Prisma.DateTimeNullableFilter<"MailSend"> | Date | string | null;
    verifiedState?: Prisma.StringFilter<"MailSend"> | string;
    draft?: Prisma.XOR<Prisma.MailDraftScalarRelationFilter, Prisma.MailDraftWhereInput>;
}, "sendId">;
export type MailSendOrderByWithAggregationInput = {
    sendId?: Prisma.SortOrder;
    draftId?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    providerResult?: Prisma.SortOrderInput | Prisma.SortOrder;
    sentAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    verifiedState?: Prisma.SortOrder;
    _count?: Prisma.MailSendCountOrderByAggregateInput;
    _max?: Prisma.MailSendMaxOrderByAggregateInput;
    _min?: Prisma.MailSendMinOrderByAggregateInput;
};
export type MailSendScalarWhereWithAggregatesInput = {
    AND?: Prisma.MailSendScalarWhereWithAggregatesInput | Prisma.MailSendScalarWhereWithAggregatesInput[];
    OR?: Prisma.MailSendScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MailSendScalarWhereWithAggregatesInput | Prisma.MailSendScalarWhereWithAggregatesInput[];
    sendId?: Prisma.StringWithAggregatesFilter<"MailSend"> | string;
    draftId?: Prisma.StringWithAggregatesFilter<"MailSend"> | string;
    actionHash?: Prisma.StringWithAggregatesFilter<"MailSend"> | string;
    providerResult?: Prisma.JsonNullableWithAggregatesFilter<"MailSend">;
    sentAt?: Prisma.DateTimeNullableWithAggregatesFilter<"MailSend"> | Date | string | null;
    verifiedState?: Prisma.StringWithAggregatesFilter<"MailSend"> | string;
};
export type MailSendCreateInput = {
    sendId?: string;
    actionHash: string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Date | string | null;
    verifiedState?: string;
    draft: Prisma.MailDraftCreateNestedOneWithoutSendsInput;
};
export type MailSendUncheckedCreateInput = {
    sendId?: string;
    draftId: string;
    actionHash: string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Date | string | null;
    verifiedState?: string;
};
export type MailSendUpdateInput = {
    sendId?: Prisma.StringFieldUpdateOperationsInput | string;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedState?: Prisma.StringFieldUpdateOperationsInput | string;
    draft?: Prisma.MailDraftUpdateOneRequiredWithoutSendsNestedInput;
};
export type MailSendUncheckedUpdateInput = {
    sendId?: Prisma.StringFieldUpdateOperationsInput | string;
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedState?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailSendCreateManyInput = {
    sendId?: string;
    draftId: string;
    actionHash: string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Date | string | null;
    verifiedState?: string;
};
export type MailSendUpdateManyMutationInput = {
    sendId?: Prisma.StringFieldUpdateOperationsInput | string;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedState?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailSendUncheckedUpdateManyInput = {
    sendId?: Prisma.StringFieldUpdateOperationsInput | string;
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedState?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailSendListRelationFilter = {
    every?: Prisma.MailSendWhereInput;
    some?: Prisma.MailSendWhereInput;
    none?: Prisma.MailSendWhereInput;
};
export type MailSendOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MailSendCountOrderByAggregateInput = {
    sendId?: Prisma.SortOrder;
    draftId?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    providerResult?: Prisma.SortOrder;
    sentAt?: Prisma.SortOrder;
    verifiedState?: Prisma.SortOrder;
};
export type MailSendMaxOrderByAggregateInput = {
    sendId?: Prisma.SortOrder;
    draftId?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    sentAt?: Prisma.SortOrder;
    verifiedState?: Prisma.SortOrder;
};
export type MailSendMinOrderByAggregateInput = {
    sendId?: Prisma.SortOrder;
    draftId?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    sentAt?: Prisma.SortOrder;
    verifiedState?: Prisma.SortOrder;
};
export type MailSendCreateNestedManyWithoutDraftInput = {
    create?: Prisma.XOR<Prisma.MailSendCreateWithoutDraftInput, Prisma.MailSendUncheckedCreateWithoutDraftInput> | Prisma.MailSendCreateWithoutDraftInput[] | Prisma.MailSendUncheckedCreateWithoutDraftInput[];
    connectOrCreate?: Prisma.MailSendCreateOrConnectWithoutDraftInput | Prisma.MailSendCreateOrConnectWithoutDraftInput[];
    createMany?: Prisma.MailSendCreateManyDraftInputEnvelope;
    connect?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
};
export type MailSendUncheckedCreateNestedManyWithoutDraftInput = {
    create?: Prisma.XOR<Prisma.MailSendCreateWithoutDraftInput, Prisma.MailSendUncheckedCreateWithoutDraftInput> | Prisma.MailSendCreateWithoutDraftInput[] | Prisma.MailSendUncheckedCreateWithoutDraftInput[];
    connectOrCreate?: Prisma.MailSendCreateOrConnectWithoutDraftInput | Prisma.MailSendCreateOrConnectWithoutDraftInput[];
    createMany?: Prisma.MailSendCreateManyDraftInputEnvelope;
    connect?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
};
export type MailSendUpdateManyWithoutDraftNestedInput = {
    create?: Prisma.XOR<Prisma.MailSendCreateWithoutDraftInput, Prisma.MailSendUncheckedCreateWithoutDraftInput> | Prisma.MailSendCreateWithoutDraftInput[] | Prisma.MailSendUncheckedCreateWithoutDraftInput[];
    connectOrCreate?: Prisma.MailSendCreateOrConnectWithoutDraftInput | Prisma.MailSendCreateOrConnectWithoutDraftInput[];
    upsert?: Prisma.MailSendUpsertWithWhereUniqueWithoutDraftInput | Prisma.MailSendUpsertWithWhereUniqueWithoutDraftInput[];
    createMany?: Prisma.MailSendCreateManyDraftInputEnvelope;
    set?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    disconnect?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    delete?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    connect?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    update?: Prisma.MailSendUpdateWithWhereUniqueWithoutDraftInput | Prisma.MailSendUpdateWithWhereUniqueWithoutDraftInput[];
    updateMany?: Prisma.MailSendUpdateManyWithWhereWithoutDraftInput | Prisma.MailSendUpdateManyWithWhereWithoutDraftInput[];
    deleteMany?: Prisma.MailSendScalarWhereInput | Prisma.MailSendScalarWhereInput[];
};
export type MailSendUncheckedUpdateManyWithoutDraftNestedInput = {
    create?: Prisma.XOR<Prisma.MailSendCreateWithoutDraftInput, Prisma.MailSendUncheckedCreateWithoutDraftInput> | Prisma.MailSendCreateWithoutDraftInput[] | Prisma.MailSendUncheckedCreateWithoutDraftInput[];
    connectOrCreate?: Prisma.MailSendCreateOrConnectWithoutDraftInput | Prisma.MailSendCreateOrConnectWithoutDraftInput[];
    upsert?: Prisma.MailSendUpsertWithWhereUniqueWithoutDraftInput | Prisma.MailSendUpsertWithWhereUniqueWithoutDraftInput[];
    createMany?: Prisma.MailSendCreateManyDraftInputEnvelope;
    set?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    disconnect?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    delete?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    connect?: Prisma.MailSendWhereUniqueInput | Prisma.MailSendWhereUniqueInput[];
    update?: Prisma.MailSendUpdateWithWhereUniqueWithoutDraftInput | Prisma.MailSendUpdateWithWhereUniqueWithoutDraftInput[];
    updateMany?: Prisma.MailSendUpdateManyWithWhereWithoutDraftInput | Prisma.MailSendUpdateManyWithWhereWithoutDraftInput[];
    deleteMany?: Prisma.MailSendScalarWhereInput | Prisma.MailSendScalarWhereInput[];
};
export type MailSendCreateWithoutDraftInput = {
    sendId?: string;
    actionHash: string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Date | string | null;
    verifiedState?: string;
};
export type MailSendUncheckedCreateWithoutDraftInput = {
    sendId?: string;
    actionHash: string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Date | string | null;
    verifiedState?: string;
};
export type MailSendCreateOrConnectWithoutDraftInput = {
    where: Prisma.MailSendWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailSendCreateWithoutDraftInput, Prisma.MailSendUncheckedCreateWithoutDraftInput>;
};
export type MailSendCreateManyDraftInputEnvelope = {
    data: Prisma.MailSendCreateManyDraftInput | Prisma.MailSendCreateManyDraftInput[];
    skipDuplicates?: boolean;
};
export type MailSendUpsertWithWhereUniqueWithoutDraftInput = {
    where: Prisma.MailSendWhereUniqueInput;
    update: Prisma.XOR<Prisma.MailSendUpdateWithoutDraftInput, Prisma.MailSendUncheckedUpdateWithoutDraftInput>;
    create: Prisma.XOR<Prisma.MailSendCreateWithoutDraftInput, Prisma.MailSendUncheckedCreateWithoutDraftInput>;
};
export type MailSendUpdateWithWhereUniqueWithoutDraftInput = {
    where: Prisma.MailSendWhereUniqueInput;
    data: Prisma.XOR<Prisma.MailSendUpdateWithoutDraftInput, Prisma.MailSendUncheckedUpdateWithoutDraftInput>;
};
export type MailSendUpdateManyWithWhereWithoutDraftInput = {
    where: Prisma.MailSendScalarWhereInput;
    data: Prisma.XOR<Prisma.MailSendUpdateManyMutationInput, Prisma.MailSendUncheckedUpdateManyWithoutDraftInput>;
};
export type MailSendScalarWhereInput = {
    AND?: Prisma.MailSendScalarWhereInput | Prisma.MailSendScalarWhereInput[];
    OR?: Prisma.MailSendScalarWhereInput[];
    NOT?: Prisma.MailSendScalarWhereInput | Prisma.MailSendScalarWhereInput[];
    sendId?: Prisma.StringFilter<"MailSend"> | string;
    draftId?: Prisma.StringFilter<"MailSend"> | string;
    actionHash?: Prisma.StringFilter<"MailSend"> | string;
    providerResult?: Prisma.JsonNullableFilter<"MailSend">;
    sentAt?: Prisma.DateTimeNullableFilter<"MailSend"> | Date | string | null;
    verifiedState?: Prisma.StringFilter<"MailSend"> | string;
};
export type MailSendCreateManyDraftInput = {
    sendId?: string;
    actionHash: string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Date | string | null;
    verifiedState?: string;
};
export type MailSendUpdateWithoutDraftInput = {
    sendId?: Prisma.StringFieldUpdateOperationsInput | string;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedState?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailSendUncheckedUpdateWithoutDraftInput = {
    sendId?: Prisma.StringFieldUpdateOperationsInput | string;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedState?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailSendUncheckedUpdateManyWithoutDraftInput = {
    sendId?: Prisma.StringFieldUpdateOperationsInput | string;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerResult?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    sentAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedState?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailSendSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    sendId?: boolean;
    draftId?: boolean;
    actionHash?: boolean;
    providerResult?: boolean;
    sentAt?: boolean;
    verifiedState?: boolean;
    draft?: boolean | Prisma.MailDraftDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailSend"]>;
export type MailSendSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    sendId?: boolean;
    draftId?: boolean;
    actionHash?: boolean;
    providerResult?: boolean;
    sentAt?: boolean;
    verifiedState?: boolean;
    draft?: boolean | Prisma.MailDraftDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailSend"]>;
export type MailSendSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    sendId?: boolean;
    draftId?: boolean;
    actionHash?: boolean;
    providerResult?: boolean;
    sentAt?: boolean;
    verifiedState?: boolean;
    draft?: boolean | Prisma.MailDraftDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailSend"]>;
export type MailSendSelectScalar = {
    sendId?: boolean;
    draftId?: boolean;
    actionHash?: boolean;
    providerResult?: boolean;
    sentAt?: boolean;
    verifiedState?: boolean;
};
export type MailSendOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"sendId" | "draftId" | "actionHash" | "providerResult" | "sentAt" | "verifiedState", ExtArgs["result"]["mailSend"]>;
export type MailSendInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    draft?: boolean | Prisma.MailDraftDefaultArgs<ExtArgs>;
};
export type MailSendIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    draft?: boolean | Prisma.MailDraftDefaultArgs<ExtArgs>;
};
export type MailSendIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    draft?: boolean | Prisma.MailDraftDefaultArgs<ExtArgs>;
};
export type $MailSendPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MailSend";
    objects: {
        draft: Prisma.$MailDraftPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        sendId: string;
        draftId: string;
        actionHash: string;
        providerResult: runtime.JsonValue | null;
        sentAt: Date | null;
        verifiedState: string;
    }, ExtArgs["result"]["mailSend"]>;
    composites: {};
};
export type MailSendGetPayload<S extends boolean | null | undefined | MailSendDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MailSendPayload, S>;
export type MailSendCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MailSendFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MailSendCountAggregateInputType | true;
};
export interface MailSendDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MailSend'];
        meta: {
            name: 'MailSend';
        };
    };
    /**
     * Find zero or one MailSend that matches the filter.
     * @param {MailSendFindUniqueArgs} args - Arguments to find a MailSend
     * @example
     * // Get one MailSend
     * const mailSend = await prisma.mailSend.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MailSendFindUniqueArgs>(args: Prisma.SelectSubset<T, MailSendFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MailSend that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MailSendFindUniqueOrThrowArgs} args - Arguments to find a MailSend
     * @example
     * // Get one MailSend
     * const mailSend = await prisma.mailSend.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MailSendFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MailSendFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailSend that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailSendFindFirstArgs} args - Arguments to find a MailSend
     * @example
     * // Get one MailSend
     * const mailSend = await prisma.mailSend.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MailSendFindFirstArgs>(args?: Prisma.SelectSubset<T, MailSendFindFirstArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailSend that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailSendFindFirstOrThrowArgs} args - Arguments to find a MailSend
     * @example
     * // Get one MailSend
     * const mailSend = await prisma.mailSend.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MailSendFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MailSendFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MailSends that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailSendFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MailSends
     * const mailSends = await prisma.mailSend.findMany()
     *
     * // Get first 10 MailSends
     * const mailSends = await prisma.mailSend.findMany({ take: 10 })
     *
     * // Only select the `sendId`
     * const mailSendWithSendIdOnly = await prisma.mailSend.findMany({ select: { sendId: true } })
     *
     */
    findMany<T extends MailSendFindManyArgs>(args?: Prisma.SelectSubset<T, MailSendFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MailSend.
     * @param {MailSendCreateArgs} args - Arguments to create a MailSend.
     * @example
     * // Create one MailSend
     * const MailSend = await prisma.mailSend.create({
     *   data: {
     *     // ... data to create a MailSend
     *   }
     * })
     *
     */
    create<T extends MailSendCreateArgs>(args: Prisma.SelectSubset<T, MailSendCreateArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MailSends.
     * @param {MailSendCreateManyArgs} args - Arguments to create many MailSends.
     * @example
     * // Create many MailSends
     * const mailSend = await prisma.mailSend.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MailSendCreateManyArgs>(args?: Prisma.SelectSubset<T, MailSendCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MailSends and returns the data saved in the database.
     * @param {MailSendCreateManyAndReturnArgs} args - Arguments to create many MailSends.
     * @example
     * // Create many MailSends
     * const mailSend = await prisma.mailSend.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MailSends and only return the `sendId`
     * const mailSendWithSendIdOnly = await prisma.mailSend.createManyAndReturn({
     *   select: { sendId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MailSendCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MailSendCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MailSend.
     * @param {MailSendDeleteArgs} args - Arguments to delete one MailSend.
     * @example
     * // Delete one MailSend
     * const MailSend = await prisma.mailSend.delete({
     *   where: {
     *     // ... filter to delete one MailSend
     *   }
     * })
     *
     */
    delete<T extends MailSendDeleteArgs>(args: Prisma.SelectSubset<T, MailSendDeleteArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MailSend.
     * @param {MailSendUpdateArgs} args - Arguments to update one MailSend.
     * @example
     * // Update one MailSend
     * const mailSend = await prisma.mailSend.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MailSendUpdateArgs>(args: Prisma.SelectSubset<T, MailSendUpdateArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MailSends.
     * @param {MailSendDeleteManyArgs} args - Arguments to filter MailSends to delete.
     * @example
     * // Delete a few MailSends
     * const { count } = await prisma.mailSend.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MailSendDeleteManyArgs>(args?: Prisma.SelectSubset<T, MailSendDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailSends.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailSendUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MailSends
     * const mailSend = await prisma.mailSend.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MailSendUpdateManyArgs>(args: Prisma.SelectSubset<T, MailSendUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailSends and returns the data updated in the database.
     * @param {MailSendUpdateManyAndReturnArgs} args - Arguments to update many MailSends.
     * @example
     * // Update many MailSends
     * const mailSend = await prisma.mailSend.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MailSends and only return the `sendId`
     * const mailSendWithSendIdOnly = await prisma.mailSend.updateManyAndReturn({
     *   select: { sendId: true },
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
    updateManyAndReturn<T extends MailSendUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MailSendUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MailSend.
     * @param {MailSendUpsertArgs} args - Arguments to update or create a MailSend.
     * @example
     * // Update or create a MailSend
     * const mailSend = await prisma.mailSend.upsert({
     *   create: {
     *     // ... data to create a MailSend
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MailSend we want to update
     *   }
     * })
     */
    upsert<T extends MailSendUpsertArgs>(args: Prisma.SelectSubset<T, MailSendUpsertArgs<ExtArgs>>): Prisma.Prisma__MailSendClient<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MailSends.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailSendCountArgs} args - Arguments to filter MailSends to count.
     * @example
     * // Count the number of MailSends
     * const count = await prisma.mailSend.count({
     *   where: {
     *     // ... the filter for the MailSends we want to count
     *   }
     * })
    **/
    count<T extends MailSendCountArgs>(args?: Prisma.Subset<T, MailSendCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MailSendCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MailSend.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailSendAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MailSendAggregateArgs>(args: Prisma.Subset<T, MailSendAggregateArgs>): Prisma.PrismaPromise<GetMailSendAggregateType<T>>;
    /**
     * Group by MailSend.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailSendGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MailSendGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MailSendGroupByArgs['orderBy'];
    } : {
        orderBy?: MailSendGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MailSendGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMailSendGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MailSend model
     */
    readonly fields: MailSendFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MailSend.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MailSendClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    draft<T extends Prisma.MailDraftDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailDraftDefaultArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the MailSend model
 */
export interface MailSendFieldRefs {
    readonly sendId: Prisma.FieldRef<"MailSend", 'String'>;
    readonly draftId: Prisma.FieldRef<"MailSend", 'String'>;
    readonly actionHash: Prisma.FieldRef<"MailSend", 'String'>;
    readonly providerResult: Prisma.FieldRef<"MailSend", 'Json'>;
    readonly sentAt: Prisma.FieldRef<"MailSend", 'DateTime'>;
    readonly verifiedState: Prisma.FieldRef<"MailSend", 'String'>;
}
/**
 * MailSend findUnique
 */
export type MailSendFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * Filter, which MailSend to fetch.
     */
    where: Prisma.MailSendWhereUniqueInput;
};
/**
 * MailSend findUniqueOrThrow
 */
export type MailSendFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * Filter, which MailSend to fetch.
     */
    where: Prisma.MailSendWhereUniqueInput;
};
/**
 * MailSend findFirst
 */
export type MailSendFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * Filter, which MailSend to fetch.
     */
    where?: Prisma.MailSendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailSends to fetch.
     */
    orderBy?: Prisma.MailSendOrderByWithRelationInput | Prisma.MailSendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailSends.
     */
    cursor?: Prisma.MailSendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailSends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailSends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailSends.
     */
    distinct?: Prisma.MailSendScalarFieldEnum | Prisma.MailSendScalarFieldEnum[];
};
/**
 * MailSend findFirstOrThrow
 */
export type MailSendFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * Filter, which MailSend to fetch.
     */
    where?: Prisma.MailSendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailSends to fetch.
     */
    orderBy?: Prisma.MailSendOrderByWithRelationInput | Prisma.MailSendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailSends.
     */
    cursor?: Prisma.MailSendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailSends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailSends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailSends.
     */
    distinct?: Prisma.MailSendScalarFieldEnum | Prisma.MailSendScalarFieldEnum[];
};
/**
 * MailSend findMany
 */
export type MailSendFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * Filter, which MailSends to fetch.
     */
    where?: Prisma.MailSendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailSends to fetch.
     */
    orderBy?: Prisma.MailSendOrderByWithRelationInput | Prisma.MailSendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MailSends.
     */
    cursor?: Prisma.MailSendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailSends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailSends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailSends.
     */
    distinct?: Prisma.MailSendScalarFieldEnum | Prisma.MailSendScalarFieldEnum[];
};
/**
 * MailSend create
 */
export type MailSendCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * The data needed to create a MailSend.
     */
    data: Prisma.XOR<Prisma.MailSendCreateInput, Prisma.MailSendUncheckedCreateInput>;
};
/**
 * MailSend createMany
 */
export type MailSendCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MailSends.
     */
    data: Prisma.MailSendCreateManyInput | Prisma.MailSendCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MailSend createManyAndReturn
 */
export type MailSendCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * The data used to create many MailSends.
     */
    data: Prisma.MailSendCreateManyInput | Prisma.MailSendCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * MailSend update
 */
export type MailSendUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * The data needed to update a MailSend.
     */
    data: Prisma.XOR<Prisma.MailSendUpdateInput, Prisma.MailSendUncheckedUpdateInput>;
    /**
     * Choose, which MailSend to update.
     */
    where: Prisma.MailSendWhereUniqueInput;
};
/**
 * MailSend updateMany
 */
export type MailSendUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MailSends.
     */
    data: Prisma.XOR<Prisma.MailSendUpdateManyMutationInput, Prisma.MailSendUncheckedUpdateManyInput>;
    /**
     * Filter which MailSends to update
     */
    where?: Prisma.MailSendWhereInput;
    /**
     * Limit how many MailSends to update.
     */
    limit?: number;
};
/**
 * MailSend updateManyAndReturn
 */
export type MailSendUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * The data used to update MailSends.
     */
    data: Prisma.XOR<Prisma.MailSendUpdateManyMutationInput, Prisma.MailSendUncheckedUpdateManyInput>;
    /**
     * Filter which MailSends to update
     */
    where?: Prisma.MailSendWhereInput;
    /**
     * Limit how many MailSends to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * MailSend upsert
 */
export type MailSendUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * The filter to search for the MailSend to update in case it exists.
     */
    where: Prisma.MailSendWhereUniqueInput;
    /**
     * In case the MailSend found by the `where` argument doesn't exist, create a new MailSend with this data.
     */
    create: Prisma.XOR<Prisma.MailSendCreateInput, Prisma.MailSendUncheckedCreateInput>;
    /**
     * In case the MailSend was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MailSendUpdateInput, Prisma.MailSendUncheckedUpdateInput>;
};
/**
 * MailSend delete
 */
export type MailSendDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
    /**
     * Filter which MailSend to delete.
     */
    where: Prisma.MailSendWhereUniqueInput;
};
/**
 * MailSend deleteMany
 */
export type MailSendDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailSends to delete
     */
    where?: Prisma.MailSendWhereInput;
    /**
     * Limit how many MailSends to delete.
     */
    limit?: number;
};
/**
 * MailSend without action
 */
export type MailSendDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailSend
     */
    select?: Prisma.MailSendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailSend
     */
    omit?: Prisma.MailSendOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailSendInclude<ExtArgs> | null;
};
