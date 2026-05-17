export default function ScoreCard({ label, score, color }: { label: string; score: number; color: string }) {
  const clamped = Math.min(100, Math.max(0, score));
  const label2 = clamped >= 75 ? "Hoch" : clamped >= 50 ? "Mittel" : clamped >= 25 ? "Niedrig" : "Sehr niedrig";

  return (
    <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-5 flex items-center gap-5">
      {/* Circle */}
      <div className="relative shrink-0 w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
          <circle
            cx="32" cy="32" r="26" fill="none"
            stroke={color} strokeWidth="6"
            strokeDasharray={`${2 * Math.PI * 26}`}
            strokeDashoffset={`${2 * Math.PI * 26 * (1 - clamped / 100)}`}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-base font-bold">{clamped}</span>
      </div>
      <div>
        <p className="text-xs text-[#849990] uppercase tracking-wide mb-0.5">{label}</p>
        <p className="font-semibold">{label2}</p>
        <p className="text-xs text-[#849990]">von 100 Punkten</p>
      </div>
    </div>
  );
}
