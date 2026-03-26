import { z } from "zod";

export const familyProfileSchema = z.object({
  relation: z.string(),
  name: z.string().min(1),
  age: z.number().int().min(0).max(120).optional(),
  notes: z.string().optional(),
});

export type FamilyProfileInput = z.infer<typeof familyProfileSchema>;
