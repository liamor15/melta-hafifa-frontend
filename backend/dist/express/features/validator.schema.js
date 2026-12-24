import { z } from 'zod';
import { zodMongoObjectId } from '../../utils/zod.js';
import { FeatureSchema } from './interface.js';
export const getByQueryRequestSchema = z.object({
    body: z.object({}),
    query: z
        .object({
        ...FeatureSchema.shape,
        step: z.coerce.number().min(0).default(0),
        limit: z.coerce.number().optional(),
    }),
    params: z.object({}),
});
export const getCountRequestSchema = z.object({
    body: z.object({}),
    query: FeatureSchema.partial(),
    params: z.object({}),
});
export const getByIdRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodMongoObjectId,
    }),
});
export const createOneRequestSchema = z.object({
    body: FeatureSchema,
    query: z.object({}),
    params: z.object({}),
});
export const updateOneRequestSchema = z.object({
    body: FeatureSchema.partial(),
    query: z.object({}),
    params: z.object({
        id: zodMongoObjectId,
    }),
});
export const deleteOneRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodMongoObjectId,
    }),
});
//# sourceMappingURL=validator.schema.js.map