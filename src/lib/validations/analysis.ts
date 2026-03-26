import { z } from "zod";

export const bodyMetricsSchema = z.object({
  height: z.number().min(120).max(250),
  weight: z.number().min(30).max(200),
  age: z.number().int().min(16).max(120),
  sex: z.enum(["MALE", "FEMALE", "OTHER"]),
  restingHr: z.number().int().min(30).max(200).optional(),
  waistCircumference: z.number().min(40).max(200).optional(),
  bloodPressureSystolic: z.number().int().min(70).max(250).optional(),
  bloodPressureDiastolic: z.number().int().min(40).max(150).optional(),
  glucose: z.number().optional(),
  hba1c: z.number().optional(),
  cholesterol: z.number().optional(),
  triglycerides: z.number().optional(),
});

export const lifestyleMetricsSchema = z.object({
  sleep: z.number().min(0).max(24),
  sleepQuality: z.string().optional(),
  water: z.string(),
  exercise: z.string(),
  stress: z.number().int().min(1).max(10),
  screentime: z.number().min(0).max(24),
  sittingHours: z.number().min(0).max(24).optional(),
  dietType: z.string(),
  meals: z.string(),
  lateeating: z.string(),
  junkFoodFrequency: z.string().optional(),
  waterIntake: z.number().optional(),
});

export const riskSignalsSchema = z.object({
  smoking: z.string(),
  alcohol: z.string(),
  meds: z.string(),
  familyHistory: z.array(z.string()),
  currentConds: z.array(z.string()),
});

export const optionalDataSchema = z.object({
  hasOther: z.boolean(),
  otherName: z.string().optional(),
  treatment: z.string().optional(),
});

export const analysisRunInputSchema = z.object({
  missionType: z.string().default("risks"),
  bodyMetrics: bodyMetricsSchema,
  lifestyleMetrics: lifestyleMetricsSchema,
  riskSignals: riskSignalsSchema,
  optionalData: optionalDataSchema,
});

export type AnalysisRunInput = z.infer<typeof analysisRunInputSchema>;
