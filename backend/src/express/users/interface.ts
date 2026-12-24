import { z } from 'zod';

export const UsersSchema = z.object({
    userName: z.string(),
    password: z.string(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    age: z.number().optional(),
    birthdate: z.date().optional()
});

export type IUsers = z.infer<typeof UsersSchema>;

export type IMongoUsers = IUsers & { _id: string };


