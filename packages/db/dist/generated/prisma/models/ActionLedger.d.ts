import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model ActionLedger
 *
 */
export type ActionLedgerModel = runtime.Types.Result.DefaultSelection<Prisma.$ActionLedgerPayload>;
export type AggregateActionLedger = {
    _count: ActionLedgerCountAggregateOutputType | null;
    _min: ActionLedgerMinAggregateOutputType | null;
    _max: ActionLedgerMaxAggregateOutputType | null;
};
export type ActionLedgerMinAggregateOutputType = {
    idempotencyKey: string | null;
    provider: string | null;
    target: string | null;
    requestHash: string | null;
    state: $Enums.ActionOutcome | null;
    providerId: string | null;
    evidenceRef: string | null;
    createdAt: Date | null;
};
export type ActionLedgerMaxAggregateOutputType = {
    idempotencyKey: string | null;
    provider: string | null;
    target: string | null;
    requestHash: string | null;
    state: $Enums.ActionOutcome | null;
    providerId: string | null;
    evidenceRef: string | null;
    createdAt: Date | null;
};
export type ActionLedgerCountAggregateOutputType = {
    idempotencyKey: number;
    provider: number;
    target: number;
    requestHash: number;
    state: number;
    providerId: number;
    result: number;
    evidenceRef: number;
    createdAt: number;
    _all: number;
};
export type ActionLedgerMinAggregateInputType = {
    idempotencyKey?: true;
    provider?: true;
    target?: true;
    requestHash?: true;
    state?: true;
    providerId?: true;
    evidenceRef?: true;
    createdAt?: true;
};
export type ActionLedgerMaxAggregateInputType = {
    idempotencyKey?: true;
    provider?: true;
    target?: true;
    requestHash?: true;
    state?: true;
    providerId?: true;
    evidenceRef?: true;
    createdAt?: true;
};
export type ActionLedgerCountAggregateInputType = {
    idempotencyKey?: true;
    provider?: true;
    target?: true;
    requestHash?: true;
    state?: true;
    providerId?: true;
    result?: true;
    evidenceRef?: true;
    createdAt?: true;
    _all?: true;
};
export type ActionLedgerAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ActionLedger to aggregate.
     */
    where?: Prisma.ActionLedgerWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActionLedgers to fetch.
     */
    orderBy?: Prisma.ActionLedgerOrderByWithRelationInput | Prisma.ActionLedgerOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ActionLedgerWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActionLedgers from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActionLedgers.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ActionLedgers
    **/
    _count?: true | ActionLedgerCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ActionLedgerMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ActionLedgerMaxAggregateInputType;
};
export type GetActionLedgerAggregateType<T extends ActionLedgerAggregateArgs> = {
    [P in keyof T & keyof AggregateActionLedger]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateActionLedger[P]> : Prisma.GetScalarType<T[P], AggregateActionLedger[P]>;
};
export type ActionLedgerGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ActionLedgerWhereInput;
    orderBy?: Prisma.ActionLedgerOrderByWithAggregationInput | Prisma.ActionLedgerOrderByWithAggregationInput[];
    by: Prisma.ActionLedgerScalarFieldEnum[] | Prisma.ActionLedgerScalarFieldEnum;
    having?: Prisma.ActionLedgerScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ActionLedgerCountAggregateInputType | true;
    _min?: ActionLedgerMinAggregateInputType;
    _max?: ActionLedgerMaxAggregateInputType;
};
export type ActionLedgerGroupByOutputType = {
    idempotencyKey: string;
    provider: string;
    target: string;
    requestHash: string;
    state: $Enums.ActionOutcome;
    providerId: string | null;
    result: runtime.JsonValue | null;
    evidenceRef: string | null;
    createdAt: Date;
    _count: ActionLedgerCountAggregateOutputType | null;
    _min: ActionLedgerMinAggregateOutputType | null;
    _max: ActionLedgerMaxAggregateOutputType | null;
};
export type GetActionLedgerGroupByPayload<T extends ActionLedgerGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ActionLedgerGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ActionLedgerGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ActionLedgerGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ActionLedgerGroupByOutputType[P]>;
}>>;
export type ActionLedgerWhereInput = {
    AND?: Prisma.ActionLedgerWhereInput | Prisma.ActionLedgerWhereInput[];
    OR?: Prisma.ActionLedgerWhereInput[];
    NOT?: Prisma.ActionLedgerWhereInput | Prisma.ActionLedgerWhereInput[];
    idempotencyKey?: Prisma.StringFilter<"ActionLedger"> | string;
    provider?: Prisma.StringFilter<"ActionLedger"> | string;
    target?: Prisma.StringFilter<"ActionLedger"> | string;
    requestHash?: Prisma.StringFilter<"ActionLedger"> | string;
    state?: Prisma.EnumActionOutcomeFilter<"ActionLedger"> | $Enums.ActionOutcome;
    providerId?: Prisma.StringNullableFilter<"ActionLedger"> | string | null;
    result?: Prisma.JsonNullableFilter<"ActionLedger">;
    evidenceRef?: Prisma.StringNullableFilter<"ActionLedger"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ActionLedger"> | Date | string;
};
export type ActionLedgerOrderByWithRelationInput = {
    idempotencyKey?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    requestHash?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
    providerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    result?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidenceRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ActionLedgerWhereUniqueInput = Prisma.AtLeast<{
    idempotencyKey?: string;
    AND?: Prisma.ActionLedgerWhereInput | Prisma.ActionLedgerWhereInput[];
    OR?: Prisma.ActionLedgerWhereInput[];
    NOT?: Prisma.ActionLedgerWhereInput | Prisma.ActionLedgerWhereInput[];
    provider?: Prisma.StringFilter<"ActionLedger"> | string;
    target?: Prisma.StringFilter<"ActionLedger"> | string;
    requestHash?: Prisma.StringFilter<"ActionLedger"> | string;
    state?: Prisma.EnumActionOutcomeFilter<"ActionLedger"> | $Enums.ActionOutcome;
    providerId?: Prisma.StringNullableFilter<"ActionLedger"> | string | null;
    result?: Prisma.JsonNullableFilter<"ActionLedger">;
    evidenceRef?: Prisma.StringNullableFilter<"ActionLedger"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ActionLedger"> | Date | string;
}, "idempotencyKey">;
export type ActionLedgerOrderByWithAggregationInput = {
    idempotencyKey?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    requestHash?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
    providerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    result?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidenceRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.ActionLedgerCountOrderByAggregateInput;
    _max?: Prisma.ActionLedgerMaxOrderByAggregateInput;
    _min?: Prisma.ActionLedgerMinOrderByAggregateInput;
};
export type ActionLedgerScalarWhereWithAggregatesInput = {
    AND?: Prisma.ActionLedgerScalarWhereWithAggregatesInput | Prisma.ActionLedgerScalarWhereWithAggregatesInput[];
    OR?: Prisma.ActionLedgerScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ActionLedgerScalarWhereWithAggregatesInput | Prisma.ActionLedgerScalarWhereWithAggregatesInput[];
    idempotencyKey?: Prisma.StringWithAggregatesFilter<"ActionLedger"> | string;
    provider?: Prisma.StringWithAggregatesFilter<"ActionLedger"> | string;
    target?: Prisma.StringWithAggregatesFilter<"ActionLedger"> | string;
    requestHash?: Prisma.StringWithAggregatesFilter<"ActionLedger"> | string;
    state?: Prisma.EnumActionOutcomeWithAggregatesFilter<"ActionLedger"> | $Enums.ActionOutcome;
    providerId?: Prisma.StringNullableWithAggregatesFilter<"ActionLedger"> | string | null;
    result?: Prisma.JsonNullableWithAggregatesFilter<"ActionLedger">;
    evidenceRef?: Prisma.StringNullableWithAggregatesFilter<"ActionLedger"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ActionLedger"> | Date | string;
};
export type ActionLedgerCreateInput = {
    idempotencyKey: string;
    provider: string;
    target: string;
    requestHash: string;
    state?: $Enums.ActionOutcome;
    providerId?: string | null;
    result?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    evidenceRef?: string | null;
    createdAt?: Date | string;
};
export type ActionLedgerUncheckedCreateInput = {
    idempotencyKey: string;
    provider: string;
    target: string;
    requestHash: string;
    state?: $Enums.ActionOutcome;
    providerId?: string | null;
    result?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    evidenceRef?: string | null;
    createdAt?: Date | string;
};
export type ActionLedgerUpdateInput = {
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    requestHash?: Prisma.StringFieldUpdateOperationsInput | string;
    state?: Prisma.EnumActionOutcomeFieldUpdateOperationsInput | $Enums.ActionOutcome;
    providerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    result?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    evidenceRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActionLedgerUncheckedUpdateInput = {
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    requestHash?: Prisma.StringFieldUpdateOperationsInput | string;
    state?: Prisma.EnumActionOutcomeFieldUpdateOperationsInput | $Enums.ActionOutcome;
    providerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    result?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    evidenceRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActionLedgerCreateManyInput = {
    idempotencyKey: string;
    provider: string;
    target: string;
    requestHash: string;
    state?: $Enums.ActionOutcome;
    providerId?: string | null;
    result?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    evidenceRef?: string | null;
    createdAt?: Date | string;
};
export type ActionLedgerUpdateManyMutationInput = {
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    requestHash?: Prisma.StringFieldUpdateOperationsInput | string;
    state?: Prisma.EnumActionOutcomeFieldUpdateOperationsInput | $Enums.ActionOutcome;
    providerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    result?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    evidenceRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActionLedgerUncheckedUpdateManyInput = {
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    target?: Prisma.StringFieldUpdateOperationsInput | string;
    requestHash?: Prisma.StringFieldUpdateOperationsInput | string;
    state?: Prisma.EnumActionOutcomeFieldUpdateOperationsInput | $Enums.ActionOutcome;
    providerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    result?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    evidenceRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActionLedgerCountOrderByAggregateInput = {
    idempotencyKey?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    requestHash?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
    providerId?: Prisma.SortOrder;
    result?: Prisma.SortOrder;
    evidenceRef?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ActionLedgerMaxOrderByAggregateInput = {
    idempotencyKey?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    requestHash?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
    providerId?: Prisma.SortOrder;
    evidenceRef?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ActionLedgerMinOrderByAggregateInput = {
    idempotencyKey?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    target?: Prisma.SortOrder;
    requestHash?: Prisma.SortOrder;
    state?: Prisma.SortOrder;
    providerId?: Prisma.SortOrder;
    evidenceRef?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EnumActionOutcomeFieldUpdateOperationsInput = {
    set?: $Enums.ActionOutcome;
};
export type ActionLedgerSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    idempotencyKey?: boolean;
    provider?: boolean;
    target?: boolean;
    requestHash?: boolean;
    state?: boolean;
    providerId?: boolean;
    result?: boolean;
    evidenceRef?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["actionLedger"]>;
export type ActionLedgerSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    idempotencyKey?: boolean;
    provider?: boolean;
    target?: boolean;
    requestHash?: boolean;
    state?: boolean;
    providerId?: boolean;
    result?: boolean;
    evidenceRef?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["actionLedger"]>;
export type ActionLedgerSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    idempotencyKey?: boolean;
    provider?: boolean;
    target?: boolean;
    requestHash?: boolean;
    state?: boolean;
    providerId?: boolean;
    result?: boolean;
    evidenceRef?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["actionLedger"]>;
export type ActionLedgerSelectScalar = {
    idempotencyKey?: boolean;
    provider?: boolean;
    target?: boolean;
    requestHash?: boolean;
    state?: boolean;
    providerId?: boolean;
    result?: boolean;
    evidenceRef?: boolean;
    createdAt?: boolean;
};
export type ActionLedgerOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"idempotencyKey" | "provider" | "target" | "requestHash" | "state" | "providerId" | "result" | "evidenceRef" | "createdAt", ExtArgs["result"]["actionLedger"]>;
export type $ActionLedgerPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ActionLedger";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        idempotencyKey: string;
        provider: string;
        target: string;
        requestHash: string;
        state: $Enums.ActionOutcome;
        providerId: string | null;
        result: runtime.JsonValue | null;
        evidenceRef: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["actionLedger"]>;
    composites: {};
};
export type ActionLedgerGetPayload<S extends boolean | null | undefined | ActionLedgerDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload, S>;
export type ActionLedgerCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ActionLedgerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ActionLedgerCountAggregateInputType | true;
};
export interface ActionLedgerDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ActionLedger'];
        meta: {
            name: 'ActionLedger';
        };
    };
    /**
     * Find zero or one ActionLedger that matches the filter.
     * @param {ActionLedgerFindUniqueArgs} args - Arguments to find a ActionLedger
     * @example
     * // Get one ActionLedger
     * const actionLedger = await prisma.actionLedger.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ActionLedgerFindUniqueArgs>(args: Prisma.SelectSubset<T, ActionLedgerFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ActionLedger that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ActionLedgerFindUniqueOrThrowArgs} args - Arguments to find a ActionLedger
     * @example
     * // Get one ActionLedger
     * const actionLedger = await prisma.actionLedger.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ActionLedgerFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ActionLedgerFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ActionLedger that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActionLedgerFindFirstArgs} args - Arguments to find a ActionLedger
     * @example
     * // Get one ActionLedger
     * const actionLedger = await prisma.actionLedger.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ActionLedgerFindFirstArgs>(args?: Prisma.SelectSubset<T, ActionLedgerFindFirstArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ActionLedger that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActionLedgerFindFirstOrThrowArgs} args - Arguments to find a ActionLedger
     * @example
     * // Get one ActionLedger
     * const actionLedger = await prisma.actionLedger.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ActionLedgerFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ActionLedgerFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ActionLedgers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActionLedgerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ActionLedgers
     * const actionLedgers = await prisma.actionLedger.findMany()
     *
     * // Get first 10 ActionLedgers
     * const actionLedgers = await prisma.actionLedger.findMany({ take: 10 })
     *
     * // Only select the `idempotencyKey`
     * const actionLedgerWithIdempotencyKeyOnly = await prisma.actionLedger.findMany({ select: { idempotencyKey: true } })
     *
     */
    findMany<T extends ActionLedgerFindManyArgs>(args?: Prisma.SelectSubset<T, ActionLedgerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ActionLedger.
     * @param {ActionLedgerCreateArgs} args - Arguments to create a ActionLedger.
     * @example
     * // Create one ActionLedger
     * const ActionLedger = await prisma.actionLedger.create({
     *   data: {
     *     // ... data to create a ActionLedger
     *   }
     * })
     *
     */
    create<T extends ActionLedgerCreateArgs>(args: Prisma.SelectSubset<T, ActionLedgerCreateArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ActionLedgers.
     * @param {ActionLedgerCreateManyArgs} args - Arguments to create many ActionLedgers.
     * @example
     * // Create many ActionLedgers
     * const actionLedger = await prisma.actionLedger.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ActionLedgerCreateManyArgs>(args?: Prisma.SelectSubset<T, ActionLedgerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ActionLedgers and returns the data saved in the database.
     * @param {ActionLedgerCreateManyAndReturnArgs} args - Arguments to create many ActionLedgers.
     * @example
     * // Create many ActionLedgers
     * const actionLedger = await prisma.actionLedger.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ActionLedgers and only return the `idempotencyKey`
     * const actionLedgerWithIdempotencyKeyOnly = await prisma.actionLedger.createManyAndReturn({
     *   select: { idempotencyKey: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ActionLedgerCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ActionLedgerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ActionLedger.
     * @param {ActionLedgerDeleteArgs} args - Arguments to delete one ActionLedger.
     * @example
     * // Delete one ActionLedger
     * const ActionLedger = await prisma.actionLedger.delete({
     *   where: {
     *     // ... filter to delete one ActionLedger
     *   }
     * })
     *
     */
    delete<T extends ActionLedgerDeleteArgs>(args: Prisma.SelectSubset<T, ActionLedgerDeleteArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ActionLedger.
     * @param {ActionLedgerUpdateArgs} args - Arguments to update one ActionLedger.
     * @example
     * // Update one ActionLedger
     * const actionLedger = await prisma.actionLedger.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ActionLedgerUpdateArgs>(args: Prisma.SelectSubset<T, ActionLedgerUpdateArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ActionLedgers.
     * @param {ActionLedgerDeleteManyArgs} args - Arguments to filter ActionLedgers to delete.
     * @example
     * // Delete a few ActionLedgers
     * const { count } = await prisma.actionLedger.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ActionLedgerDeleteManyArgs>(args?: Prisma.SelectSubset<T, ActionLedgerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ActionLedgers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActionLedgerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ActionLedgers
     * const actionLedger = await prisma.actionLedger.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ActionLedgerUpdateManyArgs>(args: Prisma.SelectSubset<T, ActionLedgerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ActionLedgers and returns the data updated in the database.
     * @param {ActionLedgerUpdateManyAndReturnArgs} args - Arguments to update many ActionLedgers.
     * @example
     * // Update many ActionLedgers
     * const actionLedger = await prisma.actionLedger.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ActionLedgers and only return the `idempotencyKey`
     * const actionLedgerWithIdempotencyKeyOnly = await prisma.actionLedger.updateManyAndReturn({
     *   select: { idempotencyKey: true },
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
    updateManyAndReturn<T extends ActionLedgerUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ActionLedgerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ActionLedger.
     * @param {ActionLedgerUpsertArgs} args - Arguments to update or create a ActionLedger.
     * @example
     * // Update or create a ActionLedger
     * const actionLedger = await prisma.actionLedger.upsert({
     *   create: {
     *     // ... data to create a ActionLedger
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ActionLedger we want to update
     *   }
     * })
     */
    upsert<T extends ActionLedgerUpsertArgs>(args: Prisma.SelectSubset<T, ActionLedgerUpsertArgs<ExtArgs>>): Prisma.Prisma__ActionLedgerClient<runtime.Types.Result.GetResult<Prisma.$ActionLedgerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ActionLedgers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActionLedgerCountArgs} args - Arguments to filter ActionLedgers to count.
     * @example
     * // Count the number of ActionLedgers
     * const count = await prisma.actionLedger.count({
     *   where: {
     *     // ... the filter for the ActionLedgers we want to count
     *   }
     * })
    **/
    count<T extends ActionLedgerCountArgs>(args?: Prisma.Subset<T, ActionLedgerCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ActionLedgerCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ActionLedger.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActionLedgerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ActionLedgerAggregateArgs>(args: Prisma.Subset<T, ActionLedgerAggregateArgs>): Prisma.PrismaPromise<GetActionLedgerAggregateType<T>>;
    /**
     * Group by ActionLedger.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActionLedgerGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ActionLedgerGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ActionLedgerGroupByArgs['orderBy'];
    } : {
        orderBy?: ActionLedgerGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ActionLedgerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActionLedgerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ActionLedger model
     */
    readonly fields: ActionLedgerFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ActionLedger.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ActionLedgerClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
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
 * Fields of the ActionLedger model
 */
export interface ActionLedgerFieldRefs {
    readonly idempotencyKey: Prisma.FieldRef<"ActionLedger", 'String'>;
    readonly provider: Prisma.FieldRef<"ActionLedger", 'String'>;
    readonly target: Prisma.FieldRef<"ActionLedger", 'String'>;
    readonly requestHash: Prisma.FieldRef<"ActionLedger", 'String'>;
    readonly state: Prisma.FieldRef<"ActionLedger", 'ActionOutcome'>;
    readonly providerId: Prisma.FieldRef<"ActionLedger", 'String'>;
    readonly result: Prisma.FieldRef<"ActionLedger", 'Json'>;
    readonly evidenceRef: Prisma.FieldRef<"ActionLedger", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ActionLedger", 'DateTime'>;
}
/**
 * ActionLedger findUnique
 */
export type ActionLedgerFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * Filter, which ActionLedger to fetch.
     */
    where: Prisma.ActionLedgerWhereUniqueInput;
};
/**
 * ActionLedger findUniqueOrThrow
 */
export type ActionLedgerFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * Filter, which ActionLedger to fetch.
     */
    where: Prisma.ActionLedgerWhereUniqueInput;
};
/**
 * ActionLedger findFirst
 */
export type ActionLedgerFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * Filter, which ActionLedger to fetch.
     */
    where?: Prisma.ActionLedgerWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActionLedgers to fetch.
     */
    orderBy?: Prisma.ActionLedgerOrderByWithRelationInput | Prisma.ActionLedgerOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ActionLedgers.
     */
    cursor?: Prisma.ActionLedgerWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActionLedgers from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActionLedgers.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ActionLedgers.
     */
    distinct?: Prisma.ActionLedgerScalarFieldEnum | Prisma.ActionLedgerScalarFieldEnum[];
};
/**
 * ActionLedger findFirstOrThrow
 */
export type ActionLedgerFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * Filter, which ActionLedger to fetch.
     */
    where?: Prisma.ActionLedgerWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActionLedgers to fetch.
     */
    orderBy?: Prisma.ActionLedgerOrderByWithRelationInput | Prisma.ActionLedgerOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ActionLedgers.
     */
    cursor?: Prisma.ActionLedgerWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActionLedgers from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActionLedgers.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ActionLedgers.
     */
    distinct?: Prisma.ActionLedgerScalarFieldEnum | Prisma.ActionLedgerScalarFieldEnum[];
};
/**
 * ActionLedger findMany
 */
export type ActionLedgerFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * Filter, which ActionLedgers to fetch.
     */
    where?: Prisma.ActionLedgerWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActionLedgers to fetch.
     */
    orderBy?: Prisma.ActionLedgerOrderByWithRelationInput | Prisma.ActionLedgerOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ActionLedgers.
     */
    cursor?: Prisma.ActionLedgerWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActionLedgers from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActionLedgers.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ActionLedgers.
     */
    distinct?: Prisma.ActionLedgerScalarFieldEnum | Prisma.ActionLedgerScalarFieldEnum[];
};
/**
 * ActionLedger create
 */
export type ActionLedgerCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * The data needed to create a ActionLedger.
     */
    data: Prisma.XOR<Prisma.ActionLedgerCreateInput, Prisma.ActionLedgerUncheckedCreateInput>;
};
/**
 * ActionLedger createMany
 */
export type ActionLedgerCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ActionLedgers.
     */
    data: Prisma.ActionLedgerCreateManyInput | Prisma.ActionLedgerCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ActionLedger createManyAndReturn
 */
export type ActionLedgerCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * The data used to create many ActionLedgers.
     */
    data: Prisma.ActionLedgerCreateManyInput | Prisma.ActionLedgerCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ActionLedger update
 */
export type ActionLedgerUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * The data needed to update a ActionLedger.
     */
    data: Prisma.XOR<Prisma.ActionLedgerUpdateInput, Prisma.ActionLedgerUncheckedUpdateInput>;
    /**
     * Choose, which ActionLedger to update.
     */
    where: Prisma.ActionLedgerWhereUniqueInput;
};
/**
 * ActionLedger updateMany
 */
export type ActionLedgerUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ActionLedgers.
     */
    data: Prisma.XOR<Prisma.ActionLedgerUpdateManyMutationInput, Prisma.ActionLedgerUncheckedUpdateManyInput>;
    /**
     * Filter which ActionLedgers to update
     */
    where?: Prisma.ActionLedgerWhereInput;
    /**
     * Limit how many ActionLedgers to update.
     */
    limit?: number;
};
/**
 * ActionLedger updateManyAndReturn
 */
export type ActionLedgerUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * The data used to update ActionLedgers.
     */
    data: Prisma.XOR<Prisma.ActionLedgerUpdateManyMutationInput, Prisma.ActionLedgerUncheckedUpdateManyInput>;
    /**
     * Filter which ActionLedgers to update
     */
    where?: Prisma.ActionLedgerWhereInput;
    /**
     * Limit how many ActionLedgers to update.
     */
    limit?: number;
};
/**
 * ActionLedger upsert
 */
export type ActionLedgerUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * The filter to search for the ActionLedger to update in case it exists.
     */
    where: Prisma.ActionLedgerWhereUniqueInput;
    /**
     * In case the ActionLedger found by the `where` argument doesn't exist, create a new ActionLedger with this data.
     */
    create: Prisma.XOR<Prisma.ActionLedgerCreateInput, Prisma.ActionLedgerUncheckedCreateInput>;
    /**
     * In case the ActionLedger was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ActionLedgerUpdateInput, Prisma.ActionLedgerUncheckedUpdateInput>;
};
/**
 * ActionLedger delete
 */
export type ActionLedgerDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
    /**
     * Filter which ActionLedger to delete.
     */
    where: Prisma.ActionLedgerWhereUniqueInput;
};
/**
 * ActionLedger deleteMany
 */
export type ActionLedgerDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ActionLedgers to delete
     */
    where?: Prisma.ActionLedgerWhereInput;
    /**
     * Limit how many ActionLedgers to delete.
     */
    limit?: number;
};
/**
 * ActionLedger without action
 */
export type ActionLedgerDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActionLedger
     */
    select?: Prisma.ActionLedgerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActionLedger
     */
    omit?: Prisma.ActionLedgerOmit<ExtArgs> | null;
};
