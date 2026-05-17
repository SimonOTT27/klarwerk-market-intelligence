import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { LinkButton } from "@/components/ui/link-button";
import ProjectCard from "@/components/projects/ProjectCard";
import EmptyState from "@/components/common/EmptyState";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session!.user!.id!;

  const [projects, analysisCount] = await Promise.all([
    prisma.project.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      take: 6,
      include: { _count: { select: { analyses: true } } },
    }),
    prisma.analysis.count({
      where: { project: { userId } },
    }),
  ]);

  const firstName = session?.user?.name?.split(" ")[0] ?? "dort";

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Hallo, {firstName} 👋</h1>
          <p className="text-sm text-[#849990] mt-1">Deine Marktanalyse-Übersicht</p>
        </div>
        <LinkButton href="/projects/new">+ Neue Analyse</LinkButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Projekte", value: projects.length },
          { label: "Analysen gesamt", value: analysisCount },
          { label: "Aktueller Plan", value: "Free" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-4">
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-[#849990] mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Projekte */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">Letzte Projekte</h2>
        {projects.length > 0 && (
          <Link href="/projects" className="text-sm text-[#72c8ae] hover:underline">
            Alle anzeigen →
          </Link>
        )}
      </div>

      {projects.length === 0 ? (
        <EmptyState
          title="Noch keine Projekte"
          description="Erstelle deine erste Marktanalyse. Es dauert nur wenige Minuten."
          actionLabel="Erste Analyse erstellen"
          actionHref="/projects/new"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
