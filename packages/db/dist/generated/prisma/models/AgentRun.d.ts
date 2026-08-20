import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model AgentRun
 *
 */
export type AgentRunModel = runtime.Types.Result.DefaultSelection<Prisma.$AgentRunPayload>;
export type AggregateAgentRun = {
    _count: AgentRunCountAggregateOutputType | null;
    _avg: AgentRunAvgAggregateOutputType | null;
    _sum: AgentRunSumAggregateOutputType | null;
    _min: AgentRunMinAggregateOutputType | null;
    _max: AgentRunMaxAggregateOutputType | null;
};
export type AgentRunAvgAggregateOutputType = {
    costCents: number | null;
};
export type AgentRunSumAggregateOutputType = {
    costCents: number | null;
};
export type AgentRunMinAggregateOutputType = {
    runId: string | null;
    agentVersionId: string | null;
    eventId: string | null;
    status: $Enums.RunStatus | null;
    ownerName: string | null;
    correlationKey: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    costCents: number | null;
};
export type AgentRunMaxAggregateOutputType = {
    runId: string | null;
    agentVersionId: string | null;
    eventId: string | null;
    status: $Enums.RunStatus | null;
    ownerName: string | null;
    correlationKey: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    costCents: number | null;
};
export type AgentRunCountAggregateOutputType = {
    runId: number;
    agentVersionId: number;
    eventId: number;
    status: number;
    ownerName: number;
    correlationKey: number;
    startedAt: number;
    completedAt: number;
    errorDetail: number;
    costCents: number;
    _all: number;
};
export type AgentRunAvgAggregateInputType = {
    costCents?: true;
};
export type AgentRunSumAggregateInputType = {
    costCents?: true;
};
export type AgentRunMinAggregateInputType = {
    runId?: true;
    agentVersionId?: true;
    eventId?: true;
    status?: true;
    ownerName?: true;
    correlationKey?: true;
    startedAt?: true;
    completedAt?: true;
    costCents?: true;
};
export type AgentRunMaxAggregateInputType = {
    runId?: true;
    agentVersionId?: true;
    eventId?: true;
    status?: true;
    ownerName?: true;
    correlationKey?: true;
    startedAt?: true;
    completedAt?: true;
    costCents?: true;
};
export type AgentRunCountAggregateInputType = {
    runId?: true;
    agentVersionId?: true;
    eventId?: true;
    status?: true;
    ownerName?: true;
    correlationKey?: true;
    startedAt?: true;
    completedAt?: true;
    errorDetail?: true;
    costCents?: true;
    _all?: true;
};
export type AgentRunAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AgentRun to aggregate.
     */
    where?: Prisma.AgentRunWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: Prisma.AgentRunOrderByWithRelationInput | Prisma.AgentRunOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AgentRunWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentRuns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned AgentRuns
    **/
    _count?: true | AgentRunCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AgentRunAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AgentRunSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AgentRunMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AgentRunMaxAggregateInputType;
};
export type GetAgentRunAggregateType<T extends AgentRunAggregateArgs> = {
    [P in keyof T & keyof AggregateAgentRun]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAgentRun[P]> : Prisma.GetScalarType<T[P], AggregateAgentRun[P]>;
};
export type AgentRunGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AgentRunWhereInput;
    orderBy?: Prisma.AgentRunOrderByWithAggregationInput | Prisma.AgentRunOrderByWithAggregationInput[];
    by: Prisma.AgentRunScalarFieldEnum[] | Prisma.AgentRunScalarFieldEnum;
    having?: Prisma.AgentRunScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AgentRunCountAggregateInputType | true;
    _avg?: AgentRunAvgAggregateInputType;
    _sum?: AgentRunSumAggregateInputType;
    _min?: AgentRunMinAggregateInputType;
    _max?: AgentRunMaxAggregateInputType;
};
export type AgentRunGroupByOutputType = {
    runId: string;
    agentVersionId: string;
    eventId: string;
    status: $Enums.RunStatus;
    ownerName: string;
    correlationKey: string | null;
    startedAt: Date;
    completedAt: Date | null;
    errorDetail: runtime.JsonValue | null;
    costCents: number | null;
    _count: AgentRunCountAggregateOutputType | null;
    _avg: AgentRunAvgAggregateOutputType | null;
    _sum: AgentRunSumAggregateOutputType | null;
    _min: AgentRunMinAggregateOutputType | null;
    _max: AgentRunMaxAggregateOutputType | null;
};
export type GetAgentRunGroupByPayload<T extends AgentRunGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AgentRunGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AgentRunGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AgentRunGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AgentRunGroupByOutputType[P]>;
}>>;
export type AgentRunWhereInput = {
    AND?: Prisma.AgentRunWhereInput | Prisma.AgentRunWhereInput[];
    OR?: Prisma.AgentRunWhereInput[];
    NOT?: Prisma.AgentRunWhereInput | Prisma.AgentRunWhereInput[];
    runId?: Prisma.StringFilter<"AgentRun"> | string;
    agentVersionId?: Prisma.StringFilter<"AgentRun"> | string;
    eventId?: Prisma.StringFilter<"AgentRun"> | string;
    status?: Prisma.EnumRunStatusFilter<"AgentRun"> | $Enums.RunStatus;
    ownerName?: Prisma.StringFilter<"AgentRun"> | string;
    correlationKey?: Prisma.StringNullableFilter<"AgentRun"> | string | null;
    startedAt?: Prisma.DateTimeFilter<"AgentRun"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"AgentRun"> | Date | string | null;
    errorDetail?: Prisma.JsonNullableFilter<"AgentRun">;
    costCents?: Prisma.IntNullableFilter<"AgentRun"> | number | null;
    agentVersion?: Prisma.XOR<Prisma.AgentVersionScalarRelationFilter, Prisma.AgentVersionWhereInput>;
    event?: Prisma.XOR<Prisma.EventInboxScalarRelationFilter, Prisma.EventInboxWhereInput>;
    steps?: Prisma.AgentStepListRelationFilter;
    approvals?: Prisma.ApprovalListRelationFilter;
    auditEvents?: Prisma.AuditEventListRelationFilter;
};
export type AgentRunOrderByWithRelationInput = {
    runId?: Prisma.SortOrder;
    agentVersionId?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    correlationKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    errorDetail?: Prisma.SortOrderInput | Prisma.SortOrder;
    costCents?: Prisma.SortOrderInput | Prisma.SortOrder;
    agentVersion?: Prisma.AgentVersionOrderByWithRelationInput;
    event?: Prisma.EventInboxOrderByWithRelationInput;
    steps?: Prisma.AgentStepOrderByRelationAggregateInput;
    approvals?: Prisma.ApprovalOrderByRelationAggregateInput;
    auditEvents?: Prisma.AuditEventOrderByRelationAggregateInput;
};
export type AgentRunWhereUniqueInput = Prisma.AtLeast<{
    runId?: string;
    eventId?: string;
    AND?: Prisma.AgentRunWhereInput | Prisma.AgentRunWhereInput[];
    OR?: Prisma.AgentRunWhereInput[];
    NOT?: Prisma.AgentRunWhereInput | Prisma.AgentRunWhereInput[];
    agentVersionId?: Prisma.StringFilter<"AgentRun"> | string;
    status?: Prisma.EnumRunStatusFilter<"AgentRun"> | $Enums.RunStatus;
    ownerName?: Prisma.StringFilter<"AgentRun"> | string;
    correlationKey?: Prisma.StringNullableFilter<"AgentRun"> | string | null;
    startedAt?: Prisma.DateTimeFilter<"AgentRun"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"AgentRun"> | Date | string | null;
    errorDetail?: Prisma.JsonNullableFilter<"AgentRun">;
    costCents?: Prisma.IntNullableFilter<"AgentRun"> | number | null;
    agentVersion?: Prisma.XOR<Prisma.AgentVersionScalarRelationFilter, Prisma.AgentVersionWhereInput>;
    event?: Prisma.XOR<Prisma.EventInboxScalarRelationFilter, Prisma.EventInboxWhereInput>;
    steps?: Prisma.AgentStepListRelationFilter;
    approvals?: Prisma.ApprovalListRelationFilter;
    auditEvents?: Prisma.AuditEventListRelationFilter;
}, "runId" | "eventId">;
export type AgentRunOrderByWithAggregationInput = {
    runId?: Prisma.SortOrder;
    agentVersionId?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    correlationKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    errorDetail?: Prisma.SortOrderInput | Prisma.SortOrder;
    costCents?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.AgentRunCountOrderByAggregateInput;
    _avg?: Prisma.AgentRunAvgOrderByAggregateInput;
    _max?: Prisma.AgentRunMaxOrderByAggregateInput;
    _min?: Prisma.AgentRunMinOrderByAggregateInput;
    _sum?: Prisma.AgentRunSumOrderByAggregateInput;
};
export type AgentRunScalarWhereWithAggregatesInput = {
    AND?: Prisma.AgentRunScalarWhereWithAggregatesInput | Prisma.AgentRunScalarWhereWithAggregatesInput[];
    OR?: Prisma.AgentRunScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AgentRunScalarWhereWithAggregatesInput | Prisma.AgentRunScalarWhereWithAggregatesInput[];
    runId?: Prisma.StringWithAggregatesFilter<"AgentRun"> | string;
    agentVersionId?: Prisma.StringWithAggregatesFilter<"AgentRun"> | string;
    eventId?: Prisma.StringWithAggregatesFilter<"AgentRun"> | string;
    status?: Prisma.EnumRunStatusWithAggregatesFilter<"AgentRun"> | $Enums.RunStatus;
    ownerName?: Prisma.StringWithAggregatesFilter<"AgentRun"> | string;
    correlationKey?: Prisma.StringNullableWithAggregatesFilter<"AgentRun"> | string | null;
    startedAt?: Prisma.DateTimeWithAggregatesFilter<"AgentRun"> | Date | string;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"AgentRun"> | Date | string | null;
    errorDetail?: Prisma.JsonNullableWithAggregatesFilter<"AgentRun">;
    costCents?: Prisma.IntNullableWithAggregatesFilter<"AgentRun"> | number | null;
};
export type AgentRunCreateInput = {
    runId?: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    agentVersion: Prisma.AgentVersionCreateNestedOneWithoutRunsInput;
    event: Prisma.EventInboxCreateNestedOneWithoutRunInput;
    steps?: Prisma.AgentStepCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventCreateNestedManyWithoutRunInput;
};
export type AgentRunUncheckedCreateInput = {
    runId?: string;
    agentVersionId: string;
    eventId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    steps?: Prisma.AgentStepUncheckedCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalUncheckedCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventUncheckedCreateNestedManyWithoutRunInput;
};
export type AgentRunUpdateInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    agentVersion?: Prisma.AgentVersionUpdateOneRequiredWithoutRunsNestedInput;
    event?: Prisma.EventInboxUpdateOneRequiredWithoutRunNestedInput;
    steps?: Prisma.AgentStepUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUpdateManyWithoutRunNestedInput;
};
export type AgentRunUncheckedUpdateInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    agentVersionId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    steps?: Prisma.AgentStepUncheckedUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUncheckedUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUncheckedUpdateManyWithoutRunNestedInput;
};
export type AgentRunCreateManyInput = {
    runId?: string;
    agentVersionId: string;
    eventId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
};
export type AgentRunUpdateManyMutationInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type AgentRunUncheckedUpdateManyInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    agentVersionId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type AgentRunListRelationFilter = {
    every?: Prisma.AgentRunWhereInput;
    some?: Prisma.AgentRunWhereInput;
    none?: Prisma.AgentRunWhereInput;
};
export type AgentRunOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AgentRunNullableScalarRelationFilter = {
    is?: Prisma.AgentRunWhereInput | null;
    isNot?: Prisma.AgentRunWhereInput | null;
};
export type AgentRunCountOrderByAggregateInput = {
    runId?: Prisma.SortOrder;
    agentVersionId?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    correlationKey?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    errorDetail?: Prisma.SortOrder;
    costCents?: Prisma.SortOrder;
};
export type AgentRunAvgOrderByAggregateInput = {
    costCents?: Prisma.SortOrder;
};
export type AgentRunMaxOrderByAggregateInput = {
    runId?: Prisma.SortOrder;
    agentVersionId?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    correlationKey?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    costCents?: Prisma.SortOrder;
};
export type AgentRunMinOrderByAggregateInput = {
    runId?: Prisma.SortOrder;
    agentVersionId?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    correlationKey?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    costCents?: Prisma.SortOrder;
};
export type AgentRunSumOrderByAggregateInput = {
    costCents?: Prisma.SortOrder;
};
export type AgentRunScalarRelationFilter = {
    is?: Prisma.AgentRunWhereInput;
    isNot?: Prisma.AgentRunWhereInput;
};
export type AgentRunCreateNestedManyWithoutAgentVersionInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutAgentVersionInput, Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput> | Prisma.AgentRunCreateWithoutAgentVersionInput[] | Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput[];
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput | Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput[];
    createMany?: Prisma.AgentRunCreateManyAgentVersionInputEnvelope;
    connect?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
};
export type AgentRunUncheckedCreateNestedManyWithoutAgentVersionInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutAgentVersionInput, Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput> | Prisma.AgentRunCreateWithoutAgentVersionInput[] | Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput[];
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput | Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput[];
    createMany?: Prisma.AgentRunCreateManyAgentVersionInputEnvelope;
    connect?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
};
export type AgentRunUpdateManyWithoutAgentVersionNestedInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutAgentVersionInput, Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput> | Prisma.AgentRunCreateWithoutAgentVersionInput[] | Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput[];
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput | Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput[];
    upsert?: Prisma.AgentRunUpsertWithWhereUniqueWithoutAgentVersionInput | Prisma.AgentRunUpsertWithWhereUniqueWithoutAgentVersionInput[];
    createMany?: Prisma.AgentRunCreateManyAgentVersionInputEnvelope;
    set?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    disconnect?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    delete?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    connect?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    update?: Prisma.AgentRunUpdateWithWhereUniqueWithoutAgentVersionInput | Prisma.AgentRunUpdateWithWhereUniqueWithoutAgentVersionInput[];
    updateMany?: Prisma.AgentRunUpdateManyWithWhereWithoutAgentVersionInput | Prisma.AgentRunUpdateManyWithWhereWithoutAgentVersionInput[];
    deleteMany?: Prisma.AgentRunScalarWhereInput | Prisma.AgentRunScalarWhereInput[];
};
export type AgentRunUncheckedUpdateManyWithoutAgentVersionNestedInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutAgentVersionInput, Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput> | Prisma.AgentRunCreateWithoutAgentVersionInput[] | Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput[];
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput | Prisma.AgentRunCreateOrConnectWithoutAgentVersionInput[];
    upsert?: Prisma.AgentRunUpsertWithWhereUniqueWithoutAgentVersionInput | Prisma.AgentRunUpsertWithWhereUniqueWithoutAgentVersionInput[];
    createMany?: Prisma.AgentRunCreateManyAgentVersionInputEnvelope;
    set?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    disconnect?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    delete?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    connect?: Prisma.AgentRunWhereUniqueInput | Prisma.AgentRunWhereUniqueInput[];
    update?: Prisma.AgentRunUpdateWithWhereUniqueWithoutAgentVersionInput | Prisma.AgentRunUpdateWithWhereUniqueWithoutAgentVersionInput[];
    updateMany?: Prisma.AgentRunUpdateManyWithWhereWithoutAgentVersionInput | Prisma.AgentRunUpdateManyWithWhereWithoutAgentVersionInput[];
    deleteMany?: Prisma.AgentRunScalarWhereInput | Prisma.AgentRunScalarWhereInput[];
};
export type AgentRunCreateNestedOneWithoutEventInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutEventInput, Prisma.AgentRunUncheckedCreateWithoutEventInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutEventInput;
    connect?: Prisma.AgentRunWhereUniqueInput;
};
export type AgentRunUncheckedCreateNestedOneWithoutEventInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutEventInput, Prisma.AgentRunUncheckedCreateWithoutEventInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutEventInput;
    connect?: Prisma.AgentRunWhereUniqueInput;
};
export type AgentRunUpdateOneWithoutEventNestedInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutEventInput, Prisma.AgentRunUncheckedCreateWithoutEventInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutEventInput;
    upsert?: Prisma.AgentRunUpsertWithoutEventInput;
    disconnect?: Prisma.AgentRunWhereInput | boolean;
    delete?: Prisma.AgentRunWhereInput | boolean;
    connect?: Prisma.AgentRunWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AgentRunUpdateToOneWithWhereWithoutEventInput, Prisma.AgentRunUpdateWithoutEventInput>, Prisma.AgentRunUncheckedUpdateWithoutEventInput>;
};
export type AgentRunUncheckedUpdateOneWithoutEventNestedInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutEventInput, Prisma.AgentRunUncheckedCreateWithoutEventInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutEventInput;
    upsert?: Prisma.AgentRunUpsertWithoutEventInput;
    disconnect?: Prisma.AgentRunWhereInput | boolean;
    delete?: Prisma.AgentRunWhereInput | boolean;
    connect?: Prisma.AgentRunWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AgentRunUpdateToOneWithWhereWithoutEventInput, Prisma.AgentRunUpdateWithoutEventInput>, Prisma.AgentRunUncheckedUpdateWithoutEventInput>;
};
export type EnumRunStatusFieldUpdateOperationsInput = {
    set?: $Enums.RunStatus;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type AgentRunCreateNestedOneWithoutStepsInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutStepsInput, Prisma.AgentRunUncheckedCreateWithoutStepsInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutStepsInput;
    connect?: Prisma.AgentRunWhereUniqueInput;
};
export type AgentRunUpdateOneRequiredWithoutStepsNestedInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutStepsInput, Prisma.AgentRunUncheckedCreateWithoutStepsInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutStepsInput;
    upsert?: Prisma.AgentRunUpsertWithoutStepsInput;
    connect?: Prisma.AgentRunWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AgentRunUpdateToOneWithWhereWithoutStepsInput, Prisma.AgentRunUpdateWithoutStepsInput>, Prisma.AgentRunUncheckedUpdateWithoutStepsInput>;
};
export type AgentRunCreateNestedOneWithoutApprovalsInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutApprovalsInput, Prisma.AgentRunUncheckedCreateWithoutApprovalsInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutApprovalsInput;
    connect?: Prisma.AgentRunWhereUniqueInput;
};
export type AgentRunUpdateOneRequiredWithoutApprovalsNestedInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutApprovalsInput, Prisma.AgentRunUncheckedCreateWithoutApprovalsInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutApprovalsInput;
    upsert?: Prisma.AgentRunUpsertWithoutApprovalsInput;
    connect?: Prisma.AgentRunWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AgentRunUpdateToOneWithWhereWithoutApprovalsInput, Prisma.AgentRunUpdateWithoutApprovalsInput>, Prisma.AgentRunUncheckedUpdateWithoutApprovalsInput>;
};
export type AgentRunCreateNestedOneWithoutAuditEventsInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutAuditEventsInput, Prisma.AgentRunUncheckedCreateWithoutAuditEventsInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutAuditEventsInput;
    connect?: Prisma.AgentRunWhereUniqueInput;
};
export type AgentRunUpdateOneWithoutAuditEventsNestedInput = {
    create?: Prisma.XOR<Prisma.AgentRunCreateWithoutAuditEventsInput, Prisma.AgentRunUncheckedCreateWithoutAuditEventsInput>;
    connectOrCreate?: Prisma.AgentRunCreateOrConnectWithoutAuditEventsInput;
    upsert?: Prisma.AgentRunUpsertWithoutAuditEventsInput;
    disconnect?: Prisma.AgentRunWhereInput | boolean;
    delete?: Prisma.AgentRunWhereInput | boolean;
    connect?: Prisma.AgentRunWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AgentRunUpdateToOneWithWhereWithoutAuditEventsInput, Prisma.AgentRunUpdateWithoutAuditEventsInput>, Prisma.AgentRunUncheckedUpdateWithoutAuditEventsInput>;
};
export type AgentRunCreateWithoutAgentVersionInput = {
    runId?: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    event: Prisma.EventInboxCreateNestedOneWithoutRunInput;
    steps?: Prisma.AgentStepCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventCreateNestedManyWithoutRunInput;
};
export type AgentRunUncheckedCreateWithoutAgentVersionInput = {
    runId?: string;
    eventId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    steps?: Prisma.AgentStepUncheckedCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalUncheckedCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventUncheckedCreateNestedManyWithoutRunInput;
};
export type AgentRunCreateOrConnectWithoutAgentVersionInput = {
    where: Prisma.AgentRunWhereUniqueInput;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutAgentVersionInput, Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput>;
};
export type AgentRunCreateManyAgentVersionInputEnvelope = {
    data: Prisma.AgentRunCreateManyAgentVersionInput | Prisma.AgentRunCreateManyAgentVersionInput[];
    skipDuplicates?: boolean;
};
export type AgentRunUpsertWithWhereUniqueWithoutAgentVersionInput = {
    where: Prisma.AgentRunWhereUniqueInput;
    update: Prisma.XOR<Prisma.AgentRunUpdateWithoutAgentVersionInput, Prisma.AgentRunUncheckedUpdateWithoutAgentVersionInput>;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutAgentVersionInput, Prisma.AgentRunUncheckedCreateWithoutAgentVersionInput>;
};
export type AgentRunUpdateWithWhereUniqueWithoutAgentVersionInput = {
    where: Prisma.AgentRunWhereUniqueInput;
    data: Prisma.XOR<Prisma.AgentRunUpdateWithoutAgentVersionInput, Prisma.AgentRunUncheckedUpdateWithoutAgentVersionInput>;
};
export type AgentRunUpdateManyWithWhereWithoutAgentVersionInput = {
    where: Prisma.AgentRunScalarWhereInput;
    data: Prisma.XOR<Prisma.AgentRunUpdateManyMutationInput, Prisma.AgentRunUncheckedUpdateManyWithoutAgentVersionInput>;
};
export type AgentRunScalarWhereInput = {
    AND?: Prisma.AgentRunScalarWhereInput | Prisma.AgentRunScalarWhereInput[];
    OR?: Prisma.AgentRunScalarWhereInput[];
    NOT?: Prisma.AgentRunScalarWhereInput | Prisma.AgentRunScalarWhereInput[];
    runId?: Prisma.StringFilter<"AgentRun"> | string;
    agentVersionId?: Prisma.StringFilter<"AgentRun"> | string;
    eventId?: Prisma.StringFilter<"AgentRun"> | string;
    status?: Prisma.EnumRunStatusFilter<"AgentRun"> | $Enums.RunStatus;
    ownerName?: Prisma.StringFilter<"AgentRun"> | string;
    correlationKey?: Prisma.StringNullableFilter<"AgentRun"> | string | null;
    startedAt?: Prisma.DateTimeFilter<"AgentRun"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"AgentRun"> | Date | string | null;
    errorDetail?: Prisma.JsonNullableFilter<"AgentRun">;
    costCents?: Prisma.IntNullableFilter<"AgentRun"> | number | null;
};
export type AgentRunCreateWithoutEventInput = {
    runId?: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    agentVersion: Prisma.AgentVersionCreateNestedOneWithoutRunsInput;
    steps?: Prisma.AgentStepCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventCreateNestedManyWithoutRunInput;
};
export type AgentRunUncheckedCreateWithoutEventInput = {
    runId?: string;
    agentVersionId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    steps?: Prisma.AgentStepUncheckedCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalUncheckedCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventUncheckedCreateNestedManyWithoutRunInput;
};
export type AgentRunCreateOrConnectWithoutEventInput = {
    where: Prisma.AgentRunWhereUniqueInput;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutEventInput, Prisma.AgentRunUncheckedCreateWithoutEventInput>;
};
export type AgentRunUpsertWithoutEventInput = {
    update: Prisma.XOR<Prisma.AgentRunUpdateWithoutEventInput, Prisma.AgentRunUncheckedUpdateWithoutEventInput>;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutEventInput, Prisma.AgentRunUncheckedCreateWithoutEventInput>;
    where?: Prisma.AgentRunWhereInput;
};
export type AgentRunUpdateToOneWithWhereWithoutEventInput = {
    where?: Prisma.AgentRunWhereInput;
    data: Prisma.XOR<Prisma.AgentRunUpdateWithoutEventInput, Prisma.AgentRunUncheckedUpdateWithoutEventInput>;
};
export type AgentRunUpdateWithoutEventInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    agentVersion?: Prisma.AgentVersionUpdateOneRequiredWithoutRunsNestedInput;
    steps?: Prisma.AgentStepUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUpdateManyWithoutRunNestedInput;
};
export type AgentRunUncheckedUpdateWithoutEventInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    agentVersionId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    steps?: Prisma.AgentStepUncheckedUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUncheckedUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUncheckedUpdateManyWithoutRunNestedInput;
};
export type AgentRunCreateWithoutStepsInput = {
    runId?: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    agentVersion: Prisma.AgentVersionCreateNestedOneWithoutRunsInput;
    event: Prisma.EventInboxCreateNestedOneWithoutRunInput;
    approvals?: Prisma.ApprovalCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventCreateNestedManyWithoutRunInput;
};
export type AgentRunUncheckedCreateWithoutStepsInput = {
    runId?: string;
    agentVersionId: string;
    eventId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    approvals?: Prisma.ApprovalUncheckedCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventUncheckedCreateNestedManyWithoutRunInput;
};
export type AgentRunCreateOrConnectWithoutStepsInput = {
    where: Prisma.AgentRunWhereUniqueInput;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutStepsInput, Prisma.AgentRunUncheckedCreateWithoutStepsInput>;
};
export type AgentRunUpsertWithoutStepsInput = {
    update: Prisma.XOR<Prisma.AgentRunUpdateWithoutStepsInput, Prisma.AgentRunUncheckedUpdateWithoutStepsInput>;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutStepsInput, Prisma.AgentRunUncheckedCreateWithoutStepsInput>;
    where?: Prisma.AgentRunWhereInput;
};
export type AgentRunUpdateToOneWithWhereWithoutStepsInput = {
    where?: Prisma.AgentRunWhereInput;
    data: Prisma.XOR<Prisma.AgentRunUpdateWithoutStepsInput, Prisma.AgentRunUncheckedUpdateWithoutStepsInput>;
};
export type AgentRunUpdateWithoutStepsInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    agentVersion?: Prisma.AgentVersionUpdateOneRequiredWithoutRunsNestedInput;
    event?: Prisma.EventInboxUpdateOneRequiredWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUpdateManyWithoutRunNestedInput;
};
export type AgentRunUncheckedUpdateWithoutStepsInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    agentVersionId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    approvals?: Prisma.ApprovalUncheckedUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUncheckedUpdateManyWithoutRunNestedInput;
};
export type AgentRunCreateWithoutApprovalsInput = {
    runId?: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    agentVersion: Prisma.AgentVersionCreateNestedOneWithoutRunsInput;
    event: Prisma.EventInboxCreateNestedOneWithoutRunInput;
    steps?: Prisma.AgentStepCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventCreateNestedManyWithoutRunInput;
};
export type AgentRunUncheckedCreateWithoutApprovalsInput = {
    runId?: string;
    agentVersionId: string;
    eventId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    steps?: Prisma.AgentStepUncheckedCreateNestedManyWithoutRunInput;
    auditEvents?: Prisma.AuditEventUncheckedCreateNestedManyWithoutRunInput;
};
export type AgentRunCreateOrConnectWithoutApprovalsInput = {
    where: Prisma.AgentRunWhereUniqueInput;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutApprovalsInput, Prisma.AgentRunUncheckedCreateWithoutApprovalsInput>;
};
export type AgentRunUpsertWithoutApprovalsInput = {
    update: Prisma.XOR<Prisma.AgentRunUpdateWithoutApprovalsInput, Prisma.AgentRunUncheckedUpdateWithoutApprovalsInput>;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutApprovalsInput, Prisma.AgentRunUncheckedCreateWithoutApprovalsInput>;
    where?: Prisma.AgentRunWhereInput;
};
export type AgentRunUpdateToOneWithWhereWithoutApprovalsInput = {
    where?: Prisma.AgentRunWhereInput;
    data: Prisma.XOR<Prisma.AgentRunUpdateWithoutApprovalsInput, Prisma.AgentRunUncheckedUpdateWithoutApprovalsInput>;
};
export type AgentRunUpdateWithoutApprovalsInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    agentVersion?: Prisma.AgentVersionUpdateOneRequiredWithoutRunsNestedInput;
    event?: Prisma.EventInboxUpdateOneRequiredWithoutRunNestedInput;
    steps?: Prisma.AgentStepUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUpdateManyWithoutRunNestedInput;
};
export type AgentRunUncheckedUpdateWithoutApprovalsInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    agentVersionId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    steps?: Prisma.AgentStepUncheckedUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUncheckedUpdateManyWithoutRunNestedInput;
};
export type AgentRunCreateWithoutAuditEventsInput = {
    runId?: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    agentVersion: Prisma.AgentVersionCreateNestedOneWithoutRunsInput;
    event: Prisma.EventInboxCreateNestedOneWithoutRunInput;
    steps?: Prisma.AgentStepCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalCreateNestedManyWithoutRunInput;
};
export type AgentRunUncheckedCreateWithoutAuditEventsInput = {
    runId?: string;
    agentVersionId: string;
    eventId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
    steps?: Prisma.AgentStepUncheckedCreateNestedManyWithoutRunInput;
    approvals?: Prisma.ApprovalUncheckedCreateNestedManyWithoutRunInput;
};
export type AgentRunCreateOrConnectWithoutAuditEventsInput = {
    where: Prisma.AgentRunWhereUniqueInput;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutAuditEventsInput, Prisma.AgentRunUncheckedCreateWithoutAuditEventsInput>;
};
export type AgentRunUpsertWithoutAuditEventsInput = {
    update: Prisma.XOR<Prisma.AgentRunUpdateWithoutAuditEventsInput, Prisma.AgentRunUncheckedUpdateWithoutAuditEventsInput>;
    create: Prisma.XOR<Prisma.AgentRunCreateWithoutAuditEventsInput, Prisma.AgentRunUncheckedCreateWithoutAuditEventsInput>;
    where?: Prisma.AgentRunWhereInput;
};
export type AgentRunUpdateToOneWithWhereWithoutAuditEventsInput = {
    where?: Prisma.AgentRunWhereInput;
    data: Prisma.XOR<Prisma.AgentRunUpdateWithoutAuditEventsInput, Prisma.AgentRunUncheckedUpdateWithoutAuditEventsInput>;
};
export type AgentRunUpdateWithoutAuditEventsInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    agentVersion?: Prisma.AgentVersionUpdateOneRequiredWithoutRunsNestedInput;
    event?: Prisma.EventInboxUpdateOneRequiredWithoutRunNestedInput;
    steps?: Prisma.AgentStepUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUpdateManyWithoutRunNestedInput;
};
export type AgentRunUncheckedUpdateWithoutAuditEventsInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    agentVersionId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    steps?: Prisma.AgentStepUncheckedUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUncheckedUpdateManyWithoutRunNestedInput;
};
export type AgentRunCreateManyAgentVersionInput = {
    runId?: string;
    eventId: string;
    status?: $Enums.RunStatus;
    ownerName: string;
    correlationKey?: string | null;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: number | null;
};
export type AgentRunUpdateWithoutAgentVersionInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    event?: Prisma.EventInboxUpdateOneRequiredWithoutRunNestedInput;
    steps?: Prisma.AgentStepUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUpdateManyWithoutRunNestedInput;
};
export type AgentRunUncheckedUpdateWithoutAgentVersionInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    steps?: Prisma.AgentStepUncheckedUpdateManyWithoutRunNestedInput;
    approvals?: Prisma.ApprovalUncheckedUpdateManyWithoutRunNestedInput;
    auditEvents?: Prisma.AuditEventUncheckedUpdateManyWithoutRunNestedInput;
};
export type AgentRunUncheckedUpdateManyWithoutAgentVersionInput = {
    runId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumRunStatusFieldUpdateOperationsInput | $Enums.RunStatus;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    correlationKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    errorDetail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    costCents?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
/**
 * Count Type AgentRunCountOutputType
 */
export type AgentRunCountOutputType = {
    steps: number;
    approvals: number;
    auditEvents: number;
};
export type AgentRunCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    steps?: boolean | AgentRunCountOutputTypeCountStepsArgs;
    approvals?: boolean | AgentRunCountOutputTypeCountApprovalsArgs;
    auditEvents?: boolean | AgentRunCountOutputTypeCountAuditEventsArgs;
};
/**
 * AgentRunCountOutputType without action
 */
export type AgentRunCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRunCountOutputType
     */
    select?: Prisma.AgentRunCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * AgentRunCountOutputType without action
 */
export type AgentRunCountOutputTypeCountStepsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AgentStepWhereInput;
};
/**
 * AgentRunCountOutputType without action
 */
export type AgentRunCountOutputTypeCountApprovalsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApprovalWhereInput;
};
/**
 * AgentRunCountOutputType without action
 */
export type AgentRunCountOutputTypeCountAuditEventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditEventWhereInput;
};
export type AgentRunSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    runId?: boolean;
    agentVersionId?: boolean;
    eventId?: boolean;
    status?: boolean;
    ownerName?: boolean;
    correlationKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    errorDetail?: boolean;
    costCents?: boolean;
    agentVersion?: boolean | Prisma.AgentVersionDefaultArgs<ExtArgs>;
    event?: boolean | Prisma.EventInboxDefaultArgs<ExtArgs>;
    steps?: boolean | Prisma.AgentRun$stepsArgs<ExtArgs>;
    approvals?: boolean | Prisma.AgentRun$approvalsArgs<ExtArgs>;
    auditEvents?: boolean | Prisma.AgentRun$auditEventsArgs<ExtArgs>;
    _count?: boolean | Prisma.AgentRunCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["agentRun"]>;
export type AgentRunSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    runId?: boolean;
    agentVersionId?: boolean;
    eventId?: boolean;
    status?: boolean;
    ownerName?: boolean;
    correlationKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    errorDetail?: boolean;
    costCents?: boolean;
    agentVersion?: boolean | Prisma.AgentVersionDefaultArgs<ExtArgs>;
    event?: boolean | Prisma.EventInboxDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["agentRun"]>;
export type AgentRunSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    runId?: boolean;
    agentVersionId?: boolean;
    eventId?: boolean;
    status?: boolean;
    ownerName?: boolean;
    correlationKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    errorDetail?: boolean;
    costCents?: boolean;
    agentVersion?: boolean | Prisma.AgentVersionDefaultArgs<ExtArgs>;
    event?: boolean | Prisma.EventInboxDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["agentRun"]>;
export type AgentRunSelectScalar = {
    runId?: boolean;
    agentVersionId?: boolean;
    eventId?: boolean;
    status?: boolean;
    ownerName?: boolean;
    correlationKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    errorDetail?: boolean;
    costCents?: boolean;
};
export type AgentRunOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"runId" | "agentVersionId" | "eventId" | "status" | "ownerName" | "correlationKey" | "startedAt" | "completedAt" | "errorDetail" | "costCents", ExtArgs["result"]["agentRun"]>;
export type AgentRunInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    agentVersion?: boolean | Prisma.AgentVersionDefaultArgs<ExtArgs>;
    event?: boolean | Prisma.EventInboxDefaultArgs<ExtArgs>;
    steps?: boolean | Prisma.AgentRun$stepsArgs<ExtArgs>;
    approvals?: boolean | Prisma.AgentRun$approvalsArgs<ExtArgs>;
    auditEvents?: boolean | Prisma.AgentRun$auditEventsArgs<ExtArgs>;
    _count?: boolean | Prisma.AgentRunCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AgentRunIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    agentVersion?: boolean | Prisma.AgentVersionDefaultArgs<ExtArgs>;
    event?: boolean | Prisma.EventInboxDefaultArgs<ExtArgs>;
};
export type AgentRunIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    agentVersion?: boolean | Prisma.AgentVersionDefaultArgs<ExtArgs>;
    event?: boolean | Prisma.EventInboxDefaultArgs<ExtArgs>;
};
export type $AgentRunPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AgentRun";
    objects: {
        agentVersion: Prisma.$AgentVersionPayload<ExtArgs>;
        event: Prisma.$EventInboxPayload<ExtArgs>;
        steps: Prisma.$AgentStepPayload<ExtArgs>[];
        approvals: Prisma.$ApprovalPayload<ExtArgs>[];
        auditEvents: Prisma.$AuditEventPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        runId: string;
        agentVersionId: string;
        eventId: string;
        status: $Enums.RunStatus;
        ownerName: string;
        correlationKey: string | null;
        startedAt: Date;
        completedAt: Date | null;
        errorDetail: runtime.JsonValue | null;
        costCents: number | null;
    }, ExtArgs["result"]["agentRun"]>;
    composites: {};
};
export type AgentRunGetPayload<S extends boolean | null | undefined | AgentRunDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AgentRunPayload, S>;
export type AgentRunCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AgentRunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AgentRunCountAggregateInputType | true;
};
export interface AgentRunDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AgentRun'];
        meta: {
            name: 'AgentRun';
        };
    };
    /**
     * Find zero or one AgentRun that matches the filter.
     * @param {AgentRunFindUniqueArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AgentRunFindUniqueArgs>(args: Prisma.SelectSubset<T, AgentRunFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one AgentRun that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AgentRunFindUniqueOrThrowArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AgentRunFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AgentRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AgentRun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunFindFirstArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AgentRunFindFirstArgs>(args?: Prisma.SelectSubset<T, AgentRunFindFirstArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AgentRun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunFindFirstOrThrowArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AgentRunFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AgentRunFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more AgentRuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AgentRuns
     * const agentRuns = await prisma.agentRun.findMany()
     *
     * // Get first 10 AgentRuns
     * const agentRuns = await prisma.agentRun.findMany({ take: 10 })
     *
     * // Only select the `runId`
     * const agentRunWithRunIdOnly = await prisma.agentRun.findMany({ select: { runId: true } })
     *
     */
    findMany<T extends AgentRunFindManyArgs>(args?: Prisma.SelectSubset<T, AgentRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a AgentRun.
     * @param {AgentRunCreateArgs} args - Arguments to create a AgentRun.
     * @example
     * // Create one AgentRun
     * const AgentRun = await prisma.agentRun.create({
     *   data: {
     *     // ... data to create a AgentRun
     *   }
     * })
     *
     */
    create<T extends AgentRunCreateArgs>(args: Prisma.SelectSubset<T, AgentRunCreateArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many AgentRuns.
     * @param {AgentRunCreateManyArgs} args - Arguments to create many AgentRuns.
     * @example
     * // Create many AgentRuns
     * const agentRun = await prisma.agentRun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AgentRunCreateManyArgs>(args?: Prisma.SelectSubset<T, AgentRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many AgentRuns and returns the data saved in the database.
     * @param {AgentRunCreateManyAndReturnArgs} args - Arguments to create many AgentRuns.
     * @example
     * // Create many AgentRuns
     * const agentRun = await prisma.agentRun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many AgentRuns and only return the `runId`
     * const agentRunWithRunIdOnly = await prisma.agentRun.createManyAndReturn({
     *   select: { runId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AgentRunCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AgentRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a AgentRun.
     * @param {AgentRunDeleteArgs} args - Arguments to delete one AgentRun.
     * @example
     * // Delete one AgentRun
     * const AgentRun = await prisma.agentRun.delete({
     *   where: {
     *     // ... filter to delete one AgentRun
     *   }
     * })
     *
     */
    delete<T extends AgentRunDeleteArgs>(args: Prisma.SelectSubset<T, AgentRunDeleteArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one AgentRun.
     * @param {AgentRunUpdateArgs} args - Arguments to update one AgentRun.
     * @example
     * // Update one AgentRun
     * const agentRun = await prisma.agentRun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AgentRunUpdateArgs>(args: Prisma.SelectSubset<T, AgentRunUpdateArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more AgentRuns.
     * @param {AgentRunDeleteManyArgs} args - Arguments to filter AgentRuns to delete.
     * @example
     * // Delete a few AgentRuns
     * const { count } = await prisma.agentRun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AgentRunDeleteManyArgs>(args?: Prisma.SelectSubset<T, AgentRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AgentRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AgentRuns
     * const agentRun = await prisma.agentRun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AgentRunUpdateManyArgs>(args: Prisma.SelectSubset<T, AgentRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AgentRuns and returns the data updated in the database.
     * @param {AgentRunUpdateManyAndReturnArgs} args - Arguments to update many AgentRuns.
     * @example
     * // Update many AgentRuns
     * const agentRun = await prisma.agentRun.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more AgentRuns and only return the `runId`
     * const agentRunWithRunIdOnly = await prisma.agentRun.updateManyAndReturn({
     *   select: { runId: true },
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
    updateManyAndReturn<T extends AgentRunUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AgentRunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one AgentRun.
     * @param {AgentRunUpsertArgs} args - Arguments to update or create a AgentRun.
     * @example
     * // Update or create a AgentRun
     * const agentRun = await prisma.agentRun.upsert({
     *   create: {
     *     // ... data to create a AgentRun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AgentRun we want to update
     *   }
     * })
     */
    upsert<T extends AgentRunUpsertArgs>(args: Prisma.SelectSubset<T, AgentRunUpsertArgs<ExtArgs>>): Prisma.Prisma__AgentRunClient<runtime.Types.Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of AgentRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunCountArgs} args - Arguments to filter AgentRuns to count.
     * @example
     * // Count the number of AgentRuns
     * const count = await prisma.agentRun.count({
     *   where: {
     *     // ... the filter for the AgentRuns we want to count
     *   }
     * })
    **/
    count<T extends AgentRunCountArgs>(args?: Prisma.Subset<T, AgentRunCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AgentRunCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a AgentRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AgentRunAggregateArgs>(args: Prisma.Subset<T, AgentRunAggregateArgs>): Prisma.PrismaPromise<GetAgentRunAggregateType<T>>;
    /**
     * Group by AgentRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AgentRunGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AgentRunGroupByArgs['orderBy'];
    } : {
        orderBy?: AgentRunGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AgentRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgentRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the AgentRun model
     */
    readonly fields: AgentRunFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for AgentRun.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AgentRunClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    agentVersion<T extends Prisma.AgentVersionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AgentVersionDefaultArgs<ExtArgs>>): Prisma.Prisma__AgentVersionClient<runtime.Types.Result.GetResult<Prisma.$AgentVersionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    event<T extends Prisma.EventInboxDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EventInboxDefaultArgs<ExtArgs>>): Prisma.Prisma__EventInboxClient<runtime.Types.Result.GetResult<Prisma.$EventInboxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    steps<T extends Prisma.AgentRun$stepsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AgentRun$stepsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    approvals<T extends Prisma.AgentRun$approvalsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AgentRun$approvalsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    auditEvents<T extends Prisma.AgentRun$auditEventsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AgentRun$auditEventsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the AgentRun model
 */
export interface AgentRunFieldRefs {
    readonly runId: Prisma.FieldRef<"AgentRun", 'String'>;
    readonly agentVersionId: Prisma.FieldRef<"AgentRun", 'String'>;
    readonly eventId: Prisma.FieldRef<"AgentRun", 'String'>;
    readonly status: Prisma.FieldRef<"AgentRun", 'RunStatus'>;
    readonly ownerName: Prisma.FieldRef<"AgentRun", 'String'>;
    readonly correlationKey: Prisma.FieldRef<"AgentRun", 'String'>;
    readonly startedAt: Prisma.FieldRef<"AgentRun", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"AgentRun", 'DateTime'>;
    readonly errorDetail: Prisma.FieldRef<"AgentRun", 'Json'>;
    readonly costCents: Prisma.FieldRef<"AgentRun", 'Int'>;
}
/**
 * AgentRun findUnique
 */
export type AgentRunFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AgentRun to fetch.
     */
    where: Prisma.AgentRunWhereUniqueInput;
};
/**
 * AgentRun findUniqueOrThrow
 */
export type AgentRunFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AgentRun to fetch.
     */
    where: Prisma.AgentRunWhereUniqueInput;
};
/**
 * AgentRun findFirst
 */
export type AgentRunFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AgentRun to fetch.
     */
    where?: Prisma.AgentRunWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: Prisma.AgentRunOrderByWithRelationInput | Prisma.AgentRunOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AgentRuns.
     */
    cursor?: Prisma.AgentRunWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentRuns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AgentRuns.
     */
    distinct?: Prisma.AgentRunScalarFieldEnum | Prisma.AgentRunScalarFieldEnum[];
};
/**
 * AgentRun findFirstOrThrow
 */
export type AgentRunFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AgentRun to fetch.
     */
    where?: Prisma.AgentRunWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: Prisma.AgentRunOrderByWithRelationInput | Prisma.AgentRunOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AgentRuns.
     */
    cursor?: Prisma.AgentRunWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentRuns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AgentRuns.
     */
    distinct?: Prisma.AgentRunScalarFieldEnum | Prisma.AgentRunScalarFieldEnum[];
};
/**
 * AgentRun findMany
 */
export type AgentRunFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AgentRuns to fetch.
     */
    where?: Prisma.AgentRunWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: Prisma.AgentRunOrderByWithRelationInput | Prisma.AgentRunOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing AgentRuns.
     */
    cursor?: Prisma.AgentRunWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentRuns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AgentRuns.
     */
    distinct?: Prisma.AgentRunScalarFieldEnum | Prisma.AgentRunScalarFieldEnum[];
};
/**
 * AgentRun create
 */
export type AgentRunCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a AgentRun.
     */
    data: Prisma.XOR<Prisma.AgentRunCreateInput, Prisma.AgentRunUncheckedCreateInput>;
};
/**
 * AgentRun createMany
 */
export type AgentRunCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many AgentRuns.
     */
    data: Prisma.AgentRunCreateManyInput | Prisma.AgentRunCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AgentRun createManyAndReturn
 */
export type AgentRunCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: Prisma.AgentRunSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: Prisma.AgentRunOmit<ExtArgs> | null;
    /**
     * The data used to create many AgentRuns.
     */
    data: Prisma.AgentRunCreateManyInput | Prisma.AgentRunCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentRunIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * AgentRun update
 */
export type AgentRunUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a AgentRun.
     */
    data: Prisma.XOR<Prisma.AgentRunUpdateInput, Prisma.AgentRunUncheckedUpdateInput>;
    /**
     * Choose, which AgentRun to update.
     */
    where: Prisma.AgentRunWhereUniqueInput;
};
/**
 * AgentRun updateMany
 */
export type AgentRunUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update AgentRuns.
     */
    data: Prisma.XOR<Prisma.AgentRunUpdateManyMutationInput, Prisma.AgentRunUncheckedUpdateManyInput>;
    /**
     * Filter which AgentRuns to update
     */
    where?: Prisma.AgentRunWhereInput;
    /**
     * Limit how many AgentRuns to update.
     */
    limit?: number;
};
/**
 * AgentRun updateManyAndReturn
 */
export type AgentRunUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: Prisma.AgentRunSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: Prisma.AgentRunOmit<ExtArgs> | null;
    /**
     * The data used to update AgentRuns.
     */
    data: Prisma.XOR<Prisma.AgentRunUpdateManyMutationInput, Prisma.AgentRunUncheckedUpdateManyInput>;
    /**
     * Filter which AgentRuns to update
     */
    where?: Prisma.AgentRunWhereInput;
    /**
     * Limit how many AgentRuns to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentRunIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * AgentRun upsert
 */
export type AgentRunUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the AgentRun to update in case it exists.
     */
    where: Prisma.AgentRunWhereUniqueInput;
    /**
     * In case the AgentRun found by the `where` argument doesn't exist, create a new AgentRun with this data.
     */
    create: Prisma.XOR<Prisma.AgentRunCreateInput, Prisma.AgentRunUncheckedCreateInput>;
    /**
     * In case the AgentRun was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AgentRunUpdateInput, Prisma.AgentRunUncheckedUpdateInput>;
};
/**
 * AgentRun delete
 */
export type AgentRunDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which AgentRun to delete.
     */
    where: Prisma.AgentRunWhereUniqueInput;
};
/**
 * AgentRun deleteMany
 */
export type AgentRunDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AgentRuns to delete
     */
    where?: Prisma.AgentRunWhereInput;
    /**
     * Limit how many AgentRuns to delete.
     */
    limit?: number;
};
/**
 * AgentRun.steps
 */
export type AgentRun$stepsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: Prisma.AgentStepSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: Prisma.AgentStepOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentStepInclude<ExtArgs> | null;
    where?: Prisma.AgentStepWhereInput;
    orderBy?: Prisma.AgentStepOrderByWithRelationInput | Prisma.AgentStepOrderByWithRelationInput[];
    cursor?: Prisma.AgentStepWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AgentStepScalarFieldEnum | Prisma.AgentStepScalarFieldEnum[];
};
/**
 * AgentRun.approvals
 */
export type AgentRun$approvalsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Approval
     */
    select?: Prisma.ApprovalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Approval
     */
    omit?: Prisma.ApprovalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ApprovalInclude<ExtArgs> | null;
    where?: Prisma.ApprovalWhereInput;
    orderBy?: Prisma.ApprovalOrderByWithRelationInput | Prisma.ApprovalOrderByWithRelationInput[];
    cursor?: Prisma.ApprovalWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ApprovalScalarFieldEnum | Prisma.ApprovalScalarFieldEnum[];
};
/**
 * AgentRun.auditEvents
 */
export type AgentRun$auditEventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditEvent
     */
    select?: Prisma.AuditEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AuditEvent
     */
    omit?: Prisma.AuditEventOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AuditEventInclude<ExtArgs> | null;
    where?: Prisma.AuditEventWhereInput;
    orderBy?: Prisma.AuditEventOrderByWithRelationInput | Prisma.AuditEventOrderByWithRelationInput[];
    cursor?: Prisma.AuditEventWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditEventScalarFieldEnum | Prisma.AuditEventScalarFieldEnum[];
};
/**
 * AgentRun without action
 */
export type AgentRunDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
