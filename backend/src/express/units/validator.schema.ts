import { z } from 'zod';
import { zodNeo4jId } from '../../utils/zod.js';
import { UnitsSchema } from './interface.js';

// GET /api/units
export const getAllRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({}),
});


// GET /api/units/:id
export const getByIdRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});

// POST /api/units
export const createOneRequestSchema = z.object({
    body: UnitsSchema,
    query: z.object({}),
    params: z.object({}),
});

// PUT /api/units/:id
export const updateOneRequestSchema = z.object({
    body: UnitsSchema.partial(),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});

// DELETE /api/units/:id
export const deleteOneRequestSchema = z.object({
    body: z.object({}),
    query: z.object({}),
    params: z.object({
        id: zodNeo4jId,
    }),
});

