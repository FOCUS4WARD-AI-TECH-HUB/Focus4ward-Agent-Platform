import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model ConnectorCursor
 *
 */
export type ConnectorCursorModel = runtime.Types.Result.DefaultSelection<Prisma.$ConnectorCursorPayload>;
export type AggregateConnectorCursor = {
    _count: ConnectorCursorCountAggregateOutputType | null;
    _min: ConnectorCursorMinAggregateOutputType | null;
    _max: ConnectorCursorMaxAggregateOutputType | null;
};
export type ConnectorCursorMinAggregateOutputType = {
    id: string | null;
    connectionId: string | null;
    cursorType: string | null;
    cursorValue: string | null;
    updatedAt: Date | null;
};
export type ConnectorCursorMaxAggregateOutputType = {
    id: string | null;
    connectionId: string | null;
    cursorType: string | null;
    cursorValue: string | null;
    updatedAt: Date | null;
};
export type ConnectorCursorCountAggregateOutputType = {
    id: number;
    connectionId: number;
    cursorType: number;
    cursorValue: number;
    updatedAt: number;
    _all: number;
};
export type ConnectorCursorMinAggregateInputType = {
    id?: true;
    connectionId?: true;
    cursorType?: true;
    cursorValue?: true;
    updatedAt?: true;
};
export type ConnectorCursorMaxAggregateInputType = {
    id?: true;
    connectionId?: true;
    cursorType?: true;
    cursorValue?: true;
    updatedAt?: true;
};
export type ConnectorCursorCountAggregateInputType = {
    id?: true;
    connectionId?: true;
    cursorType?: true;
    cursorValue?: true;
    updatedAt?: true;
    _all?: true;
};
export type ConnectorCursorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectorCursor to aggregate.
     */
    where?: Prisma.ConnectorCursorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorCursors to fetch.
     */
    orderBy?: Prisma.ConnectorCursorOrderByWithRelationInput | Prisma.ConnectorCursorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ConnectorCursorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorCursors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorCursors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ConnectorCursors
    **/
    _count?: true | ConnectorCursorCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ConnectorCursorMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ConnectorCursorMaxAggregateInputType;
};
export type GetConnectorCursorAggregateType<T extends ConnectorCursorAggregateArgs> = {
    [P in keyof T & keyof AggregateConnectorCursor]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateConnectorCursor[P]> : Prisma.GetScalarType<T[P], AggregateConnectorCursor[P]>;
};
export type ConnectorCursorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ConnectorCursorWhereInput;
    orderBy?: Prisma.ConnectorCursorOrderByWithAggregationInput | Prisma.ConnectorCursorOrderByWithAggregationInput[];
    by: Prisma.ConnectorCursorScalarFieldEnum[] | Prisma.ConnectorCursorScalarFieldEnum;
    having?: Prisma.ConnectorCursorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ConnectorCursorCountAggregateInputType | true;
    _min?: ConnectorCursorMinAggregateInputType;
    _max?: ConnectorCursorMaxAggregateInputType;
};
export type ConnectorCursorGroupByOutputType = {
    id: string;
    connectionId: string;
    cursorType: string;
    cursorValue: string;
    updatedAt: Date;
    _count: ConnectorCursorCountAggregateOutputType | null;
    _min: ConnectorCursorMinAggregateOutputType | null;
    _max: ConnectorCursorMaxAggregateOutputType | null;
};
export type GetConnectorCursorGroupByPayload<T extends ConnectorCursorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ConnectorCursorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ConnectorCursorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ConnectorCursorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ConnectorCursorGroupByOutputType[P]>;
}>>;
export type ConnectorCursorWhereInput = {
    AND?: Prisma.ConnectorCursorWhereInput | Prisma.ConnectorCursorWhereInput[];
    OR?: Prisma.ConnectorCursorWhereInput[];
    NOT?: Prisma.ConnectorCursorWhereInput | Prisma.ConnectorCursorWhereInput[];
    id?: Prisma.StringFilter<"ConnectorCursor"> | string;
    connectionId?: Prisma.StringFilter<"ConnectorCursor"> | string;
    cursorType?: Prisma.StringFilter<"ConnectorCursor"> | string;
    cursorValue?: Prisma.StringFilter<"ConnectorCursor"> | string;
    updatedAt?: Prisma.DateTimeFilter<"ConnectorCursor"> | Date | string;
    connection?: Prisma.XOR<Prisma.ConnectorConnectionScalarRelationFilter, Prisma.ConnectorConnectionWhereInput>;
};
export type ConnectorCursorOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    connectionId?: Prisma.SortOrder;
    cursorType?: Prisma.SortOrder;
    cursorValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    connection?: Prisma.ConnectorConnectionOrderByWithRelationInput;
};
export type ConnectorCursorWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ConnectorCursorWhereInput | Prisma.ConnectorCursorWhereInput[];
    OR?: Prisma.ConnectorCursorWhereInput[];
    NOT?: Prisma.ConnectorCursorWhereInput | Prisma.ConnectorCursorWhereInput[];
    connectionId?: Prisma.StringFilter<"ConnectorCursor"> | string;
    cursorType?: Prisma.StringFilter<"ConnectorCursor"> | string;
    cursorValue?: Prisma.StringFilter<"ConnectorCursor"> | string;
    updatedAt?: Prisma.DateTimeFilter<"ConnectorCursor"> | Date | string;
    connection?: Prisma.XOR<Prisma.ConnectorConnectionScalarRelationFilter, Prisma.ConnectorConnectionWhereInput>;
}, "id">;
export type ConnectorCursorOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    connectionId?: Prisma.SortOrder;
    cursorType?: Prisma.SortOrder;
    cursorValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ConnectorCursorCountOrderByAggregateInput;
    _max?: Prisma.ConnectorCursorMaxOrderByAggregateInput;
    _min?: Prisma.ConnectorCursorMinOrderByAggregateInput;
};
export type ConnectorCursorScalarWhereWithAggregatesInput = {
    AND?: Prisma.ConnectorCursorScalarWhereWithAggregatesInput | Prisma.ConnectorCursorScalarWhereWithAggregatesInput[];
    OR?: Prisma.ConnectorCursorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ConnectorCursorScalarWhereWithAggregatesInput | Prisma.ConnectorCursorScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ConnectorCursor"> | string;
    connectionId?: Prisma.StringWithAggregatesFilter<"ConnectorCursor"> | string;
    cursorType?: Prisma.StringWithAggregatesFilter<"ConnectorCursor"> | string;
    cursorValue?: Prisma.StringWithAggregatesFilter<"ConnectorCursor"> | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ConnectorCursor"> | Date | string;
};
export type ConnectorCursorCreateInput = {
    id?: string;
    cursorType: string;
    cursorValue: string;
    updatedAt?: Date | string;
    connection: Prisma.ConnectorConnectionCreateNestedOneWithoutCursorsInput;
};
export type ConnectorCursorUncheckedCreateInput = {
    id?: string;
    connectionId: string;
    cursorType: string;
    cursorValue: string;
    updatedAt?: Date | string;
};
export type ConnectorCursorUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorType?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorValue?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    connection?: Prisma.ConnectorConnectionUpdateOneRequiredWithoutCursorsNestedInput;
};
export type ConnectorCursorUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorType?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorValue?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ConnectorCursorCreateManyInput = {
    id?: string;
    connectionId: string;
    cursorType: string;
    cursorValue: string;
    updatedAt?: Date | string;
};
export type ConnectorCursorUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorType?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorValue?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ConnectorCursorUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    connectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorType?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorValue?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ConnectorCursorListRelationFilter = {
    every?: Prisma.ConnectorCursorWhereInput;
    some?: Prisma.ConnectorCursorWhereInput;
    none?: Prisma.ConnectorCursorWhereInput;
};
export type ConnectorCursorOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ConnectorCursorCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    connectionId?: Prisma.SortOrder;
    cursorType?: Prisma.SortOrder;
    cursorValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ConnectorCursorMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    connectionId?: Prisma.SortOrder;
    cursorType?: Prisma.SortOrder;
    cursorValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ConnectorCursorMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    connectionId?: Prisma.SortOrder;
    cursorType?: Prisma.SortOrder;
    cursorValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ConnectorCursorCreateNestedManyWithoutConnectionInput = {
    create?: Prisma.XOR<Prisma.ConnectorCursorCreateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput> | Prisma.ConnectorCursorCreateWithoutConnectionInput[] | Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput[];
    connectOrCreate?: Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput | Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput[];
    createMany?: Prisma.ConnectorCursorCreateManyConnectionInputEnvelope;
    connect?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
};
export type ConnectorCursorUncheckedCreateNestedManyWithoutConnectionInput = {
    create?: Prisma.XOR<Prisma.ConnectorCursorCreateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput> | Prisma.ConnectorCursorCreateWithoutConnectionInput[] | Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput[];
    connectOrCreate?: Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput | Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput[];
    createMany?: Prisma.ConnectorCursorCreateManyConnectionInputEnvelope;
    connect?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
};
export type ConnectorCursorUpdateManyWithoutConnectionNestedInput = {
    create?: Prisma.XOR<Prisma.ConnectorCursorCreateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput> | Prisma.ConnectorCursorCreateWithoutConnectionInput[] | Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput[];
    connectOrCreate?: Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput | Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput[];
    upsert?: Prisma.ConnectorCursorUpsertWithWhereUniqueWithoutConnectionInput | Prisma.ConnectorCursorUpsertWithWhereUniqueWithoutConnectionInput[];
    createMany?: Prisma.ConnectorCursorCreateManyConnectionInputEnvelope;
    set?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    disconnect?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    delete?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    connect?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    update?: Prisma.ConnectorCursorUpdateWithWhereUniqueWithoutConnectionInput | Prisma.ConnectorCursorUpdateWithWhereUniqueWithoutConnectionInput[];
    updateMany?: Prisma.ConnectorCursorUpdateManyWithWhereWithoutConnectionInput | Prisma.ConnectorCursorUpdateManyWithWhereWithoutConnectionInput[];
    deleteMany?: Prisma.ConnectorCursorScalarWhereInput | Prisma.ConnectorCursorScalarWhereInput[];
};
export type ConnectorCursorUncheckedUpdateManyWithoutConnectionNestedInput = {
    create?: Prisma.XOR<Prisma.ConnectorCursorCreateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput> | Prisma.ConnectorCursorCreateWithoutConnectionInput[] | Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput[];
    connectOrCreate?: Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput | Prisma.ConnectorCursorCreateOrConnectWithoutConnectionInput[];
    upsert?: Prisma.ConnectorCursorUpsertWithWhereUniqueWithoutConnectionInput | Prisma.ConnectorCursorUpsertWithWhereUniqueWithoutConnectionInput[];
    createMany?: Prisma.ConnectorCursorCreateManyConnectionInputEnvelope;
    set?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    disconnect?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    delete?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    connect?: Prisma.ConnectorCursorWhereUniqueInput | Prisma.ConnectorCursorWhereUniqueInput[];
    update?: Prisma.ConnectorCursorUpdateWithWhereUniqueWithoutConnectionInput | Prisma.ConnectorCursorUpdateWithWhereUniqueWithoutConnectionInput[];
    updateMany?: Prisma.ConnectorCursorUpdateManyWithWhereWithoutConnectionInput | Prisma.ConnectorCursorUpdateManyWithWhereWithoutConnectionInput[];
    deleteMany?: Prisma.ConnectorCursorScalarWhereInput | Prisma.ConnectorCursorScalarWhereInput[];
};
export type ConnectorCursorCreateWithoutConnectionInput = {
    id?: string;
    cursorType: string;
    cursorValue: string;
    updatedAt?: Date | string;
};
export type ConnectorCursorUncheckedCreateWithoutConnectionInput = {
    id?: string;
    cursorType: string;
    cursorValue: string;
    updatedAt?: Date | string;
};
export type ConnectorCursorCreateOrConnectWithoutConnectionInput = {
    where: Prisma.ConnectorCursorWhereUniqueInput;
    create: Prisma.XOR<Prisma.ConnectorCursorCreateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput>;
};
export type ConnectorCursorCreateManyConnectionInputEnvelope = {
    data: Prisma.ConnectorCursorCreateManyConnectionInput | Prisma.ConnectorCursorCreateManyConnectionInput[];
    skipDuplicates?: boolean;
};
export type ConnectorCursorUpsertWithWhereUniqueWithoutConnectionInput = {
    where: Prisma.ConnectorCursorWhereUniqueInput;
    update: Prisma.XOR<Prisma.ConnectorCursorUpdateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedUpdateWithoutConnectionInput>;
    create: Prisma.XOR<Prisma.ConnectorCursorCreateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedCreateWithoutConnectionInput>;
};
export type ConnectorCursorUpdateWithWhereUniqueWithoutConnectionInput = {
    where: Prisma.ConnectorCursorWhereUniqueInput;
    data: Prisma.XOR<Prisma.ConnectorCursorUpdateWithoutConnectionInput, Prisma.ConnectorCursorUncheckedUpdateWithoutConnectionInput>;
};
export type ConnectorCursorUpdateManyWithWhereWithoutConnectionInput = {
    where: Prisma.ConnectorCursorScalarWhereInput;
    data: Prisma.XOR<Prisma.ConnectorCursorUpdateManyMutationInput, Prisma.ConnectorCursorUncheckedUpdateManyWithoutConnectionInput>;
};
export type ConnectorCursorScalarWhereInput = {
    AND?: Prisma.ConnectorCursorScalarWhereInput | Prisma.ConnectorCursorScalarWhereInput[];
    OR?: Prisma.ConnectorCursorScalarWhereInput[];
    NOT?: Prisma.ConnectorCursorScalarWhereInput | Prisma.ConnectorCursorScalarWhereInput[];
    id?: Prisma.StringFilter<"ConnectorCursor"> | string;
    connectionId?: Prisma.StringFilter<"ConnectorCursor"> | string;
    cursorType?: Prisma.StringFilter<"ConnectorCursor"> | string;
    cursorValue?: Prisma.StringFilter<"ConnectorCursor"> | string;
    updatedAt?: Prisma.DateTimeFilter<"ConnectorCursor"> | Date | string;
};
export type ConnectorCursorCreateManyConnectionInput = {
    id?: string;
    cursorType: string;
    cursorValue: string;
    updatedAt?: Date | string;
};
export type ConnectorCursorUpdateWithoutConnectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorType?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorValue?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ConnectorCursorUncheckedUpdateWithoutConnectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorType?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorValue?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ConnectorCursorUncheckedUpdateManyWithoutConnectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorType?: Prisma.StringFieldUpdateOperationsInput | string;
    cursorValue?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ConnectorCursorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    connectionId?: boolean;
    cursorType?: boolean;
    cursorValue?: boolean;
    updatedAt?: boolean;
    connection?: boolean | Prisma.ConnectorConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["connectorCursor"]>;
export type ConnectorCursorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    connectionId?: boolean;
    cursorType?: boolean;
    cursorValue?: boolean;
    updatedAt?: boolean;
    connection?: boolean | Prisma.ConnectorConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["connectorCursor"]>;
export type ConnectorCursorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    connectionId?: boolean;
    cursorType?: boolean;
    cursorValue?: boolean;
    updatedAt?: boolean;
    connection?: boolean | Prisma.ConnectorConnectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["connectorCursor"]>;
export type ConnectorCursorSelectScalar = {
    id?: boolean;
    connectionId?: boolean;
    cursorType?: boolean;
    cursorValue?: boolean;
    updatedAt?: boolean;
};
export type ConnectorCursorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "connectionId" | "cursorType" | "cursorValue" | "updatedAt", ExtArgs["result"]["connectorCursor"]>;
export type ConnectorCursorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    connection?: boolean | Prisma.ConnectorConnectionDefaultArgs<ExtArgs>;
};
export type ConnectorCursorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    connection?: boolean | Prisma.ConnectorConnectionDefaultArgs<ExtArgs>;
};
export type ConnectorCursorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    connection?: boolean | Prisma.ConnectorConnectionDefaultArgs<ExtArgs>;
};
export type $ConnectorCursorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ConnectorCursor";
    objects: {
        connection: Prisma.$ConnectorConnectionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        connectionId: string;
        cursorType: string;
        cursorValue: string;
        updatedAt: Date;
    }, ExtArgs["result"]["connectorCursor"]>;
    composites: {};
};
export type ConnectorCursorGetPayload<S extends boolean | null | undefined | ConnectorCursorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload, S>;
export type ConnectorCursorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ConnectorCursorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ConnectorCursorCountAggregateInputType | true;
};
export interface ConnectorCursorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ConnectorCursor'];
        meta: {
            name: 'ConnectorCursor';
        };
    };
    /**
     * Find zero or one ConnectorCursor that matches the filter.
     * @param {ConnectorCursorFindUniqueArgs} args - Arguments to find a ConnectorCursor
     * @example
     * // Get one ConnectorCursor
     * const connectorCursor = await prisma.connectorCursor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConnectorCursorFindUniqueArgs>(args: Prisma.SelectSubset<T, ConnectorCursorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ConnectorCursor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConnectorCursorFindUniqueOrThrowArgs} args - Arguments to find a ConnectorCursor
     * @example
     * // Get one ConnectorCursor
     * const connectorCursor = await prisma.connectorCursor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConnectorCursorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ConnectorCursorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ConnectorCursor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorCursorFindFirstArgs} args - Arguments to find a ConnectorCursor
     * @example
     * // Get one ConnectorCursor
     * const connectorCursor = await prisma.connectorCursor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConnectorCursorFindFirstArgs>(args?: Prisma.SelectSubset<T, ConnectorCursorFindFirstArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ConnectorCursor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorCursorFindFirstOrThrowArgs} args - Arguments to find a ConnectorCursor
     * @example
     * // Get one ConnectorCursor
     * const connectorCursor = await prisma.connectorCursor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConnectorCursorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ConnectorCursorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ConnectorCursors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorCursorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConnectorCursors
     * const connectorCursors = await prisma.connectorCursor.findMany()
     *
     * // Get first 10 ConnectorCursors
     * const connectorCursors = await prisma.connectorCursor.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const connectorCursorWithIdOnly = await prisma.connectorCursor.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ConnectorCursorFindManyArgs>(args?: Prisma.SelectSubset<T, ConnectorCursorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ConnectorCursor.
     * @param {ConnectorCursorCreateArgs} args - Arguments to create a ConnectorCursor.
     * @example
     * // Create one ConnectorCursor
     * const ConnectorCursor = await prisma.connectorCursor.create({
     *   data: {
     *     // ... data to create a ConnectorCursor
     *   }
     * })
     *
     */
    create<T extends ConnectorCursorCreateArgs>(args: Prisma.SelectSubset<T, ConnectorCursorCreateArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ConnectorCursors.
     * @param {ConnectorCursorCreateManyArgs} args - Arguments to create many ConnectorCursors.
     * @example
     * // Create many ConnectorCursors
     * const connectorCursor = await prisma.connectorCursor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ConnectorCursorCreateManyArgs>(args?: Prisma.SelectSubset<T, ConnectorCursorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ConnectorCursors and returns the data saved in the database.
     * @param {ConnectorCursorCreateManyAndReturnArgs} args - Arguments to create many ConnectorCursors.
     * @example
     * // Create many ConnectorCursors
     * const connectorCursor = await prisma.connectorCursor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ConnectorCursors and only return the `id`
     * const connectorCursorWithIdOnly = await prisma.connectorCursor.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ConnectorCursorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ConnectorCursorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ConnectorCursor.
     * @param {ConnectorCursorDeleteArgs} args - Arguments to delete one ConnectorCursor.
     * @example
     * // Delete one ConnectorCursor
     * const ConnectorCursor = await prisma.connectorCursor.delete({
     *   where: {
     *     // ... filter to delete one ConnectorCursor
     *   }
     * })
     *
     */
    delete<T extends ConnectorCursorDeleteArgs>(args: Prisma.SelectSubset<T, ConnectorCursorDeleteArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ConnectorCursor.
     * @param {ConnectorCursorUpdateArgs} args - Arguments to update one ConnectorCursor.
     * @example
     * // Update one ConnectorCursor
     * const connectorCursor = await prisma.connectorCursor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ConnectorCursorUpdateArgs>(args: Prisma.SelectSubset<T, ConnectorCursorUpdateArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ConnectorCursors.
     * @param {ConnectorCursorDeleteManyArgs} args - Arguments to filter ConnectorCursors to delete.
     * @example
     * // Delete a few ConnectorCursors
     * const { count } = await prisma.connectorCursor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ConnectorCursorDeleteManyArgs>(args?: Prisma.SelectSubset<T, ConnectorCursorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ConnectorCursors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorCursorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConnectorCursors
     * const connectorCursor = await prisma.connectorCursor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ConnectorCursorUpdateManyArgs>(args: Prisma.SelectSubset<T, ConnectorCursorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ConnectorCursors and returns the data updated in the database.
     * @param {ConnectorCursorUpdateManyAndReturnArgs} args - Arguments to update many ConnectorCursors.
     * @example
     * // Update many ConnectorCursors
     * const connectorCursor = await prisma.connectorCursor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ConnectorCursors and only return the `id`
     * const connectorCursorWithIdOnly = await prisma.connectorCursor.updateManyAndReturn({
     *   select: { id: true },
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
    updateManyAndReturn<T extends ConnectorCursorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ConnectorCursorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ConnectorCursor.
     * @param {ConnectorCursorUpsertArgs} args - Arguments to update or create a ConnectorCursor.
     * @example
     * // Update or create a ConnectorCursor
     * const connectorCursor = await prisma.connectorCursor.upsert({
     *   create: {
     *     // ... data to create a ConnectorCursor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConnectorCursor we want to update
     *   }
     * })
     */
    upsert<T extends ConnectorCursorUpsertArgs>(args: Prisma.SelectSubset<T, ConnectorCursorUpsertArgs<ExtArgs>>): Prisma.Prisma__ConnectorCursorClient<runtime.Types.Result.GetResult<Prisma.$ConnectorCursorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ConnectorCursors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorCursorCountArgs} args - Arguments to filter ConnectorCursors to count.
     * @example
     * // Count the number of ConnectorCursors
     * const count = await prisma.connectorCursor.count({
     *   where: {
     *     // ... the filter for the ConnectorCursors we want to count
     *   }
     * })
    **/
    count<T extends ConnectorCursorCountArgs>(args?: Prisma.Subset<T, ConnectorCursorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ConnectorCursorCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ConnectorCursor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorCursorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ConnectorCursorAggregateArgs>(args: Prisma.Subset<T, ConnectorCursorAggregateArgs>): Prisma.PrismaPromise<GetConnectorCursorAggregateType<T>>;
    /**
     * Group by ConnectorCursor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectorCursorGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ConnectorCursorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ConnectorCursorGroupByArgs['orderBy'];
    } : {
        orderBy?: ConnectorCursorGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ConnectorCursorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConnectorCursorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ConnectorCursor model
     */
    readonly fields: ConnectorCursorFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ConnectorCursor.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ConnectorCursorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    connection<T extends Prisma.ConnectorConnectionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ConnectorConnectionDefaultArgs<ExtArgs>>): Prisma.Prisma__ConnectorConnectionClient<runtime.Types.Result.GetResult<Prisma.$ConnectorConnectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the ConnectorCursor model
 */
export interface ConnectorCursorFieldRefs {
    readonly id: Prisma.FieldRef<"ConnectorCursor", 'String'>;
    readonly connectionId: Prisma.FieldRef<"ConnectorCursor", 'String'>;
    readonly cursorType: Prisma.FieldRef<"ConnectorCursor", 'String'>;
    readonly cursorValue: Prisma.FieldRef<"ConnectorCursor", 'String'>;
    readonly updatedAt: Prisma.FieldRef<"ConnectorCursor", 'DateTime'>;
}
/**
 * ConnectorCursor findUnique
 */
export type ConnectorCursorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ConnectorCursor to fetch.
     */
    where: Prisma.ConnectorCursorWhereUniqueInput;
};
/**
 * ConnectorCursor findUniqueOrThrow
 */
export type ConnectorCursorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ConnectorCursor to fetch.
     */
    where: Prisma.ConnectorCursorWhereUniqueInput;
};
/**
 * ConnectorCursor findFirst
 */
export type ConnectorCursorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ConnectorCursor to fetch.
     */
    where?: Prisma.ConnectorCursorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorCursors to fetch.
     */
    orderBy?: Prisma.ConnectorCursorOrderByWithRelationInput | Prisma.ConnectorCursorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ConnectorCursors.
     */
    cursor?: Prisma.ConnectorCursorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorCursors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorCursors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectorCursors.
     */
    distinct?: Prisma.ConnectorCursorScalarFieldEnum | Prisma.ConnectorCursorScalarFieldEnum[];
};
/**
 * ConnectorCursor findFirstOrThrow
 */
export type ConnectorCursorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ConnectorCursor to fetch.
     */
    where?: Prisma.ConnectorCursorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorCursors to fetch.
     */
    orderBy?: Prisma.ConnectorCursorOrderByWithRelationInput | Prisma.ConnectorCursorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ConnectorCursors.
     */
    cursor?: Prisma.ConnectorCursorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorCursors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorCursors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectorCursors.
     */
    distinct?: Prisma.ConnectorCursorScalarFieldEnum | Prisma.ConnectorCursorScalarFieldEnum[];
};
/**
 * ConnectorCursor findMany
 */
export type ConnectorCursorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ConnectorCursors to fetch.
     */
    where?: Prisma.ConnectorCursorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectorCursors to fetch.
     */
    orderBy?: Prisma.ConnectorCursorOrderByWithRelationInput | Prisma.ConnectorCursorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ConnectorCursors.
     */
    cursor?: Prisma.ConnectorCursorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectorCursors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectorCursors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectorCursors.
     */
    distinct?: Prisma.ConnectorCursorScalarFieldEnum | Prisma.ConnectorCursorScalarFieldEnum[];
};
/**
 * ConnectorCursor create
 */
export type ConnectorCursorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a ConnectorCursor.
     */
    data: Prisma.XOR<Prisma.ConnectorCursorCreateInput, Prisma.ConnectorCursorUncheckedCreateInput>;
};
/**
 * ConnectorCursor createMany
 */
export type ConnectorCursorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConnectorCursors.
     */
    data: Prisma.ConnectorCursorCreateManyInput | Prisma.ConnectorCursorCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ConnectorCursor createManyAndReturn
 */
export type ConnectorCursorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorCursor
     */
    select?: Prisma.ConnectorCursorSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorCursor
     */
    omit?: Prisma.ConnectorCursorOmit<ExtArgs> | null;
    /**
     * The data used to create many ConnectorCursors.
     */
    data: Prisma.ConnectorCursorCreateManyInput | Prisma.ConnectorCursorCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorCursorIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ConnectorCursor update
 */
export type ConnectorCursorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a ConnectorCursor.
     */
    data: Prisma.XOR<Prisma.ConnectorCursorUpdateInput, Prisma.ConnectorCursorUncheckedUpdateInput>;
    /**
     * Choose, which ConnectorCursor to update.
     */
    where: Prisma.ConnectorCursorWhereUniqueInput;
};
/**
 * ConnectorCursor updateMany
 */
export type ConnectorCursorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ConnectorCursors.
     */
    data: Prisma.XOR<Prisma.ConnectorCursorUpdateManyMutationInput, Prisma.ConnectorCursorUncheckedUpdateManyInput>;
    /**
     * Filter which ConnectorCursors to update
     */
    where?: Prisma.ConnectorCursorWhereInput;
    /**
     * Limit how many ConnectorCursors to update.
     */
    limit?: number;
};
/**
 * ConnectorCursor updateManyAndReturn
 */
export type ConnectorCursorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectorCursor
     */
    select?: Prisma.ConnectorCursorSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ConnectorCursor
     */
    omit?: Prisma.ConnectorCursorOmit<ExtArgs> | null;
    /**
     * The data used to update ConnectorCursors.
     */
    data: Prisma.XOR<Prisma.ConnectorCursorUpdateManyMutationInput, Prisma.ConnectorCursorUncheckedUpdateManyInput>;
    /**
     * Filter which ConnectorCursors to update
     */
    where?: Prisma.ConnectorCursorWhereInput;
    /**
     * Limit how many ConnectorCursors to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConnectorCursorIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ConnectorCursor upsert
 */
export type ConnectorCursorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the ConnectorCursor to update in case it exists.
     */
    where: Prisma.ConnectorCursorWhereUniqueInput;
    /**
     * In case the ConnectorCursor found by the `where` argument doesn't exist, create a new ConnectorCursor with this data.
     */
    create: Prisma.XOR<Prisma.ConnectorCursorCreateInput, Prisma.ConnectorCursorUncheckedCreateInput>;
    /**
     * In case the ConnectorCursor was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ConnectorCursorUpdateInput, Prisma.ConnectorCursorUncheckedUpdateInput>;
};
/**
 * ConnectorCursor delete
 */
export type ConnectorCursorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which ConnectorCursor to delete.
     */
    where: Prisma.ConnectorCursorWhereUniqueInput;
};
/**
 * ConnectorCursor deleteMany
 */
export type ConnectorCursorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectorCursors to delete
     */
    where?: Prisma.ConnectorCursorWhereInput;
    /**
     * Limit how many ConnectorCursors to delete.
     */
    limit?: number;
};
/**
 * ConnectorCursor without action
 */
export type ConnectorCursorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
