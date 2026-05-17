import { z } from "zod";

const SeverityEnum = z.enum(["low", "medium", "high"]);
const TimeframeEnum = z.enum(["short", "medium", "long"]);
const PriorityEnum = z.enum(["high", "medium", "low"]);

export const AnalysisResultSchema = z.object({
  summary: z.string().min(10),
  market_potential_score: z.number().min(0).max(100),
  confidence_score: z.number().min(0).max(100),

  target_group: z.object({
    primary: z.string(),
    secondary: z.array(z.string()),
    characteristics: z.array(z.string()),
    pain_points: z.array(z.string()),
    buying_motivations: z.array(z.string()),
  }),

  competitors: z.array(z.object({
    name: z.string(),
    url: z.string().optional(),
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    pricing_indication: z.string(),
    market_position: z.string(),
  })),

  swot: z.object({
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    opportunities: z.array(z.string()),
    threats: z.array(z.string()),
  }),

  pricing_insights: z.object({
    suggested_range: z.string(),
    strategy: z.string(),
    rationale: z.string(),
  }),

  market_opportunities: z.array(z.object({
    description: z.string(),
    potential: SeverityEnum,
    timeframe: TimeframeEnum,
  })),

  risks: z.array(z.object({
    description: z.string(),
    severity: SeverityEnum,
    mitigation: z.string(),
  })),

  positioning: z.object({
    suggested_usp: z.string(),
    differentiation: z.array(z.string()),
    target_message: z.string(),
  }),

  recommendations: z.array(z.object({
    priority: PriorityEnum,
    action: z.string(),
    rationale: z.string(),
  })),

  next_steps: z.array(z.object({
    step: z.number(),
    action: z.string(),
    timeframe: z.string(),
  })),

  assumptions: z.array(z.string()),
  missing_data: z.array(z.string()),
  disclaimer: z.string(),
  generated_at: z.string(),
});

export type ValidatedAnalysis = z.infer<typeof AnalysisResultSchema>;
