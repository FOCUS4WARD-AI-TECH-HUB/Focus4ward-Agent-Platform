import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MailDraft
 *
 */
export type MailDraftModel = runtime.Types.Result.DefaultSelection<Prisma.$MailDraftPayload>;
export type AggregateMailDraft = {
    _count: MailDraftCountAggregateOutputType | null;
    _min: MailDraftMinAggregateOutputType | null;
    _max: MailDraftMaxAggregateOutputType | null;
};
export type MailDraftMinAggregateOutputType = {
    draftId: string | null;
    messageId: string | null;
    runId: string | null;
    subject: string | null;
    bodyHash: string | null;
    actionHash: string | null;
    approvalId: string | null;
    status: string | null;
};
export type MailDraftMaxAggregateOutputType = {
    draftId: string | null;
    messageId: string | null;
    runId: string | null;
    subject: string | null;
    bodyHash: string | null;
    actionHash: string | null;
    approvalId: string | null;
    status: string | null;
};
export type MailDraftCountAggregateOutputType = {
    draftId: number;
    messageId: number;
    runId: number;
    recipients: number;
    subject: number;
    bodyHash: number;
    attachmentHashes: number;
    actionHash: number;
    approvalId: number;
    status: number;
    _all: number;
};
export type MailDraftMinAggregateInputType = {
    draftId?: true;
    messageId?: true;
    runId?: true;
    subject?: true;
    bodyHash?: true;
    actionHash?: true;
    approvalId?: true;
    status?: true;
};
export type MailDraftMaxAggregateInputType = {
    draftId?: true;
    messageId?: true;
    runId?: true;
    subject?: true;
    bodyHash?: true;
    actionHash?: true;
    approvalId?: true;
    status?: true;
};
export type MailDraftCountAggregateInputType = {
    draftId?: true;
    messageId?: true;
    runId?: true;
    recipients?: true;
    subject?: true;
    bodyHash?: true;
    attachmentHashes?: true;
    actionHash?: true;
    approvalId?: true;
    status?: true;
    _all?: true;
};
export type MailDraftAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailDraft to aggregate.
     */
    where?: Prisma.MailDraftWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailDrafts to fetch.
     */
    orderBy?: Prisma.MailDraftOrderByWithRelationInput | Prisma.MailDraftOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MailDraftWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailDrafts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailDrafts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MailDrafts
    **/
    _count?: true | MailDraftCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MailDraftMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MailDraftMaxAggregateInputType;
};
export type GetMailDraftAggregateType<T extends MailDraftAggregateArgs> = {
    [P in keyof T & keyof AggregateMailDraft]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMailDraft[P]> : Prisma.GetScalarType<T[P], AggregateMailDraft[P]>;
};
export type MailDraftGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailDraftWhereInput;
    orderBy?: Prisma.MailDraftOrderByWithAggregationInput | Prisma.MailDraftOrderByWithAggregationInput[];
    by: Prisma.MailDraftScalarFieldEnum[] | Prisma.MailDraftScalarFieldEnum;
    having?: Prisma.MailDraftScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MailDraftCountAggregateInputType | true;
    _min?: MailDraftMinAggregateInputType;
    _max?: MailDraftMaxAggregateInputType;
};
export type MailDraftGroupByOutputType = {
    draftId: string;
    messageId: string | null;
    runId: string | null;
    recipients: runtime.JsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes: runtime.JsonValue | null;
    actionHash: string;
    approvalId: string | null;
    status: string;
    _count: MailDraftCountAggregateOutputType | null;
    _min: MailDraftMinAggregateOutputType | null;
    _max: MailDraftMaxAggregateOutputType | null;
};
export type GetMailDraftGroupByPayload<T extends MailDraftGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MailDraftGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MailDraftGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MailDraftGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MailDraftGroupByOutputType[P]>;
}>>;
export type MailDraftWhereInput = {
    AND?: Prisma.MailDraftWhereInput | Prisma.MailDraftWhereInput[];
    OR?: Prisma.MailDraftWhereInput[];
    NOT?: Prisma.MailDraftWhereInput | Prisma.MailDraftWhereInput[];
    draftId?: Prisma.StringFilter<"MailDraft"> | string;
    messageId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    runId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    recipients?: Prisma.JsonFilter<"MailDraft">;
    subject?: Prisma.StringFilter<"MailDraft"> | string;
    bodyHash?: Prisma.StringFilter<"MailDraft"> | string;
    attachmentHashes?: Prisma.JsonNullableFilter<"MailDraft">;
    actionHash?: Prisma.StringFilter<"MailDraft"> | string;
    approvalId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    status?: Prisma.StringFilter<"MailDraft"> | string;
    message?: Prisma.XOR<Prisma.MailMessageNullableScalarRelationFilter, Prisma.MailMessageWhereInput> | null;
    sends?: Prisma.MailSendListRelationFilter;
};
export type MailDraftOrderByWithRelationInput = {
    draftId?: Prisma.SortOrder;
    messageId?: Prisma.SortOrderInput | Prisma.SortOrder;
    runId?: Prisma.SortOrderInput | Prisma.SortOrder;
    recipients?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    bodyHash?: Prisma.SortOrder;
    attachmentHashes?: Prisma.SortOrderInput | Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    approvalId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    message?: Prisma.MailMessageOrderByWithRelationInput;
    sends?: Prisma.MailSendOrderByRelationAggregateInput;
};
export type MailDraftWhereUniqueInput = Prisma.AtLeast<{
    draftId?: string;
    AND?: Prisma.MailDraftWhereInput | Prisma.MailDraftWhereInput[];
    OR?: Prisma.MailDraftWhereInput[];
    NOT?: Prisma.MailDraftWhereInput | Prisma.MailDraftWhereInput[];
    messageId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    runId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    recipients?: Prisma.JsonFilter<"MailDraft">;
    subject?: Prisma.StringFilter<"MailDraft"> | string;
    bodyHash?: Prisma.StringFilter<"MailDraft"> | string;
    attachmentHashes?: Prisma.JsonNullableFilter<"MailDraft">;
    actionHash?: Prisma.StringFilter<"MailDraft"> | string;
    approvalId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    status?: Prisma.StringFilter<"MailDraft"> | string;
    message?: Prisma.XOR<Prisma.MailMessageNullableScalarRelationFilter, Prisma.MailMessageWhereInput> | null;
    sends?: Prisma.MailSendListRelationFilter;
}, "draftId">;
export type MailDraftOrderByWithAggregationInput = {
    draftId?: Prisma.SortOrder;
    messageId?: Prisma.SortOrderInput | Prisma.SortOrder;
    runId?: Prisma.SortOrderInput | Prisma.SortOrder;
    recipients?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    bodyHash?: Prisma.SortOrder;
    attachmentHashes?: Prisma.SortOrderInput | Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    approvalId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.MailDraftCountOrderByAggregateInput;
    _max?: Prisma.MailDraftMaxOrderByAggregateInput;
    _min?: Prisma.MailDraftMinOrderByAggregateInput;
};
export type MailDraftScalarWhereWithAggregatesInput = {
    AND?: Prisma.MailDraftScalarWhereWithAggregatesInput | Prisma.MailDraftScalarWhereWithAggregatesInput[];
    OR?: Prisma.MailDraftScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MailDraftScalarWhereWithAggregatesInput | Prisma.MailDraftScalarWhereWithAggregatesInput[];
    draftId?: Prisma.StringWithAggregatesFilter<"MailDraft"> | string;
    messageId?: Prisma.StringNullableWithAggregatesFilter<"MailDraft"> | string | null;
    runId?: Prisma.StringNullableWithAggregatesFilter<"MailDraft"> | string | null;
    recipients?: Prisma.JsonWithAggregatesFilter<"MailDraft">;
    subject?: Prisma.StringWithAggregatesFilter<"MailDraft"> | string;
    bodyHash?: Prisma.StringWithAggregatesFilter<"MailDraft"> | string;
    attachmentHashes?: Prisma.JsonNullableWithAggregatesFilter<"MailDraft">;
    actionHash?: Prisma.StringWithAggregatesFilter<"MailDraft"> | string;
    approvalId?: Prisma.StringNullableWithAggregatesFilter<"MailDraft"> | string | null;
    status?: Prisma.StringWithAggregatesFilter<"MailDraft"> | string;
};
export type MailDraftCreateInput = {
    draftId?: string;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
    message?: Prisma.MailMessageCreateNestedOneWithoutDraftsInput;
    sends?: Prisma.MailSendCreateNestedManyWithoutDraftInput;
};
export type MailDraftUncheckedCreateInput = {
    draftId?: string;
    messageId?: string | null;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
    sends?: Prisma.MailSendUncheckedCreateNestedManyWithoutDraftInput;
};
export type MailDraftUpdateInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.MailMessageUpdateOneWithoutDraftsNestedInput;
    sends?: Prisma.MailSendUpdateManyWithoutDraftNestedInput;
};
export type MailDraftUncheckedUpdateInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    messageId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    sends?: Prisma.MailSendUncheckedUpdateManyWithoutDraftNestedInput;
};
export type MailDraftCreateManyInput = {
    draftId?: string;
    messageId?: string | null;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
};
export type MailDraftUpdateManyMutationInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailDraftUncheckedUpdateManyInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    messageId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailDraftListRelationFilter = {
    every?: Prisma.MailDraftWhereInput;
    some?: Prisma.MailDraftWhereInput;
    none?: Prisma.MailDraftWhereInput;
};
export type MailDraftOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MailDraftCountOrderByAggregateInput = {
    draftId?: Prisma.SortOrder;
    messageId?: Prisma.SortOrder;
    runId?: Prisma.SortOrder;
    recipients?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    bodyHash?: Prisma.SortOrder;
    attachmentHashes?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    approvalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type MailDraftMaxOrderByAggregateInput = {
    draftId?: Prisma.SortOrder;
    messageId?: Prisma.SortOrder;
    runId?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    bodyHash?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    approvalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type MailDraftMinOrderByAggregateInput = {
    draftId?: Prisma.SortOrder;
    messageId?: Prisma.SortOrder;
    runId?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    bodyHash?: Prisma.SortOrder;
    actionHash?: Prisma.SortOrder;
    approvalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type MailDraftScalarRelationFilter = {
    is?: Prisma.MailDraftWhereInput;
    isNot?: Prisma.MailDraftWhereInput;
};
export type MailDraftCreateNestedManyWithoutMessageInput = {
    create?: Prisma.XOR<Prisma.MailDraftCreateWithoutMessageInput, Prisma.MailDraftUncheckedCreateWithoutMessageInput> | Prisma.MailDraftCreateWithoutMessageInput[] | Prisma.MailDraftUncheckedCreateWithoutMessageInput[];
    connectOrCreate?: Prisma.MailDraftCreateOrConnectWithoutMessageInput | Prisma.MailDraftCreateOrConnectWithoutMessageInput[];
    createMany?: Prisma.MailDraftCreateManyMessageInputEnvelope;
    connect?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
};
export type MailDraftUncheckedCreateNestedManyWithoutMessageInput = {
    create?: Prisma.XOR<Prisma.MailDraftCreateWithoutMessageInput, Prisma.MailDraftUncheckedCreateWithoutMessageInput> | Prisma.MailDraftCreateWithoutMessageInput[] | Prisma.MailDraftUncheckedCreateWithoutMessageInput[];
    connectOrCreate?: Prisma.MailDraftCreateOrConnectWithoutMessageInput | Prisma.MailDraftCreateOrConnectWithoutMessageInput[];
    createMany?: Prisma.MailDraftCreateManyMessageInputEnvelope;
    connect?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
};
export type MailDraftUpdateManyWithoutMessageNestedInput = {
    create?: Prisma.XOR<Prisma.MailDraftCreateWithoutMessageInput, Prisma.MailDraftUncheckedCreateWithoutMessageInput> | Prisma.MailDraftCreateWithoutMessageInput[] | Prisma.MailDraftUncheckedCreateWithoutMessageInput[];
    connectOrCreate?: Prisma.MailDraftCreateOrConnectWithoutMessageInput | Prisma.MailDraftCreateOrConnectWithoutMessageInput[];
    upsert?: Prisma.MailDraftUpsertWithWhereUniqueWithoutMessageInput | Prisma.MailDraftUpsertWithWhereUniqueWithoutMessageInput[];
    createMany?: Prisma.MailDraftCreateManyMessageInputEnvelope;
    set?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    disconnect?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    delete?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    connect?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    update?: Prisma.MailDraftUpdateWithWhereUniqueWithoutMessageInput | Prisma.MailDraftUpdateWithWhereUniqueWithoutMessageInput[];
    updateMany?: Prisma.MailDraftUpdateManyWithWhereWithoutMessageInput | Prisma.MailDraftUpdateManyWithWhereWithoutMessageInput[];
    deleteMany?: Prisma.MailDraftScalarWhereInput | Prisma.MailDraftScalarWhereInput[];
};
export type MailDraftUncheckedUpdateManyWithoutMessageNestedInput = {
    create?: Prisma.XOR<Prisma.MailDraftCreateWithoutMessageInput, Prisma.MailDraftUncheckedCreateWithoutMessageInput> | Prisma.MailDraftCreateWithoutMessageInput[] | Prisma.MailDraftUncheckedCreateWithoutMessageInput[];
    connectOrCreate?: Prisma.MailDraftCreateOrConnectWithoutMessageInput | Prisma.MailDraftCreateOrConnectWithoutMessageInput[];
    upsert?: Prisma.MailDraftUpsertWithWhereUniqueWithoutMessageInput | Prisma.MailDraftUpsertWithWhereUniqueWithoutMessageInput[];
    createMany?: Prisma.MailDraftCreateManyMessageInputEnvelope;
    set?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    disconnect?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    delete?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    connect?: Prisma.MailDraftWhereUniqueInput | Prisma.MailDraftWhereUniqueInput[];
    update?: Prisma.MailDraftUpdateWithWhereUniqueWithoutMessageInput | Prisma.MailDraftUpdateWithWhereUniqueWithoutMessageInput[];
    updateMany?: Prisma.MailDraftUpdateManyWithWhereWithoutMessageInput | Prisma.MailDraftUpdateManyWithWhereWithoutMessageInput[];
    deleteMany?: Prisma.MailDraftScalarWhereInput | Prisma.MailDraftScalarWhereInput[];
};
export type MailDraftCreateNestedOneWithoutSendsInput = {
    create?: Prisma.XOR<Prisma.MailDraftCreateWithoutSendsInput, Prisma.MailDraftUncheckedCreateWithoutSendsInput>;
    connectOrCreate?: Prisma.MailDraftCreateOrConnectWithoutSendsInput;
    connect?: Prisma.MailDraftWhereUniqueInput;
};
export type MailDraftUpdateOneRequiredWithoutSendsNestedInput = {
    create?: Prisma.XOR<Prisma.MailDraftCreateWithoutSendsInput, Prisma.MailDraftUncheckedCreateWithoutSendsInput>;
    connectOrCreate?: Prisma.MailDraftCreateOrConnectWithoutSendsInput;
    upsert?: Prisma.MailDraftUpsertWithoutSendsInput;
    connect?: Prisma.MailDraftWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MailDraftUpdateToOneWithWhereWithoutSendsInput, Prisma.MailDraftUpdateWithoutSendsInput>, Prisma.MailDraftUncheckedUpdateWithoutSendsInput>;
};
export type MailDraftCreateWithoutMessageInput = {
    draftId?: string;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
    sends?: Prisma.MailSendCreateNestedManyWithoutDraftInput;
};
export type MailDraftUncheckedCreateWithoutMessageInput = {
    draftId?: string;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
    sends?: Prisma.MailSendUncheckedCreateNestedManyWithoutDraftInput;
};
export type MailDraftCreateOrConnectWithoutMessageInput = {
    where: Prisma.MailDraftWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailDraftCreateWithoutMessageInput, Prisma.MailDraftUncheckedCreateWithoutMessageInput>;
};
export type MailDraftCreateManyMessageInputEnvelope = {
    data: Prisma.MailDraftCreateManyMessageInput | Prisma.MailDraftCreateManyMessageInput[];
    skipDuplicates?: boolean;
};
export type MailDraftUpsertWithWhereUniqueWithoutMessageInput = {
    where: Prisma.MailDraftWhereUniqueInput;
    update: Prisma.XOR<Prisma.MailDraftUpdateWithoutMessageInput, Prisma.MailDraftUncheckedUpdateWithoutMessageInput>;
    create: Prisma.XOR<Prisma.MailDraftCreateWithoutMessageInput, Prisma.MailDraftUncheckedCreateWithoutMessageInput>;
};
export type MailDraftUpdateWithWhereUniqueWithoutMessageInput = {
    where: Prisma.MailDraftWhereUniqueInput;
    data: Prisma.XOR<Prisma.MailDraftUpdateWithoutMessageInput, Prisma.MailDraftUncheckedUpdateWithoutMessageInput>;
};
export type MailDraftUpdateManyWithWhereWithoutMessageInput = {
    where: Prisma.MailDraftScalarWhereInput;
    data: Prisma.XOR<Prisma.MailDraftUpdateManyMutationInput, Prisma.MailDraftUncheckedUpdateManyWithoutMessageInput>;
};
export type MailDraftScalarWhereInput = {
    AND?: Prisma.MailDraftScalarWhereInput | Prisma.MailDraftScalarWhereInput[];
    OR?: Prisma.MailDraftScalarWhereInput[];
    NOT?: Prisma.MailDraftScalarWhereInput | Prisma.MailDraftScalarWhereInput[];
    draftId?: Prisma.StringFilter<"MailDraft"> | string;
    messageId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    runId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    recipients?: Prisma.JsonFilter<"MailDraft">;
    subject?: Prisma.StringFilter<"MailDraft"> | string;
    bodyHash?: Prisma.StringFilter<"MailDraft"> | string;
    attachmentHashes?: Prisma.JsonNullableFilter<"MailDraft">;
    actionHash?: Prisma.StringFilter<"MailDraft"> | string;
    approvalId?: Prisma.StringNullableFilter<"MailDraft"> | string | null;
    status?: Prisma.StringFilter<"MailDraft"> | string;
};
export type MailDraftCreateWithoutSendsInput = {
    draftId?: string;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
    message?: Prisma.MailMessageCreateNestedOneWithoutDraftsInput;
};
export type MailDraftUncheckedCreateWithoutSendsInput = {
    draftId?: string;
    messageId?: string | null;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
};
export type MailDraftCreateOrConnectWithoutSendsInput = {
    where: Prisma.MailDraftWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailDraftCreateWithoutSendsInput, Prisma.MailDraftUncheckedCreateWithoutSendsInput>;
};
export type MailDraftUpsertWithoutSendsInput = {
    update: Prisma.XOR<Prisma.MailDraftUpdateWithoutSendsInput, Prisma.MailDraftUncheckedUpdateWithoutSendsInput>;
    create: Prisma.XOR<Prisma.MailDraftCreateWithoutSendsInput, Prisma.MailDraftUncheckedCreateWithoutSendsInput>;
    where?: Prisma.MailDraftWhereInput;
};
export type MailDraftUpdateToOneWithWhereWithoutSendsInput = {
    where?: Prisma.MailDraftWhereInput;
    data: Prisma.XOR<Prisma.MailDraftUpdateWithoutSendsInput, Prisma.MailDraftUncheckedUpdateWithoutSendsInput>;
};
export type MailDraftUpdateWithoutSendsInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    message?: Prisma.MailMessageUpdateOneWithoutDraftsNestedInput;
};
export type MailDraftUncheckedUpdateWithoutSendsInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    messageId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailDraftCreateManyMessageInput = {
    draftId?: string;
    runId?: string | null;
    recipients: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject: string;
    bodyHash: string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash: string;
    approvalId?: string | null;
    status?: string;
};
export type MailDraftUpdateWithoutMessageInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    sends?: Prisma.MailSendUpdateManyWithoutDraftNestedInput;
};
export type MailDraftUncheckedUpdateWithoutMessageInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    sends?: Prisma.MailSendUncheckedUpdateManyWithoutDraftNestedInput;
};
export type MailDraftUncheckedUpdateManyWithoutMessageInput = {
    draftId?: Prisma.StringFieldUpdateOperationsInput | string;
    runId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    recipients?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    bodyHash?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentHashes?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    actionHash?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
/**
 * Count Type MailDraftCountOutputType
 */
export type MailDraftCountOutputType = {
    sends: number;
};
export type MailDraftCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sends?: boolean | MailDraftCountOutputTypeCountSendsArgs;
};
/**
 * MailDraftCountOutputType without action
 */
export type MailDraftCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraftCountOutputType
     */
    select?: Prisma.MailDraftCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * MailDraftCountOutputType without action
 */
export type MailDraftCountOutputTypeCountSendsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailSendWhereInput;
};
export type MailDraftSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    draftId?: boolean;
    messageId?: boolean;
    runId?: boolean;
    recipients?: boolean;
    subject?: boolean;
    bodyHash?: boolean;
    attachmentHashes?: boolean;
    actionHash?: boolean;
    approvalId?: boolean;
    status?: boolean;
    message?: boolean | Prisma.MailDraft$messageArgs<ExtArgs>;
    sends?: boolean | Prisma.MailDraft$sendsArgs<ExtArgs>;
    _count?: boolean | Prisma.MailDraftCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailDraft"]>;
export type MailDraftSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    draftId?: boolean;
    messageId?: boolean;
    runId?: boolean;
    recipients?: boolean;
    subject?: boolean;
    bodyHash?: boolean;
    attachmentHashes?: boolean;
    actionHash?: boolean;
    approvalId?: boolean;
    status?: boolean;
    message?: boolean | Prisma.MailDraft$messageArgs<ExtArgs>;
}, ExtArgs["result"]["mailDraft"]>;
export type MailDraftSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    draftId?: boolean;
    messageId?: boolean;
    runId?: boolean;
    recipients?: boolean;
    subject?: boolean;
    bodyHash?: boolean;
    attachmentHashes?: boolean;
    actionHash?: boolean;
    approvalId?: boolean;
    status?: boolean;
    message?: boolean | Prisma.MailDraft$messageArgs<ExtArgs>;
}, ExtArgs["result"]["mailDraft"]>;
export type MailDraftSelectScalar = {
    draftId?: boolean;
    messageId?: boolean;
    runId?: boolean;
    recipients?: boolean;
    subject?: boolean;
    bodyHash?: boolean;
    attachmentHashes?: boolean;
    actionHash?: boolean;
    approvalId?: boolean;
    status?: boolean;
};
export type MailDraftOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"draftId" | "messageId" | "runId" | "recipients" | "subject" | "bodyHash" | "attachmentHashes" | "actionHash" | "approvalId" | "status", ExtArgs["result"]["mailDraft"]>;
export type MailDraftInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    message?: boolean | Prisma.MailDraft$messageArgs<ExtArgs>;
    sends?: boolean | Prisma.MailDraft$sendsArgs<ExtArgs>;
    _count?: boolean | Prisma.MailDraftCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MailDraftIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    message?: boolean | Prisma.MailDraft$messageArgs<ExtArgs>;
};
export type MailDraftIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    message?: boolean | Prisma.MailDraft$messageArgs<ExtArgs>;
};
export type $MailDraftPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MailDraft";
    objects: {
        message: Prisma.$MailMessagePayload<ExtArgs> | null;
        sends: Prisma.$MailSendPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        draftId: string;
        messageId: string | null;
        runId: string | null;
        recipients: runtime.JsonValue;
        subject: string;
        bodyHash: string;
        attachmentHashes: runtime.JsonValue | null;
        actionHash: string;
        approvalId: string | null;
        status: string;
    }, ExtArgs["result"]["mailDraft"]>;
    composites: {};
};
export type MailDraftGetPayload<S extends boolean | null | undefined | MailDraftDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MailDraftPayload, S>;
export type MailDraftCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MailDraftFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MailDraftCountAggregateInputType | true;
};
export interface MailDraftDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MailDraft'];
        meta: {
            name: 'MailDraft';
        };
    };
    /**
     * Find zero or one MailDraft that matches the filter.
     * @param {MailDraftFindUniqueArgs} args - Arguments to find a MailDraft
     * @example
     * // Get one MailDraft
     * const mailDraft = await prisma.mailDraft.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MailDraftFindUniqueArgs>(args: Prisma.SelectSubset<T, MailDraftFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MailDraft that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MailDraftFindUniqueOrThrowArgs} args - Arguments to find a MailDraft
     * @example
     * // Get one MailDraft
     * const mailDraft = await prisma.mailDraft.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MailDraftFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MailDraftFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailDraft that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailDraftFindFirstArgs} args - Arguments to find a MailDraft
     * @example
     * // Get one MailDraft
     * const mailDraft = await prisma.mailDraft.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MailDraftFindFirstArgs>(args?: Prisma.SelectSubset<T, MailDraftFindFirstArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailDraft that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailDraftFindFirstOrThrowArgs} args - Arguments to find a MailDraft
     * @example
     * // Get one MailDraft
     * const mailDraft = await prisma.mailDraft.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MailDraftFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MailDraftFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MailDrafts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailDraftFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MailDrafts
     * const mailDrafts = await prisma.mailDraft.findMany()
     *
     * // Get first 10 MailDrafts
     * const mailDrafts = await prisma.mailDraft.findMany({ take: 10 })
     *
     * // Only select the `draftId`
     * const mailDraftWithDraftIdOnly = await prisma.mailDraft.findMany({ select: { draftId: true } })
     *
     */
    findMany<T extends MailDraftFindManyArgs>(args?: Prisma.SelectSubset<T, MailDraftFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MailDraft.
     * @param {MailDraftCreateArgs} args - Arguments to create a MailDraft.
     * @example
     * // Create one MailDraft
     * const MailDraft = await prisma.mailDraft.create({
     *   data: {
     *     // ... data to create a MailDraft
     *   }
     * })
     *
     */
    create<T extends MailDraftCreateArgs>(args: Prisma.SelectSubset<T, MailDraftCreateArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MailDrafts.
     * @param {MailDraftCreateManyArgs} args - Arguments to create many MailDrafts.
     * @example
     * // Create many MailDrafts
     * const mailDraft = await prisma.mailDraft.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MailDraftCreateManyArgs>(args?: Prisma.SelectSubset<T, MailDraftCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MailDrafts and returns the data saved in the database.
     * @param {MailDraftCreateManyAndReturnArgs} args - Arguments to create many MailDrafts.
     * @example
     * // Create many MailDrafts
     * const mailDraft = await prisma.mailDraft.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MailDrafts and only return the `draftId`
     * const mailDraftWithDraftIdOnly = await prisma.mailDraft.createManyAndReturn({
     *   select: { draftId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MailDraftCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MailDraftCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MailDraft.
     * @param {MailDraftDeleteArgs} args - Arguments to delete one MailDraft.
     * @example
     * // Delete one MailDraft
     * const MailDraft = await prisma.mailDraft.delete({
     *   where: {
     *     // ... filter to delete one MailDraft
     *   }
     * })
     *
     */
    delete<T extends MailDraftDeleteArgs>(args: Prisma.SelectSubset<T, MailDraftDeleteArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MailDraft.
     * @param {MailDraftUpdateArgs} args - Arguments to update one MailDraft.
     * @example
     * // Update one MailDraft
     * const mailDraft = await prisma.mailDraft.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MailDraftUpdateArgs>(args: Prisma.SelectSubset<T, MailDraftUpdateArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MailDrafts.
     * @param {MailDraftDeleteManyArgs} args - Arguments to filter MailDrafts to delete.
     * @example
     * // Delete a few MailDrafts
     * const { count } = await prisma.mailDraft.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MailDraftDeleteManyArgs>(args?: Prisma.SelectSubset<T, MailDraftDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailDrafts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailDraftUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MailDrafts
     * const mailDraft = await prisma.mailDraft.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MailDraftUpdateManyArgs>(args: Prisma.SelectSubset<T, MailDraftUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailDrafts and returns the data updated in the database.
     * @param {MailDraftUpdateManyAndReturnArgs} args - Arguments to update many MailDrafts.
     * @example
     * // Update many MailDrafts
     * const mailDraft = await prisma.mailDraft.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MailDrafts and only return the `draftId`
     * const mailDraftWithDraftIdOnly = await prisma.mailDraft.updateManyAndReturn({
     *   select: { draftId: true },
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
    updateManyAndReturn<T extends MailDraftUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MailDraftUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MailDraft.
     * @param {MailDraftUpsertArgs} args - Arguments to update or create a MailDraft.
     * @example
     * // Update or create a MailDraft
     * const mailDraft = await prisma.mailDraft.upsert({
     *   create: {
     *     // ... data to create a MailDraft
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MailDraft we want to update
     *   }
     * })
     */
    upsert<T extends MailDraftUpsertArgs>(args: Prisma.SelectSubset<T, MailDraftUpsertArgs<ExtArgs>>): Prisma.Prisma__MailDraftClient<runtime.Types.Result.GetResult<Prisma.$MailDraftPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MailDrafts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailDraftCountArgs} args - Arguments to filter MailDrafts to count.
     * @example
     * // Count the number of MailDrafts
     * const count = await prisma.mailDraft.count({
     *   where: {
     *     // ... the filter for the MailDrafts we want to count
     *   }
     * })
    **/
    count<T extends MailDraftCountArgs>(args?: Prisma.Subset<T, MailDraftCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MailDraftCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MailDraft.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailDraftAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MailDraftAggregateArgs>(args: Prisma.Subset<T, MailDraftAggregateArgs>): Prisma.PrismaPromise<GetMailDraftAggregateType<T>>;
    /**
     * Group by MailDraft.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailDraftGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MailDraftGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MailDraftGroupByArgs['orderBy'];
    } : {
        orderBy?: MailDraftGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MailDraftGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMailDraftGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MailDraft model
     */
    readonly fields: MailDraftFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MailDraft.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MailDraftClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    message<T extends Prisma.MailDraft$messageArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailDraft$messageArgs<ExtArgs>>): Prisma.Prisma__MailMessageClient<runtime.Types.Result.GetResult<Prisma.$MailMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    sends<T extends Prisma.MailDraft$sendsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailDraft$sendsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailSendPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the MailDraft model
 */
export interface MailDraftFieldRefs {
    readonly draftId: Prisma.FieldRef<"MailDraft", 'String'>;
    readonly messageId: Prisma.FieldRef<"MailDraft", 'String'>;
    readonly runId: Prisma.FieldRef<"MailDraft", 'String'>;
    readonly recipients: Prisma.FieldRef<"MailDraft", 'Json'>;
    readonly subject: Prisma.FieldRef<"MailDraft", 'String'>;
    readonly bodyHash: Prisma.FieldRef<"MailDraft", 'String'>;
    readonly attachmentHashes: Prisma.FieldRef<"MailDraft", 'Json'>;
    readonly actionHash: Prisma.FieldRef<"MailDraft", 'String'>;
    readonly approvalId: Prisma.FieldRef<"MailDraft", 'String'>;
    readonly status: Prisma.FieldRef<"MailDraft", 'String'>;
}
/**
 * MailDraft findUnique
 */
export type MailDraftFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * Filter, which MailDraft to fetch.
     */
    where: Prisma.MailDraftWhereUniqueInput;
};
/**
 * MailDraft findUniqueOrThrow
 */
export type MailDraftFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * Filter, which MailDraft to fetch.
     */
    where: Prisma.MailDraftWhereUniqueInput;
};
/**
 * MailDraft findFirst
 */
export type MailDraftFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * Filter, which MailDraft to fetch.
     */
    where?: Prisma.MailDraftWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailDrafts to fetch.
     */
    orderBy?: Prisma.MailDraftOrderByWithRelationInput | Prisma.MailDraftOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailDrafts.
     */
    cursor?: Prisma.MailDraftWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailDrafts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailDrafts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailDrafts.
     */
    distinct?: Prisma.MailDraftScalarFieldEnum | Prisma.MailDraftScalarFieldEnum[];
};
/**
 * MailDraft findFirstOrThrow
 */
export type MailDraftFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * Filter, which MailDraft to fetch.
     */
    where?: Prisma.MailDraftWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailDrafts to fetch.
     */
    orderBy?: Prisma.MailDraftOrderByWithRelationInput | Prisma.MailDraftOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailDrafts.
     */
    cursor?: Prisma.MailDraftWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailDrafts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailDrafts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailDrafts.
     */
    distinct?: Prisma.MailDraftScalarFieldEnum | Prisma.MailDraftScalarFieldEnum[];
};
/**
 * MailDraft findMany
 */
export type MailDraftFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * Filter, which MailDrafts to fetch.
     */
    where?: Prisma.MailDraftWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailDrafts to fetch.
     */
    orderBy?: Prisma.MailDraftOrderByWithRelationInput | Prisma.MailDraftOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MailDrafts.
     */
    cursor?: Prisma.MailDraftWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailDrafts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailDrafts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailDrafts.
     */
    distinct?: Prisma.MailDraftScalarFieldEnum | Prisma.MailDraftScalarFieldEnum[];
};
/**
 * MailDraft create
 */
export type MailDraftCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * The data needed to create a MailDraft.
     */
    data: Prisma.XOR<Prisma.MailDraftCreateInput, Prisma.MailDraftUncheckedCreateInput>;
};
/**
 * MailDraft createMany
 */
export type MailDraftCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MailDrafts.
     */
    data: Prisma.MailDraftCreateManyInput | Prisma.MailDraftCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MailDraft createManyAndReturn
 */
export type MailDraftCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * The data used to create many MailDrafts.
     */
    data: Prisma.MailDraftCreateManyInput | Prisma.MailDraftCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * MailDraft update
 */
export type MailDraftUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * The data needed to update a MailDraft.
     */
    data: Prisma.XOR<Prisma.MailDraftUpdateInput, Prisma.MailDraftUncheckedUpdateInput>;
    /**
     * Choose, which MailDraft to update.
     */
    where: Prisma.MailDraftWhereUniqueInput;
};
/**
 * MailDraft updateMany
 */
export type MailDraftUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MailDrafts.
     */
    data: Prisma.XOR<Prisma.MailDraftUpdateManyMutationInput, Prisma.MailDraftUncheckedUpdateManyInput>;
    /**
     * Filter which MailDrafts to update
     */
    where?: Prisma.MailDraftWhereInput;
    /**
     * Limit how many MailDrafts to update.
     */
    limit?: number;
};
/**
 * MailDraft updateManyAndReturn
 */
export type MailDraftUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * The data used to update MailDrafts.
     */
    data: Prisma.XOR<Prisma.MailDraftUpdateManyMutationInput, Prisma.MailDraftUncheckedUpdateManyInput>;
    /**
     * Filter which MailDrafts to update
     */
    where?: Prisma.MailDraftWhereInput;
    /**
     * Limit how many MailDrafts to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * MailDraft upsert
 */
export type MailDraftUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * The filter to search for the MailDraft to update in case it exists.
     */
    where: Prisma.MailDraftWhereUniqueInput;
    /**
     * In case the MailDraft found by the `where` argument doesn't exist, create a new MailDraft with this data.
     */
    create: Prisma.XOR<Prisma.MailDraftCreateInput, Prisma.MailDraftUncheckedCreateInput>;
    /**
     * In case the MailDraft was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MailDraftUpdateInput, Prisma.MailDraftUncheckedUpdateInput>;
};
/**
 * MailDraft delete
 */
export type MailDraftDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
    /**
     * Filter which MailDraft to delete.
     */
    where: Prisma.MailDraftWhereUniqueInput;
};
/**
 * MailDraft deleteMany
 */
export type MailDraftDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailDrafts to delete
     */
    where?: Prisma.MailDraftWhereInput;
    /**
     * Limit how many MailDrafts to delete.
     */
    limit?: number;
};
/**
 * MailDraft.message
 */
export type MailDraft$messageArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * MailDraft.sends
 */
export type MailDraft$sendsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.MailSendWhereInput;
    orderBy?: Prisma.MailSendOrderByWithRelationInput | Prisma.MailSendOrderByWithRelationInput[];
    cursor?: Prisma.MailSendWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MailSendScalarFieldEnum | Prisma.MailSendScalarFieldEnum[];
};
/**
 * MailDraft without action
 */
export type MailDraftDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailDraft
     */
    select?: Prisma.MailDraftSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailDraft
     */
    omit?: Prisma.MailDraftOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailDraftInclude<ExtArgs> | null;
};
