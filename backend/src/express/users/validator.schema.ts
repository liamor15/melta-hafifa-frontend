import { z } from 'zod';
import { zodMongoObjectId } from '../../utils/zod.js';
import { UsersSchema } from './interface.js';

// GET /api/users
export const getByQueryRequestSchema = z.object({
    body: z.object({}),
    query: z
        .object({
            ...UsersSchema.shape,
            step: z.coerce.number().min(0).default(0),
            limit: z.coerce.number().optional(),
        }),
    params: z.object({}),
});

// GET /api/users/count
export const getCountRequestSchema = z.object({
    body: z.object({}),
    query: UsersSchema.partial(),
    params: z.object({}),
});

// GET /api/users/:id
export const getByIdRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodMongoObjectId,
    }),
});

// POST /api/users
export const createOneRequestSchema = z.object({
    body: UsersSchema,
    query: z.object({}),
    params: z.object({}),
});

// PUT /api/users/:id
export const updateOneRequestSchema = z.object({
    body: UsersSchema.partial(),
    query: z.object({}),
    params: z.object({
        id: zodMongoObjectId,
    }),
});

// DELETE /api/users/:id
export const deleteOneRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodMongoObjectId,
    }),
});

