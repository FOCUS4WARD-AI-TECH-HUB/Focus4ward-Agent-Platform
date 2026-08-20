import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model ServiceIdentity
 *
 */
export type ServiceIdentityModel = runtime.Types.Result.DefaultSelection<Prisma.$ServiceIdentityPayload>;
export type AggregateServiceIdentity = {
    _count: ServiceIdentityCountAggregateOutputType | null;
    _min: ServiceIdentityMinAggregateOutputType | null;
    _max: ServiceIdentityMaxAggregateOutputType | null;
};
export type ServiceIdentityMinAggregateOutputType = {
    serviceId: string | null;
    name: string | null;
    secretRef: string | null;
    createdAt: Date | null;
};
export type ServiceIdentityMaxAggregateOutputType = {
    serviceId: string | null;
    name: string | null;
    secretRef: string | null;
    createdAt: Date | null;
};
export type ServiceIdentityCountAggregateOutputType = {
    serviceId: number;
    name: number;
    secretRef: number;
    scopes: number;
    createdAt: number;
    _all: number;
};
export type ServiceIdentityMinAggregateInputType = {
    serviceId?: true;
    name?: true;
    secretRef?: true;
    createdAt?: true;
};
export type ServiceIdentityMaxAggregateInputType = {
    serviceId?: true;
    name?: true;
    secretRef?: true;
    createdAt?: true;
};
export type ServiceIdentityCountAggregateInputType = {
    serviceId?: true;
    name?: true;
    secretRef?: true;
    scopes?: true;
    createdAt?: true;
    _all?: true;
};
export type ServiceIdentityAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceIdentity to aggregate.
     */
    where?: Prisma.ServiceIdentityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ServiceIdentities to fetch.
     */
    orderBy?: Prisma.ServiceIdentityOrderByWithRelationInput | Prisma.ServiceIdentityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ServiceIdentityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ServiceIdentities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ServiceIdentities.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ServiceIdentities
    **/
    _count?: true | ServiceIdentityCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ServiceIdentityMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ServiceIdentityMaxAggregateInputType;
};
export type GetServiceIdentityAggregateType<T extends ServiceIdentityAggregateArgs> = {
    [P in keyof T & keyof AggregateServiceIdentity]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateServiceIdentity[P]> : Prisma.GetScalarType<T[P], AggregateServiceIdentity[P]>;
};
export type ServiceIdentityGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ServiceIdentityWhereInput;
    orderBy?: Prisma.ServiceIdentityOrderByWithAggregationInput | Prisma.ServiceIdentityOrderByWithAggregationInput[];
    by: Prisma.ServiceIdentityScalarFieldEnum[] | Prisma.ServiceIdentityScalarFieldEnum;
    having?: Prisma.ServiceIdentityScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ServiceIdentityCountAggregateInputType | true;
    _min?: ServiceIdentityMinAggregateInputType;
    _max?: ServiceIdentityMaxAggregateInputType;
};
export type ServiceIdentityGroupByOutputType = {
    serviceId: string;
    name: string;
    secretRef: string;
    scopes: runtime.JsonValue;
    createdAt: Date;
    _count: ServiceIdentityCountAggregateOutputType | null;
    _min: ServiceIdentityMinAggregateOutputType | null;
    _max: ServiceIdentityMaxAggregateOutputType | null;
};
export type GetServiceIdentityGroupByPayload<T extends ServiceIdentityGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ServiceIdentityGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ServiceIdentityGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ServiceIdentityGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ServiceIdentityGroupByOutputType[P]>;
}>>;
export type ServiceIdentityWhereInput = {
    AND?: Prisma.ServiceIdentityWhereInput | Prisma.ServiceIdentityWhereInput[];
    OR?: Prisma.ServiceIdentityWhereInput[];
    NOT?: Prisma.ServiceIdentityWhereInput | Prisma.ServiceIdentityWhereInput[];
    serviceId?: Prisma.StringFilter<"ServiceIdentity"> | string;
    name?: Prisma.StringFilter<"ServiceIdentity"> | string;
    secretRef?: Prisma.StringFilter<"ServiceIdentity"> | string;
    scopes?: Prisma.JsonFilter<"ServiceIdentity">;
    createdAt?: Prisma.DateTimeFilter<"ServiceIdentity"> | Date | string;
};
export type ServiceIdentityOrderByWithRelationInput = {
    serviceId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    scopes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ServiceIdentityWhereUniqueInput = Prisma.AtLeast<{
    serviceId?: string;
    AND?: Prisma.ServiceIdentityWhereInput | Prisma.ServiceIdentityWhereInput[];
    OR?: Prisma.ServiceIdentityWhereInput[];
    NOT?: Prisma.ServiceIdentityWhereInput | Prisma.ServiceIdentityWhereInput[];
    name?: Prisma.StringFilter<"ServiceIdentity"> | string;
    secretRef?: Prisma.StringFilter<"ServiceIdentity"> | string;
    scopes?: Prisma.JsonFilter<"ServiceIdentity">;
    createdAt?: Prisma.DateTimeFilter<"ServiceIdentity"> | Date | string;
}, "serviceId">;
export type ServiceIdentityOrderByWithAggregationInput = {
    serviceId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    scopes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.ServiceIdentityCountOrderByAggregateInput;
    _max?: Prisma.ServiceIdentityMaxOrderByAggregateInput;
    _min?: Prisma.ServiceIdentityMinOrderByAggregateInput;
};
export type ServiceIdentityScalarWhereWithAggregatesInput = {
    AND?: Prisma.ServiceIdentityScalarWhereWithAggregatesInput | Prisma.ServiceIdentityScalarWhereWithAggregatesInput[];
    OR?: Prisma.ServiceIdentityScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ServiceIdentityScalarWhereWithAggregatesInput | Prisma.ServiceIdentityScalarWhereWithAggregatesInput[];
    serviceId?: Prisma.StringWithAggregatesFilter<"ServiceIdentity"> | string;
    name?: Prisma.StringWithAggregatesFilter<"ServiceIdentity"> | string;
    secretRef?: Prisma.StringWithAggregatesFilter<"ServiceIdentity"> | string;
    scopes?: Prisma.JsonWithAggregatesFilter<"ServiceIdentity">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ServiceIdentity"> | Date | string;
};
export type ServiceIdentityCreateInput = {
    serviceId?: string;
    name: string;
    secretRef: string;
    scopes: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type ServiceIdentityUncheckedCreateInput = {
    serviceId?: string;
    name: string;
    secretRef: string;
    scopes: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type ServiceIdentityUpdateInput = {
    serviceId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    scopes?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ServiceIdentityUncheckedUpdateInput = {
    serviceId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    scopes?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ServiceIdentityCreateManyInput = {
    serviceId?: string;
    name: string;
    secretRef: string;
    scopes: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type ServiceIdentityUpdateManyMutationInput = {
    serviceId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    scopes?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ServiceIdentityUncheckedUpdateManyInput = {
    serviceId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    secretRef?: Prisma.StringFieldUpdateOperationsInput | string;
    scopes?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ServiceIdentityCountOrderByAggregateInput = {
    serviceId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    scopes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ServiceIdentityMaxOrderByAggregateInput = {
    serviceId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ServiceIdentityMinOrderByAggregateInput = {
    serviceId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    secretRef?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ServiceIdentitySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    serviceId?: boolean;
    name?: boolean;
    secretRef?: boolean;
    scopes?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["serviceIdentity"]>;
export type ServiceIdentitySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    serviceId?: boolean;
    name?: boolean;
    secretRef?: boolean;
    scopes?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["serviceIdentity"]>;
export type ServiceIdentitySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    serviceId?: boolean;
    name?: boolean;
    secretRef?: boolean;
    scopes?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["serviceIdentity"]>;
export type ServiceIdentitySelectScalar = {
    serviceId?: boolean;
    name?: boolean;
    secretRef?: boolean;
    scopes?: boolean;
    createdAt?: boolean;
};
export type ServiceIdentityOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"serviceId" | "name" | "secretRef" | "scopes" | "createdAt", ExtArgs["result"]["serviceIdentity"]>;
export type $ServiceIdentityPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ServiceIdentity";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        serviceId: string;
        name: string;
        secretRef: string;
        scopes: runtime.JsonValue;
        createdAt: Date;
    }, ExtArgs["result"]["serviceIdentity"]>;
    composites: {};
};
export type ServiceIdentityGetPayload<S extends boolean | null | undefined | ServiceIdentityDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload, S>;
export type ServiceIdentityCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ServiceIdentityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ServiceIdentityCountAggregateInputType | true;
};
export interface ServiceIdentityDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ServiceIdentity'];
        meta: {
            name: 'ServiceIdentity';
        };
    };
    /**
     * Find zero or one ServiceIdentity that matches the filter.
     * @param {ServiceIdentityFindUniqueArgs} args - Arguments to find a ServiceIdentity
     * @example
     * // Get one ServiceIdentity
     * const serviceIdentity = await prisma.serviceIdentity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ServiceIdentityFindUniqueArgs>(args: Prisma.SelectSubset<T, ServiceIdentityFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ServiceIdentity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ServiceIdentityFindUniqueOrThrowArgs} args - Arguments to find a ServiceIdentity
     * @example
     * // Get one ServiceIdentity
     * const serviceIdentity = await prisma.serviceIdentity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ServiceIdentityFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ServiceIdentityFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ServiceIdentity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceIdentityFindFirstArgs} args - Arguments to find a ServiceIdentity
     * @example
     * // Get one ServiceIdentity
     * const serviceIdentity = await prisma.serviceIdentity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ServiceIdentityFindFirstArgs>(args?: Prisma.SelectSubset<T, ServiceIdentityFindFirstArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ServiceIdentity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceIdentityFindFirstOrThrowArgs} args - Arguments to find a ServiceIdentity
     * @example
     * // Get one ServiceIdentity
     * const serviceIdentity = await prisma.serviceIdentity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ServiceIdentityFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ServiceIdentityFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ServiceIdentities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceIdentityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ServiceIdentities
     * const serviceIdentities = await prisma.serviceIdentity.findMany()
     *
     * // Get first 10 ServiceIdentities
     * const serviceIdentities = await prisma.serviceIdentity.findMany({ take: 10 })
     *
     * // Only select the `serviceId`
     * const serviceIdentityWithServiceIdOnly = await prisma.serviceIdentity.findMany({ select: { serviceId: true } })
     *
     */
    findMany<T extends ServiceIdentityFindManyArgs>(args?: Prisma.SelectSubset<T, ServiceIdentityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ServiceIdentity.
     * @param {ServiceIdentityCreateArgs} args - Arguments to create a ServiceIdentity.
     * @example
     * // Create one ServiceIdentity
     * const ServiceIdentity = await prisma.serviceIdentity.create({
     *   data: {
     *     // ... data to create a ServiceIdentity
     *   }
     * })
     *
     */
    create<T extends ServiceIdentityCreateArgs>(args: Prisma.SelectSubset<T, ServiceIdentityCreateArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ServiceIdentities.
     * @param {ServiceIdentityCreateManyArgs} args - Arguments to create many ServiceIdentities.
     * @example
     * // Create many ServiceIdentities
     * const serviceIdentity = await prisma.serviceIdentity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ServiceIdentityCreateManyArgs>(args?: Prisma.SelectSubset<T, ServiceIdentityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ServiceIdentities and returns the data saved in the database.
     * @param {ServiceIdentityCreateManyAndReturnArgs} args - Arguments to create many ServiceIdentities.
     * @example
     * // Create many ServiceIdentities
     * const serviceIdentity = await prisma.serviceIdentity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ServiceIdentities and only return the `serviceId`
     * const serviceIdentityWithServiceIdOnly = await prisma.serviceIdentity.createManyAndReturn({
     *   select: { serviceId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ServiceIdentityCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ServiceIdentityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ServiceIdentity.
     * @param {ServiceIdentityDeleteArgs} args - Arguments to delete one ServiceIdentity.
     * @example
     * // Delete one ServiceIdentity
     * const ServiceIdentity = await prisma.serviceIdentity.delete({
     *   where: {
     *     // ... filter to delete one ServiceIdentity
     *   }
     * })
     *
     */
    delete<T extends ServiceIdentityDeleteArgs>(args: Prisma.SelectSubset<T, ServiceIdentityDeleteArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ServiceIdentity.
     * @param {ServiceIdentityUpdateArgs} args - Arguments to update one ServiceIdentity.
     * @example
     * // Update one ServiceIdentity
     * const serviceIdentity = await prisma.serviceIdentity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ServiceIdentityUpdateArgs>(args: Prisma.SelectSubset<T, ServiceIdentityUpdateArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ServiceIdentities.
     * @param {ServiceIdentityDeleteManyArgs} args - Arguments to filter ServiceIdentities to delete.
     * @example
     * // Delete a few ServiceIdentities
     * const { count } = await prisma.serviceIdentity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ServiceIdentityDeleteManyArgs>(args?: Prisma.SelectSubset<T, ServiceIdentityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ServiceIdentities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceIdentityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ServiceIdentities
     * const serviceIdentity = await prisma.serviceIdentity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ServiceIdentityUpdateManyArgs>(args: Prisma.SelectSubset<T, ServiceIdentityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ServiceIdentities and returns the data updated in the database.
     * @param {ServiceIdentityUpdateManyAndReturnArgs} args - Arguments to update many ServiceIdentities.
     * @example
     * // Update many ServiceIdentities
     * const serviceIdentity = await prisma.serviceIdentity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ServiceIdentities and only return the `serviceId`
     * const serviceIdentityWithServiceIdOnly = await prisma.serviceIdentity.updateManyAndReturn({
     *   select: { serviceId: true },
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
    updateManyAndReturn<T extends ServiceIdentityUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ServiceIdentityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ServiceIdentity.
     * @param {ServiceIdentityUpsertArgs} args - Arguments to update or create a ServiceIdentity.
     * @example
     * // Update or create a ServiceIdentity
     * const serviceIdentity = await prisma.serviceIdentity.upsert({
     *   create: {
     *     // ... data to create a ServiceIdentity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ServiceIdentity we want to update
     *   }
     * })
     */
    upsert<T extends ServiceIdentityUpsertArgs>(args: Prisma.SelectSubset<T, ServiceIdentityUpsertArgs<ExtArgs>>): Prisma.Prisma__ServiceIdentityClient<runtime.Types.Result.GetResult<Prisma.$ServiceIdentityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ServiceIdentities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceIdentityCountArgs} args - Arguments to filter ServiceIdentities to count.
     * @example
     * // Count the number of ServiceIdentities
     * const count = await prisma.serviceIdentity.count({
     *   where: {
     *     // ... the filter for the ServiceIdentities we want to count
     *   }
     * })
    **/
    count<T extends ServiceIdentityCountArgs>(args?: Prisma.Subset<T, ServiceIdentityCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ServiceIdentityCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ServiceIdentity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceIdentityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ServiceIdentityAggregateArgs>(args: Prisma.Subset<T, ServiceIdentityAggregateArgs>): Prisma.PrismaPromise<GetServiceIdentityAggregateType<T>>;
    /**
     * Group by ServiceIdentity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceIdentityGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ServiceIdentityGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ServiceIdentityGroupByArgs['orderBy'];
    } : {
        orderBy?: ServiceIdentityGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ServiceIdentityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetServiceIdentityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ServiceIdentity model
     */
    readonly fields: ServiceIdentityFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ServiceIdentity.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ServiceIdentityClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the ServiceIdentity model
 */
export interface ServiceIdentityFieldRefs {
    readonly serviceId: Prisma.FieldRef<"ServiceIdentity", 'String'>;
    readonly name: Prisma.FieldRef<"ServiceIdentity", 'String'>;
    readonly secretRef: Prisma.FieldRef<"ServiceIdentity", 'String'>;
    readonly scopes: Prisma.FieldRef<"ServiceIdentity", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"ServiceIdentity", 'DateTime'>;
}
/**
 * ServiceIdentity findUnique
 */
export type ServiceIdentityFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * Filter, which ServiceIdentity to fetch.
     */
    where: Prisma.ServiceIdentityWhereUniqueInput;
};
/**
 * ServiceIdentity findUniqueOrThrow
 */
export type ServiceIdentityFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * Filter, which ServiceIdentity to fetch.
     */
    where: Prisma.ServiceIdentityWhereUniqueInput;
};
/**
 * ServiceIdentity findFirst
 */
export type ServiceIdentityFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * Filter, which ServiceIdentity to fetch.
     */
    where?: Prisma.ServiceIdentityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ServiceIdentities to fetch.
     */
    orderBy?: Prisma.ServiceIdentityOrderByWithRelationInput | Prisma.ServiceIdentityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ServiceIdentities.
     */
    cursor?: Prisma.ServiceIdentityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ServiceIdentities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ServiceIdentities.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ServiceIdentities.
     */
    distinct?: Prisma.ServiceIdentityScalarFieldEnum | Prisma.ServiceIdentityScalarFieldEnum[];
};
/**
 * ServiceIdentity findFirstOrThrow
 */
export type ServiceIdentityFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * Filter, which ServiceIdentity to fetch.
     */
    where?: Prisma.ServiceIdentityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ServiceIdentities to fetch.
     */
    orderBy?: Prisma.ServiceIdentityOrderByWithRelationInput | Prisma.ServiceIdentityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ServiceIdentities.
     */
    cursor?: Prisma.ServiceIdentityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ServiceIdentities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ServiceIdentities.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ServiceIdentities.
     */
    distinct?: Prisma.ServiceIdentityScalarFieldEnum | Prisma.ServiceIdentityScalarFieldEnum[];
};
/**
 * ServiceIdentity findMany
 */
export type ServiceIdentityFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * Filter, which ServiceIdentities to fetch.
     */
    where?: Prisma.ServiceIdentityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ServiceIdentities to fetch.
     */
    orderBy?: Prisma.ServiceIdentityOrderByWithRelationInput | Prisma.ServiceIdentityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ServiceIdentities.
     */
    cursor?: Prisma.ServiceIdentityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ServiceIdentities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ServiceIdentities.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ServiceIdentities.
     */
    distinct?: Prisma.ServiceIdentityScalarFieldEnum | Prisma.ServiceIdentityScalarFieldEnum[];
};
/**
 * ServiceIdentity create
 */
export type ServiceIdentityCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * The data needed to create a ServiceIdentity.
     */
    data: Prisma.XOR<Prisma.ServiceIdentityCreateInput, Prisma.ServiceIdentityUncheckedCreateInput>;
};
/**
 * ServiceIdentity createMany
 */
export type ServiceIdentityCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ServiceIdentities.
     */
    data: Prisma.ServiceIdentityCreateManyInput | Prisma.ServiceIdentityCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ServiceIdentity createManyAndReturn
 */
export type ServiceIdentityCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * The data used to create many ServiceIdentities.
     */
    data: Prisma.ServiceIdentityCreateManyInput | Prisma.ServiceIdentityCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ServiceIdentity update
 */
export type ServiceIdentityUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * The data needed to update a ServiceIdentity.
     */
    data: Prisma.XOR<Prisma.ServiceIdentityUpdateInput, Prisma.ServiceIdentityUncheckedUpdateInput>;
    /**
     * Choose, which ServiceIdentity to update.
     */
    where: Prisma.ServiceIdentityWhereUniqueInput;
};
/**
 * ServiceIdentity updateMany
 */
export type ServiceIdentityUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ServiceIdentities.
     */
    data: Prisma.XOR<Prisma.ServiceIdentityUpdateManyMutationInput, Prisma.ServiceIdentityUncheckedUpdateManyInput>;
    /**
     * Filter which ServiceIdentities to update
     */
    where?: Prisma.ServiceIdentityWhereInput;
    /**
     * Limit how many ServiceIdentities to update.
     */
    limit?: number;
};
/**
 * ServiceIdentity updateManyAndReturn
 */
export type ServiceIdentityUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * The data used to update ServiceIdentities.
     */
    data: Prisma.XOR<Prisma.ServiceIdentityUpdateManyMutationInput, Prisma.ServiceIdentityUncheckedUpdateManyInput>;
    /**
     * Filter which ServiceIdentities to update
     */
    where?: Prisma.ServiceIdentityWhereInput;
    /**
     * Limit how many ServiceIdentities to update.
     */
    limit?: number;
};
/**
 * ServiceIdentity upsert
 */
export type ServiceIdentityUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * The filter to search for the ServiceIdentity to update in case it exists.
     */
    where: Prisma.ServiceIdentityWhereUniqueInput;
    /**
     * In case the ServiceIdentity found by the `where` argument doesn't exist, create a new ServiceIdentity with this data.
     */
    create: Prisma.XOR<Prisma.ServiceIdentityCreateInput, Prisma.ServiceIdentityUncheckedCreateInput>;
    /**
     * In case the ServiceIdentity was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ServiceIdentityUpdateInput, Prisma.ServiceIdentityUncheckedUpdateInput>;
};
/**
 * ServiceIdentity delete
 */
export type ServiceIdentityDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
    /**
     * Filter which ServiceIdentity to delete.
     */
    where: Prisma.ServiceIdentityWhereUniqueInput;
};
/**
 * ServiceIdentity deleteMany
 */
export type ServiceIdentityDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceIdentities to delete
     */
    where?: Prisma.ServiceIdentityWhereInput;
    /**
     * Limit how many ServiceIdentities to delete.
     */
    limit?: number;
};
/**
 * ServiceIdentity without action
 */
export type ServiceIdentityDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceIdentity
     */
    select?: Prisma.ServiceIdentitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ServiceIdentity
     */
    omit?: Prisma.ServiceIdentityOmit<ExtArgs> | null;
};
