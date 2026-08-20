import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MailboxConnection
 *
 */
export type MailboxConnectionModel = runtime.Types.Result.DefaultSelection<Prisma.$MailboxConnectionPayload>;
export type AggregateMailboxConnection = {
    _count: MailboxConnectionCountAggregateOutputType | null;
    _min: MailboxConnectionMinAggregateOutputType | null;
    _max: MailboxConnectionMaxAggregateOutputType | null;
};
export type MailboxConnectionMinAggregateOutputType = {
    mailboxId: string | null;
    environment: string | null;
    address: string | null;
    provider: string | null;
    secretRef: string | null;
    ownerName: string | null;
    status: string | null;
};
export type MailboxConnectionMaxAggregateOutputType = {
    mailboxId: string | null;
    environment: string | null;
    address: string | null;
    provider: string | null;
    secretRef: string | null;
    ownerName: string | null;
    status: string | null;
};
export type MailboxConnectionCountAggregateOutputType = {
    mailboxId: number;
    environment: number;
    address: number;
    provider: number;
    operations: number;
    secretRef: number;
    cursor: number;
    ownerName: number;
    status: number;
    _all: number;
};
export type MailboxConnectionMinAggregateInputType = {
    mailboxId?: true;
    environment?: true;
    address?: true;
    provider?: true;
    secretRef?: true;
    ownerName?: true;
    status?: true;
};
export type MailboxConnectionMaxAggregateInputType = {
    mailboxId?: true;
    environment?: true;
    address?: true;
    provider?: true;
    secretRef?: true;
    ownerName?: true;
    status?: true;
};
export type MailboxConnectionCountAggregateInputType = {
    mailboxId?: true;
    environment?: true;
    address?: true;
    provider?: true;
    operations?: true;
    secretRef?: true;
    cursor?: true;
    ownerName?: true;
    status?: true;
    _all?: true;
};
export type MailboxConnectionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailboxConnection to aggregate.
     */
    where?: Prisma.MailboxConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailboxConnections to fetch.
     */
    orderBy?: Prisma.MailboxConnectionOrderByWithRelationInput | Prisma.MailboxConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MailboxConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailboxConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailboxConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MailboxConnections
    **/
    _count?: true | MailboxConnectionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MailboxConnectionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MailboxConnectionMaxAggregateInputType;
};
export type GetMailboxConnectionAggregateType<T extends MailboxConnectionAggregateArgs> = {
    [P in keyof T & keyof AggregateMailboxConnection]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMailboxConnection[P]> : Prisma.GetScalarType<T[P], AggregateMailboxConnection[P]>;
};
export type MailboxConnectionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailboxConnectionWhereInput;
    orderBy?: Prisma.MailboxConnectionOrderByWithAggregationInput | Prisma.MailboxConnectionOrderByWithAggregationInput[];
    by: Prisma.MailboxConnectionScalarFieldEnum[] | Prisma.MailboxConnectionScalarFieldEnum;
    having?: Prisma.MailboxConnectionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MailboxConnectionCountAggregateInputType | true;
    _min?: MailboxConnectionMinAggregateInputType;
    _max?: MailboxConnectionMaxAggregateInputType;
};
export type MailboxConnectionGroupByOutputType = {
    mailboxId: string;
    environment: string;
    address: string;
    provider: string;
    operations: runtime.JsonValue;
    secretRef: string;
    cursor: runtime.JsonValue | null;
    ownerName: string;
    status: string;
    _count: MailboxConnectionCountAggregateOutputType | null;
    _min: MailboxConnectionMinAggregateOutputType | null;
    _max: MailboxConnectionMaxAggregateOutputType | null;
};
export type GetMailboxConnectionGroupByPayload<T extends MailboxConnectionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MailboxConnectionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MailboxConnectionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MailboxConnectionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MailboxConnectionGroupByOutputType[P]>;
}>>;
export type MailboxConnectionWhereInput = {
    AND?: Prisma.MailboxConnectionWhereInput | Prisma.MailboxConnectionWhereInput[];
    OR?: Prisma.MailboxConnectionWhereInput[];
    NOT?: Prisma.MailboxConnectionWhereInput | Prisma.MailboxConnectionWhereInput[];
    mailboxId?: Prisma.StringFilter<"MailboxConnection"> | string;
    environment?: Prisma.StringFilter<"MailboxConnection"> | string;
    address?: Prisma.StringFilter<"MailboxConnection"> | string;
    provider?: Prisma.StringFilter<"MailboxConnection"> | string;
    operations?: Prisma.JsonFilter<"MailboxConnection">;
    secretRef?: Prisma.StringFilter<"MailboxConnection"> | string;
    cursor?: Prisma.JsonNullableFilter<"MailboxConnection">;
    ownerName?: Prisma.StringFilter<"MailboxConnection"> | string;
    status?: Prisma.StringFilter<"MailboxConnection"> | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryListRelationFilter;
    threads?: Prisma.MailThreadListRelationFilter;
    messages?: Prisma.MailMessageListRelationFilter;
};
export type MailboxConnectionOrderByWithRelationInput = {
    mailboxId?: Prisma.SortOrder;
    environment?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    operations?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    cursor?: Prisma.SortOrderInput | Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    webhookDeliveries?: Prisma.MailWebhookDeliveryOrderByRelationAggregateInput;
    threads?: Prisma.MailThreadOrderByRelationAggregateInput;
    messages?: Prisma.MailMessageOrderByRelationAggregateInput;
};
export type MailboxConnectionWhereUniqueInput = Prisma.AtLeast<{
    mailboxId?: string;
    environment_address?: Prisma.MailboxConnectionEnvironmentAddressCompoundUniqueInput;
    AND?: Prisma.MailboxConnectionWhereInput | Prisma.MailboxConnectionWhereInput[];
    OR?: Prisma.MailboxConnectionWhereInput[];
    NOT?: Prisma.MailboxConnectionWhereInput | Prisma.MailboxConnectionWhereInput[];
    environment?: Prisma.StringFilter<"MailboxConnection"> | string;
    address?: Prisma.StringFilter<"MailboxConnection"> | string;
    provider?: Prisma.StringFilter<"MailboxConnection"> | string;
    operations?: Prisma.JsonFilter<"MailboxConnection">;
    secretRef?: Prisma.StringFilter<"MailboxConnection"> | string;
    cursor?: Prisma.JsonNullableFilter<"MailboxConnection">;
    ownerName?: Prisma.StringFilter<"MailboxConnection"> | string;
    status?: Prisma.StringFilter<"MailboxConnection"> | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryListRelationFilter;
    threads?: Prisma.MailThreadListRelationFilter;
    messages?: Prisma.MailMessageListRelationFilter;
}, "mailboxId" | "environment_address">;
export type MailboxConnectionOrderByWithAggregationInput = {
    mailboxId?: Prisma.SortOrder;
    environment?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    operations?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    cursor?: Prisma.SortOrderInput | Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.MailboxConnectionCountOrderByAggregateInput;
    _max?: Prisma.MailboxConnectionMaxOrderByAggregateInput;
    _min?: Prisma.MailboxConnectionMinOrderByAggregateInput;
};
export type MailboxConnectionScalarWhereWithAggregatesInput = {
    AND?: Prisma.MailboxConnectionScalarWhereWithAggregatesInput | Prisma.MailboxConnectionScalarWhereWithAggregatesInput[];
    OR?: Prisma.MailboxConnectionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MailboxConnectionScalarWhereWithAggregatesInput | Prisma.MailboxConnectionScalarWhereWithAggregatesInput[];
    mailboxId?: Prisma.StringWithAggregatesFilter<"MailboxConnection"> | string;
    environment?: Prisma.StringWithAggregatesFilter<"MailboxConnection"> | string;
    address?: Prisma.StringWithAggregatesFilter<"MailboxConnection"> | string;
    provider?: Prisma.StringWithAggregatesFilter<"MailboxConnection"> | string;
    operations?: Prisma.JsonWithAggregatesFilter<"MailboxConnection">;
    secretRef?: Prisma.StringWithAggregatesFilter<"MailboxConnection"> | string;
    cursor?: Prisma.JsonNullableWithAggregatesFilter<"MailboxConnection">;
    ownerName?: Prisma.StringWithAggregatesFilter<"MailboxConnection"> | string;
    status?: Prisma.StringWithAggregatesFilter<"MailboxConnection"> | string;
};
export type MailboxConnectionCreateInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryCreateNestedManyWithoutMailboxInput;
    threads?: Prisma.MailThreadCreateNestedManyWithoutMailboxInput;
    messages?: Prisma.MailMessageCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionUncheckedCreateInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUncheckedCreateNestedManyWithoutMailboxInput;
    threads?: Prisma.MailThreadUncheckedCreateNestedManyWithoutMailboxInput;
    messages?: Prisma.MailMessageUncheckedCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionUpdateInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUpdateManyWithoutMailboxNestedInput;
    threads?: Prisma.MailThreadUpdateManyWithoutMailboxNestedInput;
    messages?: Prisma.MailMessageUpdateManyWithoutMailboxNestedInput;
};
export type MailboxConnectionUncheckedUpdateInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUncheckedUpdateManyWithoutMailboxNestedInput;
    threads?: Prisma.MailThreadUncheckedUpdateManyWithoutMailboxNestedInput;
    messages?: Prisma.MailMessageUncheckedUpdateManyWithoutMailboxNestedInput;
};
export type MailboxConnectionCreateManyInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
};
export type MailboxConnectionUpdateManyMutationInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailboxConnectionUncheckedUpdateManyInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MailboxConnectionEnvironmentAddressCompoundUniqueInput = {
    environment: string;
    address: string;
};
export type MailboxConnectionCountOrderByAggregateInput = {
    mailboxId?: Prisma.SortOrder;
    environment?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    operations?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    cursor?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type MailboxConnectionMaxOrderByAggregateInput = {
    mailboxId?: Prisma.SortOrder;
    environment?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type MailboxConnectionMinOrderByAggregateInput = {
    mailboxId?: Prisma.SortOrder;
    environment?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type MailboxConnectionScalarRelationFilter = {
    is?: Prisma.MailboxConnectionWhereInput;
    isNot?: Prisma.MailboxConnectionWhereInput;
};
export type MailboxConnectionCreateNestedOneWithoutWebhookDeliveriesInput = {
    create?: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutWebhookDeliveriesInput, Prisma.MailboxConnectionUncheckedCreateWithoutWebhookDeliveriesInput>;
    connectOrCreate?: Prisma.MailboxConnectionCreateOrConnectWithoutWebhookDeliveriesInput;
    connect?: Prisma.MailboxConnectionWhereUniqueInput;
};
export type MailboxConnectionUpdateOneRequiredWithoutWebhookDeliveriesNestedInput = {
    create?: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutWebhookDeliveriesInput, Prisma.MailboxConnectionUncheckedCreateWithoutWebhookDeliveriesInput>;
    connectOrCreate?: Prisma.MailboxConnectionCreateOrConnectWithoutWebhookDeliveriesInput;
    upsert?: Prisma.MailboxConnectionUpsertWithoutWebhookDeliveriesInput;
    connect?: Prisma.MailboxConnectionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MailboxConnectionUpdateToOneWithWhereWithoutWebhookDeliveriesInput, Prisma.MailboxConnectionUpdateWithoutWebhookDeliveriesInput>, Prisma.MailboxConnectionUncheckedUpdateWithoutWebhookDeliveriesInput>;
};
export type MailboxConnectionCreateNestedOneWithoutThreadsInput = {
    create?: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutThreadsInput, Prisma.MailboxConnectionUncheckedCreateWithoutThreadsInput>;
    connectOrCreate?: Prisma.MailboxConnectionCreateOrConnectWithoutThreadsInput;
    connect?: Prisma.MailboxConnectionWhereUniqueInput;
};
export type MailboxConnectionUpdateOneRequiredWithoutThreadsNestedInput = {
    create?: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutThreadsInput, Prisma.MailboxConnectionUncheckedCreateWithoutThreadsInput>;
    connectOrCreate?: Prisma.MailboxConnectionCreateOrConnectWithoutThreadsInput;
    upsert?: Prisma.MailboxConnectionUpsertWithoutThreadsInput;
    connect?: Prisma.MailboxConnectionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MailboxConnectionUpdateToOneWithWhereWithoutThreadsInput, Prisma.MailboxConnectionUpdateWithoutThreadsInput>, Prisma.MailboxConnectionUncheckedUpdateWithoutThreadsInput>;
};
export type MailboxConnectionCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutMessagesInput, Prisma.MailboxConnectionUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.MailboxConnectionCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.MailboxConnectionWhereUniqueInput;
};
export type MailboxConnectionUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutMessagesInput, Prisma.MailboxConnectionUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.MailboxConnectionCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.MailboxConnectionUpsertWithoutMessagesInput;
    connect?: Prisma.MailboxConnectionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MailboxConnectionUpdateToOneWithWhereWithoutMessagesInput, Prisma.MailboxConnectionUpdateWithoutMessagesInput>, Prisma.MailboxConnectionUncheckedUpdateWithoutMessagesInput>;
};
export type MailboxConnectionCreateWithoutWebhookDeliveriesInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    threads?: Prisma.MailThreadCreateNestedManyWithoutMailboxInput;
    messages?: Prisma.MailMessageCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionUncheckedCreateWithoutWebhookDeliveriesInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    threads?: Prisma.MailThreadUncheckedCreateNestedManyWithoutMailboxInput;
    messages?: Prisma.MailMessageUncheckedCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionCreateOrConnectWithoutWebhookDeliveriesInput = {
    where: Prisma.MailboxConnectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutWebhookDeliveriesInput, Prisma.MailboxConnectionUncheckedCreateWithoutWebhookDeliveriesInput>;
};
export type MailboxConnectionUpsertWithoutWebhookDeliveriesInput = {
    update: Prisma.XOR<Prisma.MailboxConnectionUpdateWithoutWebhookDeliveriesInput, Prisma.MailboxConnectionUncheckedUpdateWithoutWebhookDeliveriesInput>;
    create: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutWebhookDeliveriesInput, Prisma.MailboxConnectionUncheckedCreateWithoutWebhookDeliveriesInput>;
    where?: Prisma.MailboxConnectionWhereInput;
};
export type MailboxConnectionUpdateToOneWithWhereWithoutWebhookDeliveriesInput = {
    where?: Prisma.MailboxConnectionWhereInput;
    data: Prisma.XOR<Prisma.MailboxConnectionUpdateWithoutWebhookDeliveriesInput, Prisma.MailboxConnectionUncheckedUpdateWithoutWebhookDeliveriesInput>;
};
export type MailboxConnectionUpdateWithoutWebhookDeliveriesInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    threads?: Prisma.MailThreadUpdateManyWithoutMailboxNestedInput;
    messages?: Prisma.MailMessageUpdateManyWithoutMailboxNestedInput;
};
export type MailboxConnectionUncheckedUpdateWithoutWebhookDeliveriesInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    threads?: Prisma.MailThreadUncheckedUpdateManyWithoutMailboxNestedInput;
    messages?: Prisma.MailMessageUncheckedUpdateManyWithoutMailboxNestedInput;
};
export type MailboxConnectionCreateWithoutThreadsInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryCreateNestedManyWithoutMailboxInput;
    messages?: Prisma.MailMessageCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionUncheckedCreateWithoutThreadsInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUncheckedCreateNestedManyWithoutMailboxInput;
    messages?: Prisma.MailMessageUncheckedCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionCreateOrConnectWithoutThreadsInput = {
    where: Prisma.MailboxConnectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutThreadsInput, Prisma.MailboxConnectionUncheckedCreateWithoutThreadsInput>;
};
export type MailboxConnectionUpsertWithoutThreadsInput = {
    update: Prisma.XOR<Prisma.MailboxConnectionUpdateWithoutThreadsInput, Prisma.MailboxConnectionUncheckedUpdateWithoutThreadsInput>;
    create: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutThreadsInput, Prisma.MailboxConnectionUncheckedCreateWithoutThreadsInput>;
    where?: Prisma.MailboxConnectionWhereInput;
};
export type MailboxConnectionUpdateToOneWithWhereWithoutThreadsInput = {
    where?: Prisma.MailboxConnectionWhereInput;
    data: Prisma.XOR<Prisma.MailboxConnectionUpdateWithoutThreadsInput, Prisma.MailboxConnectionUncheckedUpdateWithoutThreadsInput>;
};
export type MailboxConnectionUpdateWithoutThreadsInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUpdateManyWithoutMailboxNestedInput;
    messages?: Prisma.MailMessageUpdateManyWithoutMailboxNestedInput;
};
export type MailboxConnectionUncheckedUpdateWithoutThreadsInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUncheckedUpdateManyWithoutMailboxNestedInput;
    messages?: Prisma.MailMessageUncheckedUpdateManyWithoutMailboxNestedInput;
};
export type MailboxConnectionCreateWithoutMessagesInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryCreateNestedManyWithoutMailboxInput;
    threads?: Prisma.MailThreadCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionUncheckedCreateWithoutMessagesInput = {
    mailboxId?: string;
    environment: string;
    address: string;
    provider: string;
    operations: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName: string;
    status?: string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUncheckedCreateNestedManyWithoutMailboxInput;
    threads?: Prisma.MailThreadUncheckedCreateNestedManyWithoutMailboxInput;
};
export type MailboxConnectionCreateOrConnectWithoutMessagesInput = {
    where: Prisma.MailboxConnectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutMessagesInput, Prisma.MailboxConnectionUncheckedCreateWithoutMessagesInput>;
};
export type MailboxConnectionUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.MailboxConnectionUpdateWithoutMessagesInput, Prisma.MailboxConnectionUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.MailboxConnectionCreateWithoutMessagesInput, Prisma.MailboxConnectionUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.MailboxConnectionWhereInput;
};
export type MailboxConnectionUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.MailboxConnectionWhereInput;
    data: Prisma.XOR<Prisma.MailboxConnectionUpdateWithoutMessagesInput, Prisma.MailboxConnectionUncheckedUpdateWithoutMessagesInput>;
};
export type MailboxConnectionUpdateWithoutMessagesInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUpdateManyWithoutMailboxNestedInput;
    threads?: Prisma.MailThreadUpdateManyWithoutMailboxNestedInput;
};
export type MailboxConnectionUncheckedUpdateWithoutMessagesInput = {
    mailboxId?: Prisma.StringFieldUpdateOperationsInput | string;
    environment?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    operations?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    cursor?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    webhookDeliveries?: Prisma.MailWebhookDeliveryUncheckedUpdateManyWithoutMailboxNestedInput;
    threads?: Prisma.MailThreadUncheckedUpdateManyWithoutMailboxNestedInput;
};
/**
 * Count Type MailboxConnectionCountOutputType
 */
export type MailboxConnectionCountOutputType = {
    webhookDeliveries: number;
    threads: number;
    messages: number;
};
export type MailboxConnectionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    webhookDeliveries?: boolean | MailboxConnectionCountOutputTypeCountWebhookDeliveriesArgs;
    threads?: boolean | MailboxConnectionCountOutputTypeCountThreadsArgs;
    messages?: boolean | MailboxConnectionCountOutputTypeCountMessagesArgs;
};
/**
 * MailboxConnectionCountOutputType without action
 */
export type MailboxConnectionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnectionCountOutputType
     */
    select?: Prisma.MailboxConnectionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * MailboxConnectionCountOutputType without action
 */
export type MailboxConnectionCountOutputTypeCountWebhookDeliveriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailWebhookDeliveryWhereInput;
};
/**
 * MailboxConnectionCountOutputType without action
 */
export type MailboxConnectionCountOutputTypeCountThreadsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailThreadWhereInput;
};
/**
 * MailboxConnectionCountOutputType without action
 */
export type MailboxConnectionCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MailMessageWhereInput;
};
export type MailboxConnectionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    mailboxId?: boolean;
    environment?: boolean;
    address?: boolean;
    provider?: boolean;
    operations?: boolean;
    secretRef?: boolean;
    cursor?: boolean;
    ownerName?: boolean;
    status?: boolean;
    webhookDeliveries?: boolean | Prisma.MailboxConnection$webhookDeliveriesArgs<ExtArgs>;
    threads?: boolean | Prisma.MailboxConnection$threadsArgs<ExtArgs>;
    messages?: boolean | Prisma.MailboxConnection$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.MailboxConnectionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mailboxConnection"]>;
export type MailboxConnectionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    mailboxId?: boolean;
    environment?: boolean;
    address?: boolean;
    provider?: boolean;
    operations?: boolean;
    secretRef?: boolean;
    cursor?: boolean;
    ownerName?: boolean;
    status?: boolean;
}, ExtArgs["result"]["mailboxConnection"]>;
export type MailboxConnectionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    mailboxId?: boolean;
    environment?: boolean;
    address?: boolean;
    provider?: boolean;
    operations?: boolean;
    secretRef?: boolean;
    cursor?: boolean;
    ownerName?: boolean;
    status?: boolean;
}, ExtArgs["result"]["mailboxConnection"]>;
export type MailboxConnectionSelectScalar = {
    mailboxId?: boolean;
    environment?: boolean;
    address?: boolean;
    provider?: boolean;
    operations?: boolean;
    secretRef?: boolean;
    cursor?: boolean;
    ownerName?: boolean;
    status?: boolean;
};
export type MailboxConnectionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"mailboxId" | "environment" | "address" | "provider" | "operations" | "secretRef" | "cursor" | "ownerName" | "status", ExtArgs["result"]["mailboxConnection"]>;
export type MailboxConnectionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    webhookDeliveries?: boolean | Prisma.MailboxConnection$webhookDeliveriesArgs<ExtArgs>;
    threads?: boolean | Prisma.MailboxConnection$threadsArgs<ExtArgs>;
    messages?: boolean | Prisma.MailboxConnection$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.MailboxConnectionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MailboxConnectionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MailboxConnectionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MailboxConnectionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MailboxConnection";
    objects: {
        webhookDeliveries: Prisma.$MailWebhookDeliveryPayload<ExtArgs>[];
        threads: Prisma.$MailThreadPayload<ExtArgs>[];
        messages: Prisma.$MailMessagePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        mailboxId: string;
        environment: string;
        address: string;
        provider: string;
        operations: runtime.JsonValue;
        secretRef: string;
        cursor: runtime.JsonValue | null;
        ownerName: string;
        status: string;
    }, ExtArgs["result"]["mailboxConnection"]>;
    composites: {};
};
export type MailboxConnectionGetPayload<S extends boolean | null | undefined | MailboxConnectionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload, S>;
export type MailboxConnectionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MailboxConnectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MailboxConnectionCountAggregateInputType | true;
};
export interface MailboxConnectionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MailboxConnection'];
        meta: {
            name: 'MailboxConnection';
        };
    };
    /**
     * Find zero or one MailboxConnection that matches the filter.
     * @param {MailboxConnectionFindUniqueArgs} args - Arguments to find a MailboxConnection
     * @example
     * // Get one MailboxConnection
     * const mailboxConnection = await prisma.mailboxConnection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MailboxConnectionFindUniqueArgs>(args: Prisma.SelectSubset<T, MailboxConnectionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MailboxConnection that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MailboxConnectionFindUniqueOrThrowArgs} args - Arguments to find a MailboxConnection
     * @example
     * // Get one MailboxConnection
     * const mailboxConnection = await prisma.mailboxConnection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MailboxConnectionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MailboxConnectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailboxConnection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxConnectionFindFirstArgs} args - Arguments to find a MailboxConnection
     * @example
     * // Get one MailboxConnection
     * const mailboxConnection = await prisma.mailboxConnection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MailboxConnectionFindFirstArgs>(args?: Prisma.SelectSubset<T, MailboxConnectionFindFirstArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MailboxConnection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxConnectionFindFirstOrThrowArgs} args - Arguments to find a MailboxConnection
     * @example
     * // Get one MailboxConnection
     * const mailboxConnection = await prisma.mailboxConnection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MailboxConnectionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MailboxConnectionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MailboxConnections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxConnectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MailboxConnections
     * const mailboxConnections = await prisma.mailboxConnection.findMany()
     *
     * // Get first 10 MailboxConnections
     * const mailboxConnections = await prisma.mailboxConnection.findMany({ take: 10 })
     *
     * // Only select the `mailboxId`
     * const mailboxConnectionWithMailboxIdOnly = await prisma.mailboxConnection.findMany({ select: { mailboxId: true } })
     *
     */
    findMany<T extends MailboxConnectionFindManyArgs>(args?: Prisma.SelectSubset<T, MailboxConnectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MailboxConnection.
     * @param {MailboxConnectionCreateArgs} args - Arguments to create a MailboxConnection.
     * @example
     * // Create one MailboxConnection
     * const MailboxConnection = await prisma.mailboxConnection.create({
     *   data: {
     *     // ... data to create a MailboxConnection
     *   }
     * })
     *
     */
    create<T extends MailboxConnectionCreateArgs>(args: Prisma.SelectSubset<T, MailboxConnectionCreateArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MailboxConnections.
     * @param {MailboxConnectionCreateManyArgs} args - Arguments to create many MailboxConnections.
     * @example
     * // Create many MailboxConnections
     * const mailboxConnection = await prisma.mailboxConnection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MailboxConnectionCreateManyArgs>(args?: Prisma.SelectSubset<T, MailboxConnectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MailboxConnections and returns the data saved in the database.
     * @param {MailboxConnectionCreateManyAndReturnArgs} args - Arguments to create many MailboxConnections.
     * @example
     * // Create many MailboxConnections
     * const mailboxConnection = await prisma.mailboxConnection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MailboxConnections and only return the `mailboxId`
     * const mailboxConnectionWithMailboxIdOnly = await prisma.mailboxConnection.createManyAndReturn({
     *   select: { mailboxId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MailboxConnectionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MailboxConnectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MailboxConnection.
     * @param {MailboxConnectionDeleteArgs} args - Arguments to delete one MailboxConnection.
     * @example
     * // Delete one MailboxConnection
     * const MailboxConnection = await prisma.mailboxConnection.delete({
     *   where: {
     *     // ... filter to delete one MailboxConnection
     *   }
     * })
     *
     */
    delete<T extends MailboxConnectionDeleteArgs>(args: Prisma.SelectSubset<T, MailboxConnectionDeleteArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MailboxConnection.
     * @param {MailboxConnectionUpdateArgs} args - Arguments to update one MailboxConnection.
     * @example
     * // Update one MailboxConnection
     * const mailboxConnection = await prisma.mailboxConnection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MailboxConnectionUpdateArgs>(args: Prisma.SelectSubset<T, MailboxConnectionUpdateArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MailboxConnections.
     * @param {MailboxConnectionDeleteManyArgs} args - Arguments to filter MailboxConnections to delete.
     * @example
     * // Delete a few MailboxConnections
     * const { count } = await prisma.mailboxConnection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MailboxConnectionDeleteManyArgs>(args?: Prisma.SelectSubset<T, MailboxConnectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailboxConnections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxConnectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MailboxConnections
     * const mailboxConnection = await prisma.mailboxConnection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MailboxConnectionUpdateManyArgs>(args: Prisma.SelectSubset<T, MailboxConnectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MailboxConnections and returns the data updated in the database.
     * @param {MailboxConnectionUpdateManyAndReturnArgs} args - Arguments to update many MailboxConnections.
     * @example
     * // Update many MailboxConnections
     * const mailboxConnection = await prisma.mailboxConnection.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MailboxConnections and only return the `mailboxId`
     * const mailboxConnectionWithMailboxIdOnly = await prisma.mailboxConnection.updateManyAndReturn({
     *   select: { mailboxId: true },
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
    updateManyAndReturn<T extends MailboxConnectionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MailboxConnectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MailboxConnection.
     * @param {MailboxConnectionUpsertArgs} args - Arguments to update or create a MailboxConnection.
     * @example
     * // Update or create a MailboxConnection
     * const mailboxConnection = await prisma.mailboxConnection.upsert({
     *   create: {
     *     // ... data to create a MailboxConnection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MailboxConnection we want to update
     *   }
     * })
     */
    upsert<T extends MailboxConnectionUpsertArgs>(args: Prisma.SelectSubset<T, MailboxConnectionUpsertArgs<ExtArgs>>): Prisma.Prisma__MailboxConnectionClient<runtime.Types.Result.GetResult<Prisma.$MailboxConnectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MailboxConnections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxConnectionCountArgs} args - Arguments to filter MailboxConnections to count.
     * @example
     * // Count the number of MailboxConnections
     * const count = await prisma.mailboxConnection.count({
     *   where: {
     *     // ... the filter for the MailboxConnections we want to count
     *   }
     * })
    **/
    count<T extends MailboxConnectionCountArgs>(args?: Prisma.Subset<T, MailboxConnectionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MailboxConnectionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MailboxConnection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxConnectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MailboxConnectionAggregateArgs>(args: Prisma.Subset<T, MailboxConnectionAggregateArgs>): Prisma.PrismaPromise<GetMailboxConnectionAggregateType<T>>;
    /**
     * Group by MailboxConnection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxConnectionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MailboxConnectionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MailboxConnectionGroupByArgs['orderBy'];
    } : {
        orderBy?: MailboxConnectionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MailboxConnectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMailboxConnectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MailboxConnection model
     */
    readonly fields: MailboxConnectionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MailboxConnection.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MailboxConnectionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    webhookDeliveries<T extends Prisma.MailboxConnection$webhookDeliveriesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailboxConnection$webhookDeliveriesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailWebhookDeliveryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    threads<T extends Prisma.MailboxConnection$threadsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailboxConnection$threadsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailThreadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    messages<T extends Prisma.MailboxConnection$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MailboxConnection$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MailMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the MailboxConnection model
 */
export interface MailboxConnectionFieldRefs {
    readonly mailboxId: Prisma.FieldRef<"MailboxConnection", 'String'>;
    readonly environment: Prisma.FieldRef<"MailboxConnection", 'String'>;
    readonly address: Prisma.FieldRef<"MailboxConnection", 'String'>;
    readonly provider: Prisma.FieldRef<"MailboxConnection", 'String'>;
    readonly operations: Prisma.FieldRef<"MailboxConnection", 'Json'>;
    readonly secretRef: Prisma.FieldRef<"MailboxConnection", 'String'>;
    readonly cursor: Prisma.FieldRef<"MailboxConnection", 'Json'>;
    readonly ownerName: Prisma.FieldRef<"MailboxConnection", 'String'>;
    readonly status: Prisma.FieldRef<"MailboxConnection", 'String'>;
}
/**
 * MailboxConnection findUnique
 */
export type MailboxConnectionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which MailboxConnection to fetch.
     */
    where: Prisma.MailboxConnectionWhereUniqueInput;
};
/**
 * MailboxConnection findUniqueOrThrow
 */
export type MailboxConnectionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which MailboxConnection to fetch.
     */
    where: Prisma.MailboxConnectionWhereUniqueInput;
};
/**
 * MailboxConnection findFirst
 */
export type MailboxConnectionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which MailboxConnection to fetch.
     */
    where?: Prisma.MailboxConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailboxConnections to fetch.
     */
    orderBy?: Prisma.MailboxConnectionOrderByWithRelationInput | Prisma.MailboxConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailboxConnections.
     */
    cursor?: Prisma.MailboxConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailboxConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailboxConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailboxConnections.
     */
    distinct?: Prisma.MailboxConnectionScalarFieldEnum | Prisma.MailboxConnectionScalarFieldEnum[];
};
/**
 * MailboxConnection findFirstOrThrow
 */
export type MailboxConnectionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which MailboxConnection to fetch.
     */
    where?: Prisma.MailboxConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailboxConnections to fetch.
     */
    orderBy?: Prisma.MailboxConnectionOrderByWithRelationInput | Prisma.MailboxConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailboxConnections.
     */
    cursor?: Prisma.MailboxConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailboxConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailboxConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailboxConnections.
     */
    distinct?: Prisma.MailboxConnectionScalarFieldEnum | Prisma.MailboxConnectionScalarFieldEnum[];
};
/**
 * MailboxConnection findMany
 */
export type MailboxConnectionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which MailboxConnections to fetch.
     */
    where?: Prisma.MailboxConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailboxConnections to fetch.
     */
    orderBy?: Prisma.MailboxConnectionOrderByWithRelationInput | Prisma.MailboxConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MailboxConnections.
     */
    cursor?: Prisma.MailboxConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailboxConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailboxConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailboxConnections.
     */
    distinct?: Prisma.MailboxConnectionScalarFieldEnum | Prisma.MailboxConnectionScalarFieldEnum[];
};
/**
 * MailboxConnection create
 */
export type MailboxConnectionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * The data needed to create a MailboxConnection.
     */
    data: Prisma.XOR<Prisma.MailboxConnectionCreateInput, Prisma.MailboxConnectionUncheckedCreateInput>;
};
/**
 * MailboxConnection createMany
 */
export type MailboxConnectionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MailboxConnections.
     */
    data: Prisma.MailboxConnectionCreateManyInput | Prisma.MailboxConnectionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MailboxConnection createManyAndReturn
 */
export type MailboxConnectionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * The data used to create many MailboxConnections.
     */
    data: Prisma.MailboxConnectionCreateManyInput | Prisma.MailboxConnectionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MailboxConnection update
 */
export type MailboxConnectionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * The data needed to update a MailboxConnection.
     */
    data: Prisma.XOR<Prisma.MailboxConnectionUpdateInput, Prisma.MailboxConnectionUncheckedUpdateInput>;
    /**
     * Choose, which MailboxConnection to update.
     */
    where: Prisma.MailboxConnectionWhereUniqueInput;
};
/**
 * MailboxConnection updateMany
 */
export type MailboxConnectionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MailboxConnections.
     */
    data: Prisma.XOR<Prisma.MailboxConnectionUpdateManyMutationInput, Prisma.MailboxConnectionUncheckedUpdateManyInput>;
    /**
     * Filter which MailboxConnections to update
     */
    where?: Prisma.MailboxConnectionWhereInput;
    /**
     * Limit how many MailboxConnections to update.
     */
    limit?: number;
};
/**
 * MailboxConnection updateManyAndReturn
 */
export type MailboxConnectionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * The data used to update MailboxConnections.
     */
    data: Prisma.XOR<Prisma.MailboxConnectionUpdateManyMutationInput, Prisma.MailboxConnectionUncheckedUpdateManyInput>;
    /**
     * Filter which MailboxConnections to update
     */
    where?: Prisma.MailboxConnectionWhereInput;
    /**
     * Limit how many MailboxConnections to update.
     */
    limit?: number;
};
/**
 * MailboxConnection upsert
 */
export type MailboxConnectionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * The filter to search for the MailboxConnection to update in case it exists.
     */
    where: Prisma.MailboxConnectionWhereUniqueInput;
    /**
     * In case the MailboxConnection found by the `where` argument doesn't exist, create a new MailboxConnection with this data.
     */
    create: Prisma.XOR<Prisma.MailboxConnectionCreateInput, Prisma.MailboxConnectionUncheckedCreateInput>;
    /**
     * In case the MailboxConnection was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MailboxConnectionUpdateInput, Prisma.MailboxConnectionUncheckedUpdateInput>;
};
/**
 * MailboxConnection delete
 */
export type MailboxConnectionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
    /**
     * Filter which MailboxConnection to delete.
     */
    where: Prisma.MailboxConnectionWhereUniqueInput;
};
/**
 * MailboxConnection deleteMany
 */
export type MailboxConnectionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MailboxConnections to delete
     */
    where?: Prisma.MailboxConnectionWhereInput;
    /**
     * Limit how many MailboxConnections to delete.
     */
    limit?: number;
};
/**
 * MailboxConnection.webhookDeliveries
 */
export type MailboxConnection$webhookDeliveriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.MailWebhookDeliveryWhereInput;
    orderBy?: Prisma.MailWebhookDeliveryOrderByWithRelationInput | Prisma.MailWebhookDeliveryOrderByWithRelationInput[];
    cursor?: Prisma.MailWebhookDeliveryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MailWebhookDeliveryScalarFieldEnum | Prisma.MailWebhookDeliveryScalarFieldEnum[];
};
/**
 * MailboxConnection.threads
 */
export type MailboxConnection$threadsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.MailThreadWhereInput;
    orderBy?: Prisma.MailThreadOrderByWithRelationInput | Prisma.MailThreadOrderByWithRelationInput[];
    cursor?: Prisma.MailThreadWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MailThreadScalarFieldEnum | Prisma.MailThreadScalarFieldEnum[];
};
/**
 * MailboxConnection.messages
 */
export type MailboxConnection$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * MailboxConnection without action
 */
export type MailboxConnectionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxConnection
     */
    select?: Prisma.MailboxConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MailboxConnection
     */
    omit?: Prisma.MailboxConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MailboxConnectionInclude<ExtArgs> | null;
};
