import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model AgentDefinition
 *
 */
export type AgentDefinitionModel = runtime.Types.Result.DefaultSelection<Prisma.$AgentDefinitionPayload>;
export type AggregateAgentDefinition = {
    _count: AgentDefinitionCountAggregateOutputType | null;
    _min: AgentDefinitionMinAggregateOutputType | null;
    _max: AgentDefinitionMaxAggregateOutputType | null;
};
export type AgentDefinitionMinAggregateOutputType = {
    agentId: string | null;
    name: string | null;
    ownerName: string | null;
    escalationTo: string | null;
    riskTier: $Enums.AgentRiskTier | null;
    createdAt: Date | null;
};
export type AgentDefinitionMaxAggregateOutputType = {
    agentId: string | null;
    name: string | null;
    ownerName: string | null;
    escalationTo: string | null;
    riskTier: $Enums.AgentRiskTier | null;
    createdAt: Date | null;
};
export type AgentDefinitionCountAggregateOutputType = {
    agentId: number;
    name: number;
    ownerName: number;
    escalationTo: number;
    riskTier: number;
    createdAt: number;
    _all: number;
};
export type AgentDefinitionMinAggregateInputType = {
    agentId?: true;
    name?: true;
    ownerName?: true;
    escalationTo?: true;
    riskTier?: true;
    createdAt?: true;
};
export type AgentDefinitionMaxAggregateInputType = {
    agentId?: true;
    name?: true;
    ownerName?: true;
    escalationTo?: true;
    riskTier?: true;
    createdAt?: true;
};
export type AgentDefinitionCountAggregateInputType = {
    agentId?: true;
    name?: true;
    ownerName?: true;
    escalationTo?: true;
    riskTier?: true;
    createdAt?: true;
    _all?: true;
};
export type AgentDefinitionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AgentDefinition to aggregate.
     */
    where?: Prisma.AgentDefinitionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentDefinitions to fetch.
     */
    orderBy?: Prisma.AgentDefinitionOrderByWithRelationInput | Prisma.AgentDefinitionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AgentDefinitionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentDefinitions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentDefinitions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned AgentDefinitions
    **/
    _count?: true | AgentDefinitionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AgentDefinitionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AgentDefinitionMaxAggregateInputType;
};
export type GetAgentDefinitionAggregateType<T extends AgentDefinitionAggregateArgs> = {
    [P in keyof T & keyof AggregateAgentDefinition]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAgentDefinition[P]> : Prisma.GetScalarType<T[P], AggregateAgentDefinition[P]>;
};
export type AgentDefinitionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AgentDefinitionWhereInput;
    orderBy?: Prisma.AgentDefinitionOrderByWithAggregationInput | Prisma.AgentDefinitionOrderByWithAggregationInput[];
    by: Prisma.AgentDefinitionScalarFieldEnum[] | Prisma.AgentDefinitionScalarFieldEnum;
    having?: Prisma.AgentDefinitionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AgentDefinitionCountAggregateInputType | true;
    _min?: AgentDefinitionMinAggregateInputType;
    _max?: AgentDefinitionMaxAggregateInputType;
};
export type AgentDefinitionGroupByOutputType = {
    agentId: string;
    name: string;
    ownerName: string;
    escalationTo: string | null;
    riskTier: $Enums.AgentRiskTier;
    createdAt: Date;
    _count: AgentDefinitionCountAggregateOutputType | null;
    _min: AgentDefinitionMinAggregateOutputType | null;
    _max: AgentDefinitionMaxAggregateOutputType | null;
};
export type GetAgentDefinitionGroupByPayload<T extends AgentDefinitionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AgentDefinitionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AgentDefinitionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AgentDefinitionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AgentDefinitionGroupByOutputType[P]>;
}>>;
export type AgentDefinitionWhereInput = {
    AND?: Prisma.AgentDefinitionWhereInput | Prisma.AgentDefinitionWhereInput[];
    OR?: Prisma.AgentDefinitionWhereInput[];
    NOT?: Prisma.AgentDefinitionWhereInput | Prisma.AgentDefinitionWhereInput[];
    agentId?: Prisma.StringFilter<"AgentDefinition"> | string;
    name?: Prisma.StringFilter<"AgentDefinition"> | string;
    ownerName?: Prisma.StringFilter<"AgentDefinition"> | string;
    escalationTo?: Prisma.StringNullableFilter<"AgentDefinition"> | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFilter<"AgentDefinition"> | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFilter<"AgentDefinition"> | Date | string;
    versions?: Prisma.AgentVersionListRelationFilter;
};
export type AgentDefinitionOrderByWithRelationInput = {
    agentId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    escalationTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    riskTier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    versions?: Prisma.AgentVersionOrderByRelationAggregateInput;
};
export type AgentDefinitionWhereUniqueInput = Prisma.AtLeast<{
    agentId?: string;
    AND?: Prisma.AgentDefinitionWhereInput | Prisma.AgentDefinitionWhereInput[];
    OR?: Prisma.AgentDefinitionWhereInput[];
    NOT?: Prisma.AgentDefinitionWhereInput | Prisma.AgentDefinitionWhereInput[];
    name?: Prisma.StringFilter<"AgentDefinition"> | string;
    ownerName?: Prisma.StringFilter<"AgentDefinition"> | string;
    escalationTo?: Prisma.StringNullableFilter<"AgentDefinition"> | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFilter<"AgentDefinition"> | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFilter<"AgentDefinition"> | Date | string;
    versions?: Prisma.AgentVersionListRelationFilter;
}, "agentId">;
export type AgentDefinitionOrderByWithAggregationInput = {
    agentId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    escalationTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    riskTier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.AgentDefinitionCountOrderByAggregateInput;
    _max?: Prisma.AgentDefinitionMaxOrderByAggregateInput;
    _min?: Prisma.AgentDefinitionMinOrderByAggregateInput;
};
export type AgentDefinitionScalarWhereWithAggregatesInput = {
    AND?: Prisma.AgentDefinitionScalarWhereWithAggregatesInput | Prisma.AgentDefinitionScalarWhereWithAggregatesInput[];
    OR?: Prisma.AgentDefinitionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AgentDefinitionScalarWhereWithAggregatesInput | Prisma.AgentDefinitionScalarWhereWithAggregatesInput[];
    agentId?: Prisma.StringWithAggregatesFilter<"AgentDefinition"> | string;
    name?: Prisma.StringWithAggregatesFilter<"AgentDefinition"> | string;
    ownerName?: Prisma.StringWithAggregatesFilter<"AgentDefinition"> | string;
    escalationTo?: Prisma.StringNullableWithAggregatesFilter<"AgentDefinition"> | string | null;
    riskTier?: Prisma.EnumAgentRiskTierWithAggregatesFilter<"AgentDefinition"> | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AgentDefinition"> | Date | string;
};
export type AgentDefinitionCreateInput = {
    agentId: string;
    name: string;
    ownerName: string;
    escalationTo?: string | null;
    riskTier: $Enums.AgentRiskTier;
    createdAt?: Date | string;
    versions?: Prisma.AgentVersionCreateNestedManyWithoutAgentInput;
};
export type AgentDefinitionUncheckedCreateInput = {
    agentId: string;
    name: string;
    ownerName: string;
    escalationTo?: string | null;
    riskTier: $Enums.AgentRiskTier;
    createdAt?: Date | string;
    versions?: Prisma.AgentVersionUncheckedCreateNestedManyWithoutAgentInput;
};
export type AgentDefinitionUpdateInput = {
    agentId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    escalationTo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFieldUpdateOperationsInput | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    versions?: Prisma.AgentVersionUpdateManyWithoutAgentNestedInput;
};
export type AgentDefinitionUncheckedUpdateInput = {
    agentId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    escalationTo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFieldUpdateOperationsInput | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    versions?: Prisma.AgentVersionUncheckedUpdateManyWithoutAgentNestedInput;
};
export type AgentDefinitionCreateManyInput = {
    agentId: string;
    name: string;
    ownerName: string;
    escalationTo?: string | null;
    riskTier: $Enums.AgentRiskTier;
    createdAt?: Date | string;
};
export type AgentDefinitionUpdateManyMutationInput = {
    agentId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    escalationTo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFieldUpdateOperationsInput | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AgentDefinitionUncheckedUpdateManyInput = {
    agentId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    escalationTo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFieldUpdateOperationsInput | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AgentDefinitionCountOrderByAggregateInput = {
    agentId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    escalationTo?: Prisma.SortOrder;
    riskTier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AgentDefinitionMaxOrderByAggregateInput = {
    agentId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    escalationTo?: Prisma.SortOrder;
    riskTier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AgentDefinitionMinOrderByAggregateInput = {
    agentId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    escalationTo?: Prisma.SortOrder;
    riskTier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AgentDefinitionScalarRelationFilter = {
    is?: Prisma.AgentDefinitionWhereInput;
    isNot?: Prisma.AgentDefinitionWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type EnumAgentRiskTierFieldUpdateOperationsInput = {
    set?: $Enums.AgentRiskTier;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type AgentDefinitionCreateNestedOneWithoutVersionsInput = {
    create?: Prisma.XOR<Prisma.AgentDefinitionCreateWithoutVersionsInput, Prisma.AgentDefinitionUncheckedCreateWithoutVersionsInput>;
    connectOrCreate?: Prisma.AgentDefinitionCreateOrConnectWithoutVersionsInput;
    connect?: Prisma.AgentDefinitionWhereUniqueInput;
};
export type AgentDefinitionUpdateOneRequiredWithoutVersionsNestedInput = {
    create?: Prisma.XOR<Prisma.AgentDefinitionCreateWithoutVersionsInput, Prisma.AgentDefinitionUncheckedCreateWithoutVersionsInput>;
    connectOrCreate?: Prisma.AgentDefinitionCreateOrConnectWithoutVersionsInput;
    upsert?: Prisma.AgentDefinitionUpsertWithoutVersionsInput;
    connect?: Prisma.AgentDefinitionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AgentDefinitionUpdateToOneWithWhereWithoutVersionsInput, Prisma.AgentDefinitionUpdateWithoutVersionsInput>, Prisma.AgentDefinitionUncheckedUpdateWithoutVersionsInput>;
};
export type AgentDefinitionCreateWithoutVersionsInput = {
    agentId: string;
    name: string;
    ownerName: string;
    escalationTo?: string | null;
    riskTier: $Enums.AgentRiskTier;
    createdAt?: Date | string;
};
export type AgentDefinitionUncheckedCreateWithoutVersionsInput = {
    agentId: string;
    name: string;
    ownerName: string;
    escalationTo?: string | null;
    riskTier: $Enums.AgentRiskTier;
    createdAt?: Date | string;
};
export type AgentDefinitionCreateOrConnectWithoutVersionsInput = {
    where: Prisma.AgentDefinitionWhereUniqueInput;
    create: Prisma.XOR<Prisma.AgentDefinitionCreateWithoutVersionsInput, Prisma.AgentDefinitionUncheckedCreateWithoutVersionsInput>;
};
export type AgentDefinitionUpsertWithoutVersionsInput = {
    update: Prisma.XOR<Prisma.AgentDefinitionUpdateWithoutVersionsInput, Prisma.AgentDefinitionUncheckedUpdateWithoutVersionsInput>;
    create: Prisma.XOR<Prisma.AgentDefinitionCreateWithoutVersionsInput, Prisma.AgentDefinitionUncheckedCreateWithoutVersionsInput>;
    where?: Prisma.AgentDefinitionWhereInput;
};
export type AgentDefinitionUpdateToOneWithWhereWithoutVersionsInput = {
    where?: Prisma.AgentDefinitionWhereInput;
    data: Prisma.XOR<Prisma.AgentDefinitionUpdateWithoutVersionsInput, Prisma.AgentDefinitionUncheckedUpdateWithoutVersionsInput>;
};
export type AgentDefinitionUpdateWithoutVersionsInput = {
    agentId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    escalationTo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFieldUpdateOperationsInput | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AgentDefinitionUncheckedUpdateWithoutVersionsInput = {
    agentId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    escalationTo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    riskTier?: Prisma.EnumAgentRiskTierFieldUpdateOperationsInput | $Enums.AgentRiskTier;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type AgentDefinitionCountOutputType
 */
export type AgentDefinitionCountOutputType = {
    versions: number;
};
export type AgentDefinitionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    versions?: boolean | AgentDefinitionCountOutputTypeCountVersionsArgs;
};
/**
 * AgentDefinitionCountOutputType without action
 */
export type AgentDefinitionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinitionCountOutputType
     */
    select?: Prisma.AgentDefinitionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * AgentDefinitionCountOutputType without action
 */
export type AgentDefinitionCountOutputTypeCountVersionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AgentVersionWhereInput;
};
export type AgentDefinitionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    agentId?: boolean;
    name?: boolean;
    ownerName?: boolean;
    escalationTo?: boolean;
    riskTier?: boolean;
    createdAt?: boolean;
    versions?: boolean | Prisma.AgentDefinition$versionsArgs<ExtArgs>;
    _count?: boolean | Prisma.AgentDefinitionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["agentDefinition"]>;
export type AgentDefinitionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    agentId?: boolean;
    name?: boolean;
    ownerName?: boolean;
    escalationTo?: boolean;
    riskTier?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["agentDefinition"]>;
export type AgentDefinitionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    agentId?: boolean;
    name?: boolean;
    ownerName?: boolean;
    escalationTo?: boolean;
    riskTier?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["agentDefinition"]>;
export type AgentDefinitionSelectScalar = {
    agentId?: boolean;
    name?: boolean;
    ownerName?: boolean;
    escalationTo?: boolean;
    riskTier?: boolean;
    createdAt?: boolean;
};
export type AgentDefinitionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"agentId" | "name" | "ownerName" | "escalationTo" | "riskTier" | "createdAt", ExtArgs["result"]["agentDefinition"]>;
export type AgentDefinitionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    versions?: boolean | Prisma.AgentDefinition$versionsArgs<ExtArgs>;
    _count?: boolean | Prisma.AgentDefinitionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AgentDefinitionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type AgentDefinitionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $AgentDefinitionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AgentDefinition";
    objects: {
        versions: Prisma.$AgentVersionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        agentId: string;
        name: string;
        ownerName: string;
        escalationTo: string | null;
        riskTier: $Enums.AgentRiskTier;
        createdAt: Date;
    }, ExtArgs["result"]["agentDefinition"]>;
    composites: {};
};
export type AgentDefinitionGetPayload<S extends boolean | null | undefined | AgentDefinitionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload, S>;
export type AgentDefinitionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AgentDefinitionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AgentDefinitionCountAggregateInputType | true;
};
export interface AgentDefinitionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AgentDefinition'];
        meta: {
            name: 'AgentDefinition';
        };
    };
    /**
     * Find zero or one AgentDefinition that matches the filter.
     * @param {AgentDefinitionFindUniqueArgs} args - Arguments to find a AgentDefinition
     * @example
     * // Get one AgentDefinition
     * const agentDefinition = await prisma.agentDefinition.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AgentDefinitionFindUniqueArgs>(args: Prisma.SelectSubset<T, AgentDefinitionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one AgentDefinition that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AgentDefinitionFindUniqueOrThrowArgs} args - Arguments to find a AgentDefinition
     * @example
     * // Get one AgentDefinition
     * const agentDefinition = await prisma.agentDefinition.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AgentDefinitionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AgentDefinitionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AgentDefinition that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentDefinitionFindFirstArgs} args - Arguments to find a AgentDefinition
     * @example
     * // Get one AgentDefinition
     * const agentDefinition = await prisma.agentDefinition.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AgentDefinitionFindFirstArgs>(args?: Prisma.SelectSubset<T, AgentDefinitionFindFirstArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AgentDefinition that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentDefinitionFindFirstOrThrowArgs} args - Arguments to find a AgentDefinition
     * @example
     * // Get one AgentDefinition
     * const agentDefinition = await prisma.agentDefinition.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AgentDefinitionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AgentDefinitionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more AgentDefinitions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentDefinitionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AgentDefinitions
     * const agentDefinitions = await prisma.agentDefinition.findMany()
     *
     * // Get first 10 AgentDefinitions
     * const agentDefinitions = await prisma.agentDefinition.findMany({ take: 10 })
     *
     * // Only select the `agentId`
     * const agentDefinitionWithAgentIdOnly = await prisma.agentDefinition.findMany({ select: { agentId: true } })
     *
     */
    findMany<T extends AgentDefinitionFindManyArgs>(args?: Prisma.SelectSubset<T, AgentDefinitionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a AgentDefinition.
     * @param {AgentDefinitionCreateArgs} args - Arguments to create a AgentDefinition.
     * @example
     * // Create one AgentDefinition
     * const AgentDefinition = await prisma.agentDefinition.create({
     *   data: {
     *     // ... data to create a AgentDefinition
     *   }
     * })
     *
     */
    create<T extends AgentDefinitionCreateArgs>(args: Prisma.SelectSubset<T, AgentDefinitionCreateArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many AgentDefinitions.
     * @param {AgentDefinitionCreateManyArgs} args - Arguments to create many AgentDefinitions.
     * @example
     * // Create many AgentDefinitions
     * const agentDefinition = await prisma.agentDefinition.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AgentDefinitionCreateManyArgs>(args?: Prisma.SelectSubset<T, AgentDefinitionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many AgentDefinitions and returns the data saved in the database.
     * @param {AgentDefinitionCreateManyAndReturnArgs} args - Arguments to create many AgentDefinitions.
     * @example
     * // Create many AgentDefinitions
     * const agentDefinition = await prisma.agentDefinition.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many AgentDefinitions and only return the `agentId`
     * const agentDefinitionWithAgentIdOnly = await prisma.agentDefinition.createManyAndReturn({
     *   select: { agentId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AgentDefinitionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AgentDefinitionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a AgentDefinition.
     * @param {AgentDefinitionDeleteArgs} args - Arguments to delete one AgentDefinition.
     * @example
     * // Delete one AgentDefinition
     * const AgentDefinition = await prisma.agentDefinition.delete({
     *   where: {
     *     // ... filter to delete one AgentDefinition
     *   }
     * })
     *
     */
    delete<T extends AgentDefinitionDeleteArgs>(args: Prisma.SelectSubset<T, AgentDefinitionDeleteArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one AgentDefinition.
     * @param {AgentDefinitionUpdateArgs} args - Arguments to update one AgentDefinition.
     * @example
     * // Update one AgentDefinition
     * const agentDefinition = await prisma.agentDefinition.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AgentDefinitionUpdateArgs>(args: Prisma.SelectSubset<T, AgentDefinitionUpdateArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more AgentDefinitions.
     * @param {AgentDefinitionDeleteManyArgs} args - Arguments to filter AgentDefinitions to delete.
     * @example
     * // Delete a few AgentDefinitions
     * const { count } = await prisma.agentDefinition.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AgentDefinitionDeleteManyArgs>(args?: Prisma.SelectSubset<T, AgentDefinitionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AgentDefinitions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentDefinitionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AgentDefinitions
     * const agentDefinition = await prisma.agentDefinition.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AgentDefinitionUpdateManyArgs>(args: Prisma.SelectSubset<T, AgentDefinitionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AgentDefinitions and returns the data updated in the database.
     * @param {AgentDefinitionUpdateManyAndReturnArgs} args - Arguments to update many AgentDefinitions.
     * @example
     * // Update many AgentDefinitions
     * const agentDefinition = await prisma.agentDefinition.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more AgentDefinitions and only return the `agentId`
     * const agentDefinitionWithAgentIdOnly = await prisma.agentDefinition.updateManyAndReturn({
     *   select: { agentId: true },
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
    updateManyAndReturn<T extends AgentDefinitionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AgentDefinitionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one AgentDefinition.
     * @param {AgentDefinitionUpsertArgs} args - Arguments to update or create a AgentDefinition.
     * @example
     * // Update or create a AgentDefinition
     * const agentDefinition = await prisma.agentDefinition.upsert({
     *   create: {
     *     // ... data to create a AgentDefinition
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AgentDefinition we want to update
     *   }
     * })
     */
    upsert<T extends AgentDefinitionUpsertArgs>(args: Prisma.SelectSubset<T, AgentDefinitionUpsertArgs<ExtArgs>>): Prisma.Prisma__AgentDefinitionClient<runtime.Types.Result.GetResult<Prisma.$AgentDefinitionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of AgentDefinitions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentDefinitionCountArgs} args - Arguments to filter AgentDefinitions to count.
     * @example
     * // Count the number of AgentDefinitions
     * const count = await prisma.agentDefinition.count({
     *   where: {
     *     // ... the filter for the AgentDefinitions we want to count
     *   }
     * })
    **/
    count<T extends AgentDefinitionCountArgs>(args?: Prisma.Subset<T, AgentDefinitionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AgentDefinitionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a AgentDefinition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentDefinitionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AgentDefinitionAggregateArgs>(args: Prisma.Subset<T, AgentDefinitionAggregateArgs>): Prisma.PrismaPromise<GetAgentDefinitionAggregateType<T>>;
    /**
     * Group by AgentDefinition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentDefinitionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AgentDefinitionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AgentDefinitionGroupByArgs['orderBy'];
    } : {
        orderBy?: AgentDefinitionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AgentDefinitionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgentDefinitionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the AgentDefinition model
     */
    readonly fields: AgentDefinitionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for AgentDefinition.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AgentDefinitionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    versions<T extends Prisma.AgentDefinition$versionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AgentDefinition$versionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AgentVersionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the AgentDefinition model
 */
export interface AgentDefinitionFieldRefs {
    readonly agentId: Prisma.FieldRef<"AgentDefinition", 'String'>;
    readonly name: Prisma.FieldRef<"AgentDefinition", 'String'>;
    readonly ownerName: Prisma.FieldRef<"AgentDefinition", 'String'>;
    readonly escalationTo: Prisma.FieldRef<"AgentDefinition", 'String'>;
    readonly riskTier: Prisma.FieldRef<"AgentDefinition", 'AgentRiskTier'>;
    readonly createdAt: Prisma.FieldRef<"AgentDefinition", 'DateTime'>;
}
/**
 * AgentDefinition findUnique
 */
export type AgentDefinitionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * Filter, which AgentDefinition to fetch.
     */
    where: Prisma.AgentDefinitionWhereUniqueInput;
};
/**
 * AgentDefinition findUniqueOrThrow
 */
export type AgentDefinitionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * Filter, which AgentDefinition to fetch.
     */
    where: Prisma.AgentDefinitionWhereUniqueInput;
};
/**
 * AgentDefinition findFirst
 */
export type AgentDefinitionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * Filter, which AgentDefinition to fetch.
     */
    where?: Prisma.AgentDefinitionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentDefinitions to fetch.
     */
    orderBy?: Prisma.AgentDefinitionOrderByWithRelationInput | Prisma.AgentDefinitionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AgentDefinitions.
     */
    cursor?: Prisma.AgentDefinitionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentDefinitions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentDefinitions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AgentDefinitions.
     */
    distinct?: Prisma.AgentDefinitionScalarFieldEnum | Prisma.AgentDefinitionScalarFieldEnum[];
};
/**
 * AgentDefinition findFirstOrThrow
 */
export type AgentDefinitionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * Filter, which AgentDefinition to fetch.
     */
    where?: Prisma.AgentDefinitionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentDefinitions to fetch.
     */
    orderBy?: Prisma.AgentDefinitionOrderByWithRelationInput | Prisma.AgentDefinitionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AgentDefinitions.
     */
    cursor?: Prisma.AgentDefinitionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentDefinitions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentDefinitions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AgentDefinitions.
     */
    distinct?: Prisma.AgentDefinitionScalarFieldEnum | Prisma.AgentDefinitionScalarFieldEnum[];
};
/**
 * AgentDefinition findMany
 */
export type AgentDefinitionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * Filter, which AgentDefinitions to fetch.
     */
    where?: Prisma.AgentDefinitionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AgentDefinitions to fetch.
     */
    orderBy?: Prisma.AgentDefinitionOrderByWithRelationInput | Prisma.AgentDefinitionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing AgentDefinitions.
     */
    cursor?: Prisma.AgentDefinitionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AgentDefinitions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AgentDefinitions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AgentDefinitions.
     */
    distinct?: Prisma.AgentDefinitionScalarFieldEnum | Prisma.AgentDefinitionScalarFieldEnum[];
};
/**
 * AgentDefinition create
 */
export type AgentDefinitionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * The data needed to create a AgentDefinition.
     */
    data: Prisma.XOR<Prisma.AgentDefinitionCreateInput, Prisma.AgentDefinitionUncheckedCreateInput>;
};
/**
 * AgentDefinition createMany
 */
export type AgentDefinitionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many AgentDefinitions.
     */
    data: Prisma.AgentDefinitionCreateManyInput | Prisma.AgentDefinitionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AgentDefinition createManyAndReturn
 */
export type AgentDefinitionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * The data used to create many AgentDefinitions.
     */
    data: Prisma.AgentDefinitionCreateManyInput | Prisma.AgentDefinitionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AgentDefinition update
 */
export type AgentDefinitionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * The data needed to update a AgentDefinition.
     */
    data: Prisma.XOR<Prisma.AgentDefinitionUpdateInput, Prisma.AgentDefinitionUncheckedUpdateInput>;
    /**
     * Choose, which AgentDefinition to update.
     */
    where: Prisma.AgentDefinitionWhereUniqueInput;
};
/**
 * AgentDefinition updateMany
 */
export type AgentDefinitionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update AgentDefinitions.
     */
    data: Prisma.XOR<Prisma.AgentDefinitionUpdateManyMutationInput, Prisma.AgentDefinitionUncheckedUpdateManyInput>;
    /**
     * Filter which AgentDefinitions to update
     */
    where?: Prisma.AgentDefinitionWhereInput;
    /**
     * Limit how many AgentDefinitions to update.
     */
    limit?: number;
};
/**
 * AgentDefinition updateManyAndReturn
 */
export type AgentDefinitionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * The data used to update AgentDefinitions.
     */
    data: Prisma.XOR<Prisma.AgentDefinitionUpdateManyMutationInput, Prisma.AgentDefinitionUncheckedUpdateManyInput>;
    /**
     * Filter which AgentDefinitions to update
     */
    where?: Prisma.AgentDefinitionWhereInput;
    /**
     * Limit how many AgentDefinitions to update.
     */
    limit?: number;
};
/**
 * AgentDefinition upsert
 */
export type AgentDefinitionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * The filter to search for the AgentDefinition to update in case it exists.
     */
    where: Prisma.AgentDefinitionWhereUniqueInput;
    /**
     * In case the AgentDefinition found by the `where` argument doesn't exist, create a new AgentDefinition with this data.
     */
    create: Prisma.XOR<Prisma.AgentDefinitionCreateInput, Prisma.AgentDefinitionUncheckedCreateInput>;
    /**
     * In case the AgentDefinition was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AgentDefinitionUpdateInput, Prisma.AgentDefinitionUncheckedUpdateInput>;
};
/**
 * AgentDefinition delete
 */
export type AgentDefinitionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
    /**
     * Filter which AgentDefinition to delete.
     */
    where: Prisma.AgentDefinitionWhereUniqueInput;
};
/**
 * AgentDefinition deleteMany
 */
export type AgentDefinitionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AgentDefinitions to delete
     */
    where?: Prisma.AgentDefinitionWhereInput;
    /**
     * Limit how many AgentDefinitions to delete.
     */
    limit?: number;
};
/**
 * AgentDefinition.versions
 */
export type AgentDefinition$versionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentVersion
     */
    select?: Prisma.AgentVersionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentVersion
     */
    omit?: Prisma.AgentVersionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentVersionInclude<ExtArgs> | null;
    where?: Prisma.AgentVersionWhereInput;
    orderBy?: Prisma.AgentVersionOrderByWithRelationInput | Prisma.AgentVersionOrderByWithRelationInput[];
    cursor?: Prisma.AgentVersionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AgentVersionScalarFieldEnum | Prisma.AgentVersionScalarFieldEnum[];
};
/**
 * AgentDefinition without action
 */
export type AgentDefinitionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentDefinition
     */
    select?: Prisma.AgentDefinitionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AgentDefinition
     */
    omit?: Prisma.AgentDefinitionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AgentDefinitionInclude<ExtArgs> | null;
};
