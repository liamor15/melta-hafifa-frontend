import { z } from 'zod';

export const UsersSchema = z.object({
    userName: z.string(),
    
});

export type IUsers = z.infer<typeof UsersSchema>;

export type IMongoUsers = IUsers & { _id: string };


