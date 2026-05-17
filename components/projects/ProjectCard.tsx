import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    industry: string;
    region: string;
    status: string;
    createdAt: Date;
    _count?: { analyses: number };
  };
}

const statusLabel: Record<string, { label: string; color: string }> = {
  ACTIVE:   { label: "Aktiv",     color: "bg-emerald-900/40 text-emerald-400 border-emerald-800/40" },
  ARCHIVED: { label: "Archiviert", color: "bg-zinc-800/60 text-zinc-400 border-zinc-700/40" },
  DRAFT:    { label: "Entwurf",   color: "bg-amber-900/30 text-amber-400 border-amber-800/40" },
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const s = statusLabel[project.status] ?? statusLabel.ACTIVE;

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group p-5 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(114,200,174,0.2)] transition-all duration-200">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-semibold text-sm leading-tight group-hover:text-[#72c8ae] transition-colors line-clamp-2">
            {project.name}
          </h3>
          <span className={`shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${s.color}`}>
            {s.label}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="outline" className="text-[10px] text-[#849990] border-[rgba(255,255,255,0.08)] bg-transparent">
            {project.industry}
          </Badge>
          <Badge variant="outline" className="text-[10px] text-[#849990] border-[rgba(255,255,255,0.08)] bg-transparent">
            {project.region}
          </Badge>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#849990]">
          <span>{project._count?.analyses ?? 0} Analyse{project._count?.analyses !== 1 ? "n" : ""}</span>
          <span>{new Date(project.createdAt).toLocaleDateString("de-DE")}</span>
        </div>
      </div>
    </Link>
  );
}
