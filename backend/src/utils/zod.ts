import { Request } from 'express';
import z from 'zod';
import { Prettify } from './types.js';

export const zodMongoObjectId = z.string().regex(/^[0-9a-fA-F]{24}$/, { message: 'Invalid ObjectId' });

export const zodNeo4jId = z.string().regex(/^[0-9]+$/, { message: 'Invalid Neo4j ID' });

export type TypedRequest<T extends z.ZodObject> = Prettify<Request<z.infer<T>['params'], unknown, z.infer<T>['body'], z.infer<T>['query']>>;
