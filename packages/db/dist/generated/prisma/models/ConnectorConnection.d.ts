import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model ConnectorConnection
 *
 */
export type ConnectorConnectionModel = runtime.Types.Result.DefaultSelection<Prisma.$ConnectorConnectionPayload>;
export type AggregateConnectorConnection = {
    _count: ConnectorConnectionCountAggregateOutputType | null;
    _min: ConnectorConnectionMinAggregateOutputType | null;
    _max: ConnectorConnectionMaxAggregateOutputType | null;
};
export type ConnectorConnectionMinAggregateOutputType = {
    connectionId: string | null;
    provider: string | null;
    resource: string | null;
    ownerName: string | null;
    secretRef: string | null;
    status: string | null;
    expiresAt: Date | null;
};
export type ConnectorConnectionMaxAggregateOutputType = {
    connectionId: string | null;
    provider: string | null;
    resource: string | null;
    ownerName: string | null;
    secretRef: string | null;
    status: string | null;
    expiresAt: Date | null;
};
export type ConnectorConnectionCountAggregateOutputType = {
    connectionId: number;
    provider: number;
    resource: number;
    ownerName: number;
    capabilities: number;
    secretRef: number;
    status: number;
    expiresAt: number;
    _all: number;
};
export type ConnectorConnectionMinAggregateInputType = {
    connectionId?: true;
    provider?: true;
    resource?: true;
    ownerName?: true;
    secretRef?: true;
    status?: true;
    expiresAt?: true;
};
export type ConnectorConnectionMaxAggregateInputType = {
    connectionId?: true;
    provider?: true;
    resource?: true;
    ownerName?: true;
    secretRef?: true;
    status?: true;
    expiresAt?: true;
};
export type ConnectorConnectionCountAggregateInputType = {
    connectionId?: true;
    provider?: true;
    resource?: true;
    ownerName?: true;
    capabilities?: true;
    secretRef?: true;
    status?: true;
    expiresAt?: true;
    _all?: true;
};
export type ConnectorConnectionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectorConnection to aggregate.
     */
    where?: Prisma.ConnectorConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorConnections to fetch.
     */
    orderBy?: Prisma.ConnectorConnectionOrderByWithRelationInput | Prisma.ConnectorConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ConnectorConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ConnectorConnections
    **/
    _count?: true | ConnectorConnectionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ConnectorConnectionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ConnectorConnectionMaxAggregateInputType;
};
export type GetConnectorConnectionAggregateType<T extends ConnectorConnectionAggregateArgs> = {
    [P in keyof T & keyof AggregateConnectorConnection]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateConnectorConnection[P]> : Prisma.GetScalarType<T[P], AggregateConnectorConnection[P]>;
};
export type ConnectorConnectionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ConnectorConnectionWhereInput;
    orderBy?: Prisma.ConnectorConnectionOrderByWithAggregationInput | Prisma.ConnectorConnectionOrderByWithAggregationInput[];
    by: Prisma.ConnectorConnectionScalarFieldEnum[] | Prisma.ConnectorConnectionScalarFieldEnum;
    having?: Prisma.ConnectorConnectionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ConnectorConnectionCountAggregateInputType | true;
    _min?: ConnectorConnectionMinAggregateInputType;
    _max?: ConnectorConnectionMaxAggregateInputType;
};
export type ConnectorConnectionGroupByOutputType = {
    connectionId: string;
    provider: string;
    resource: string;
    ownerName: string;
    capabilities: runtime.JsonValue;
    secretRef: string;
    status: string;
    expiresAt: Date | null;
    _count: ConnectorConnectionCountAggregateOutputType | null;
    _min: ConnectorConnectionMinAggregateOutputType | null;
    _max: ConnectorConnectionMaxAggregateOutputType | null;
};
export type GetConnectorConnectionGroupByPayload<T extends ConnectorConnectionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ConnectorConnectionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ConnectorConnectionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ConnectorConnectionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ConnectorConnectionGroupByOutputType[P]>;
}>>;
export type ConnectorConnectionWhereInput = {
    AND?: Prisma.ConnectorConnectionWhereInput | Prisma.ConnectorConnectionWhereInput[];
    OR?: Prisma.ConnectorConnectionWhereInput[];
    NOT?: Prisma.ConnectorConnectionWhereInput | Prisma.ConnectorConnectionWhereInput[];
    connectionId?: Prisma.StringFilter<"ConnectorConnection"> | string;
    provider?: Prisma.StringFilter<"ConnectorConnection"> | string;
    resource?: Prisma.StringFilter<"ConnectorConnection"> | string;
    ownerName?: Prisma.StringFilter<"ConnectorConnection"> | string;
    capabilities?: Prisma.JsonFilter<"ConnectorConnection">;
    secretRef?: Prisma.StringFilter<"ConnectorConnection"> | string;
    status?: Prisma.StringFilter<"ConnectorConnection"> | string;
    expiresAt?: Prisma.DateTimeNullableFilter<"ConnectorConnection"> | Date | string | null;
    cursors?: Prisma.ConnectorCursorListRelationFilter;
};
export type ConnectorConnectionOrderByWithRelationInput = {
    connectionId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    capabilities?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    cursors?: Prisma.ConnectorCursorOrderByRelationAggregateInput;
};
export type ConnectorConnectionWhereUniqueInput = Prisma.AtLeast<{
    connectionId?: string;
    AND?: Prisma.ConnectorConnectionWhereInput | Prisma.ConnectorConnectionWhereInput[];
    OR?: Prisma.ConnectorConnectionWhereInput[];
    NOT?: Prisma.ConnectorConnectionWhereInput | Prisma.ConnectorConnectionWhereInput[];
    provider?: Prisma.StringFilter<"ConnectorConnection"> | string;
    resource?: Prisma.StringFilter<"ConnectorConnection"> | string;
    ownerName?: Prisma.StringFilter<"ConnectorConnection"> | string;
    capabilities?: Prisma.JsonFilter<"ConnectorConnection">;
    secretRef?: Prisma.StringFilter<"ConnectorConnection"> | string;
    status?: Prisma.StringFilter<"ConnectorConnection"> | string;
    expiresAt?: Prisma.DateTimeNullableFilter<"ConnectorConnection"> | Date | string | null;
    cursors?: Prisma.ConnectorCursorListRelationFilter;
}, "connectionId">;
export type ConnectorConnectionOrderByWithAggregationInput = {
    connectionId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    capabilities?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ConnectorConnectionCountOrderByAggregateInput;
    _max?: Prisma.ConnectorConnectionMaxOrderByAggregateInput;
    _min?: Prisma.ConnectorConnectionMinOrderByAggregateInput;
};
export type ConnectorConnectionScalarWhereWithAggregatesInput = {
    AND?: Prisma.ConnectorConnectionScalarWhereWithAggregatesInput | Prisma.ConnectorConnectionScalarWhereWithAggregatesInput[];
    OR?: Prisma.ConnectorConnectionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ConnectorConnectionScalarWhereWithAggregatesInput | Prisma.ConnectorConnectionScalarWhereWithAggregatesInput[];
    connectionId?: Prisma.StringWithAggregatesFilter<"ConnectorConnection"> | string;
    provider?: Prisma.StringWithAggregatesFilter<"ConnectorConnection"> | string;
    resource?: Prisma.StringWithAggregatesFilter<"ConnectorConnection"> | string;
    ownerName?: Prisma.StringWithAggregatesFilter<"ConnectorConnection"> | string;
    capabilities?: Prisma.JsonWithAggregatesFilter<"ConnectorConnection">;
    secretRef?: Prisma.StringWithAggregatesFilter<"ConnectorConnection"> | string;
    status?: Prisma.StringWithAggregatesFilter<"ConnectorConnection"> | string;
    expiresAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ConnectorConnection"> | Date | string | null;
};
export type ConnectorConnectionCreateInput = {
    connectionId?: string;
    provider: string;
    resource: string;
    ownerName: string;
    capabilities: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    status?: string;
    expiresAt?: Date | string | null;
    cursors?: Prisma.ConnectorCursorCreateNestedManyWithoutConnectionInput;
};
export type ConnectorConnectionUncheckedCreateInput = {
    connectionId?: string;
    provider: string;
    resource: string;
    ownerName: string;
    capabilities: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    status?: string;
    expiresAt?: Date | string | null;
    cursors?: Prisma.ConnectorCursorUncheckedCreateNestedManyWithoutConnectionInput;
};
export type ConnectorConnectionUpdateInput = {
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    capabilities?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cursors?: Prisma.ConnectorCursorUpdateManyWithoutConnectionNestedInput;
};
export type ConnectorConnectionUncheckedUpdateInput = {
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    capabilities?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cursors?: Prisma.ConnectorCursorUncheckedUpdateManyWithoutConnectionNestedInput;
};
export type ConnectorConnectionCreateManyInput = {
    connectionId?: string;
    provider: string;
    resource: string;
    ownerName: string;
    capabilities: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    status?: string;
    expiresAt?: Date | string | null;
};
export type ConnectorConnectionUpdateManyMutationInput = {
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    capabilities?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ConnectorConnectionUncheckedUpdateManyInput = {
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    capabilities?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ConnectorConnectionCountOrderByAggregateInput = {
    connectionId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    capabilities?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type ConnectorConnectionMaxOrderByAggregateInput = {
    connectionId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type ConnectorConnectionMinOrderByAggregateInput = {
    connectionId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    resource?: Prisma.SortOrder;
    ownerName?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type ConnectorConnectionScalarRelationFilter = {
    is?: Prisma.ConnectorConnectionWhereInput;
    isNot?: Prisma.ConnectorConnectionWhereInput;
};
export type ConnectorConnectionCreateNestedOneWithoutCursorsInput = {
    create?: Prisma.XOR<Prisma.ConnectorConnectionCreateWithoutCursorsInput, Prisma.ConnectorConnectionUncheckedCreateWithoutCursorsInput>;
    connectOrCreate?: Prisma.ConnectorConnectionCreateOrConnectWithoutCursorsInput;
    connect?: Prisma.ConnectorConnectionWhereUniqueInput;
};
export type ConnectorConnectionUpdateOneRequiredWithoutCursorsNestedInput = {
    create?: Prisma.XOR<Prisma.ConnectorConnectionCreateWithoutCursorsInput, Prisma.ConnectorConnectionUncheckedCreateWithoutCursorsInput>;
    connectOrCreate?: Prisma.ConnectorConnectionCreateOrConnectWithoutCursorsInput;
    upsert?: Prisma.ConnectorConnectionUpsertWithoutCursorsInput;
    connect?: Prisma.ConnectorConnectionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ConnectorConnectionUpdateToOneWithWhereWithoutCursorsInput, Prisma.ConnectorConnectionUpdateWithoutCursorsInput>, Prisma.ConnectorConnectionUncheckedUpdateWithoutCursorsInput>;
};
export type ConnectorConnectionCreateWithoutCursorsInput = {
    connectionId?: string;
    provider: string;
    resource: string;
    ownerName: string;
    capabilities: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    status?: string;
    expiresAt?: Date | string | null;
};
export type ConnectorConnectionUncheckedCreateWithoutCursorsInput = {
    connectionId?: string;
    provider: string;
    resource: string;
    ownerName: string;
    capabilities: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef: string;
    status?: string;
    expiresAt?: Date | string | null;
};
export type ConnectorConnectionCreateOrConnectWithoutCursorsInput = {
    where: Prisma.ConnectorConnectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ConnectorConnectionCreateWithoutCursorsInput, Prisma.ConnectorConnectionUncheckedCreateWithoutCursorsInput>;
};
export type ConnectorConnectionUpsertWithoutCursorsInput = {
    update: Prisma.XOR<Prisma.ConnectorConnectionUpdateWithoutCursorsInput, Prisma.ConnectorConnectionUncheckedUpdateWithoutCursorsInput>;
    create: Prisma.XOR<Prisma.ConnectorConnectionCreateWithoutCursorsInput, Prisma.ConnectorConnectionUncheckedCreateWithoutCursorsInput>;
    where?: Prisma.ConnectorConnectionWhereInput;
};
export type ConnectorConnectionUpdateToOneWithWhereWithoutCursorsInput = {
    where?: Prisma.ConnectorConnectionWhereInput;
    data: Prisma.XOR<Prisma.ConnectorConnectionUpdateWithoutCursorsInput, Prisma.ConnectorConnectionUncheckedUpdateWithoutCursorsInput>;
};
export type ConnectorConnectionUpdateWithoutCursorsInput = {
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    capabilities?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ConnectorConnectionUncheckedUpdateWithoutCursorsInput = {
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    resource?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerName?: Prisma.StringFieldUpdateOperationsInput | string;
    capabilities?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type ConnectorConnectionCountOutputType
 */
export type ConnectorConnectionCountOutputType = {
    cursors: number;
};
export type ConnectorConnectionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cursors?: boolean | ConnectorConnectionCountOutputTypeCountCursorsArgs;
};
/**
 * ConnectorConnectionCountOutputType without action
 */
export type ConnectorConnectionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnectionCountOutputType
     */
    select?: Prisma.ConnectorConnectionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * ConnectorConnectionCountOutputType without action
 */
export type ConnectorConnectionCountOutputTypeCountCursorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ConnectorCursorWhereInput;
};
export type ConnectorConnectionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    connectionId?: boolean;
    provider?: boolean;
    resource?: boolean;
    ownerName?: boolean;
    capabilities?: boolean;
    secretRef?: boolean;
    status?: boolean;
    expiresAt?: boolean;
    cursors?: boolean | Prisma.ConnectorConnection$cursorsArgs<ExtArgs>;
    _count?: boolean | Prisma.ConnectorConnectionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["connectorConnection"]>;
export type ConnectorConnectionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    connectionId?: boolean;
    provider?: boolean;
    resource?: boolean;
    ownerName?: boolean;
    capabilities?: boolean;
    secretRef?: boolean;
    status?: boolean;
    expiresAt?: boolean;
}, ExtArgs["result"]["connectorConnection"]>;
export type ConnectorConnectionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    connectionId?: boolean;
    provider?: boolean;
    resource?: boolean;
    ownerName?: boolean;
    capabilities?: boolean;
    secretRef?: boolean;
    status?: boolean;
    expiresAt?: boolean;
}, ExtArgs["result"]["connectorConnection"]>;
export type ConnectorConnectionSelectScalar = {
    connectionId?: boolean;
    provider?: boolean;
    resource?: boolean;
    ownerName?: boolean;
    capabilities?: boolean;
    secretRef?: boolean;
    status?: boolean;
    expiresAt?: boolean;
};
export type ConnectorConnectionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"connectionId" | "provider" | "resource" | "ownerName" | "capabilities" | "secretRef" | "status" | "expiresAt", ExtArgs["result"]["connectorConnection"]>;
export type ConnectorConnectionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cursors?: boolean | Prisma.ConnectorConnection$cursorsArgs<ExtArgs>;
    _count?: boolean | Prisma.ConnectorConnectionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ConnectorConnectionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type ConnectorConnectionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $ConnectorConnectionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ConnectorConnection";
    objects: {
        cursors: Prisma.$ConnectorCursorPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        connectionId: string;
        provider: string;
        resource: string;
        ownerName: string;
        capabilities: runtime.JsonValue;
        secretRef: string;
        status: string;
        expiresAt: Date | null;
    }, ExtArgs["result"]["connectorConnection"]>;
    composites: {};
};
export type ConnectorConnectionGetPayload<S extends boolean | null | undefined | ConnectorConnectionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload, S>;
export type ConnectorConnectionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ConnectorConnectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ConnectorConnectionCountAggregateInputType | true;
};
export interface ConnectorConnectionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ConnectorConnection'];
        meta: {
            name: 'ConnectorConnection';
        };
    };
    /**
     * Find zero or one ConnectorConnection that matches the filter.
     * @param {ConnectorConnectionFindUniqueArgs} args - Arguments to find a ConnectorConnection
     * @example
     * // Get one ConnectorConnection
     * const connectorConnection = await prisma.connectorConnection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConnectorConnectionFindUniqueArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ConnectorConnection that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConnectorConnectionFindUniqueOrThrowArgs} args - Arguments to find a ConnectorConnection
     * @example
     * // Get one ConnectorConnection
     * const connectorConnection = await prisma.connectorConnection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConnectorConnectionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ConnectorConnection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorConnectionFindFirstArgs} args - Arguments to find a ConnectorConnection
     * @example
     * // Get one ConnectorConnection
     * const connectorConnection = await prisma.connectorConnection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConnectorConnectionFindFirstArgs>(args?: Prisma.SelectSubset<T, ConnectorConnectionFindFirstArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ConnectorConnection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorConnectionFindFirstOrThrowArgs} args - Arguments to find a ConnectorConnection
     * @example
     * // Get one ConnectorConnection
     * const connectorConnection = await prisma.connectorConnection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConnectorConnectionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ConnectorConnectionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ConnectorConnections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorConnectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConnectorConnections
     * const connectorConnections = await prisma.connectorConnection.findMany()
     *
     * // Get first 10 ConnectorConnections
     * const connectorConnections = await prisma.connectorConnection.findMany({ take: 10 })
     *
     * // Only select the `connectionId`
     * const connectorConnectionWithConnectionIdOnly = await prisma.connectorConnection.findMany({ select: { connectionId: true } })
     *
     */
    findMany<T extends ConnectorConnectionFindManyArgs>(args?: Prisma.SelectSubset<T, ConnectorConnectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ConnectorConnection.
     * @param {ConnectorConnectionCreateArgs} args - Arguments to create a ConnectorConnection.
     * @example
     * // Create one ConnectorConnection
     * const ConnectorConnection = await prisma.connectorConnection.create({
     *   data: {
     *     // ... data to create a ConnectorConnection
     *   }
     * })
     *
     */
    create<T extends ConnectorConnectionCreateArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionCreateArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ConnectorConnections.
     * @param {ConnectorConnectionCreateManyArgs} args - Arguments to create many ConnectorConnections.
     * @example
     * // Create many ConnectorConnections
     * const connectorConnection = await prisma.connectorConnection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ConnectorConnectionCreateManyArgs>(args?: Prisma.SelectSubset<T, ConnectorConnectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ConnectorConnections and returns the data saved in the database.
     * @param {ConnectorConnectionCreateManyAndReturnArgs} args - Arguments to create many ConnectorConnections.
     * @example
     * // Create many ConnectorConnections
     * const connectorConnection = await prisma.connectorConnection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ConnectorConnections and only return the `connectionId`
     * const connectorConnectionWithConnectionIdOnly = await prisma.connectorConnection.createManyAndReturn({
     *   select: { connectionId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ConnectorConnectionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ConnectorConnectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ConnectorConnection.
     * @param {ConnectorConnectionDeleteArgs} args - Arguments to delete one ConnectorConnection.
     * @example
     * // Delete one ConnectorConnection
     * const ConnectorConnection = await prisma.connectorConnection.delete({
     *   where: {
     *     // ... filter to delete one ConnectorConnection
     *   }
     * })
     *
     */
    delete<T extends ConnectorConnectionDeleteArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionDeleteArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ConnectorConnection.
     * @param {ConnectorConnectionUpdateArgs} args - Arguments to update one ConnectorConnection.
     * @example
     * // Update one ConnectorConnection
     * const connectorConnection = await prisma.connectorConnection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ConnectorConnectionUpdateArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionUpdateArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ConnectorConnections.
     * @param {ConnectorConnectionDeleteManyArgs} args - Arguments to filter ConnectorConnections to delete.
     * @example
     * // Delete a few ConnectorConnections
     * const { count } = await prisma.connectorConnection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ConnectorConnectionDeleteManyArgs>(args?: Prisma.SelectSubset<T, ConnectorConnectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ConnectorConnections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorConnectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConnectorConnections
     * const connectorConnection = await prisma.connectorConnection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ConnectorConnectionUpdateManyArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ConnectorConnections and returns the data updated in the database.
     * @param {ConnectorConnectionUpdateManyAndReturnArgs} args - Arguments to update many ConnectorConnections.
     * @example
     * // Update many ConnectorConnections
     * const connectorConnection = await prisma.connectorConnection.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ConnectorConnections and only return the `connectionId`
     * const connectorConnectionWithConnectionIdOnly = await prisma.connectorConnection.updateManyAndReturn({
     *   select: { connectionId: true },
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
    updateManyAndReturn<T extends ConnectorConnectionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ConnectorConnection.
     * @param {ConnectorConnectionUpsertArgs} args - Arguments to update or create a ConnectorConnection.
     * @example
     * // Update or create a ConnectorConnection
     * const connectorConnection = await prisma.connectorConnection.upsert({
     *   create: {
     *     // ... data to create a ConnectorConnection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConnectorConnection we want to update
     *   }
     * })
     */
    upsert<T extends ConnectorConnectionUpsertArgs>(args: Prisma.SelectSubset<T, ConnectorConnectionUpsertArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ConnectorConnections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorConnectionCountArgs} args - Arguments to filter ConnectorConnections to count.
     * @example
     * // Count the number of ConnectorConnections
     * const count = await prisma.connectorConnection.count({
     *   where: {
     *     // ... the filter for the ConnectorConnections we want to count
     *   }
     * })
    **/
    count<T extends ConnectorConnectionCountArgs>(args?: Prisma.Subset<T, ConnectorConnectionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ConnectorConnectionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ConnectorConnection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorConnectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ConnectorConnectionAggregateArgs>(args: Prisma.Subset<T, ConnectorConnectionAggregateArgs>): Prisma.PrismaPromise<GetConnectorConnectionAggregateType<T>>;
    /**
     * Group by ConnectorConnection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorConnectionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ConnectorConnectionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ConnectorConnectionGroupByArgs['orderBy'];
    } : {
        orderBy?: ConnectorConnectionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ConnectorConnectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConnectorConnectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ConnectorConnection model
     */
    readonly fields: ConnectorConnectionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ConnectorConnection.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ConnectorConnectionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    cursors<T extends Prisma.ConnectorConnection$cursorsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ConnectorConnection$cursorsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ConnectorConnection model
 */
export interface ConnectorConnectionFieldRefs {
    readonly connectionId: Prisma.FieldRef<"ConnectorConnection", 'String'>;
    readonly provider: Prisma.FieldRef<"ConnectorConnection", 'String'>;
    readonly resource: Prisma.FieldRef<"ConnectorConnection", 'String'>;
    readonly ownerName: Prisma.FieldRef<"ConnectorConnection", 'String'>;
    readonly capabilities: Prisma.FieldRef<"ConnectorConnection", 'Json'>;
    readonly secretRef: Prisma.FieldRef<"ConnectorConnection", 'String'>;
    readonly status: Prisma.FieldRef<"ConnectorConnection", 'String'>;
    readonly expiresAt: Prisma.FieldRef<"ConnectorConnection", 'DateTime'>;
}
/**
 * ConnectorConnection findUnique
 */
export type ConnectorConnectionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which ConnectorConnection to fetch.
     */
    where: Prisma.ConnectorConnectionWhereUniqueInput;
};
/**
 * ConnectorConnection findUniqueOrThrow
 */
export type ConnectorConnectionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which ConnectorConnection to fetch.
     */
    where: Prisma.ConnectorConnectionWhereUniqueInput;
};
/**
 * ConnectorConnection findFirst
 */
export type ConnectorConnectionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which ConnectorConnection to fetch.
     */
    where?: Prisma.ConnectorConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorConnections to fetch.
     */
    orderBy?: Prisma.ConnectorConnectionOrderByWithRelationInput | Prisma.ConnectorConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ConnectorConnections.
     */
    cursor?: Prisma.ConnectorConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectorConnections.
     */
    distinct?: Prisma.ConnectorConnectionScalarFieldEnum | Prisma.ConnectorConnectionScalarFieldEnum[];
};
/**
 * ConnectorConnection findFirstOrThrow
 */
export type ConnectorConnectionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which ConnectorConnection to fetch.
     */
    where?: Prisma.ConnectorConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorConnections to fetch.
     */
    orderBy?: Prisma.ConnectorConnectionOrderByWithRelationInput | Prisma.ConnectorConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ConnectorConnections.
     */
    cursor?: Prisma.ConnectorConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectorConnections.
     */
    distinct?: Prisma.ConnectorConnectionScalarFieldEnum | Prisma.ConnectorConnectionScalarFieldEnum[];
};
/**
 * ConnectorConnection findMany
 */
export type ConnectorConnectionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * Filter, which ConnectorConnections to fetch.
     */
    where?: Prisma.ConnectorConnectionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorConnections to fetch.
     */
    orderBy?: Prisma.ConnectorConnectionOrderByWithRelationInput | Prisma.ConnectorConnectionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ConnectorConnections.
     */
    cursor?: Prisma.ConnectorConnectionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorConnections from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorConnections.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectorConnections.
     */
    distinct?: Prisma.ConnectorConnectionScalarFieldEnum | Prisma.ConnectorConnectionScalarFieldEnum[];
};
/**
 * ConnectorConnection create
 */
export type ConnectorConnectionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * The data needed to create a ConnectorConnection.
     */
    data: Prisma.XOR<Prisma.ConnectorConnectionCreateInput, Prisma.ConnectorConnectionUncheckedCreateInput>;
};
/**
 * ConnectorConnection createMany
 */
export type ConnectorConnectionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConnectorConnections.
     */
    data: Prisma.ConnectorConnectionCreateManyInput | Prisma.ConnectorConnectionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ConnectorConnection createManyAndReturn
 */
export type ConnectorConnectionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * The data used to create many ConnectorConnections.
     */
    data: Prisma.ConnectorConnectionCreateManyInput | Prisma.ConnectorConnectionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ConnectorConnection update
 */
export type ConnectorConnectionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * The data needed to update a ConnectorConnection.
     */
    data: Prisma.XOR<Prisma.ConnectorConnectionUpdateInput, Prisma.ConnectorConnectionUncheckedUpdateInput>;
    /**
     * Choose, which ConnectorConnection to update.
     */
    where: Prisma.ConnectorConnectionWhereUniqueInput;
};
/**
 * ConnectorConnection updateMany
 */
export type ConnectorConnectionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ConnectorConnections.
     */
    data: Prisma.XOR<Prisma.ConnectorConnectionUpdateManyMutationInput, Prisma.ConnectorConnectionUncheckedUpdateManyInput>;
    /**
     * Filter which ConnectorConnections to update
     */
    where?: Prisma.ConnectorConnectionWhereInput;
    /**
     * Limit how many ConnectorConnections to update.
     */
    limit?: number;
};
/**
 * ConnectorConnection updateManyAndReturn
 */
export type ConnectorConnectionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * The data used to update ConnectorConnections.
     */
    data: Prisma.XOR<Prisma.ConnectorConnectionUpdateManyMutationInput, Prisma.ConnectorConnectionUncheckedUpdateManyInput>;
    /**
     * Filter which ConnectorConnections to update
     */
    where?: Prisma.ConnectorConnectionWhereInput;
    /**
     * Limit how many ConnectorConnections to update.
     */
    limit?: number;
};
/**
 * ConnectorConnection upsert
 */
export type ConnectorConnectionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * The filter to search for the ConnectorConnection to update in case it exists.
     */
    where: Prisma.ConnectorConnectionWhereUniqueInput;
    /**
     * In case the ConnectorConnection found by the `where` argument doesn't exist, create a new ConnectorConnection with this data.
     */
    create: Prisma.XOR<Prisma.ConnectorConnectionCreateInput, Prisma.ConnectorConnectionUncheckedCreateInput>;
    /**
     * In case the ConnectorConnection was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ConnectorConnectionUpdateInput, Prisma.ConnectorConnectionUncheckedUpdateInput>;
};
/**
 * ConnectorConnection delete
 */
export type ConnectorConnectionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
    /**
     * Filter which ConnectorConnection to delete.
     */
    where: Prisma.ConnectorConnectionWhereUniqueInput;
};
/**
 * ConnectorConnection deleteMany
 */
export type ConnectorConnectionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectorConnections to delete
     */
    where?: Prisma.ConnectorConnectionWhereInput;
    /**
     * Limit how many ConnectorConnections to delete.
     */
    limit?: number;
};
/**
 * ConnectorConnection.cursors
 */
export type ConnectorConnection$cursorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorCursor
     */
    select?: Prisma.ConnectorCursorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorCursor
     */
    omit?: Prisma.ConnectorCursorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorCursorInclude<ExtArgs> | null;
    where?: Prisma.ConnectorCursorWhereInput;
    orderBy?: Prisma.ConnectorCursorOrderByWithRelationInput | Prisma.ConnectorCursorOrderByWithRelationInput[];
    cursor?: Prisma.ConnectorCursorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ConnectorCursorScalarFieldEnum | Prisma.ConnectorCursorScalarFieldEnum[];
};
/**
 * ConnectorConnection without action
 */
export type ConnectorConnectionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorConnection
     */
    select?: Prisma.ConnectorConnectionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorConnection
     */
    omit?: Prisma.ConnectorConnectionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorConnectionInclude<ExtArgs> | null;
};
