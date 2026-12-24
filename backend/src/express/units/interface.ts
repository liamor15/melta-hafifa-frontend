import { z } from 'zod';

export const UnitsSchema = z.object({
    name: z.string(),
    isActive: z.boolean(),
    createdAt: z.date().optional(),

});

export type IUnits = z.infer<typeof UnitsSchema>;

export type INeoUnits = IUnits & { id: string };


