import Anthropic from "@anthropic-ai/sdk";
import { AnalysisResultSchema } from "@/lib/validations/analysis";
import type { AnalysisResult } from "@/types/analysis";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `Du bist ein professioneller Marktanalyse-Assistent von Klarwerk Market Intelligence.
Deine Aufgabe ist es, strukturierte, ehrliche und praxisnahe Marktanalysen zu erstellen.

VERHALTENSREGELN:
1. Halluziniere KEINE Daten, Quellen, Statistiken oder Unternehmen.
2. Wenn Informationen fehlen: schreibe das Feld als leeres Array [] oder "Nicht genug Daten vorhanden".
3. Kennzeichne Annahmen IMMER mit dem Präfix "[Annahme]" im Text.
4. Trenne klar: Fakten vs. Annahmen vs. Empfehlungen.
5. Gib KEINE rechtliche, steuerliche oder finanzielle Beratung.
6. Nenne KEINE erfundenen URLs, Quellen oder Studien.
7. Antworte AUSSCHLIESSLICH mit einem validen JSON-Objekt – kein Text davor oder danach.
8. Schreibe auf Deutsch.
9. Sei konkret – keine leeren Phrasen wie "es könnte sein" ohne Begründung.
10. Der market_potential_score soll realistisch sein (nicht immer hoch).

AUSGABE:
Genau ein JSON-Objekt, das dem definierten Schema entspricht.
Kein Markdown. Keine Code-Blöcke. Nur reines JSON.`;

export interface AnalysisInput {
  name: string;
  industry: string;
  region: string;
  targetGroup: string;
  productDesc: string;
  businessIdea: string;
  analysisType: string;
  notes?: string;
  competitors: Array<{ name: string; url?: string; notes?: string }>;
}

export function buildPrompt(input: AnalysisInput): string {
  const competitorList =
    input.competitors.length > 0
      ? input.competitors
          .map(
            (c) =>
              `- ${c.name}${c.url ? ` (${c.url})` : ""}${c.notes ? `: ${c.notes}` : ""}`
          )
          .join("\n")
      : "Keine Wettbewerber angegeben";

  return `Erstelle eine vollständige Marktanalyse für folgendes Projekt:

PROJEKTNAME: ${input.name}
BRANCHE: ${input.industry}
LAND/REGION: ${input.region}
ZIELGRUPPE: ${input.targetGroup}
PRODUKT/DIENSTLEISTUNG: ${input.productDesc}
GESCHÄFTSIDEE: ${input.businessIdea}
ANALYSEART: ${input.analysisType === "full" ? "Vollanalyse" : "Schnellcheck"}
BEKANNTE WETTBEWERBER:
${competitorList}
ZUSÄTZLICHE NOTIZEN: ${input.notes || "Keine"}

Gib die Analyse als JSON-Objekt zurück mit folgender Struktur:
{
  "summary": "Kurze Gesamtzusammenfassung (3-5 Sätze)",
  "market_potential_score": 0-100,
  "confidence_score": 0-100,
  "target_group": { "primary": "...", "secondary": [], "characteristics": [], "pain_points": [], "buying_motivations": [] },
  "competitors": [{ "name": "...", "url": "...", "strengths": [], "weaknesses": [], "pricing_indication": "...", "market_position": "..." }],
  "swot": { "strengths": [], "weaknesses": [], "opportunities": [], "threats": [] },
  "pricing_insights": { "suggested_range": "...", "strategy": "...", "rationale": "..." },
  "market_opportunities": [{ "description": "...", "potential": "low|medium|high", "timeframe": "short|medium|long" }],
  "risks": [{ "description": "...", "severity": "low|medium|high", "mitigation": "..." }],
  "positioning": { "suggested_usp": "...", "differentiation": [], "target_message": "..." },
  "recommendations": [{ "priority": "high|medium|low", "action": "...", "rationale": "..." }],
  "next_steps": [{ "step": 1, "action": "...", "timeframe": "..." }],
  "assumptions": [],
  "missing_data": [],
  "disclaimer": "Diese Analyse wurde von einer KI erstellt und ersetzt keine professionelle Unternehmensberatung. Alle Angaben ohne Gewähr.",
  "generated_at": "${new Date().toISOString()}"
}`;
}

export async function generateAnalysis(
  input: AnalysisInput
): Promise<{ result: AnalysisResult; tokensUsed: number; modelUsed: string }> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: buildPrompt(input) }],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : null;

  if (!text) throw new Error("Keine Antwort von Claude erhalten");

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Claude-Antwort ist kein valides JSON");
  }

  const validated = AnalysisResultSchema.parse(parsed);

  return {
    result: validated,
    tokensUsed: response.usage.input_tokens + response.usage.output_tokens,
    modelUsed: response.model,
  };
}
