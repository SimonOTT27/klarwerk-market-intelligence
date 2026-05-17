import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AccountPage() {
  const session = await auth();
  const user = await prisma.user.findUnique({
    where: { id: session!.user!.id! },
    select: { email: true, name: true, plan: true, analysisCount: true, createdAt: true },
  });

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold tracking-tight mb-8">Konto</h1>

      <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-6 space-y-5">
        <div>
          <p className="text-xs text-[#849990] uppercase tracking-wide mb-1">Name</p>
          <p className="font-medium">{user?.name ?? "–"}</p>
        </div>
        <div>
          <p className="text-xs text-[#849990] uppercase tracking-wide mb-1">E-Mail</p>
          <p className="font-medium">{user?.email}</p>
        </div>
        <div>
          <p className="text-xs text-[#849990] uppercase tracking-wide mb-1">Aktueller Plan</p>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-900/40 text-emerald-400 border border-emerald-800/40">
            {user?.plan ?? "FREE"}
          </span>
        </div>
        <div>
          <p className="text-xs text-[#849990] uppercase tracking-wide mb-1">Analysen erstellt</p>
          <p className="font-medium">{user?.analysisCount ?? 0}</p>
        </div>
        <div>
          <p className="text-xs text-[#849990] uppercase tracking-wide mb-1">Mitglied seit</p>
          <p className="font-medium">
            {user?.createdAt.toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" })}
          </p>
        </div>
      </div>

      <p className="text-sm text-[#849990] mt-6 text-center">
        Upgrade-Optionen folgen in einer späteren Version.
      </p>
    </div>
  );
}
