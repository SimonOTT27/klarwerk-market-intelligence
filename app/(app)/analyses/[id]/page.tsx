"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { AnalysisResult } from "@/types/analysis";
import ScoreCard from "@/components/analysis/ScoreCard";
import SwotMatrix from "@/components/analysis/SwotMatrix";
import RecommendationList from "@/components/analysis/RecommendationList";
import RiskList from "@/components/analysis/RiskList";
import NextStepsList from "@/components/analysis/NextStepsList";
import CompetitorList from "@/components/analysis/CompetitorList";

interface AnalysisData {
  id: string;
  status: string;
  result: AnalysisResult | null;
  errorMessage: string | null;
  project: { id: string; name: string };
  createdAt: string;
}

export default function AnalysisReportPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    async function fetchAnalysis() {
      const res = await fetch(`/api/analyses/${id}`);
      if (!res.ok) { setError("Analyse nicht gefunden."); return; }
      const json: AnalysisData = await res.json();
      setData(json);

      if (json.status === "PROCESSING" || json.status === "PENDING") {
        interval = setInterval(async () => {
          const r = await fetch(`/api/analyses/${id}`);
          const j: AnalysisData = await r.json();
          setData(j);
          if (j.status !== "PROCESSING" && j.status !== "PENDING") {
            clearInterval(interval);
          }
        }, 3000);
      }
    }

    fetchAnalysis();
    return () => clearInterval(interval);
  }, [id]);

  if (error) return (
    <div className="max-w-3xl mx-auto text-center py-20">
      <p className="text-red-400">{error}</p>
      <Link href="/dashboard" className="text-sm text-[#72c8ae] hover:underline mt-4 inline-block">← Dashboard</Link>
    </div>
  );

  if (!data) return <LoadingScreen text="Lade Analyse..." />;
  if (data.status === "PROCESSING" || data.status === "PENDING") return <LoadingScreen text="KI analysiert deinen Markt..." sub="Das dauert ca. 30–60 Sekunden." />;
  if (data.status === "FAILED") return (
    <div className="max-w-3xl mx-auto text-center py-20">
      <p className="text-red-400 mb-2">Analyse fehlgeschlagen.</p>
      <p className="text-sm text-[#849990]">{data.errorMessage}</p>
      <Link href={`/projects/${data.project.id}`} className="text-sm text-[#72c8ae] hover:underline mt-4 inline-block">← Zurück zum Projekt</Link>
    </div>
  );

  const r = data.result!;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#849990] mb-6">
        <Link href="/dashboard" className="hover:text-[#e4eeea]">Dashboard</Link>
        <span>/</span>
        <Link href={`/projects/${data.project.id}`} className="hover:text-[#e4eeea]">{data.project.name}</Link>
        <span>/</span>
        <span className="text-[#e4eeea]">Analyse</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{data.project.name}</h1>
          <p className="text-sm text-[#849990] mt-1">
            Erstellt am {new Date(data.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" })}
          </p>
        </div>
        <a
          href={`/api/analyses/${id}/export-pdf`}
          target="_blank"
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] text-sm hover:bg-[rgba(255,255,255,0.06)] transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <line x1="9" y1="15" x2="15" y2="15" />
          </svg>
          PDF exportieren
        </a>
      </div>

      {/* Scores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <ScoreCard label="Marktpotenzial" score={r.market_potential_score} color="#3d9178" />
        <ScoreCard label="Analysesicherheit" score={r.confidence_score} color="#6b8fa8" />
      </div>

      {/* Zusammenfassung */}
      <Section title="Zusammenfassung">
        <p className="text-sm leading-relaxed text-[#c8ddd6]">{r.summary}</p>
      </Section>

      {/* SWOT */}
      <Section title="SWOT-Analyse">
        <SwotMatrix swot={r.swot} />
      </Section>

      {/* Wettbewerber */}
      {r.competitors.length > 0 && (
        <Section title="Wettbewerbsanalyse">
          <CompetitorList competitors={r.competitors} />
        </Section>
      )}

      {/* Positionierung */}
      <Section title="Positionierungsempfehlung">
        <div className="space-y-3 text-sm">
          <div>
            <span className="text-[#849990] text-xs uppercase tracking-wide">USP</span>
            <p className="mt-1">{r.positioning.suggested_usp}</p>
          </div>
          <div>
            <span className="text-[#849990] text-xs uppercase tracking-wide">Kernbotschaft</span>
            <p className="mt-1 text-[#72c8ae] font-medium">„{r.positioning.target_message}"</p>
          </div>
          {r.positioning.differentiation.length > 0 && (
            <div>
              <span className="text-[#849990] text-xs uppercase tracking-wide">Differenzierungsmerkmale</span>
              <ul className="mt-1 space-y-1">
                {r.positioning.differentiation.map((d, i) => (
                  <li key={i} className="flex gap-2"><span className="text-[#72c8ae]">→</span>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {/* Preise */}
      <Section title="Preis- & Angebotsstrategie">
        <div className="text-sm space-y-2">
          <p><span className="text-[#849990]">Empfohlene Preisspanne: </span>{r.pricing_insights.suggested_range}</p>
          <p><span className="text-[#849990]">Strategie: </span>{r.pricing_insights.strategy}</p>
          <p className="text-[#c8ddd6]">{r.pricing_insights.rationale}</p>
        </div>
      </Section>

      {/* Empfehlungen */}
      <Section title="Handlungsempfehlungen">
        <RecommendationList recommendations={r.recommendations} />
      </Section>

      {/* Risiken */}
      <Section title="Risiken">
        <RiskList risks={r.risks} />
      </Section>

      {/* Nächste Schritte */}
      <Section title="Nächste Schritte">
        <NextStepsList steps={r.next_steps} />
      </Section>

      {/* Annahmen */}
      {r.assumptions.length > 0 && (
        <Section title="Annahmen der KI">
          <ul className="space-y-1.5 text-sm text-[#849990]">
            {r.assumptions.map((a, i) => <li key={i} className="flex gap-2"><span>•</span>{a}</li>)}
          </ul>
        </Section>
      )}

      {/* Fehlende Daten */}
      {r.missing_data.length > 0 && (
        <Section title="Fehlende Informationen">
          <ul className="space-y-1.5 text-sm text-amber-400/80">
            {r.missing_data.map((m, i) => <li key={i} className="flex gap-2"><span>⚠</span>{m}</li>)}
          </ul>
        </Section>
      )}

      {/* Disclaimer */}
      <p className="text-xs text-[#849990] border-t border-[rgba(255,255,255,0.07)] pt-6 mt-8">{r.disclaimer}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-5">
      <h2 className="font-semibold text-sm uppercase tracking-wide text-[#849990] mb-4">{title}</h2>
      {children}
    </div>
  );
}

function LoadingScreen({ text, sub }: { text: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <svg className="animate-spin w-8 h-8 text-[#3d9178]" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
      </svg>
      <p className="font-semibold">{text}</p>
      {sub && <p className="text-sm text-[#849990]">{sub}</p>}
    </div>
  );
}
