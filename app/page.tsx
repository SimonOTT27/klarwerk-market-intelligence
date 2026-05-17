import { LinkButton } from "@/components/ui/link-button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#07100d] text-[#e4eeea] flex flex-col">
      {/* Nav */}
      <header className="border-b border-[rgba(255,255,255,0.06)] px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="font-bold text-sm tracking-wide text-[#72c8ae]">
            Klarwerk Market Intelligence
          </span>
          <div className="flex items-center gap-2">
            <LinkButton href="/login" variant="ghost" size="sm">Anmelden</LinkButton>
            <LinkButton href="/register" size="sm">Kostenlos starten</LinkButton>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#72c8ae] bg-[rgba(114,200,174,0.08)] border border-[rgba(114,200,174,0.2)] rounded-full px-3 py-1 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#72c8ae]" />
          KI-gestützte Marktanalyse
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl mb-6 leading-tight">
          Marktanalysen in{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#27695a] to-[#72c8ae]">
            Minuten
          </span>
          , nicht Wochen
        </h1>

        <p className="text-[#849990] text-lg max-w-xl mb-10 leading-relaxed">
          Klarwerk analysiert dein Marktumfeld mit KI — SWOT, Wettbewerber, Chancen
          und konkrete Handlungsempfehlungen. Als PDF exportierbar.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <LinkButton href="/register">Jetzt kostenlos starten →</LinkButton>
          <LinkButton href="/login" variant="outline">Einloggen</LinkButton>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20 max-w-3xl w-full text-left">
          {[
            {
              icon: "⚡",
              title: "In Minuten fertig",
              desc: "Kein stundenlanges Recherchieren. Die KI analysiert und strukturiert alles automatisch.",
            },
            {
              icon: "📊",
              title: "SWOT & Scores",
              desc: "Stärken, Schwächen, Chancen, Risiken — plus Marktpotenzial-Score auf einen Blick.",
            },
            {
              icon: "📄",
              title: "PDF-Export",
              desc: "Professionelle Berichte, direkt als PDF für Präsentationen oder Investoren.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-5"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-[#849990] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.06)] px-6 py-5 text-center">
        <p className="text-xs text-[#849990]">
          © {new Date().getFullYear()} Klarwerk Digital — alle Rechte vorbehalten
        </p>
      </footer>
    </div>
  );
}
