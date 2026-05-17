export type Severity = "low" | "medium" | "high";
export type Priority = "high" | "medium" | "low";
export type Timeframe = "short" | "medium" | "long";

export interface AnalysisResult {
  summary: string;
  market_potential_score: number;
  confidence_score: number;

  target_group: {
    primary: string;
    secondary: string[];
    characteristics: string[];
    pain_points: string[];
    buying_motivations: string[];
  };

  competitors: Array<{
    name: string;
    url?: string;
    strengths: string[];
    weaknesses: string[];
    pricing_indication: string;
    market_position: string;
  }>;

  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };

  pricing_insights: {
    suggested_range: string;
    strategy: string;
    rationale: string;
  };

  market_opportunities: Array<{
    description: string;
    potential: Severity;
    timeframe: Timeframe;
  }>;

  risks: Array<{
    description: string;
    severity: Severity;
    mitigation: string;
  }>;

  positioning: {
    suggested_usp: string;
    differentiation: string[];
    target_message: string;
  };

  recommendations: Array<{
    priority: Priority;
    action: string;
    rationale: string;
  }>;

  next_steps: Array<{
    step: number;
    action: string;
    timeframe: string;
  }>;

  assumptions: string[];
  missing_data: string[];
  disclaimer: string;
  generated_at: string;
}
