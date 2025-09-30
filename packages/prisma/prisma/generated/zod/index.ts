import { z } from 'zod';
import { Prisma } from '../../../generated/prisma';

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////

// JSON
//------------------------------------------------------

export type NullableJsonInput = Prisma.JsonValue | null | 'JsonNull' | 'DbNull' | Prisma.NullTypes.DbNull | Prisma.NullTypes.JsonNull;

export const transformJsonNull = (v?: NullableJsonInput) => {
  if (!v || v === 'DbNull') return Prisma.DbNull;
  if (v === 'JsonNull') return Prisma.JsonNull;
  return v;
};

export const JsonValueSchema: z.ZodType<Prisma.JsonValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.literal(null),
    z.record(z.lazy(() => JsonValueSchema.optional())),
    z.array(z.lazy(() => JsonValueSchema)),
  ])
);

export type JsonValueType = z.infer<typeof JsonValueSchema>;

export const NullableJsonValue = z
  .union([JsonValueSchema, z.literal('DbNull'), z.literal('JsonNull')])
  .nullable()
  .transform((v) => transformJsonNull(v));

export type NullableJsonValueType = z.infer<typeof NullableJsonValue>;

export const InputJsonValueSchema: z.ZodType<Prisma.InputJsonValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.object({ toJSON: z.function(z.tuple([]), z.any()) }),
    z.record(z.lazy(() => z.union([InputJsonValueSchema, z.literal(null)]))),
    z.array(z.lazy(() => z.union([InputJsonValueSchema, z.literal(null)]))),
  ])
);

export type InputJsonValueType = z.infer<typeof InputJsonValueSchema>;


/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum(['ReadUncommitted','ReadCommitted','RepeatableRead','Serializable']);

export const UserScalarFieldEnumSchema = z.enum(['id','clerkId','email','createdAt','updatedAt']);

export const SiteScalarFieldEnumSchema = z.enum(['id','userId','name','subdomain','customDomain','templateId','published','createdAt','updatedAt']);

export const SiteContentScalarFieldEnumSchema = z.enum(['id','siteId','pageSlug','content','updatedAt']);

export const GlobalSettingScalarFieldEnumSchema = z.enum(['siteId','headerConfig','footerConfig','popupConfig','scripts','updatedAt']);

export const SortOrderSchema = z.enum(['asc','desc']);

export const JsonNullValueInputSchema = z.enum(['JsonNull',]).transform((value) => (value === 'JsonNull' ? Prisma.JsonNull : value));

export const NullableJsonNullValueInputSchema = z.enum(['DbNull','JsonNull',]).transform((value) => value === 'JsonNull' ? Prisma.JsonNull : value === 'DbNull' ? Prisma.DbNull : value);

export const QueryModeSchema = z.enum(['default','insensitive']);

export const NullsOrderSchema = z.enum(['first','last']);

export const JsonNullValueFilterSchema = z.enum(['DbNull','JsonNull','AnyNull',]).transform((value) => value === 'JsonNull' ? Prisma.JsonNull : value === 'DbNull' ? Prisma.JsonNull : value === 'AnyNull' ? Prisma.AnyNull : value);
/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// USER SCHEMA
/////////////////////////////////////////

export const UserSchema = z.object({
  id: z.string().cuid(),
  clerkId: z.string(),
  email: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type User = z.infer<typeof UserSchema>

/////////////////////////////////////////
// SITE SCHEMA
/////////////////////////////////////////

export const SiteSchema = z.object({
  id: z.string().cuid(),
  userId: z.string(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().nullable(),
  templateId: z.string(),
  published: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type Site = z.infer<typeof SiteSchema>

/////////////////////////////////////////
// SITE CONTENT SCHEMA
/////////////////////////////////////////

export const SiteContentSchema = z.object({
  id: z.string().cuid(),
  siteId: z.string(),
  pageSlug: z.string(),
  content: JsonValueSchema,
  updatedAt: z.coerce.date(),
})

export type SiteContent = z.infer<typeof SiteContentSchema>

/////////////////////////////////////////
// GLOBAL SETTING SCHEMA
/////////////////////////////////////////

export const GlobalSettingSchema = z.object({
  siteId: z.string(),
  headerConfig: JsonValueSchema.nullable(),
  footerConfig: JsonValueSchema.nullable(),
  popupConfig: JsonValueSchema.nullable(),
  scripts: z.string().nullable(),
  updatedAt: z.coerce.date(),
})

export type GlobalSetting = z.infer<typeof GlobalSettingSchema>

/////////////////////////////////////////
// SELECT & INCLUDE
/////////////////////////////////////////

// USER
//------------------------------------------------------

export const UserIncludeSchema: z.ZodType<Prisma.UserInclude> = z.object({
  sites: z.union([z.boolean(),z.lazy(() => SiteFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => UserCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const UserArgsSchema: z.ZodType<Prisma.UserDefaultArgs> = z.object({
  select: z.lazy(() => UserSelectSchema).optional(),
  include: z.lazy(() => UserIncludeSchema).optional(),
}).strict();

export const UserCountOutputTypeArgsSchema: z.ZodType<Prisma.UserCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => UserCountOutputTypeSelectSchema).nullish(),
}).strict();

export const UserCountOutputTypeSelectSchema: z.ZodType<Prisma.UserCountOutputTypeSelect> = z.object({
  sites: z.boolean().optional(),
}).strict();

export const UserSelectSchema: z.ZodType<Prisma.UserSelect> = z.object({
  id: z.boolean().optional(),
  clerkId: z.boolean().optional(),
  email: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  sites: z.union([z.boolean(),z.lazy(() => SiteFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => UserCountOutputTypeArgsSchema)]).optional(),
}).strict()

// SITE
//------------------------------------------------------

export const SiteIncludeSchema: z.ZodType<Prisma.SiteInclude> = z.object({
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  content: z.union([z.boolean(),z.lazy(() => SiteContentFindManyArgsSchema)]).optional(),
  globalSetting: z.union([z.boolean(),z.lazy(() => GlobalSettingArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => SiteCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const SiteArgsSchema: z.ZodType<Prisma.SiteDefaultArgs> = z.object({
  select: z.lazy(() => SiteSelectSchema).optional(),
  include: z.lazy(() => SiteIncludeSchema).optional(),
}).strict();

export const SiteCountOutputTypeArgsSchema: z.ZodType<Prisma.SiteCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => SiteCountOutputTypeSelectSchema).nullish(),
}).strict();

export const SiteCountOutputTypeSelectSchema: z.ZodType<Prisma.SiteCountOutputTypeSelect> = z.object({
  content: z.boolean().optional(),
}).strict();

export const SiteSelectSchema: z.ZodType<Prisma.SiteSelect> = z.object({
  id: z.boolean().optional(),
  userId: z.boolean().optional(),
  name: z.boolean().optional(),
  subdomain: z.boolean().optional(),
  customDomain: z.boolean().optional(),
  templateId: z.boolean().optional(),
  published: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  content: z.union([z.boolean(),z.lazy(() => SiteContentFindManyArgsSchema)]).optional(),
  globalSetting: z.union([z.boolean(),z.lazy(() => GlobalSettingArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => SiteCountOutputTypeArgsSchema)]).optional(),
}).strict()

// SITE CONTENT
//------------------------------------------------------

export const SiteContentIncludeSchema: z.ZodType<Prisma.SiteContentInclude> = z.object({
  site: z.union([z.boolean(),z.lazy(() => SiteArgsSchema)]).optional(),
}).strict()

export const SiteContentArgsSchema: z.ZodType<Prisma.SiteContentDefaultArgs> = z.object({
  select: z.lazy(() => SiteContentSelectSchema).optional(),
  include: z.lazy(() => SiteContentIncludeSchema).optional(),
}).strict();

export const SiteContentSelectSchema: z.ZodType<Prisma.SiteContentSelect> = z.object({
  id: z.boolean().optional(),
  siteId: z.boolean().optional(),
  pageSlug: z.boolean().optional(),
  content: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  site: z.union([z.boolean(),z.lazy(() => SiteArgsSchema)]).optional(),
}).strict()

// GLOBAL SETTING
//------------------------------------------------------

export const GlobalSettingIncludeSchema: z.ZodType<Prisma.GlobalSettingInclude> = z.object({
  site: z.union([z.boolean(),z.lazy(() => SiteArgsSchema)]).optional(),
}).strict()

export const GlobalSettingArgsSchema: z.ZodType<Prisma.GlobalSettingDefaultArgs> = z.object({
  select: z.lazy(() => GlobalSettingSelectSchema).optional(),
  include: z.lazy(() => GlobalSettingIncludeSchema).optional(),
}).strict();

export const GlobalSettingSelectSchema: z.ZodType<Prisma.GlobalSettingSelect> = z.object({
  siteId: z.boolean().optional(),
  headerConfig: z.boolean().optional(),
  footerConfig: z.boolean().optional(),
  popupConfig: z.boolean().optional(),
  scripts: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  site: z.union([z.boolean(),z.lazy(() => SiteArgsSchema)]).optional(),
}).strict()


/////////////////////////////////////////
// INPUT TYPES
/////////////////////////////////////////

export const UserWhereInputSchema: z.ZodType<Prisma.UserWhereInput> = z.object({
  AND: z.union([ z.lazy(() => UserWhereInputSchema),z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema),z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  clerkId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  sites: z.lazy(() => SiteListRelationFilterSchema).optional()
}).strict();

export const UserOrderByWithRelationInputSchema: z.ZodType<Prisma.UserOrderByWithRelationInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  clerkId: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  sites: z.lazy(() => SiteOrderByRelationAggregateInputSchema).optional()
}).strict();

export const UserWhereUniqueInputSchema: z.ZodType<Prisma.UserWhereUniqueInput> = z.union([
  z.object({
    id: z.string().cuid(),
    clerkId: z.string(),
    email: z.string()
  }),
  z.object({
    id: z.string().cuid(),
    clerkId: z.string(),
  }),
  z.object({
    id: z.string().cuid(),
    email: z.string(),
  }),
  z.object({
    id: z.string().cuid(),
  }),
  z.object({
    clerkId: z.string(),
    email: z.string(),
  }),
  z.object({
    clerkId: z.string(),
  }),
  z.object({
    email: z.string(),
  }),
])
.and(z.object({
  id: z.string().cuid().optional(),
  clerkId: z.string().optional(),
  email: z.string().optional(),
  AND: z.union([ z.lazy(() => UserWhereInputSchema),z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema),z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  sites: z.lazy(() => SiteListRelationFilterSchema).optional()
}).strict());

export const UserOrderByWithAggregationInputSchema: z.ZodType<Prisma.UserOrderByWithAggregationInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  clerkId: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => UserCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => UserMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => UserMinOrderByAggregateInputSchema).optional()
}).strict();

export const UserScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.UserScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema),z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema),z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  clerkId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema),z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema),z.coerce.date() ]).optional(),
}).strict();

export const SiteWhereInputSchema: z.ZodType<Prisma.SiteWhereInput> = z.object({
  AND: z.union([ z.lazy(() => SiteWhereInputSchema),z.lazy(() => SiteWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteWhereInputSchema),z.lazy(() => SiteWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  subdomain: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  customDomain: z.union([ z.lazy(() => StringNullableFilterSchema),z.string() ]).optional().nullable(),
  templateId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  published: z.union([ z.lazy(() => BoolFilterSchema),z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  user: z.union([ z.lazy(() => UserScalarRelationFilterSchema),z.lazy(() => UserWhereInputSchema) ]).optional(),
  content: z.lazy(() => SiteContentListRelationFilterSchema).optional(),
  globalSetting: z.union([ z.lazy(() => GlobalSettingNullableScalarRelationFilterSchema),z.lazy(() => GlobalSettingWhereInputSchema) ]).optional().nullable(),
}).strict();

export const SiteOrderByWithRelationInputSchema: z.ZodType<Prisma.SiteOrderByWithRelationInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  subdomain: z.lazy(() => SortOrderSchema).optional(),
  customDomain: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  templateId: z.lazy(() => SortOrderSchema).optional(),
  published: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
  content: z.lazy(() => SiteContentOrderByRelationAggregateInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingOrderByWithRelationInputSchema).optional()
}).strict();

export const SiteWhereUniqueInputSchema: z.ZodType<Prisma.SiteWhereUniqueInput> = z.union([
  z.object({
    id: z.string().cuid(),
    subdomain: z.string()
  }),
  z.object({
    id: z.string().cuid(),
  }),
  z.object({
    subdomain: z.string(),
  }),
])
.and(z.object({
  id: z.string().cuid().optional(),
  subdomain: z.string().optional(),
  AND: z.union([ z.lazy(() => SiteWhereInputSchema),z.lazy(() => SiteWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteWhereInputSchema),z.lazy(() => SiteWhereInputSchema).array() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  customDomain: z.union([ z.lazy(() => StringNullableFilterSchema),z.string() ]).optional().nullable(),
  templateId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  published: z.union([ z.lazy(() => BoolFilterSchema),z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  user: z.union([ z.lazy(() => UserScalarRelationFilterSchema),z.lazy(() => UserWhereInputSchema) ]).optional(),
  content: z.lazy(() => SiteContentListRelationFilterSchema).optional(),
  globalSetting: z.union([ z.lazy(() => GlobalSettingNullableScalarRelationFilterSchema),z.lazy(() => GlobalSettingWhereInputSchema) ]).optional().nullable(),
}).strict());

export const SiteOrderByWithAggregationInputSchema: z.ZodType<Prisma.SiteOrderByWithAggregationInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  subdomain: z.lazy(() => SortOrderSchema).optional(),
  customDomain: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  templateId: z.lazy(() => SortOrderSchema).optional(),
  published: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => SiteCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => SiteMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => SiteMinOrderByAggregateInputSchema).optional()
}).strict();

export const SiteScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.SiteScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([ z.lazy(() => SiteScalarWhereWithAggregatesInputSchema),z.lazy(() => SiteScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteScalarWhereWithAggregatesInputSchema),z.lazy(() => SiteScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  userId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  subdomain: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  customDomain: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema),z.string() ]).optional().nullable(),
  templateId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  published: z.union([ z.lazy(() => BoolWithAggregatesFilterSchema),z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema),z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema),z.coerce.date() ]).optional(),
}).strict();

export const SiteContentWhereInputSchema: z.ZodType<Prisma.SiteContentWhereInput> = z.object({
  AND: z.union([ z.lazy(() => SiteContentWhereInputSchema),z.lazy(() => SiteContentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteContentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteContentWhereInputSchema),z.lazy(() => SiteContentWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  siteId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  pageSlug: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  content: z.lazy(() => JsonFilterSchema).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  site: z.union([ z.lazy(() => SiteScalarRelationFilterSchema),z.lazy(() => SiteWhereInputSchema) ]).optional(),
}).strict();

export const SiteContentOrderByWithRelationInputSchema: z.ZodType<Prisma.SiteContentOrderByWithRelationInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  siteId: z.lazy(() => SortOrderSchema).optional(),
  pageSlug: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  site: z.lazy(() => SiteOrderByWithRelationInputSchema).optional()
}).strict();

export const SiteContentWhereUniqueInputSchema: z.ZodType<Prisma.SiteContentWhereUniqueInput> = z.union([
  z.object({
    id: z.string().cuid(),
    siteId_pageSlug: z.lazy(() => SiteContentSiteIdPageSlugCompoundUniqueInputSchema)
  }),
  z.object({
    id: z.string().cuid(),
  }),
  z.object({
    siteId_pageSlug: z.lazy(() => SiteContentSiteIdPageSlugCompoundUniqueInputSchema),
  }),
])
.and(z.object({
  id: z.string().cuid().optional(),
  siteId_pageSlug: z.lazy(() => SiteContentSiteIdPageSlugCompoundUniqueInputSchema).optional(),
  AND: z.union([ z.lazy(() => SiteContentWhereInputSchema),z.lazy(() => SiteContentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteContentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteContentWhereInputSchema),z.lazy(() => SiteContentWhereInputSchema).array() ]).optional(),
  siteId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  pageSlug: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  content: z.lazy(() => JsonFilterSchema).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  site: z.union([ z.lazy(() => SiteScalarRelationFilterSchema),z.lazy(() => SiteWhereInputSchema) ]).optional(),
}).strict());

export const SiteContentOrderByWithAggregationInputSchema: z.ZodType<Prisma.SiteContentOrderByWithAggregationInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  siteId: z.lazy(() => SortOrderSchema).optional(),
  pageSlug: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => SiteContentCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => SiteContentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => SiteContentMinOrderByAggregateInputSchema).optional()
}).strict();

export const SiteContentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.SiteContentScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([ z.lazy(() => SiteContentScalarWhereWithAggregatesInputSchema),z.lazy(() => SiteContentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteContentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteContentScalarWhereWithAggregatesInputSchema),z.lazy(() => SiteContentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  siteId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  pageSlug: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  content: z.lazy(() => JsonWithAggregatesFilterSchema).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema),z.coerce.date() ]).optional(),
}).strict();

export const GlobalSettingWhereInputSchema: z.ZodType<Prisma.GlobalSettingWhereInput> = z.object({
  AND: z.union([ z.lazy(() => GlobalSettingWhereInputSchema),z.lazy(() => GlobalSettingWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => GlobalSettingWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => GlobalSettingWhereInputSchema),z.lazy(() => GlobalSettingWhereInputSchema).array() ]).optional(),
  siteId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  headerConfig: z.lazy(() => JsonNullableFilterSchema).optional(),
  footerConfig: z.lazy(() => JsonNullableFilterSchema).optional(),
  popupConfig: z.lazy(() => JsonNullableFilterSchema).optional(),
  scripts: z.union([ z.lazy(() => StringNullableFilterSchema),z.string() ]).optional().nullable(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  site: z.union([ z.lazy(() => SiteScalarRelationFilterSchema),z.lazy(() => SiteWhereInputSchema) ]).optional(),
}).strict();

export const GlobalSettingOrderByWithRelationInputSchema: z.ZodType<Prisma.GlobalSettingOrderByWithRelationInput> = z.object({
  siteId: z.lazy(() => SortOrderSchema).optional(),
  headerConfig: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  footerConfig: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  popupConfig: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  scripts: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  site: z.lazy(() => SiteOrderByWithRelationInputSchema).optional()
}).strict();

export const GlobalSettingWhereUniqueInputSchema: z.ZodType<Prisma.GlobalSettingWhereUniqueInput> = z.object({
  siteId: z.string()
})
.and(z.object({
  siteId: z.string().optional(),
  AND: z.union([ z.lazy(() => GlobalSettingWhereInputSchema),z.lazy(() => GlobalSettingWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => GlobalSettingWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => GlobalSettingWhereInputSchema),z.lazy(() => GlobalSettingWhereInputSchema).array() ]).optional(),
  headerConfig: z.lazy(() => JsonNullableFilterSchema).optional(),
  footerConfig: z.lazy(() => JsonNullableFilterSchema).optional(),
  popupConfig: z.lazy(() => JsonNullableFilterSchema).optional(),
  scripts: z.union([ z.lazy(() => StringNullableFilterSchema),z.string() ]).optional().nullable(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  site: z.union([ z.lazy(() => SiteScalarRelationFilterSchema),z.lazy(() => SiteWhereInputSchema) ]).optional(),
}).strict());

export const GlobalSettingOrderByWithAggregationInputSchema: z.ZodType<Prisma.GlobalSettingOrderByWithAggregationInput> = z.object({
  siteId: z.lazy(() => SortOrderSchema).optional(),
  headerConfig: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  footerConfig: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  popupConfig: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  scripts: z.union([ z.lazy(() => SortOrderSchema),z.lazy(() => SortOrderInputSchema) ]).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => GlobalSettingCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => GlobalSettingMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => GlobalSettingMinOrderByAggregateInputSchema).optional()
}).strict();

export const GlobalSettingScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.GlobalSettingScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([ z.lazy(() => GlobalSettingScalarWhereWithAggregatesInputSchema),z.lazy(() => GlobalSettingScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => GlobalSettingScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => GlobalSettingScalarWhereWithAggregatesInputSchema),z.lazy(() => GlobalSettingScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  siteId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema),z.string() ]).optional(),
  headerConfig: z.lazy(() => JsonNullableWithAggregatesFilterSchema).optional(),
  footerConfig: z.lazy(() => JsonNullableWithAggregatesFilterSchema).optional(),
  popupConfig: z.lazy(() => JsonNullableWithAggregatesFilterSchema).optional(),
  scripts: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema),z.string() ]).optional().nullable(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema),z.coerce.date() ]).optional(),
}).strict();

export const UserCreateInputSchema: z.ZodType<Prisma.UserCreateInput> = z.object({
  id: z.string().cuid().optional(),
  clerkId: z.string(),
  email: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  sites: z.lazy(() => SiteCreateNestedManyWithoutUserInputSchema).optional()
}).strict();

export const UserUncheckedCreateInputSchema: z.ZodType<Prisma.UserUncheckedCreateInput> = z.object({
  id: z.string().cuid().optional(),
  clerkId: z.string(),
  email: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  sites: z.lazy(() => SiteUncheckedCreateNestedManyWithoutUserInputSchema).optional()
}).strict();

export const UserUpdateInputSchema: z.ZodType<Prisma.UserUpdateInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  clerkId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  sites: z.lazy(() => SiteUpdateManyWithoutUserNestedInputSchema).optional()
}).strict();

export const UserUncheckedUpdateInputSchema: z.ZodType<Prisma.UserUncheckedUpdateInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  clerkId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  sites: z.lazy(() => SiteUncheckedUpdateManyWithoutUserNestedInputSchema).optional()
}).strict();

export const UserCreateManyInputSchema: z.ZodType<Prisma.UserCreateManyInput> = z.object({
  id: z.string().cuid().optional(),
  clerkId: z.string(),
  email: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const UserUpdateManyMutationInputSchema: z.ZodType<Prisma.UserUpdateManyMutationInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  clerkId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const UserUncheckedUpdateManyInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  clerkId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteCreateInputSchema: z.ZodType<Prisma.SiteCreateInput> = z.object({
  id: z.string().cuid().optional(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutSitesInputSchema),
  content: z.lazy(() => SiteContentCreateNestedManyWithoutSiteInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingCreateNestedOneWithoutSiteInputSchema).optional()
}).strict();

export const SiteUncheckedCreateInputSchema: z.ZodType<Prisma.SiteUncheckedCreateInput> = z.object({
  id: z.string().cuid().optional(),
  userId: z.string(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  content: z.lazy(() => SiteContentUncheckedCreateNestedManyWithoutSiteInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingUncheckedCreateNestedOneWithoutSiteInputSchema).optional()
}).strict();

export const SiteUpdateInputSchema: z.ZodType<Prisma.SiteUpdateInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutSitesNestedInputSchema).optional(),
  content: z.lazy(() => SiteContentUpdateManyWithoutSiteNestedInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingUpdateOneWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteUncheckedUpdateInputSchema: z.ZodType<Prisma.SiteUncheckedUpdateInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.lazy(() => SiteContentUncheckedUpdateManyWithoutSiteNestedInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingUncheckedUpdateOneWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteCreateManyInputSchema: z.ZodType<Prisma.SiteCreateManyInput> = z.object({
  id: z.string().cuid().optional(),
  userId: z.string(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const SiteUpdateManyMutationInputSchema: z.ZodType<Prisma.SiteUpdateManyMutationInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteUncheckedUpdateManyInputSchema: z.ZodType<Prisma.SiteUncheckedUpdateManyInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteContentCreateInputSchema: z.ZodType<Prisma.SiteContentCreateInput> = z.object({
  id: z.string().cuid().optional(),
  pageSlug: z.string(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]),
  updatedAt: z.coerce.date().optional(),
  site: z.lazy(() => SiteCreateNestedOneWithoutContentInputSchema)
}).strict();

export const SiteContentUncheckedCreateInputSchema: z.ZodType<Prisma.SiteContentUncheckedCreateInput> = z.object({
  id: z.string().cuid().optional(),
  siteId: z.string(),
  pageSlug: z.string(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]),
  updatedAt: z.coerce.date().optional()
}).strict();

export const SiteContentUpdateInputSchema: z.ZodType<Prisma.SiteContentUpdateInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  pageSlug: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  site: z.lazy(() => SiteUpdateOneRequiredWithoutContentNestedInputSchema).optional()
}).strict();

export const SiteContentUncheckedUpdateInputSchema: z.ZodType<Prisma.SiteContentUncheckedUpdateInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  siteId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  pageSlug: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteContentCreateManyInputSchema: z.ZodType<Prisma.SiteContentCreateManyInput> = z.object({
  id: z.string().cuid().optional(),
  siteId: z.string(),
  pageSlug: z.string(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]),
  updatedAt: z.coerce.date().optional()
}).strict();

export const SiteContentUpdateManyMutationInputSchema: z.ZodType<Prisma.SiteContentUpdateManyMutationInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  pageSlug: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteContentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.SiteContentUncheckedUpdateManyInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  siteId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  pageSlug: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const GlobalSettingCreateInputSchema: z.ZodType<Prisma.GlobalSettingCreateInput> = z.object({
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.string().optional().nullable(),
  updatedAt: z.coerce.date().optional(),
  site: z.lazy(() => SiteCreateNestedOneWithoutGlobalSettingInputSchema)
}).strict();

export const GlobalSettingUncheckedCreateInputSchema: z.ZodType<Prisma.GlobalSettingUncheckedCreateInput> = z.object({
  siteId: z.string(),
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.string().optional().nullable(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const GlobalSettingUpdateInputSchema: z.ZodType<Prisma.GlobalSettingUpdateInput> = z.object({
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  site: z.lazy(() => SiteUpdateOneRequiredWithoutGlobalSettingNestedInputSchema).optional()
}).strict();

export const GlobalSettingUncheckedUpdateInputSchema: z.ZodType<Prisma.GlobalSettingUncheckedUpdateInput> = z.object({
  siteId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const GlobalSettingCreateManyInputSchema: z.ZodType<Prisma.GlobalSettingCreateManyInput> = z.object({
  siteId: z.string(),
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.string().optional().nullable(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const GlobalSettingUpdateManyMutationInputSchema: z.ZodType<Prisma.GlobalSettingUpdateManyMutationInput> = z.object({
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const GlobalSettingUncheckedUpdateManyInputSchema: z.ZodType<Prisma.GlobalSettingUncheckedUpdateManyInput> = z.object({
  siteId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const StringFilterSchema: z.ZodType<Prisma.StringFilter> = z.object({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
}).strict();

export const DateTimeFilterSchema: z.ZodType<Prisma.DateTimeFilter> = z.object({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
}).strict();

export const SiteListRelationFilterSchema: z.ZodType<Prisma.SiteListRelationFilter> = z.object({
  every: z.lazy(() => SiteWhereInputSchema).optional(),
  some: z.lazy(() => SiteWhereInputSchema).optional(),
  none: z.lazy(() => SiteWhereInputSchema).optional()
}).strict();

export const SiteOrderByRelationAggregateInputSchema: z.ZodType<Prisma.SiteOrderByRelationAggregateInput> = z.object({
  _count: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const UserCountOrderByAggregateInputSchema: z.ZodType<Prisma.UserCountOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  clerkId: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const UserMaxOrderByAggregateInputSchema: z.ZodType<Prisma.UserMaxOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  clerkId: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const UserMinOrderByAggregateInputSchema: z.ZodType<Prisma.UserMinOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  clerkId: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const StringWithAggregatesFilterSchema: z.ZodType<Prisma.StringWithAggregatesFilter> = z.object({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional()
}).strict();

export const DateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeWithAggregatesFilter> = z.object({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional()
}).strict();

export const StringNullableFilterSchema: z.ZodType<Prisma.StringNullableFilter> = z.object({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableFilterSchema) ]).optional().nullable(),
}).strict();

export const BoolFilterSchema: z.ZodType<Prisma.BoolFilter> = z.object({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolFilterSchema) ]).optional(),
}).strict();

export const UserScalarRelationFilterSchema: z.ZodType<Prisma.UserScalarRelationFilter> = z.object({
  is: z.lazy(() => UserWhereInputSchema).optional(),
  isNot: z.lazy(() => UserWhereInputSchema).optional()
}).strict();

export const SiteContentListRelationFilterSchema: z.ZodType<Prisma.SiteContentListRelationFilter> = z.object({
  every: z.lazy(() => SiteContentWhereInputSchema).optional(),
  some: z.lazy(() => SiteContentWhereInputSchema).optional(),
  none: z.lazy(() => SiteContentWhereInputSchema).optional()
}).strict();

export const GlobalSettingNullableScalarRelationFilterSchema: z.ZodType<Prisma.GlobalSettingNullableScalarRelationFilter> = z.object({
  is: z.lazy(() => GlobalSettingWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => GlobalSettingWhereInputSchema).optional().nullable()
}).strict();

export const SortOrderInputSchema: z.ZodType<Prisma.SortOrderInput> = z.object({
  sort: z.lazy(() => SortOrderSchema),
  nulls: z.lazy(() => NullsOrderSchema).optional()
}).strict();

export const SiteContentOrderByRelationAggregateInputSchema: z.ZodType<Prisma.SiteContentOrderByRelationAggregateInput> = z.object({
  _count: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const SiteCountOrderByAggregateInputSchema: z.ZodType<Prisma.SiteCountOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  subdomain: z.lazy(() => SortOrderSchema).optional(),
  customDomain: z.lazy(() => SortOrderSchema).optional(),
  templateId: z.lazy(() => SortOrderSchema).optional(),
  published: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const SiteMaxOrderByAggregateInputSchema: z.ZodType<Prisma.SiteMaxOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  subdomain: z.lazy(() => SortOrderSchema).optional(),
  customDomain: z.lazy(() => SortOrderSchema).optional(),
  templateId: z.lazy(() => SortOrderSchema).optional(),
  published: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const SiteMinOrderByAggregateInputSchema: z.ZodType<Prisma.SiteMinOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  userId: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  subdomain: z.lazy(() => SortOrderSchema).optional(),
  customDomain: z.lazy(() => SortOrderSchema).optional(),
  templateId: z.lazy(() => SortOrderSchema).optional(),
  published: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const StringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.StringNullableWithAggregatesFilter> = z.object({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional()
}).strict();

export const BoolWithAggregatesFilterSchema: z.ZodType<Prisma.BoolWithAggregatesFilter> = z.object({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedBoolFilterSchema).optional(),
  _max: z.lazy(() => NestedBoolFilterSchema).optional()
}).strict();

export const JsonFilterSchema: z.ZodType<Prisma.JsonFilter> = z.object({
  equals: InputJsonValueSchema.optional(),
  path: z.string().array().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  string_contains: z.string().optional(),
  string_starts_with: z.string().optional(),
  string_ends_with: z.string().optional(),
  array_starts_with: InputJsonValueSchema.optional().nullable(),
  array_ends_with: InputJsonValueSchema.optional().nullable(),
  array_contains: InputJsonValueSchema.optional().nullable(),
  lt: InputJsonValueSchema.optional(),
  lte: InputJsonValueSchema.optional(),
  gt: InputJsonValueSchema.optional(),
  gte: InputJsonValueSchema.optional(),
  not: InputJsonValueSchema.optional()
}).strict();

export const SiteScalarRelationFilterSchema: z.ZodType<Prisma.SiteScalarRelationFilter> = z.object({
  is: z.lazy(() => SiteWhereInputSchema).optional(),
  isNot: z.lazy(() => SiteWhereInputSchema).optional()
}).strict();

export const SiteContentSiteIdPageSlugCompoundUniqueInputSchema: z.ZodType<Prisma.SiteContentSiteIdPageSlugCompoundUniqueInput> = z.object({
  siteId: z.string(),
  pageSlug: z.string()
}).strict();

export const SiteContentCountOrderByAggregateInputSchema: z.ZodType<Prisma.SiteContentCountOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  siteId: z.lazy(() => SortOrderSchema).optional(),
  pageSlug: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const SiteContentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.SiteContentMaxOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  siteId: z.lazy(() => SortOrderSchema).optional(),
  pageSlug: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const SiteContentMinOrderByAggregateInputSchema: z.ZodType<Prisma.SiteContentMinOrderByAggregateInput> = z.object({
  id: z.lazy(() => SortOrderSchema).optional(),
  siteId: z.lazy(() => SortOrderSchema).optional(),
  pageSlug: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const JsonWithAggregatesFilterSchema: z.ZodType<Prisma.JsonWithAggregatesFilter> = z.object({
  equals: InputJsonValueSchema.optional(),
  path: z.string().array().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  string_contains: z.string().optional(),
  string_starts_with: z.string().optional(),
  string_ends_with: z.string().optional(),
  array_starts_with: InputJsonValueSchema.optional().nullable(),
  array_ends_with: InputJsonValueSchema.optional().nullable(),
  array_contains: InputJsonValueSchema.optional().nullable(),
  lt: InputJsonValueSchema.optional(),
  lte: InputJsonValueSchema.optional(),
  gt: InputJsonValueSchema.optional(),
  gte: InputJsonValueSchema.optional(),
  not: InputJsonValueSchema.optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedJsonFilterSchema).optional(),
  _max: z.lazy(() => NestedJsonFilterSchema).optional()
}).strict();

export const JsonNullableFilterSchema: z.ZodType<Prisma.JsonNullableFilter> = z.object({
  equals: InputJsonValueSchema.optional(),
  path: z.string().array().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  string_contains: z.string().optional(),
  string_starts_with: z.string().optional(),
  string_ends_with: z.string().optional(),
  array_starts_with: InputJsonValueSchema.optional().nullable(),
  array_ends_with: InputJsonValueSchema.optional().nullable(),
  array_contains: InputJsonValueSchema.optional().nullable(),
  lt: InputJsonValueSchema.optional(),
  lte: InputJsonValueSchema.optional(),
  gt: InputJsonValueSchema.optional(),
  gte: InputJsonValueSchema.optional(),
  not: InputJsonValueSchema.optional()
}).strict();

export const GlobalSettingCountOrderByAggregateInputSchema: z.ZodType<Prisma.GlobalSettingCountOrderByAggregateInput> = z.object({
  siteId: z.lazy(() => SortOrderSchema).optional(),
  headerConfig: z.lazy(() => SortOrderSchema).optional(),
  footerConfig: z.lazy(() => SortOrderSchema).optional(),
  popupConfig: z.lazy(() => SortOrderSchema).optional(),
  scripts: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const GlobalSettingMaxOrderByAggregateInputSchema: z.ZodType<Prisma.GlobalSettingMaxOrderByAggregateInput> = z.object({
  siteId: z.lazy(() => SortOrderSchema).optional(),
  scripts: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const GlobalSettingMinOrderByAggregateInputSchema: z.ZodType<Prisma.GlobalSettingMinOrderByAggregateInput> = z.object({
  siteId: z.lazy(() => SortOrderSchema).optional(),
  scripts: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional()
}).strict();

export const JsonNullableWithAggregatesFilterSchema: z.ZodType<Prisma.JsonNullableWithAggregatesFilter> = z.object({
  equals: InputJsonValueSchema.optional(),
  path: z.string().array().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  string_contains: z.string().optional(),
  string_starts_with: z.string().optional(),
  string_ends_with: z.string().optional(),
  array_starts_with: InputJsonValueSchema.optional().nullable(),
  array_ends_with: InputJsonValueSchema.optional().nullable(),
  array_contains: InputJsonValueSchema.optional().nullable(),
  lt: InputJsonValueSchema.optional(),
  lte: InputJsonValueSchema.optional(),
  gt: InputJsonValueSchema.optional(),
  gte: InputJsonValueSchema.optional(),
  not: InputJsonValueSchema.optional(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedJsonNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedJsonNullableFilterSchema).optional()
}).strict();

export const SiteCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.SiteCreateNestedManyWithoutUserInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutUserInputSchema),z.lazy(() => SiteCreateWithoutUserInputSchema).array(),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema),z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
}).strict();

export const SiteUncheckedCreateNestedManyWithoutUserInputSchema: z.ZodType<Prisma.SiteUncheckedCreateNestedManyWithoutUserInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutUserInputSchema),z.lazy(() => SiteCreateWithoutUserInputSchema).array(),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema),z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteCreateManyUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
}).strict();

export const StringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.StringFieldUpdateOperationsInput> = z.object({
  set: z.string().optional()
}).strict();

export const DateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.DateTimeFieldUpdateOperationsInput> = z.object({
  set: z.coerce.date().optional()
}).strict();

export const SiteUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.SiteUpdateManyWithoutUserNestedInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutUserInputSchema),z.lazy(() => SiteCreateWithoutUserInputSchema).array(),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema),z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => SiteUpsertWithWhereUniqueWithoutUserInputSchema),z.lazy(() => SiteUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => SiteUpdateWithWhereUniqueWithoutUserInputSchema),z.lazy(() => SiteUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => SiteUpdateManyWithWhereWithoutUserInputSchema),z.lazy(() => SiteUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => SiteScalarWhereInputSchema),z.lazy(() => SiteScalarWhereInputSchema).array() ]).optional(),
}).strict();

export const SiteUncheckedUpdateManyWithoutUserNestedInputSchema: z.ZodType<Prisma.SiteUncheckedUpdateManyWithoutUserNestedInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutUserInputSchema),z.lazy(() => SiteCreateWithoutUserInputSchema).array(),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema),z.lazy(() => SiteCreateOrConnectWithoutUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => SiteUpsertWithWhereUniqueWithoutUserInputSchema),z.lazy(() => SiteUpsertWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteCreateManyUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => SiteWhereUniqueInputSchema),z.lazy(() => SiteWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => SiteUpdateWithWhereUniqueWithoutUserInputSchema),z.lazy(() => SiteUpdateWithWhereUniqueWithoutUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => SiteUpdateManyWithWhereWithoutUserInputSchema),z.lazy(() => SiteUpdateManyWithWhereWithoutUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => SiteScalarWhereInputSchema),z.lazy(() => SiteScalarWhereInputSchema).array() ]).optional(),
}).strict();

export const UserCreateNestedOneWithoutSitesInputSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutSitesInput> = z.object({
  create: z.union([ z.lazy(() => UserCreateWithoutSitesInputSchema),z.lazy(() => UserUncheckedCreateWithoutSitesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutSitesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional()
}).strict();

export const SiteContentCreateNestedManyWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentCreateNestedManyWithoutSiteInput> = z.object({
  create: z.union([ z.lazy(() => SiteContentCreateWithoutSiteInputSchema),z.lazy(() => SiteContentCreateWithoutSiteInputSchema).array(),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema),z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteContentCreateManySiteInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
}).strict();

export const GlobalSettingCreateNestedOneWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingCreateNestedOneWithoutSiteInput> = z.object({
  create: z.union([ z.lazy(() => GlobalSettingCreateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedCreateWithoutSiteInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => GlobalSettingCreateOrConnectWithoutSiteInputSchema).optional(),
  connect: z.lazy(() => GlobalSettingWhereUniqueInputSchema).optional()
}).strict();

export const SiteContentUncheckedCreateNestedManyWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUncheckedCreateNestedManyWithoutSiteInput> = z.object({
  create: z.union([ z.lazy(() => SiteContentCreateWithoutSiteInputSchema),z.lazy(() => SiteContentCreateWithoutSiteInputSchema).array(),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema),z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteContentCreateManySiteInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
}).strict();

export const GlobalSettingUncheckedCreateNestedOneWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingUncheckedCreateNestedOneWithoutSiteInput> = z.object({
  create: z.union([ z.lazy(() => GlobalSettingCreateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedCreateWithoutSiteInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => GlobalSettingCreateOrConnectWithoutSiteInputSchema).optional(),
  connect: z.lazy(() => GlobalSettingWhereUniqueInputSchema).optional()
}).strict();

export const NullableStringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.NullableStringFieldUpdateOperationsInput> = z.object({
  set: z.string().optional().nullable()
}).strict();

export const BoolFieldUpdateOperationsInputSchema: z.ZodType<Prisma.BoolFieldUpdateOperationsInput> = z.object({
  set: z.boolean().optional()
}).strict();

export const UserUpdateOneRequiredWithoutSitesNestedInputSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutSitesNestedInput> = z.object({
  create: z.union([ z.lazy(() => UserCreateWithoutSitesInputSchema),z.lazy(() => UserUncheckedCreateWithoutSitesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutSitesInputSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutSitesInputSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => UserUpdateToOneWithWhereWithoutSitesInputSchema),z.lazy(() => UserUpdateWithoutSitesInputSchema),z.lazy(() => UserUncheckedUpdateWithoutSitesInputSchema) ]).optional(),
}).strict();

export const SiteContentUpdateManyWithoutSiteNestedInputSchema: z.ZodType<Prisma.SiteContentUpdateManyWithoutSiteNestedInput> = z.object({
  create: z.union([ z.lazy(() => SiteContentCreateWithoutSiteInputSchema),z.lazy(() => SiteContentCreateWithoutSiteInputSchema).array(),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema),z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => SiteContentUpsertWithWhereUniqueWithoutSiteInputSchema),z.lazy(() => SiteContentUpsertWithWhereUniqueWithoutSiteInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteContentCreateManySiteInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => SiteContentUpdateWithWhereUniqueWithoutSiteInputSchema),z.lazy(() => SiteContentUpdateWithWhereUniqueWithoutSiteInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => SiteContentUpdateManyWithWhereWithoutSiteInputSchema),z.lazy(() => SiteContentUpdateManyWithWhereWithoutSiteInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => SiteContentScalarWhereInputSchema),z.lazy(() => SiteContentScalarWhereInputSchema).array() ]).optional(),
}).strict();

export const GlobalSettingUpdateOneWithoutSiteNestedInputSchema: z.ZodType<Prisma.GlobalSettingUpdateOneWithoutSiteNestedInput> = z.object({
  create: z.union([ z.lazy(() => GlobalSettingCreateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedCreateWithoutSiteInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => GlobalSettingCreateOrConnectWithoutSiteInputSchema).optional(),
  upsert: z.lazy(() => GlobalSettingUpsertWithoutSiteInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => GlobalSettingWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => GlobalSettingWhereInputSchema) ]).optional(),
  connect: z.lazy(() => GlobalSettingWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => GlobalSettingUpdateToOneWithWhereWithoutSiteInputSchema),z.lazy(() => GlobalSettingUpdateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedUpdateWithoutSiteInputSchema) ]).optional(),
}).strict();

export const SiteContentUncheckedUpdateManyWithoutSiteNestedInputSchema: z.ZodType<Prisma.SiteContentUncheckedUpdateManyWithoutSiteNestedInput> = z.object({
  create: z.union([ z.lazy(() => SiteContentCreateWithoutSiteInputSchema),z.lazy(() => SiteContentCreateWithoutSiteInputSchema).array(),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema),z.lazy(() => SiteContentCreateOrConnectWithoutSiteInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => SiteContentUpsertWithWhereUniqueWithoutSiteInputSchema),z.lazy(() => SiteContentUpsertWithWhereUniqueWithoutSiteInputSchema).array() ]).optional(),
  createMany: z.lazy(() => SiteContentCreateManySiteInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => SiteContentWhereUniqueInputSchema),z.lazy(() => SiteContentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => SiteContentUpdateWithWhereUniqueWithoutSiteInputSchema),z.lazy(() => SiteContentUpdateWithWhereUniqueWithoutSiteInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => SiteContentUpdateManyWithWhereWithoutSiteInputSchema),z.lazy(() => SiteContentUpdateManyWithWhereWithoutSiteInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => SiteContentScalarWhereInputSchema),z.lazy(() => SiteContentScalarWhereInputSchema).array() ]).optional(),
}).strict();

export const GlobalSettingUncheckedUpdateOneWithoutSiteNestedInputSchema: z.ZodType<Prisma.GlobalSettingUncheckedUpdateOneWithoutSiteNestedInput> = z.object({
  create: z.union([ z.lazy(() => GlobalSettingCreateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedCreateWithoutSiteInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => GlobalSettingCreateOrConnectWithoutSiteInputSchema).optional(),
  upsert: z.lazy(() => GlobalSettingUpsertWithoutSiteInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => GlobalSettingWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => GlobalSettingWhereInputSchema) ]).optional(),
  connect: z.lazy(() => GlobalSettingWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => GlobalSettingUpdateToOneWithWhereWithoutSiteInputSchema),z.lazy(() => GlobalSettingUpdateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedUpdateWithoutSiteInputSchema) ]).optional(),
}).strict();

export const SiteCreateNestedOneWithoutContentInputSchema: z.ZodType<Prisma.SiteCreateNestedOneWithoutContentInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutContentInputSchema),z.lazy(() => SiteUncheckedCreateWithoutContentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => SiteCreateOrConnectWithoutContentInputSchema).optional(),
  connect: z.lazy(() => SiteWhereUniqueInputSchema).optional()
}).strict();

export const SiteUpdateOneRequiredWithoutContentNestedInputSchema: z.ZodType<Prisma.SiteUpdateOneRequiredWithoutContentNestedInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutContentInputSchema),z.lazy(() => SiteUncheckedCreateWithoutContentInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => SiteCreateOrConnectWithoutContentInputSchema).optional(),
  upsert: z.lazy(() => SiteUpsertWithoutContentInputSchema).optional(),
  connect: z.lazy(() => SiteWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => SiteUpdateToOneWithWhereWithoutContentInputSchema),z.lazy(() => SiteUpdateWithoutContentInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutContentInputSchema) ]).optional(),
}).strict();

export const SiteCreateNestedOneWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteCreateNestedOneWithoutGlobalSettingInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutGlobalSettingInputSchema),z.lazy(() => SiteUncheckedCreateWithoutGlobalSettingInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => SiteCreateOrConnectWithoutGlobalSettingInputSchema).optional(),
  connect: z.lazy(() => SiteWhereUniqueInputSchema).optional()
}).strict();

export const SiteUpdateOneRequiredWithoutGlobalSettingNestedInputSchema: z.ZodType<Prisma.SiteUpdateOneRequiredWithoutGlobalSettingNestedInput> = z.object({
  create: z.union([ z.lazy(() => SiteCreateWithoutGlobalSettingInputSchema),z.lazy(() => SiteUncheckedCreateWithoutGlobalSettingInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => SiteCreateOrConnectWithoutGlobalSettingInputSchema).optional(),
  upsert: z.lazy(() => SiteUpsertWithoutGlobalSettingInputSchema).optional(),
  connect: z.lazy(() => SiteWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => SiteUpdateToOneWithWhereWithoutGlobalSettingInputSchema),z.lazy(() => SiteUpdateWithoutGlobalSettingInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutGlobalSettingInputSchema) ]).optional(),
}).strict();

export const NestedStringFilterSchema: z.ZodType<Prisma.NestedStringFilter> = z.object({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
}).strict();

export const NestedDateTimeFilterSchema: z.ZodType<Prisma.NestedDateTimeFilter> = z.object({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
}).strict();

export const NestedStringWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringWithAggregatesFilter> = z.object({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional()
}).strict();

export const NestedIntFilterSchema: z.ZodType<Prisma.NestedIntFilter> = z.object({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
}).strict();

export const NestedDateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeWithAggregatesFilter> = z.object({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional()
}).strict();

export const NestedStringNullableFilterSchema: z.ZodType<Prisma.NestedStringNullableFilter> = z.object({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableFilterSchema) ]).optional().nullable(),
}).strict();

export const NestedBoolFilterSchema: z.ZodType<Prisma.NestedBoolFilter> = z.object({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolFilterSchema) ]).optional(),
}).strict();

export const NestedStringNullableWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringNullableWithAggregatesFilter> = z.object({
  equals: z.string().optional().nullable(),
  in: z.string().array().optional().nullable(),
  notIn: z.string().array().optional().nullable(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringNullableWithAggregatesFilterSchema) ]).optional().nullable(),
  _count: z.lazy(() => NestedIntNullableFilterSchema).optional(),
  _min: z.lazy(() => NestedStringNullableFilterSchema).optional(),
  _max: z.lazy(() => NestedStringNullableFilterSchema).optional()
}).strict();

export const NestedIntNullableFilterSchema: z.ZodType<Prisma.NestedIntNullableFilter> = z.object({
  equals: z.number().optional().nullable(),
  in: z.number().array().optional().nullable(),
  notIn: z.number().array().optional().nullable(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntNullableFilterSchema) ]).optional().nullable(),
}).strict();

export const NestedBoolWithAggregatesFilterSchema: z.ZodType<Prisma.NestedBoolWithAggregatesFilter> = z.object({
  equals: z.boolean().optional(),
  not: z.union([ z.boolean(),z.lazy(() => NestedBoolWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedBoolFilterSchema).optional(),
  _max: z.lazy(() => NestedBoolFilterSchema).optional()
}).strict();

export const NestedJsonFilterSchema: z.ZodType<Prisma.NestedJsonFilter> = z.object({
  equals: InputJsonValueSchema.optional(),
  path: z.string().array().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  string_contains: z.string().optional(),
  string_starts_with: z.string().optional(),
  string_ends_with: z.string().optional(),
  array_starts_with: InputJsonValueSchema.optional().nullable(),
  array_ends_with: InputJsonValueSchema.optional().nullable(),
  array_contains: InputJsonValueSchema.optional().nullable(),
  lt: InputJsonValueSchema.optional(),
  lte: InputJsonValueSchema.optional(),
  gt: InputJsonValueSchema.optional(),
  gte: InputJsonValueSchema.optional(),
  not: InputJsonValueSchema.optional()
}).strict();

export const NestedJsonNullableFilterSchema: z.ZodType<Prisma.NestedJsonNullableFilter> = z.object({
  equals: InputJsonValueSchema.optional(),
  path: z.string().array().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  string_contains: z.string().optional(),
  string_starts_with: z.string().optional(),
  string_ends_with: z.string().optional(),
  array_starts_with: InputJsonValueSchema.optional().nullable(),
  array_ends_with: InputJsonValueSchema.optional().nullable(),
  array_contains: InputJsonValueSchema.optional().nullable(),
  lt: InputJsonValueSchema.optional(),
  lte: InputJsonValueSchema.optional(),
  gt: InputJsonValueSchema.optional(),
  gte: InputJsonValueSchema.optional(),
  not: InputJsonValueSchema.optional()
}).strict();

export const SiteCreateWithoutUserInputSchema: z.ZodType<Prisma.SiteCreateWithoutUserInput> = z.object({
  id: z.string().cuid().optional(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  content: z.lazy(() => SiteContentCreateNestedManyWithoutSiteInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingCreateNestedOneWithoutSiteInputSchema).optional()
}).strict();

export const SiteUncheckedCreateWithoutUserInputSchema: z.ZodType<Prisma.SiteUncheckedCreateWithoutUserInput> = z.object({
  id: z.string().cuid().optional(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  content: z.lazy(() => SiteContentUncheckedCreateNestedManyWithoutSiteInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingUncheckedCreateNestedOneWithoutSiteInputSchema).optional()
}).strict();

export const SiteCreateOrConnectWithoutUserInputSchema: z.ZodType<Prisma.SiteCreateOrConnectWithoutUserInput> = z.object({
  where: z.lazy(() => SiteWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => SiteCreateWithoutUserInputSchema),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema) ]),
}).strict();

export const SiteCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.SiteCreateManyUserInputEnvelope> = z.object({
  data: z.union([ z.lazy(() => SiteCreateManyUserInputSchema),z.lazy(() => SiteCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional()
}).strict();

export const SiteUpsertWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.SiteUpsertWithWhereUniqueWithoutUserInput> = z.object({
  where: z.lazy(() => SiteWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => SiteUpdateWithoutUserInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutUserInputSchema) ]),
  create: z.union([ z.lazy(() => SiteCreateWithoutUserInputSchema),z.lazy(() => SiteUncheckedCreateWithoutUserInputSchema) ]),
}).strict();

export const SiteUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.SiteUpdateWithWhereUniqueWithoutUserInput> = z.object({
  where: z.lazy(() => SiteWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => SiteUpdateWithoutUserInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutUserInputSchema) ]),
}).strict();

export const SiteUpdateManyWithWhereWithoutUserInputSchema: z.ZodType<Prisma.SiteUpdateManyWithWhereWithoutUserInput> = z.object({
  where: z.lazy(() => SiteScalarWhereInputSchema),
  data: z.union([ z.lazy(() => SiteUpdateManyMutationInputSchema),z.lazy(() => SiteUncheckedUpdateManyWithoutUserInputSchema) ]),
}).strict();

export const SiteScalarWhereInputSchema: z.ZodType<Prisma.SiteScalarWhereInput> = z.object({
  AND: z.union([ z.lazy(() => SiteScalarWhereInputSchema),z.lazy(() => SiteScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteScalarWhereInputSchema),z.lazy(() => SiteScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  userId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  subdomain: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  customDomain: z.union([ z.lazy(() => StringNullableFilterSchema),z.string() ]).optional().nullable(),
  templateId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  published: z.union([ z.lazy(() => BoolFilterSchema),z.boolean() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
}).strict();

export const UserCreateWithoutSitesInputSchema: z.ZodType<Prisma.UserCreateWithoutSitesInput> = z.object({
  id: z.string().cuid().optional(),
  clerkId: z.string(),
  email: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const UserUncheckedCreateWithoutSitesInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutSitesInput> = z.object({
  id: z.string().cuid().optional(),
  clerkId: z.string(),
  email: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const UserCreateOrConnectWithoutSitesInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutSitesInput> = z.object({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutSitesInputSchema),z.lazy(() => UserUncheckedCreateWithoutSitesInputSchema) ]),
}).strict();

export const SiteContentCreateWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentCreateWithoutSiteInput> = z.object({
  id: z.string().cuid().optional(),
  pageSlug: z.string(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]),
  updatedAt: z.coerce.date().optional()
}).strict();

export const SiteContentUncheckedCreateWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUncheckedCreateWithoutSiteInput> = z.object({
  id: z.string().cuid().optional(),
  pageSlug: z.string(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]),
  updatedAt: z.coerce.date().optional()
}).strict();

export const SiteContentCreateOrConnectWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentCreateOrConnectWithoutSiteInput> = z.object({
  where: z.lazy(() => SiteContentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => SiteContentCreateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema) ]),
}).strict();

export const SiteContentCreateManySiteInputEnvelopeSchema: z.ZodType<Prisma.SiteContentCreateManySiteInputEnvelope> = z.object({
  data: z.union([ z.lazy(() => SiteContentCreateManySiteInputSchema),z.lazy(() => SiteContentCreateManySiteInputSchema).array() ]),
  skipDuplicates: z.boolean().optional()
}).strict();

export const GlobalSettingCreateWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingCreateWithoutSiteInput> = z.object({
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.string().optional().nullable(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const GlobalSettingUncheckedCreateWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingUncheckedCreateWithoutSiteInput> = z.object({
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.string().optional().nullable(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const GlobalSettingCreateOrConnectWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingCreateOrConnectWithoutSiteInput> = z.object({
  where: z.lazy(() => GlobalSettingWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => GlobalSettingCreateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedCreateWithoutSiteInputSchema) ]),
}).strict();

export const UserUpsertWithoutSitesInputSchema: z.ZodType<Prisma.UserUpsertWithoutSitesInput> = z.object({
  update: z.union([ z.lazy(() => UserUpdateWithoutSitesInputSchema),z.lazy(() => UserUncheckedUpdateWithoutSitesInputSchema) ]),
  create: z.union([ z.lazy(() => UserCreateWithoutSitesInputSchema),z.lazy(() => UserUncheckedCreateWithoutSitesInputSchema) ]),
  where: z.lazy(() => UserWhereInputSchema).optional()
}).strict();

export const UserUpdateToOneWithWhereWithoutSitesInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutSitesInput> = z.object({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutSitesInputSchema),z.lazy(() => UserUncheckedUpdateWithoutSitesInputSchema) ]),
}).strict();

export const UserUpdateWithoutSitesInputSchema: z.ZodType<Prisma.UserUpdateWithoutSitesInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  clerkId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const UserUncheckedUpdateWithoutSitesInputSchema: z.ZodType<Prisma.UserUncheckedUpdateWithoutSitesInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  clerkId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteContentUpsertWithWhereUniqueWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUpsertWithWhereUniqueWithoutSiteInput> = z.object({
  where: z.lazy(() => SiteContentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => SiteContentUpdateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedUpdateWithoutSiteInputSchema) ]),
  create: z.union([ z.lazy(() => SiteContentCreateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedCreateWithoutSiteInputSchema) ]),
}).strict();

export const SiteContentUpdateWithWhereUniqueWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUpdateWithWhereUniqueWithoutSiteInput> = z.object({
  where: z.lazy(() => SiteContentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => SiteContentUpdateWithoutSiteInputSchema),z.lazy(() => SiteContentUncheckedUpdateWithoutSiteInputSchema) ]),
}).strict();

export const SiteContentUpdateManyWithWhereWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUpdateManyWithWhereWithoutSiteInput> = z.object({
  where: z.lazy(() => SiteContentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => SiteContentUpdateManyMutationInputSchema),z.lazy(() => SiteContentUncheckedUpdateManyWithoutSiteInputSchema) ]),
}).strict();

export const SiteContentScalarWhereInputSchema: z.ZodType<Prisma.SiteContentScalarWhereInput> = z.object({
  AND: z.union([ z.lazy(() => SiteContentScalarWhereInputSchema),z.lazy(() => SiteContentScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => SiteContentScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => SiteContentScalarWhereInputSchema),z.lazy(() => SiteContentScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  siteId: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  pageSlug: z.union([ z.lazy(() => StringFilterSchema),z.string() ]).optional(),
  content: z.lazy(() => JsonFilterSchema).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema),z.coerce.date() ]).optional(),
}).strict();

export const GlobalSettingUpsertWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingUpsertWithoutSiteInput> = z.object({
  update: z.union([ z.lazy(() => GlobalSettingUpdateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedUpdateWithoutSiteInputSchema) ]),
  create: z.union([ z.lazy(() => GlobalSettingCreateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedCreateWithoutSiteInputSchema) ]),
  where: z.lazy(() => GlobalSettingWhereInputSchema).optional()
}).strict();

export const GlobalSettingUpdateToOneWithWhereWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingUpdateToOneWithWhereWithoutSiteInput> = z.object({
  where: z.lazy(() => GlobalSettingWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => GlobalSettingUpdateWithoutSiteInputSchema),z.lazy(() => GlobalSettingUncheckedUpdateWithoutSiteInputSchema) ]),
}).strict();

export const GlobalSettingUpdateWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingUpdateWithoutSiteInput> = z.object({
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const GlobalSettingUncheckedUpdateWithoutSiteInputSchema: z.ZodType<Prisma.GlobalSettingUncheckedUpdateWithoutSiteInput> = z.object({
  headerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  footerConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  popupConfig: z.union([ z.lazy(() => NullableJsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  scripts: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteCreateWithoutContentInputSchema: z.ZodType<Prisma.SiteCreateWithoutContentInput> = z.object({
  id: z.string().cuid().optional(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutSitesInputSchema),
  globalSetting: z.lazy(() => GlobalSettingCreateNestedOneWithoutSiteInputSchema).optional()
}).strict();

export const SiteUncheckedCreateWithoutContentInputSchema: z.ZodType<Prisma.SiteUncheckedCreateWithoutContentInput> = z.object({
  id: z.string().cuid().optional(),
  userId: z.string(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  globalSetting: z.lazy(() => GlobalSettingUncheckedCreateNestedOneWithoutSiteInputSchema).optional()
}).strict();

export const SiteCreateOrConnectWithoutContentInputSchema: z.ZodType<Prisma.SiteCreateOrConnectWithoutContentInput> = z.object({
  where: z.lazy(() => SiteWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => SiteCreateWithoutContentInputSchema),z.lazy(() => SiteUncheckedCreateWithoutContentInputSchema) ]),
}).strict();

export const SiteUpsertWithoutContentInputSchema: z.ZodType<Prisma.SiteUpsertWithoutContentInput> = z.object({
  update: z.union([ z.lazy(() => SiteUpdateWithoutContentInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutContentInputSchema) ]),
  create: z.union([ z.lazy(() => SiteCreateWithoutContentInputSchema),z.lazy(() => SiteUncheckedCreateWithoutContentInputSchema) ]),
  where: z.lazy(() => SiteWhereInputSchema).optional()
}).strict();

export const SiteUpdateToOneWithWhereWithoutContentInputSchema: z.ZodType<Prisma.SiteUpdateToOneWithWhereWithoutContentInput> = z.object({
  where: z.lazy(() => SiteWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => SiteUpdateWithoutContentInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutContentInputSchema) ]),
}).strict();

export const SiteUpdateWithoutContentInputSchema: z.ZodType<Prisma.SiteUpdateWithoutContentInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutSitesNestedInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingUpdateOneWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteUncheckedUpdateWithoutContentInputSchema: z.ZodType<Prisma.SiteUncheckedUpdateWithoutContentInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  globalSetting: z.lazy(() => GlobalSettingUncheckedUpdateOneWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteCreateWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteCreateWithoutGlobalSettingInput> = z.object({
  id: z.string().cuid().optional(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutSitesInputSchema),
  content: z.lazy(() => SiteContentCreateNestedManyWithoutSiteInputSchema).optional()
}).strict();

export const SiteUncheckedCreateWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteUncheckedCreateWithoutGlobalSettingInput> = z.object({
  id: z.string().cuid().optional(),
  userId: z.string(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  content: z.lazy(() => SiteContentUncheckedCreateNestedManyWithoutSiteInputSchema).optional()
}).strict();

export const SiteCreateOrConnectWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteCreateOrConnectWithoutGlobalSettingInput> = z.object({
  where: z.lazy(() => SiteWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => SiteCreateWithoutGlobalSettingInputSchema),z.lazy(() => SiteUncheckedCreateWithoutGlobalSettingInputSchema) ]),
}).strict();

export const SiteUpsertWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteUpsertWithoutGlobalSettingInput> = z.object({
  update: z.union([ z.lazy(() => SiteUpdateWithoutGlobalSettingInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutGlobalSettingInputSchema) ]),
  create: z.union([ z.lazy(() => SiteCreateWithoutGlobalSettingInputSchema),z.lazy(() => SiteUncheckedCreateWithoutGlobalSettingInputSchema) ]),
  where: z.lazy(() => SiteWhereInputSchema).optional()
}).strict();

export const SiteUpdateToOneWithWhereWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteUpdateToOneWithWhereWithoutGlobalSettingInput> = z.object({
  where: z.lazy(() => SiteWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => SiteUpdateWithoutGlobalSettingInputSchema),z.lazy(() => SiteUncheckedUpdateWithoutGlobalSettingInputSchema) ]),
}).strict();

export const SiteUpdateWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteUpdateWithoutGlobalSettingInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutSitesNestedInputSchema).optional(),
  content: z.lazy(() => SiteContentUpdateManyWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteUncheckedUpdateWithoutGlobalSettingInputSchema: z.ZodType<Prisma.SiteUncheckedUpdateWithoutGlobalSettingInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  userId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.lazy(() => SiteContentUncheckedUpdateManyWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteCreateManyUserInputSchema: z.ZodType<Prisma.SiteCreateManyUserInput> = z.object({
  id: z.string().cuid().optional(),
  name: z.string(),
  subdomain: z.string(),
  customDomain: z.string().optional().nullable(),
  templateId: z.string(),
  published: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();

export const SiteUpdateWithoutUserInputSchema: z.ZodType<Prisma.SiteUpdateWithoutUserInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.lazy(() => SiteContentUpdateManyWithoutSiteNestedInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingUpdateOneWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteUncheckedUpdateWithoutUserInputSchema: z.ZodType<Prisma.SiteUncheckedUpdateWithoutUserInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.lazy(() => SiteContentUncheckedUpdateManyWithoutSiteNestedInputSchema).optional(),
  globalSetting: z.lazy(() => GlobalSettingUncheckedUpdateOneWithoutSiteNestedInputSchema).optional()
}).strict();

export const SiteUncheckedUpdateManyWithoutUserInputSchema: z.ZodType<Prisma.SiteUncheckedUpdateManyWithoutUserInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  subdomain: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  customDomain: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  templateId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  published: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteContentCreateManySiteInputSchema: z.ZodType<Prisma.SiteContentCreateManySiteInput> = z.object({
  id: z.string().cuid().optional(),
  pageSlug: z.string(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]),
  updatedAt: z.coerce.date().optional()
}).strict();

export const SiteContentUpdateWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUpdateWithoutSiteInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  pageSlug: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteContentUncheckedUpdateWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUncheckedUpdateWithoutSiteInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  pageSlug: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

export const SiteContentUncheckedUpdateManyWithoutSiteInputSchema: z.ZodType<Prisma.SiteContentUncheckedUpdateManyWithoutSiteInput> = z.object({
  id: z.union([ z.string().cuid(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  pageSlug: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.lazy(() => JsonNullValueInputSchema),InputJsonValueSchema ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
}).strict();

/////////////////////////////////////////
// ARGS
/////////////////////////////////////////

export const UserFindFirstArgsSchema: z.ZodType<Prisma.UserFindFirstArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(),
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(),UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema,UserScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const UserFindFirstOrThrowArgsSchema: z.ZodType<Prisma.UserFindFirstOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(),
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(),UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema,UserScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const UserFindManyArgsSchema: z.ZodType<Prisma.UserFindManyArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereInputSchema.optional(),
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(),UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema,UserScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const UserAggregateArgsSchema: z.ZodType<Prisma.UserAggregateArgs> = z.object({
  where: UserWhereInputSchema.optional(),
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(),UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const UserGroupByArgsSchema: z.ZodType<Prisma.UserGroupByArgs> = z.object({
  where: UserWhereInputSchema.optional(),
  orderBy: z.union([ UserOrderByWithAggregationInputSchema.array(),UserOrderByWithAggregationInputSchema ]).optional(),
  by: UserScalarFieldEnumSchema.array(),
  having: UserScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const UserFindUniqueArgsSchema: z.ZodType<Prisma.UserFindUniqueArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema,
}).strict() ;

export const UserFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.UserFindUniqueOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema,
}).strict() ;

export const SiteFindFirstArgsSchema: z.ZodType<Prisma.SiteFindFirstArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  where: SiteWhereInputSchema.optional(),
  orderBy: z.union([ SiteOrderByWithRelationInputSchema.array(),SiteOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ SiteScalarFieldEnumSchema,SiteScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const SiteFindFirstOrThrowArgsSchema: z.ZodType<Prisma.SiteFindFirstOrThrowArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  where: SiteWhereInputSchema.optional(),
  orderBy: z.union([ SiteOrderByWithRelationInputSchema.array(),SiteOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ SiteScalarFieldEnumSchema,SiteScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const SiteFindManyArgsSchema: z.ZodType<Prisma.SiteFindManyArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  where: SiteWhereInputSchema.optional(),
  orderBy: z.union([ SiteOrderByWithRelationInputSchema.array(),SiteOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ SiteScalarFieldEnumSchema,SiteScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const SiteAggregateArgsSchema: z.ZodType<Prisma.SiteAggregateArgs> = z.object({
  where: SiteWhereInputSchema.optional(),
  orderBy: z.union([ SiteOrderByWithRelationInputSchema.array(),SiteOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const SiteGroupByArgsSchema: z.ZodType<Prisma.SiteGroupByArgs> = z.object({
  where: SiteWhereInputSchema.optional(),
  orderBy: z.union([ SiteOrderByWithAggregationInputSchema.array(),SiteOrderByWithAggregationInputSchema ]).optional(),
  by: SiteScalarFieldEnumSchema.array(),
  having: SiteScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const SiteFindUniqueArgsSchema: z.ZodType<Prisma.SiteFindUniqueArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  where: SiteWhereUniqueInputSchema,
}).strict() ;

export const SiteFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.SiteFindUniqueOrThrowArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  where: SiteWhereUniqueInputSchema,
}).strict() ;

export const SiteContentFindFirstArgsSchema: z.ZodType<Prisma.SiteContentFindFirstArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  where: SiteContentWhereInputSchema.optional(),
  orderBy: z.union([ SiteContentOrderByWithRelationInputSchema.array(),SiteContentOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteContentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ SiteContentScalarFieldEnumSchema,SiteContentScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const SiteContentFindFirstOrThrowArgsSchema: z.ZodType<Prisma.SiteContentFindFirstOrThrowArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  where: SiteContentWhereInputSchema.optional(),
  orderBy: z.union([ SiteContentOrderByWithRelationInputSchema.array(),SiteContentOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteContentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ SiteContentScalarFieldEnumSchema,SiteContentScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const SiteContentFindManyArgsSchema: z.ZodType<Prisma.SiteContentFindManyArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  where: SiteContentWhereInputSchema.optional(),
  orderBy: z.union([ SiteContentOrderByWithRelationInputSchema.array(),SiteContentOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteContentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ SiteContentScalarFieldEnumSchema,SiteContentScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const SiteContentAggregateArgsSchema: z.ZodType<Prisma.SiteContentAggregateArgs> = z.object({
  where: SiteContentWhereInputSchema.optional(),
  orderBy: z.union([ SiteContentOrderByWithRelationInputSchema.array(),SiteContentOrderByWithRelationInputSchema ]).optional(),
  cursor: SiteContentWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const SiteContentGroupByArgsSchema: z.ZodType<Prisma.SiteContentGroupByArgs> = z.object({
  where: SiteContentWhereInputSchema.optional(),
  orderBy: z.union([ SiteContentOrderByWithAggregationInputSchema.array(),SiteContentOrderByWithAggregationInputSchema ]).optional(),
  by: SiteContentScalarFieldEnumSchema.array(),
  having: SiteContentScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const SiteContentFindUniqueArgsSchema: z.ZodType<Prisma.SiteContentFindUniqueArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  where: SiteContentWhereUniqueInputSchema,
}).strict() ;

export const SiteContentFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.SiteContentFindUniqueOrThrowArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  where: SiteContentWhereUniqueInputSchema,
}).strict() ;

export const GlobalSettingFindFirstArgsSchema: z.ZodType<Prisma.GlobalSettingFindFirstArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  where: GlobalSettingWhereInputSchema.optional(),
  orderBy: z.union([ GlobalSettingOrderByWithRelationInputSchema.array(),GlobalSettingOrderByWithRelationInputSchema ]).optional(),
  cursor: GlobalSettingWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ GlobalSettingScalarFieldEnumSchema,GlobalSettingScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const GlobalSettingFindFirstOrThrowArgsSchema: z.ZodType<Prisma.GlobalSettingFindFirstOrThrowArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  where: GlobalSettingWhereInputSchema.optional(),
  orderBy: z.union([ GlobalSettingOrderByWithRelationInputSchema.array(),GlobalSettingOrderByWithRelationInputSchema ]).optional(),
  cursor: GlobalSettingWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ GlobalSettingScalarFieldEnumSchema,GlobalSettingScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const GlobalSettingFindManyArgsSchema: z.ZodType<Prisma.GlobalSettingFindManyArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  where: GlobalSettingWhereInputSchema.optional(),
  orderBy: z.union([ GlobalSettingOrderByWithRelationInputSchema.array(),GlobalSettingOrderByWithRelationInputSchema ]).optional(),
  cursor: GlobalSettingWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ GlobalSettingScalarFieldEnumSchema,GlobalSettingScalarFieldEnumSchema.array() ]).optional(),
}).strict() ;

export const GlobalSettingAggregateArgsSchema: z.ZodType<Prisma.GlobalSettingAggregateArgs> = z.object({
  where: GlobalSettingWhereInputSchema.optional(),
  orderBy: z.union([ GlobalSettingOrderByWithRelationInputSchema.array(),GlobalSettingOrderByWithRelationInputSchema ]).optional(),
  cursor: GlobalSettingWhereUniqueInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const GlobalSettingGroupByArgsSchema: z.ZodType<Prisma.GlobalSettingGroupByArgs> = z.object({
  where: GlobalSettingWhereInputSchema.optional(),
  orderBy: z.union([ GlobalSettingOrderByWithAggregationInputSchema.array(),GlobalSettingOrderByWithAggregationInputSchema ]).optional(),
  by: GlobalSettingScalarFieldEnumSchema.array(),
  having: GlobalSettingScalarWhereWithAggregatesInputSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict() ;

export const GlobalSettingFindUniqueArgsSchema: z.ZodType<Prisma.GlobalSettingFindUniqueArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  where: GlobalSettingWhereUniqueInputSchema,
}).strict() ;

export const GlobalSettingFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.GlobalSettingFindUniqueOrThrowArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  where: GlobalSettingWhereUniqueInputSchema,
}).strict() ;

export const UserCreateArgsSchema: z.ZodType<Prisma.UserCreateArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  data: z.union([ UserCreateInputSchema,UserUncheckedCreateInputSchema ]),
}).strict() ;

export const UserUpsertArgsSchema: z.ZodType<Prisma.UserUpsertArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema,
  create: z.union([ UserCreateInputSchema,UserUncheckedCreateInputSchema ]),
  update: z.union([ UserUpdateInputSchema,UserUncheckedUpdateInputSchema ]),
}).strict() ;

export const UserCreateManyArgsSchema: z.ZodType<Prisma.UserCreateManyArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema,UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const UserCreateManyAndReturnArgsSchema: z.ZodType<Prisma.UserCreateManyAndReturnArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema,UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const UserDeleteArgsSchema: z.ZodType<Prisma.UserDeleteArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  where: UserWhereUniqueInputSchema,
}).strict() ;

export const UserUpdateArgsSchema: z.ZodType<Prisma.UserUpdateArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: UserIncludeSchema.optional(),
  data: z.union([ UserUpdateInputSchema,UserUncheckedUpdateInputSchema ]),
  where: UserWhereUniqueInputSchema,
}).strict() ;

export const UserUpdateManyArgsSchema: z.ZodType<Prisma.UserUpdateManyArgs> = z.object({
  data: z.union([ UserUpdateManyMutationInputSchema,UserUncheckedUpdateManyInputSchema ]),
  where: UserWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const UserUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.UserUpdateManyAndReturnArgs> = z.object({
  data: z.union([ UserUpdateManyMutationInputSchema,UserUncheckedUpdateManyInputSchema ]),
  where: UserWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const UserDeleteManyArgsSchema: z.ZodType<Prisma.UserDeleteManyArgs> = z.object({
  where: UserWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const SiteCreateArgsSchema: z.ZodType<Prisma.SiteCreateArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  data: z.union([ SiteCreateInputSchema,SiteUncheckedCreateInputSchema ]),
}).strict() ;

export const SiteUpsertArgsSchema: z.ZodType<Prisma.SiteUpsertArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  where: SiteWhereUniqueInputSchema,
  create: z.union([ SiteCreateInputSchema,SiteUncheckedCreateInputSchema ]),
  update: z.union([ SiteUpdateInputSchema,SiteUncheckedUpdateInputSchema ]),
}).strict() ;

export const SiteCreateManyArgsSchema: z.ZodType<Prisma.SiteCreateManyArgs> = z.object({
  data: z.union([ SiteCreateManyInputSchema,SiteCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const SiteCreateManyAndReturnArgsSchema: z.ZodType<Prisma.SiteCreateManyAndReturnArgs> = z.object({
  data: z.union([ SiteCreateManyInputSchema,SiteCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const SiteDeleteArgsSchema: z.ZodType<Prisma.SiteDeleteArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  where: SiteWhereUniqueInputSchema,
}).strict() ;

export const SiteUpdateArgsSchema: z.ZodType<Prisma.SiteUpdateArgs> = z.object({
  select: SiteSelectSchema.optional(),
  include: SiteIncludeSchema.optional(),
  data: z.union([ SiteUpdateInputSchema,SiteUncheckedUpdateInputSchema ]),
  where: SiteWhereUniqueInputSchema,
}).strict() ;

export const SiteUpdateManyArgsSchema: z.ZodType<Prisma.SiteUpdateManyArgs> = z.object({
  data: z.union([ SiteUpdateManyMutationInputSchema,SiteUncheckedUpdateManyInputSchema ]),
  where: SiteWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const SiteUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.SiteUpdateManyAndReturnArgs> = z.object({
  data: z.union([ SiteUpdateManyMutationInputSchema,SiteUncheckedUpdateManyInputSchema ]),
  where: SiteWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const SiteDeleteManyArgsSchema: z.ZodType<Prisma.SiteDeleteManyArgs> = z.object({
  where: SiteWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const SiteContentCreateArgsSchema: z.ZodType<Prisma.SiteContentCreateArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  data: z.union([ SiteContentCreateInputSchema,SiteContentUncheckedCreateInputSchema ]),
}).strict() ;

export const SiteContentUpsertArgsSchema: z.ZodType<Prisma.SiteContentUpsertArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  where: SiteContentWhereUniqueInputSchema,
  create: z.union([ SiteContentCreateInputSchema,SiteContentUncheckedCreateInputSchema ]),
  update: z.union([ SiteContentUpdateInputSchema,SiteContentUncheckedUpdateInputSchema ]),
}).strict() ;

export const SiteContentCreateManyArgsSchema: z.ZodType<Prisma.SiteContentCreateManyArgs> = z.object({
  data: z.union([ SiteContentCreateManyInputSchema,SiteContentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const SiteContentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.SiteContentCreateManyAndReturnArgs> = z.object({
  data: z.union([ SiteContentCreateManyInputSchema,SiteContentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const SiteContentDeleteArgsSchema: z.ZodType<Prisma.SiteContentDeleteArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  where: SiteContentWhereUniqueInputSchema,
}).strict() ;

export const SiteContentUpdateArgsSchema: z.ZodType<Prisma.SiteContentUpdateArgs> = z.object({
  select: SiteContentSelectSchema.optional(),
  include: SiteContentIncludeSchema.optional(),
  data: z.union([ SiteContentUpdateInputSchema,SiteContentUncheckedUpdateInputSchema ]),
  where: SiteContentWhereUniqueInputSchema,
}).strict() ;

export const SiteContentUpdateManyArgsSchema: z.ZodType<Prisma.SiteContentUpdateManyArgs> = z.object({
  data: z.union([ SiteContentUpdateManyMutationInputSchema,SiteContentUncheckedUpdateManyInputSchema ]),
  where: SiteContentWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const SiteContentUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.SiteContentUpdateManyAndReturnArgs> = z.object({
  data: z.union([ SiteContentUpdateManyMutationInputSchema,SiteContentUncheckedUpdateManyInputSchema ]),
  where: SiteContentWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const SiteContentDeleteManyArgsSchema: z.ZodType<Prisma.SiteContentDeleteManyArgs> = z.object({
  where: SiteContentWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const GlobalSettingCreateArgsSchema: z.ZodType<Prisma.GlobalSettingCreateArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  data: z.union([ GlobalSettingCreateInputSchema,GlobalSettingUncheckedCreateInputSchema ]),
}).strict() ;

export const GlobalSettingUpsertArgsSchema: z.ZodType<Prisma.GlobalSettingUpsertArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  where: GlobalSettingWhereUniqueInputSchema,
  create: z.union([ GlobalSettingCreateInputSchema,GlobalSettingUncheckedCreateInputSchema ]),
  update: z.union([ GlobalSettingUpdateInputSchema,GlobalSettingUncheckedUpdateInputSchema ]),
}).strict() ;

export const GlobalSettingCreateManyArgsSchema: z.ZodType<Prisma.GlobalSettingCreateManyArgs> = z.object({
  data: z.union([ GlobalSettingCreateManyInputSchema,GlobalSettingCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const GlobalSettingCreateManyAndReturnArgsSchema: z.ZodType<Prisma.GlobalSettingCreateManyAndReturnArgs> = z.object({
  data: z.union([ GlobalSettingCreateManyInputSchema,GlobalSettingCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict() ;

export const GlobalSettingDeleteArgsSchema: z.ZodType<Prisma.GlobalSettingDeleteArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  where: GlobalSettingWhereUniqueInputSchema,
}).strict() ;

export const GlobalSettingUpdateArgsSchema: z.ZodType<Prisma.GlobalSettingUpdateArgs> = z.object({
  select: GlobalSettingSelectSchema.optional(),
  include: GlobalSettingIncludeSchema.optional(),
  data: z.union([ GlobalSettingUpdateInputSchema,GlobalSettingUncheckedUpdateInputSchema ]),
  where: GlobalSettingWhereUniqueInputSchema,
}).strict() ;

export const GlobalSettingUpdateManyArgsSchema: z.ZodType<Prisma.GlobalSettingUpdateManyArgs> = z.object({
  data: z.union([ GlobalSettingUpdateManyMutationInputSchema,GlobalSettingUncheckedUpdateManyInputSchema ]),
  where: GlobalSettingWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const GlobalSettingUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.GlobalSettingUpdateManyAndReturnArgs> = z.object({
  data: z.union([ GlobalSettingUpdateManyMutationInputSchema,GlobalSettingUncheckedUpdateManyInputSchema ]),
  where: GlobalSettingWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;

export const GlobalSettingDeleteManyArgsSchema: z.ZodType<Prisma.GlobalSettingDeleteManyArgs> = z.object({
  where: GlobalSettingWhereInputSchema.optional(),
  limit: z.number().optional(),
}).strict() ;