import type { AnalysisResult } from "@/types/analysis";

const priorityStyle = {
  high:   { label: "Hoch",    cls: "bg-emerald-900/40 text-emerald-400 border-emerald-800/40" },
  medium: { label: "Mittel",  cls: "bg-amber-900/30  text-amber-400  border-amber-800/40"  },
  low:    { label: "Niedrig", cls: "bg-zinc-800/60   text-zinc-400   border-zinc-700/40"   },
};

export default function RecommendationList({ recommendations }: { recommendations: AnalysisResult["recommendations"] }) {
  return (
    <div className="space-y-3">
      {recommendations.map((r, i) => {
        const p = priorityStyle[r.priority] ?? priorityStyle.low;
        return (
          <div key={i} className="flex gap-4 text-sm">
            <span className={`shrink-0 h-fit mt-0.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${p.cls}`}>
              {p.label}
            </span>
            <div>
              <p className="font-medium mb-0.5">{r.action}</p>
              <p className="text-[#849990]">{r.rationale}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
