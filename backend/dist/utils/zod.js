import z from 'zod';
export const zodMongoObjectId = z.string().regex(/^[0-9a-fA-F]{24}$/, { message: 'Invalid ObjectId' });
export const zodNeo4jId = z.string().regex(/^[0-9]+$/, { message: 'Invalid Neo4j ID' });
//# sourceMappingURL=zod.js.map