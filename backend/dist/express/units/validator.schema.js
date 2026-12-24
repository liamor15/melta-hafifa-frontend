import { z } from 'zod';
import { zodNeo4jId } from '../../utils/zod.js';
import { UnitsSchema } from './interface.js';
export const getAllRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({}),
});
export const getByIdRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});
export const createOneRequestSchema = z.object({
    body: UnitsSchema,
    query: z.object({}),
    params: z.object({}),
});
export const updateOneRequestSchema = z.object({
    body: UnitsSchema.partial(),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});
export const deleteOneRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});
//# sourceMappingURL=validator.schema.js.map