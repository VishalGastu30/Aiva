import { z } from "zod";

export const habitPlanInputSchema = z.object({
  analysisRunId: z.string().uuid(),
  focusArea: z.string().optional(),
});

export const habitTaskUpdateSchema = z.object({
  taskId: z.string().uuid(),
  completed: z.boolean(),
});

export type HabitPlanInput = z.infer<typeof habitPlanInputSchema>;
export type HabitTaskUpdate = z.infer<typeof habitTaskUpdateSchema>;
