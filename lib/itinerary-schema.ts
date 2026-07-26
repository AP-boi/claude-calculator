import { z } from "zod";

export const ActivitySchema = z.object({
  time: z.enum(["morning", "afternoon", "evening"]),
  title: z.string().min(2),
  location: z.string().min(2),
  notes: z.string().min(2),
});

export const DayPlanSchema = z.object({
  dayNumber: z.coerce.number().int().min(1),
  theme: z.string().min(2),
  activities: z.array(ActivitySchema).min(1),
  foodRecommendation: z.array(z.string()).min(1),
  estimatedDayCostINR: z.coerce.number().min(0),
});

export const StayRecommendationSchema = z.object({
  name: z.string().min(2),
  type: z.string().min(2),
  priceRangeINR: z.string().min(2),
});

export const ItinerarySchema = z.object({
  destination: z.string().min(2),
  bestTimeToVisit: z.string().min(2),
  totalBudgetINR: z.coerce.number().min(0),
  days: z.array(DayPlanSchema).min(1),
  transportTips: z.array(z.string()).min(1),
  stayRecommendations: z.array(StayRecommendationSchema).min(1),
  source: z.enum(["live", "cached"]).optional(),
});

export type ItineraryType = z.infer<typeof ItinerarySchema>;
