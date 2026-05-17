import { z } from "zod";

export const CompetitorSchema = z.object({
  name: z.string().min(1, "Name erforderlich").max(100),
  url: z.string().url("Ungültige URL").optional().or(z.literal("")),
  notes: z.string().max(300).optional(),
});

export const CreateProjectSchema = z.object({
  name: z.string().min(2, "Mindestens 2 Zeichen").max(100, "Maximal 100 Zeichen"),
  industry: z.string().min(2, "Branche erforderlich").max(100),
  region: z.string().min(2, "Region erforderlich").max(100),
  targetGroup: z.string().min(10, "Beschreibe die Zielgruppe kurz").max(500),
  productDesc: z.string().min(10, "Produkt/Dienstleistung beschreiben").max(500),
  businessIdea: z.string().min(20, "Geschäftsidee kurz beschreiben").max(1000),
  analysisType: z.enum(["full", "quick"]).default("full"),
  notes: z.string().max(500).optional(),
  competitors: z.array(CompetitorSchema).max(10, "Maximal 10 Wettbewerber").default([]),
});

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;
