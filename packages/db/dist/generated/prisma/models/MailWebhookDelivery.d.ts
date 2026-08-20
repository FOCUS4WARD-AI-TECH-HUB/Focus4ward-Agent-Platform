import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MailWebhookDelivery
 *
 */
export type MailWebhookDeliveryModel = runtime.Types.Result.DefaultSelection<Prisma.$MailWebhookDeliveryPayload>;
export type AggregateMailWebhookDelivery = {
    _count: MailWebhookDeliveryCountAggregateOutputType | null;
    _min: MailWebhookDeliveryMinAggregateOutputType | null;
    _max: MailWebhookDeliveryMaxAggregateOutputType | null;
};
export type MailWebhookDeliveryMinAggregateOutputType = {
    deliveryId: string | null;
    mailboxId: string | null;
    receivedAt: Date | null;
    authResult: string | null;
    rawHash: string | null;
    providerEventId: string | null;
    linkedEventId: string | null;
};
export type MailWebhookDeliveryMaxAggregateOutputType = {
    deliveryId: string | null;
    mailboxId: string | null;
    receivedAt: Date | null;
    authResult: string | null;
    rawHash: string | null;
    providerEventId: string | null;
    linkedEventId: string | null;
};
export type MailWebhookDeliveryCountAggregateOutputType = {
    deliveryId: number;
    mailboxId: number;
    receivedAt: number;
    authResult: number;
    rawHash: number;
    providerEventId: number;
    linkedEventId: number;
    _all: number;
};
export type MailWebhookDeliveryMinAggregateInputType = {
    deliveryId?: true;
    mailboxId?: true;
    receivedAt?: true;
    authResult?: true;
    rawHash?: true;
    providerEventId?: true;
    linkedEventId?: true;
};
export type MailWebhookDeliveryMaxAggregateInputType = {
    deliveryId?: true;
    mailboxId?: true;
    receivedAt?: true;
    authResult?: true;
    rawHash?: true;
    providerEventId?: true;
    linkedEventId?: true;
};
export type MailWebhookDeliveryCountAggregateInputType = {
    deliveryId?: true;
    mailboxId?: true;
    receivedAt?: true;
    authResult?: true;
    rawHash?: true;
    providerEventId?: true;
    linkedEventId?: true;
    _all?: true;
};
export type MailWebhookDeliveryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailWebhookDelivery to aggregate.
     */
    where?: Prisma.MailWebhookDeliveryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailWebhookDeliveries to fetch.
     */
    orderBy?: Prisma.MailWebhookDeliveryOrderByWithRelationInput | Prisma.MailWebhookDeliveryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MailWebhookDeliveryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailWebhookDeliveries from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailWebhookDeliveries.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MailWebhookDeliveries
    **/
    _count?: true | MailWebhookDeliveryCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MailWebhookDeliveryMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MailWebhookDeliveryMaxAggregateInputType;
};
export type GetMailWebhookDeliveryAggregateType<T extends MailWebhookDeliveryAggregateArgs> = {
    [P in keyof T & keyof AggregateMailWebhookDelivery]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMailWebhookDelivery[P]> : Prisma.GetScalarType<T[P], AggregateMailWebhookDelivery[P]>;
};
export type MailWebhookDeliveryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailWebhookDeliveryWhereInput;
    orderBy?: Prisma.MailWebhookDeliveryOrderByWithAggregationInput | Prisma.MailWebhookDeliveryOrderByWithAggregationInput[];
    by: Prisma.MailWebhookDeliveryScalarFieldEnum[] | Prisma.MailWebhookDeliveryScalarFieldEnum;
    having?: Prisma.MailWebhookDeliveryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MailWebhookDeliveryCountAggregateInputType | true;
    _min?: MailWebhookDeliveryMinAggregateInputType;
    _max?: MailWebhookDeliveryMaxAggregateInputType;
};
export type MailWebhookDeliveryGroupByOutputType = {
    deliveryId: string;
    mailboxId: string;
    receivedAt: Date;
    authResult: string;
    rawHash: string;
    providerEventId: string | null;
    linkedEventId: string | null;
    _count: MailWebhookDeliveryCountAggregateOutputType | null;
    _min: MailWebhookDeliveryMinAggregateOutputType | null;
    _max: MailWebhookDeliveryMaxAggregateOutputType | null;
};
export type GetMailWebhookDeliveryGroupByPayload<T extends MailWebhookDeliveryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MailWebhookDeliveryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MailWebhookDeliveryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MailWebhookDeliveryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MailWebhookDeliveryGroupByOutputType[P]>;
}>>;
export type MailWebhookDeliveryWhereInput = {
    AND?: Prisma.MailWebhookDeliveryWhereInput | Prisma.MailWebhookDeliveryWhereInput[];
    OR?: Prisma.MailWebhookDeliveryWhereInput[];
    NOT?: Prisma.MailWebhookDeliveryWhereInput | Prisma.MailWebhookDeliveryWhereInput[];
    deliveryId?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    mailboxId?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    receivedAt?: Prisma.DateTimeFilter<"MailWebhookDelivery"> | Date | string;
    authResult?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    rawHash?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    providerEventId?: Prisma.StringNullableFilter<"MailWebhookDelivery"> | string | null;
    linkedEventId?: Prisma.StringNullableFilter<"MailWebhookDelivery"> | string | null;
    mailbox?: Prisma.XOR<Prisma.MailboxConnectionScalarRelationFilter, Prisma.MailboxConnectionWhereInput>;
};
export type MailWebhookDeliveryOrderByWithRelationInput = {
    deliveryId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    authResult?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrderInput | Prisma.SortOrder;
    linkedEventId?: Prisma.SortOrderInput | Prisma.SortOrder;
    mailbox?: Prisma.MailboxConnectionOrderByWithRelationInput;
};
export type MailWebhookDeliveryWhereUniqueInput = Prisma.AtLeast<{
    deliveryId?: string;
    mailboxId_rawHash?: Prisma.MailWebhookDeliveryMailboxIdRawHashCompoundUniqueInput;
    AND?: Prisma.MailWebhookDeliveryWhereInput | Prisma.MailWebhookDeliveryWhereInput[];
    OR?: Prisma.MailWebhookDeliveryWhereInput[];
    NOT?: Prisma.MailWebhookDeliveryWhereInput | Prisma.MailWebhookDeliveryWhereInput[];
    mailboxId?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    receivedAt?: Prisma.DateTimeFilter<"MailWebhookDelivery"> | Date | string;
    authResult?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    rawHash?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    providerEventId?: Prisma.StringNullableFilter<"MailWebhookDelivery"> | string | null;
    linkedEventId?: Prisma.StringNullableFilter<"MailWebhookDelivery"> | string | null;
    mailbox?: Prisma.XOR<Prisma.MailboxConnectionScalarRelationFilter, Prisma.MailboxConnectionWhereInput>;
}, "deliveryId" | "mailboxId_rawHash">;
export type MailWebhookDeliveryOrderByWithAggregationInput = {
    deliveryId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    authResult?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrderInput | Prisma.SortOrder;
    linkedEventId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MailWebhookDeliveryCountOrderByAggregateInput;
    _max?: Prisma.MailWebhookDeliveryMaxOrderByAggregateInput;
    _min?: Prisma.MailWebhookDeliveryMinOrderByAggregateInput;
};
export type MailWebhookDeliveryScalarWhereWithAggregatesInput = {
    AND?: Prisma.MailWebhookDeliveryScalarWhereWithAggregatesInput | Prisma.MailWebhookDeliveryScalarWhereWithAggregatesInput[];
    OR?: Prisma.MailWebhookDeliveryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MailWebhookDeliveryScalarWhereWithAggregatesInput | Prisma.MailWebhookDeliveryScalarWhereWithAggregatesInput[];
    deliveryId?: Prisma.StringWithAggregatesFilter<"MailWebhookDelivery"> | string;
    mailboxId?: Prisma.StringWithAggregatesFilter<"MailWebhookDelivery"> | string;
    receivedAt?: Prisma.DateTimeWithAggregatesFilter<"MailWebhookDelivery"> | Date | string;
    authResult?: Prisma.StringWithAggregatesFilter<"MailWebhookDelivery"> | string;
    rawHash?: Prisma.StringWithAggregatesFilter<"MailWebhookDelivery"> | string;
    providerEventId?: Prisma.StringNullableWithAggregatesFilter<"MailWebhookDelivery"> | string | null;
    linkedEventId?: Prisma.StringNullableWithAggregatesFilter<"MailWebhookDelivery"> | string | null;
};
export type MailWebhookDeliveryCreateInput = {
    deliveryId?: string;
    receivedAt?: Date | string;
    authResult: string;
    rawHash: string;
    providerEventId?: string | null;
    linkedEventId?: string | null;
    mailbox: Prisma.MailboxConnectionCreateNestedOneWithoutWebhookDeliveriesInput;
};
export type MailWebhookDeliveryUncheckedCreateInput = {
    deliveryId?: string;
    mailboxId: string;
    receivedAt?: Date | string;
    authResult: string;
    rawHash: string;
    providerEventId?: string | null;
    linkedEventId?: string | null;
};
export type MailWebhookDeliveryUpdateInput = {
    deliveryId?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    authResult?: Prisma.StringFieldUpdateOperationsInput | string;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    linkedEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mailbox?: Prisma.MailboxConnectionUpdateOneRequiredWithoutWebhookDeliveriesNestedInput;
};
export type MailWebhookDeliveryUncheckedUpdateInput = {
    deliveryId?: Prisma.StringFieldUpdateOperationsInput | string;
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    authResult?: Prisma.StringFieldUpdateOperationsInput | string;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    linkedEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MailWebhookDeliveryCreateManyInput = {
    deliveryId?: string;
    mailboxId: string;
    receivedAt?: Date | string;
    authResult: string;
    rawHash: string;
    providerEventId?: string | null;
    linkedEventId?: string | null;
};
export type MailWebhookDeliveryUpdateManyMutationInput = {
    deliveryId?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    authResult?: Prisma.StringFieldUpdateOperationsInput | string;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    linkedEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MailWebhookDeliveryUncheckedUpdateManyInput = {
    deliveryId?: Prisma.StringFieldUpdateOperationsInput | string;
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    authResult?: Prisma.StringFieldUpdateOperationsInput | string;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    linkedEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MailWebhookDeliveryListRelationFilter = {
    every?: Prisma.MailWebhookDeliveryWhereInput;
    some?: Prisma.MailWebhookDeliveryWhereInput;
    none?: Prisma.MailWebhookDeliveryWhereInput;
};
export type MailWebhookDeliveryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MailWebhookDeliveryMailboxIdRawHashCompoundUniqueInput = {
    mailboxId: string;
    rawHash: string;
};
export type MailWebhookDeliveryCountOrderByAggregateInput = {
    deliveryId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    authResult?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    linkedEventId?: Prisma.SortOrder;
};
export type MailWebhookDeliveryMaxOrderByAggregateInput = {
    deliveryId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    authResult?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    linkedEventId?: Prisma.SortOrder;
};
export type MailWebhookDeliveryMinOrderByAggregateInput = {
    deliveryId?: Prisma.SortOrder;
    mailboxId?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    authResult?: Prisma.SortOrder;
    rawHash?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    linkedEventId?: Prisma.SortOrder;
};
export type MailWebhookDeliveryCreateNestedManyWithoutMailboxInput = {
    create?: Prisma.XOR<Prisma.MailWebhookDeliveryCreateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput> | Prisma.MailWebhookDeliveryCreateWithoutMailboxInput[] | Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput | Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput[];
    createMany?: Prisma.MailWebhookDeliveryCreateManyMailboxInputEnvelope;
    connect?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
};
export type MailWebhookDeliveryUncheckedCreateNestedManyWithoutMailboxInput = {
    create?: Prisma.XOR<Prisma.MailWebhookDeliveryCreateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput> | Prisma.MailWebhookDeliveryCreateWithoutMailboxInput[] | Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput | Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput[];
    createMany?: Prisma.MailWebhookDeliveryCreateManyMailboxInputEnvelope;
    connect?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
};
export type MailWebhookDeliveryUpdateManyWithoutMailboxNestedInput = {
    create?: Prisma.XOR<Prisma.MailWebhookDeliveryCreateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput> | Prisma.MailWebhookDeliveryCreateWithoutMailboxInput[] | Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput | Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput[];
    upsert?: Prisma.MailWebhookDeliveryUpsertWithWhereUniqueWithoutMailboxInput | Prisma.MailWebhookDeliveryUpsertWithWhereUniqueWithoutMailboxInput[];
    createMany?: Prisma.MailWebhookDeliveryCreateManyMailboxInputEnvelope;
    set?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    disconnect?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    delete?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    connect?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    update?: Prisma.MailWebhookDeliveryUpdateWithWhereUniqueWithoutMailboxInput | Prisma.MailWebhookDeliveryUpdateWithWhereUniqueWithoutMailboxInput[];
    updateMany?: Prisma.MailWebhookDeliveryUpdateManyWithWhereWithoutMailboxInput | Prisma.MailWebhookDeliveryUpdateManyWithWhereWithoutMailboxInput[];
    deleteMany?: Prisma.MailWebhookDeliveryScalarWhereInput | Prisma.MailWebhookDeliveryScalarWhereInput[];
};
export type MailWebhookDeliveryUncheckedUpdateManyWithoutMailboxNestedInput = {
    create?: Prisma.XOR<Prisma.MailWebhookDeliveryCreateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput> | Prisma.MailWebhookDeliveryCreateWithoutMailboxInput[] | Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput[];
    connectOrCreate?: Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput | Prisma.MailWebhookDeliveryCreateOrConnectWithoutMailboxInput[];
    upsert?: Prisma.MailWebhookDeliveryUpsertWithWhereUniqueWithoutMailboxInput | Prisma.MailWebhookDeliveryUpsertWithWhereUniqueWithoutMailboxInput[];
    createMany?: Prisma.MailWebhookDeliveryCreateManyMailboxInputEnvelope;
    set?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    disconnect?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    delete?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    connect?: Prisma.MailWebhookDeliveryWhereUniqueInput | Prisma.MailWebhookDeliveryWhereUniqueInput[];
    update?: Prisma.MailWebhookDeliveryUpdateWithWhereUniqueWithoutMailboxInput | Prisma.MailWebhookDeliveryUpdateWithWhereUniqueWithoutMailboxInput[];
    updateMany?: Prisma.MailWebhookDeliveryUpdateManyWithWhereWithoutMailboxInput | Prisma.MailWebhookDeliveryUpdateManyWithWhereWithoutMailboxInput[];
    deleteMany?: Prisma.MailWebhookDeliveryScalarWhereInput | Prisma.MailWebhookDeliveryScalarWhereInput[];
};
export type MailWebhookDeliveryCreateWithoutMailboxInput = {
    deliveryId?: string;
    receivedAt?: Date | string;
    authResult: string;
    rawHash: string;
    providerEventId?: string | null;
    linkedEventId?: string | null;
};
export type MailWebhookDeliveryUncheckedCreateWithoutMailboxInput = {
    deliveryId?: string;
    receivedAt?: Date | string;
    authResult: string;
    rawHash: string;
    providerEventId?: string | null;
    linkedEventId?: string | null;
};
export type MailWebhookDeliveryCreateOrConnectWithoutMailboxInput = {
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailWebhookDeliveryCreateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput>;
};
export type MailWebhookDeliveryCreateManyMailboxInputEnvelope = {
    data: Prisma.MailWebhookDeliveryCreateManyMailboxInput | Prisma.MailWebhookDeliveryCreateManyMailboxInput[];
    skipDuplicates?: boolean;
};
export type MailWebhookDeliveryUpsertWithWhereUniqueWithoutMailboxInput = {
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
    update: Prisma.XOR<Prisma.MailWebhookDeliveryUpdateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedUpdateWithoutMailboxInput>;
    create: Prisma.XOR<Prisma.MailWebhookDeliveryCreateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedCreateWithoutMailboxInput>;
};
export type MailWebhookDeliveryUpdateWithWhereUniqueWithoutMailboxInput = {
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
    data: Prisma.XOR<Prisma.MailWebhookDeliveryUpdateWithoutMailboxInput, Prisma.MailWebhookDeliveryUncheckedUpdateWithoutMailboxInput>;
};
export type MailWebhookDeliveryUpdateManyWithWhereWithoutMailboxInput = {
    where: Prisma.MailWebhookDeliveryScalarWhereInput;
    data: Prisma.XOR<Prisma.MailWebhookDeliveryUpdateManyMutationInput, Prisma.MailWebhookDeliveryUncheckedUpdateManyWithoutMailboxInput>;
};
export type MailWebhookDeliveryScalarWhereInput = {
    AND?: Prisma.MailWebhookDeliveryScalarWhereInput | Prisma.MailWebhookDeliveryScalarWhereInput[];
    OR?: Prisma.MailWebhookDeliveryScalarWhereInput[];
    NOT?: Prisma.MailWebhookDeliveryScalarWhereInput | Prisma.MailWebhookDeliveryScalarWhereInput[];
    deliveryId?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    mailboxId?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    receivedAt?: Prisma.DateTimeFilter<"MailWebhookDelivery"> | Date | string;
    authResult?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    rawHash?: Prisma.StringFilter<"MailWebhookDelivery"> | string;
    providerEventId?: Prisma.StringNullableFilter<"MailWebhookDelivery"> | string | null;
    linkedEventId?: Prisma.StringNullableFilter<"MailWebhookDelivery"> | string | null;
};
export type MailWebhookDeliveryCreateManyMailboxInput = {
    deliveryId?: string;
    receivedAt?: Date | string;
    authResult: string;
    rawHash: string;
    providerEventId?: string | null;
    linkedEventId?: string | null;
};
export type MailWebhookDeliveryUpdateWithoutMailboxInput = {
    deliveryId?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    authResult?: Prisma.StringFieldUpdateOperationsInput | string;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    linkedEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MailWebhookDeliveryUncheckedUpdateWithoutMailboxInput = {
    deliveryId?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    authResult?: Prisma.StringFieldUpdateOperationsInput | string;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    linkedEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MailWebhookDeliveryUncheckedUpdateManyWithoutMailboxInput = {
    deliveryId?: Prisma.StringFieldUpdateOperationsInput | string;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    authResult?: Prisma.StringFieldUpdateOperationsInput | string;
    rawHash?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    linkedEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MailWebhookDeliverySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    deliveryId?: boolean;
    mailboxId?: boolean;
    receivedAt?: boolean;
    authResult?: boolean;
    rawHash?: boolean;
    providerEventId?: boolean;
    linkedEventId?: boolean;
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailWebhookDelivery"]>;
export type MailWebhookDeliverySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    deliveryId?: boolean;
    mailboxId?: boolean;
    receivedAt?: boolean;
    authResult?: boolean;
    rawHash?: boolean;
    providerEventId?: boolean;
    linkedEventId?: boolean;
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailWebhookDelivery"]>;
export type MailWebhookDeliverySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    deliveryId?: boolean;
    mailboxId?: boolean;
    receivedAt?: boolean;
    authResult?: boolean;
    rawHash?: boolean;
    providerEventId?: boolean;
    linkedEventId?: boolean;
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailWebhookDelivery"]>;
export type MailWebhookDeliverySelectScalar = {
    deliveryId?: boolean;
    mailboxId?: boolean;
    receivedAt?: boolean;
    authResult?: boolean;
    rawHash?: boolean;
    providerEventId?: boolean;
    linkedEventId?: boolean;
};
export type MailWebhookDeliveryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"deliveryId" | "mailboxId" | "receivedAt" | "authResult" | "rawHash" | "providerEventId" | "linkedEventId", ExtArgs["result"]["mailWebhookDelivery"]>;
export type MailWebhookDeliveryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
};
export type MailWebhookDeliveryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
};
export type MailWebhookDeliveryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mailbox?: boolean | Prisma.MailboxConnectionDefaultArgs<ExtArgs>;
};
export type $MailWebhookDeliveryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MailWebhookDelivery";
    objects: {
        mailbox: Prisma.$MailboxConnectionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        deliveryId: string;
        mailboxId: string;
        receivedAt: Date;
        authResult: string;
        rawHash: string;
        providerEventId: string | null;
        linkedEventId: string | null;
    }, ExtArgs["result"]["mailWebhookDelivery"]>;
    composites: {};
};
export type MailWebhookDeliveryGetPayload<S extends boolean | null | undefined | MailWebhookDeliveryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload, S>;
export type MailWebhookDeliveryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MailWebhookDeliveryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MailWebhookDeliveryCountAggregateInputType | true;
};
export interface MailWebhookDeliveryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MailWebhookDelivery'];
        meta: {
            name: 'MailWebhookDelivery';
        };
    };
    /**
     * Find zero or one MailWebhookDelivery that matches the filter.
     * @param {MailWebhookDeliveryFindUniqueArgs} args - Arguments to find a MailWebhookDelivery
     * @example
     * // Get one MailWebhookDelivery
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MailWebhookDeliveryFindUniqueArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MailWebhookDelivery that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MailWebhookDeliveryFindUniqueOrThrowArgs} args - Arguments to find a MailWebhookDelivery
     * @example
     * // Get one MailWebhookDelivery
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MailWebhookDeliveryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailWebhookDelivery that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailWebhookDeliveryFindFirstArgs} args - Arguments to find a MailWebhookDelivery
     * @example
     * // Get one MailWebhookDelivery
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MailWebhookDeliveryFindFirstArgs>(args?: Prisma.SelectSubset<T, MailWebhookDeliveryFindFirstArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailWebhookDelivery that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailWebhookDeliveryFindFirstOrThrowArgs} args - Arguments to find a MailWebhookDelivery
     * @example
     * // Get one MailWebhookDelivery
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MailWebhookDeliveryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MailWebhookDeliveryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MailWebhookDeliveries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailWebhookDeliveryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MailWebhookDeliveries
     * const mailWebhookDeliveries = await prisma.mailWebhookDelivery.findMany()
     *
     * // Get first 10 MailWebhookDeliveries
     * const mailWebhookDeliveries = await prisma.mailWebhookDelivery.findMany({ take: 10 })
     *
     * // Only select the `deliveryId`
     * const mailWebhookDeliveryWithDeliveryIdOnly = await prisma.mailWebhookDelivery.findMany({ select: { deliveryId: true } })
     *
     */
    findMany<T extends MailWebhookDeliveryFindManyArgs>(args?: Prisma.SelectSubset<T, MailWebhookDeliveryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MailWebhookDelivery.
     * @param {MailWebhookDeliveryCreateArgs} args - Arguments to create a MailWebhookDelivery.
     * @example
     * // Create one MailWebhookDelivery
     * const MailWebhookDelivery = await prisma.mailWebhookDelivery.create({
     *   data: {
     *     // ... data to create a MailWebhookDelivery
     *   }
     * })
     *
     */
    create<T extends MailWebhookDeliveryCreateArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryCreateArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MailWebhookDeliveries.
     * @param {MailWebhookDeliveryCreateManyArgs} args - Arguments to create many MailWebhookDeliveries.
     * @example
     * // Create many MailWebhookDeliveries
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MailWebhookDeliveryCreateManyArgs>(args?: Prisma.SelectSubset<T, MailWebhookDeliveryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MailWebhookDeliveries and returns the data saved in the database.
     * @param {MailWebhookDeliveryCreateManyAndReturnArgs} args - Arguments to create many MailWebhookDeliveries.
     * @example
     * // Create many MailWebhookDeliveries
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MailWebhookDeliveries and only return the `deliveryId`
     * const mailWebhookDeliveryWithDeliveryIdOnly = await prisma.mailWebhookDelivery.createManyAndReturn({
     *   select: { deliveryId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MailWebhookDeliveryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MailWebhookDeliveryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MailWebhookDelivery.
     * @param {MailWebhookDeliveryDeleteArgs} args - Arguments to delete one MailWebhookDelivery.
     * @example
     * // Delete one MailWebhookDelivery
     * const MailWebhookDelivery = await prisma.mailWebhookDelivery.delete({
     *   where: {
     *     // ... filter to delete one MailWebhookDelivery
     *   }
     * })
     *
     */
    delete<T extends MailWebhookDeliveryDeleteArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryDeleteArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MailWebhookDelivery.
     * @param {MailWebhookDeliveryUpdateArgs} args - Arguments to update one MailWebhookDelivery.
     * @example
     * // Update one MailWebhookDelivery
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MailWebhookDeliveryUpdateArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryUpdateArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MailWebhookDeliveries.
     * @param {MailWebhookDeliveryDeleteManyArgs} args - Arguments to filter MailWebhookDeliveries to delete.
     * @example
     * // Delete a few MailWebhookDeliveries
     * const { count } = await prisma.mailWebhookDelivery.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MailWebhookDeliveryDeleteManyArgs>(args?: Prisma.SelectSubset<T, MailWebhookDeliveryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailWebhookDeliveries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailWebhookDeliveryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MailWebhookDeliveries
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MailWebhookDeliveryUpdateManyArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailWebhookDeliveries and returns the data updated in the database.
     * @param {MailWebhookDeliveryUpdateManyAndReturnArgs} args - Arguments to update many MailWebhookDeliveries.
     * @example
     * // Update many MailWebhookDeliveries
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MailWebhookDeliveries and only return the `deliveryId`
     * const mailWebhookDeliveryWithDeliveryIdOnly = await prisma.mailWebhookDelivery.updateManyAndReturn({
     *   select: { deliveryId: true },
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
    updateManyAndReturn<T extends MailWebhookDeliveryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MailWebhookDelivery.
     * @param {MailWebhookDeliveryUpsertArgs} args - Arguments to update or create a MailWebhookDelivery.
     * @example
     * // Update or create a MailWebhookDelivery
     * const mailWebhookDelivery = await prisma.mailWebhookDelivery.upsert({
     *   create: {
     *     // ... data to create a MailWebhookDelivery
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MailWebhookDelivery we want to update
     *   }
     * })
     */
    upsert<T extends MailWebhookDeliveryUpsertArgs>(args: Prisma.SelectSubset<T, MailWebhookDeliveryUpsertArgs<ExtArgs>>): Prisma.Prisma__MailWebhookDeliveryClient<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MailWebhookDeliveries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailWebhookDeliveryCountArgs} args - Arguments to filter MailWebhookDeliveries to count.
     * @example
     * // Count the number of MailWebhookDeliveries
     * const count = await prisma.mailWebhookDelivery.count({
     *   where: {
     *     // ... the filter for the MailWebhookDeliveries we want to count
     *   }
     * })
    **/
    count<T extends MailWebhookDeliveryCountArgs>(args?: Prisma.Subset<T, MailWebhookDeliveryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MailWebhookDeliveryCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MailWebhookDelivery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailWebhookDeliveryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MailWebhookDeliveryAggregateArgs>(args: Prisma.Subset<T, MailWebhookDeliveryAggregateArgs>): Prisma.PrismaPromise<GetMailWebhookDeliveryAggregateType<T>>;
    /**
     * Group by MailWebhookDelivery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailWebhookDeliveryGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MailWebhookDeliveryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MailWebhookDeliveryGroupByArgs['orderBy'];
    } : {
        orderBy?: MailWebhookDeliveryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MailWebhookDeliveryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMailWebhookDeliveryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MailWebhookDelivery model
     */
    readonly fields: MailWebhookDeliveryFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MailWebhookDelivery.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MailWebhookDeliveryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    mailbox<T extends Prisma.MailboxConnectionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailboxConnectionDefaultArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the MailWebhookDelivery model
 */
export interface MailWebhookDeliveryFieldRefs {
    readonly deliveryId: Prisma.FieldRef<"MailWebhookDelivery", 'String'>;
    readonly mailboxId: Prisma.FieldRef<"MailWebhookDelivery", 'String'>;
    readonly receivedAt: Prisma.FieldRef<"MailWebhookDelivery", 'DateTime'>;
    readonly authResult: Prisma.FieldRef<"MailWebhookDelivery", 'String'>;
    readonly rawHash: Prisma.FieldRef<"MailWebhookDelivery", 'String'>;
    readonly providerEventId: Prisma.FieldRef<"MailWebhookDelivery", 'String'>;
    readonly linkedEventId: Prisma.FieldRef<"MailWebhookDelivery", 'String'>;
}
/**
 * MailWebhookDelivery findUnique
 */
export type MailWebhookDeliveryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * Filter, which MailWebhookDelivery to fetch.
     */
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
};
/**
 * MailWebhookDelivery findUniqueOrThrow
 */
export type MailWebhookDeliveryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * Filter, which MailWebhookDelivery to fetch.
     */
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
};
/**
 * MailWebhookDelivery findFirst
 */
export type MailWebhookDeliveryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * Filter, which MailWebhookDelivery to fetch.
     */
    where?: Prisma.MailWebhookDeliveryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailWebhookDeliveries to fetch.
     */
    orderBy?: Prisma.MailWebhookDeliveryOrderByWithRelationInput | Prisma.MailWebhookDeliveryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailWebhookDeliveries.
     */
    cursor?: Prisma.MailWebhookDeliveryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailWebhookDeliveries from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailWebhookDeliveries.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailWebhookDeliveries.
     */
    distinct?: Prisma.MailWebhookDeliveryScalarFieldEnum | Prisma.MailWebhookDeliveryScalarFieldEnum[];
};
/**
 * MailWebhookDelivery findFirstOrThrow
 */
export type MailWebhookDeliveryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * Filter, which MailWebhookDelivery to fetch.
     */
    where?: Prisma.MailWebhookDeliveryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailWebhookDeliveries to fetch.
     */
    orderBy?: Prisma.MailWebhookDeliveryOrderByWithRelationInput | Prisma.MailWebhookDeliveryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailWebhookDeliveries.
     */
    cursor?: Prisma.MailWebhookDeliveryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailWebhookDeliveries from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailWebhookDeliveries.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailWebhookDeliveries.
     */
    distinct?: Prisma.MailWebhookDeliveryScalarFieldEnum | Prisma.MailWebhookDeliveryScalarFieldEnum[];
};
/**
 * MailWebhookDelivery findMany
 */
export type MailWebhookDeliveryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * Filter, which MailWebhookDeliveries to fetch.
     */
    where?: Prisma.MailWebhookDeliveryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailWebhookDeliveries to fetch.
     */
    orderBy?: Prisma.MailWebhookDeliveryOrderByWithRelationInput | Prisma.MailWebhookDeliveryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MailWebhookDeliveries.
     */
    cursor?: Prisma.MailWebhookDeliveryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailWebhookDeliveries from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailWebhookDeliveries.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailWebhookDeliveries.
     */
    distinct?: Prisma.MailWebhookDeliveryScalarFieldEnum | Prisma.MailWebhookDeliveryScalarFieldEnum[];
};
/**
 * MailWebhookDelivery create
 */
export type MailWebhookDeliveryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * The data needed to create a MailWebhookDelivery.
     */
    data: Prisma.XOR<Prisma.MailWebhookDeliveryCreateInput, Prisma.MailWebhookDeliveryUncheckedCreateInput>;
};
/**
 * MailWebhookDelivery createMany
 */
export type MailWebhookDeliveryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MailWebhookDeliveries.
     */
    data: Prisma.MailWebhookDeliveryCreateManyInput | Prisma.MailWebhookDeliveryCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MailWebhookDelivery createManyAndReturn
 */
export type MailWebhookDeliveryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * The data used to create many MailWebhookDeliveries.
     */
    data: Prisma.MailWebhookDeliveryCreateManyInput | Prisma.MailWebhookDeliveryCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * MailWebhookDelivery update
 */
export type MailWebhookDeliveryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * The data needed to update a MailWebhookDelivery.
     */
    data: Prisma.XOR<Prisma.MailWebhookDeliveryUpdateInput, Prisma.MailWebhookDeliveryUncheckedUpdateInput>;
    /**
     * Choose, which MailWebhookDelivery to update.
     */
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
};
/**
 * MailWebhookDelivery updateMany
 */
export type MailWebhookDeliveryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MailWebhookDeliveries.
     */
    data: Prisma.XOR<Prisma.MailWebhookDeliveryUpdateManyMutationInput, Prisma.MailWebhookDeliveryUncheckedUpdateManyInput>;
    /**
     * Filter which MailWebhookDeliveries to update
     */
    where?: Prisma.MailWebhookDeliveryWhereInput;
    /**
     * Limit how many MailWebhookDeliveries to update.
     */
    limit?: number;
};
/**
 * MailWebhookDelivery updateManyAndReturn
 */
export type MailWebhookDeliveryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * The data used to update MailWebhookDeliveries.
     */
    data: Prisma.XOR<Prisma.MailWebhookDeliveryUpdateManyMutationInput, Prisma.MailWebhookDeliveryUncheckedUpdateManyInput>;
    /**
     * Filter which MailWebhookDeliveries to update
     */
    where?: Prisma.MailWebhookDeliveryWhereInput;
    /**
     * Limit how many MailWebhookDeliveries to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * MailWebhookDelivery upsert
 */
export type MailWebhookDeliveryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * The filter to search for the MailWebhookDelivery to update in case it exists.
     */
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
    /**
     * In case the MailWebhookDelivery found by the `where` argument doesn't exist, create a new MailWebhookDelivery with this data.
     */
    create: Prisma.XOR<Prisma.MailWebhookDeliveryCreateInput, Prisma.MailWebhookDeliveryUncheckedCreateInput>;
    /**
     * In case the MailWebhookDelivery was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MailWebhookDeliveryUpdateInput, Prisma.MailWebhookDeliveryUncheckedUpdateInput>;
};
/**
 * MailWebhookDelivery delete
 */
export type MailWebhookDeliveryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
    /**
     * Filter which MailWebhookDelivery to delete.
     */
    where: Prisma.MailWebhookDeliveryWhereUniqueInput;
};
/**
 * MailWebhookDelivery deleteMany
 */
export type MailWebhookDeliveryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailWebhookDeliveries to delete
     */
    where?: Prisma.MailWebhookDeliveryWhereInput;
    /**
     * Limit how many MailWebhookDeliveries to delete.
     */
    limit?: number;
};
/**
 * MailWebhookDelivery without action
 */
export type MailWebhookDeliveryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailWebhookDelivery
     */
    select?: Prisma.MailWebhookDeliverySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailWebhookDelivery
     */
    omit?: Prisma.MailWebhookDeliveryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailWebhookDeliveryInclude<ExtArgs> | null;
};
