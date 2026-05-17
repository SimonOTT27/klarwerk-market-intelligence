import type { AnalysisResult } from "@/types/analysis";

export default function CompetitorList({ competitors }: { competitors: AnalysisResult["competitors"] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {competitors.map((c, i) => (
        <div key={i} className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.02)] p-4 text-sm">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h4 className="font-semibold">{c.name}</h4>
            {c.url && (
              <a href={c.url} target="_blank" rel="noopener noreferrer"
                className="text-[10px] text-[#72c8ae] hover:underline shrink-0">↗ Website</a>
            )}
          </div>
          <p className="text-xs text-[#849990] mb-2">{c.market_position}</p>
          {c.pricing_indication && (
            <p className="text-xs text-[#849990] mb-3">Preis: {c.pricing_indication}</p>
          )}
          <div className="grid grid-cols-2 gap-3">
            {c.strengths.length > 0 && (
              <div>
                <p className="text-[10px] text-emerald-400 font-medium mb-1 uppercase tracking-wide">Stärken</p>
                <ul className="space-y-1">
                  {c.strengths.map((s, j) => <li key={j} className="text-xs text-[#849990] flex gap-1"><span className="text-emerald-400">+</span>{s}</li>)}
                </ul>
              </div>
            )}
            {c.weaknesses.length > 0 && (
              <div>
                <p className="text-[10px] text-red-400 font-medium mb-1 uppercase tracking-wide">Schwächen</p>
                <ul className="space-y-1">
                  {c.weaknesses.map((w, j) => <li key={j} className="text-xs text-[#849990] flex gap-1"><span className="text-red-400">−</span>{w}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
