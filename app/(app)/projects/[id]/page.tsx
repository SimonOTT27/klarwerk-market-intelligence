import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/link-button";
import GenerateAnalysisButton from "@/components/projects/GenerateAnalysisButton";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const { id } = await params;

  const project = await prisma.project.findFirst({
    where: { id, userId: session!.user!.id! },
    include: {
      competitors: true,
      analyses: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!project) notFound();

  const statusColors: Record<string, string> = {
    COMPLETED: "bg-emerald-900/40 text-emerald-400 border-emerald-800/40",
    PROCESSING: "bg-blue-900/40 text-blue-400 border-blue-800/40",
    PENDING:    "bg-amber-900/30 text-amber-400 border-amber-800/40",
    FAILED:     "bg-red-900/30 text-red-400 border-red-800/40",
  };

  const statusLabel: Record<string, string> = {
    COMPLETED: "Fertig", PROCESSING: "Läuft...", PENDING: "Ausstehend", FAILED: "Fehler",
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#849990] mb-6">
        <Link href="/dashboard" className="hover:text-[#e4eeea]">Dashboard</Link>
        <span>/</span>
        <Link href="/projects" className="hover:text-[#e4eeea]">Projekte</Link>
        <span>/</span>
        <span className="text-[#e4eeea]">{project.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="outline" className="text-xs text-[#849990] border-[rgba(255,255,255,0.08)] bg-transparent">
              {project.industry}
            </Badge>
            <Badge variant="outline" className="text-xs text-[#849990] border-[rgba(255,255,255,0.08)] bg-transparent">
              {project.region}
            </Badge>
          </div>
        </div>
        <GenerateAnalysisButton projectId={project.id} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projekt-Info */}
        <div className="lg:col-span-1 space-y-4">
          <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-4">
            <h3 className="text-sm font-semibold mb-3 text-[#849990] uppercase tracking-wide">Projektinfos</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[#849990] text-xs mb-0.5">Zielgruppe</dt>
                <dd className="leading-relaxed">{project.targetGroup}</dd>
              </div>
              <div>
                <dt className="text-[#849990] text-xs mb-0.5">Produkt / Dienstleistung</dt>
                <dd className="leading-relaxed">{project.productDesc}</dd>
              </div>
              <div>
                <dt className="text-[#849990] text-xs mb-0.5">Geschäftsidee</dt>
                <dd className="leading-relaxed">{project.businessIdea}</dd>
              </div>
              {project.notes && (
                <div>
                  <dt className="text-[#849990] text-xs mb-0.5">Notizen</dt>
                  <dd className="leading-relaxed">{project.notes}</dd>
                </div>
              )}
            </dl>
          </div>

          {project.competitors.length > 0 && (
            <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-4">
              <h3 className="text-sm font-semibold mb-3 text-[#849990] uppercase tracking-wide">Wettbewerber</h3>
              <ul className="space-y-2">
                {project.competitors.map((c) => (
                  <li key={c.id} className="text-sm">
                    <span className="font-medium">{c.name}</span>
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer"
                        className="block text-xs text-[#72c8ae] hover:underline truncate">
                        {c.url}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Analysen */}
        <div className="lg:col-span-2">
          <h2 className="font-semibold mb-4">Analysen ({project.analyses.length})</h2>

          {project.analyses.length === 0 ? (
            <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-8 text-center">
              <p className="text-sm text-[#849990] mb-4">Noch keine Analysen vorhanden.</p>
              <GenerateAnalysisButton projectId={project.id} />
            </div>
          ) : (
            <div className="space-y-3">
              {project.analyses.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${statusColors[a.status] ?? ""}`}>
                        {statusLabel[a.status] ?? a.status}
                      </span>
                      <span className="text-xs text-[#849990]">
                        {new Date(a.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "short", year: "numeric" })}
                      </span>
                    </div>
                  </div>

                  {a.status === "COMPLETED" && (
                    <LinkButton href={`/analyses/${a.id}`} variant="outline" size="sm">
                      Bericht öffnen →
                    </LinkButton>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
