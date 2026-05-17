import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

const HUB_URL = process.env.HUB_URL ?? "https://klarwerk-digital.de";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) redirect("/login");

  const plan = (session.user as { plan?: string }).plan ?? "FREE";
  const isFree = plan === "FREE";

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar session={session} />
        {isFree && (
          <div className="flex items-center justify-between gap-4 px-5 py-2.5 bg-[rgba(61,145,120,0.08)] border-b border-[rgba(61,145,120,0.15)] text-sm">
            <p className="text-[#849990]">
              Du nutzt den <span className="text-[#e4eeea] font-medium">Free-Plan</span> — 2 Analysen kostenlos.
            </p>
            <Link
              href={`${HUB_URL}/pricing`}
              className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r from-[#27695a] to-[#3d9178] text-white hover:opacity-90 transition-opacity"
            >
              Upgrade →
            </Link>
          </div>
        )}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
