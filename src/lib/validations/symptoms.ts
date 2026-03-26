import { z } from "zod";

export const symptomDecodeInputSchema = z.object({
  text: z.string().min(3).max(1000),
  analysisRunId: z.string().uuid().optional(),
});

export type SymptomDecodeInput = z.infer<typeof symptomDecodeInputSchema>;
