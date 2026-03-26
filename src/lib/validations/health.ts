import { z } from "zod";

export const healthCheckpointSchema = z.object({
  metricName: z.string(),
  metricValue: z.number(),
  metricType: z.string().optional(),
  recordedAt: z.string().datetime().optional(),
  analysisRunId: z.string().uuid().optional(),
});

export type HealthCheckpointInput = z.infer<typeof healthCheckpointSchema>;
