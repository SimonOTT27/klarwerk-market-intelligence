import type { AnalysisResult } from "@/types/analysis";

const sevStyle = {
  high:   { label: "Hoch",    cls: "bg-red-900/40    text-red-400    border-red-800/40"   },
  medium: { label: "Mittel",  cls: "bg-amber-900/30  text-amber-400  border-amber-800/40" },
  low:    { label: "Niedrig", cls: "bg-zinc-800/60   text-zinc-400   border-zinc-700/40"  },
};

export default function RiskList({ risks }: { risks: AnalysisResult["risks"] }) {
  return (
    <div className="space-y-3">
      {risks.map((r, i) => {
        const s = sevStyle[r.severity] ?? sevStyle.low;
        return (
          <div key={i} className="flex gap-4 text-sm">
            <span className={`shrink-0 h-fit mt-0.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${s.cls}`}>
              {s.label}
            </span>
            <div>
              <p className="font-medium mb-0.5">{r.description}</p>
              <p className="text-[#849990]">Maßnahme: {r.mitigation}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
