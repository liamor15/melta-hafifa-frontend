import { z } from 'zod';
export const FeatureSchema = z.object({
    name: z.string(),
    age: z.number().optional(),
});
//# sourceMappingURL=interface.js.map