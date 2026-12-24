import { z } from 'zod';
export const UnitsSchema = z.object({
    name: z.string(),
    isActive: z.boolean(),
    createdAt: z.date().optional(),
});
//# sourceMappingURL=interface.js.map