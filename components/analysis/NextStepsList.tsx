import type { AnalysisResult } from "@/types/analysis";

export default function NextStepsList({ steps }: { steps: AnalysisResult["next_steps"] }) {
  return (
    <ol className="space-y-4">
      {steps.map((s, i) => (
        <li key={i} className="flex gap-4 text-sm">
          <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-[#27695a] to-[#3d9178] flex items-center justify-center text-white text-xs font-bold">
            {s.step}
          </span>
          <div>
            <p className="font-medium mb-0.5">{s.action}</p>
            <p className="text-[#849990] text-xs">{s.timeframe}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
