interface SwotProps {
  swot: { strengths: string[]; weaknesses: string[]; opportunities: string[]; threats: string[] };
}

const quadrants = [
  { key: "strengths",    label: "Stärken",   bg: "rgba(39,105,90,0.12)",  border: "rgba(114,200,174,0.2)",  dot: "#72c8ae" },
  { key: "weaknesses",   label: "Schwächen", bg: "rgba(180,60,60,0.10)",  border: "rgba(220,100,100,0.2)",  dot: "#e07070" },
  { key: "opportunities",label: "Chancen",   bg: "rgba(70,100,160,0.10)", border: "rgba(110,160,220,0.2)",  dot: "#6eb2e0" },
  { key: "threats",      label: "Risiken",   bg: "rgba(160,120,40,0.10)", border: "rgba(220,180,80,0.2)",   dot: "#d4b060" },
] as const;

export default function SwotMatrix({ swot }: SwotProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {quadrants.map(({ key, label, bg, border, dot }) => (
        <div key={key} className="rounded-lg p-4" style={{ background: bg, border: `1px solid ${border}` }}>
          <h3 className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: dot }}>{label}</h3>
          <ul className="space-y-1.5">
            {(swot[key] as string[]).map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-[#c8ddd6]">
                <span style={{ color: dot }} className="shrink-0 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
