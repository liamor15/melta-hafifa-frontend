import { z } from 'zod';
import { zodNeo4jId } from '../../utils/zod.js';
import { ProductsSchema } from './interface.js';

// GET /api/products
export const getByQueryRequestSchema = z.object({
    body: z.object({}),
    query: z
        .object({
            ...ProductsSchema.shape,
            step: z.coerce.number().min(0).default(0),
            limit: z.coerce.number().optional(),
        }),
    params: z.object({}),
});

// GET /api/products/count
export const getCountRequestSchema = z.object({
    body: z.object({}),
    query: ProductsSchema.partial(),
    params: z.object({}),
});

// GET /api/products/:id
export const getByIdRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});

// POST /api/products
export const createOneRequestSchema = z.object({
    body: ProductsSchema,
    query: z.object({}),
    params: z.object({}),
});

// PUT /api/products/:id
export const updateOneRequestSchema = z.object({
    body: ProductsSchema.partial(),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});

// DELETE /api/products/:id
export const deleteOneRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});

