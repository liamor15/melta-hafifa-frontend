import { z } from 'zod';

export const ProductsSchema = z.object({
    id: z.string(),
    name: z.string().optional(),
    category: z.string().optional(),
    description: z.string(),
    price: z.number(),
    cost: z.number(),
    stock: z.number(),
    available: z.boolean()
});

export type IProducts = z.infer<typeof ProductsSchema>;



