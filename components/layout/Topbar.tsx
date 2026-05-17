"use client";

import { signOut } from "next-auth/react";
import { Session } from "next-auth";

export default function Topbar({ session }: { session: Session }) {
  const initials = session.user?.name
    ? session.user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : session.user?.email?.[0]?.toUpperCase() ?? "?";

  return (
    <header className="h-14 border-b border-[rgba(255,255,255,0.07)] flex items-center justify-between px-6 shrink-0">
      <div />
      <div className="flex items-center gap-3">
        <span className="text-sm text-[#849990]">
          {session.user?.name ?? session.user?.email}
        </span>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#27695a] to-[#3d9178] flex items-center justify-center text-xs font-bold text-white">
          {initials}
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="text-sm text-[#849990] hover:text-[#e4eeea] transition-colors"
        >
          Abmelden
        </button>
      </div>
    </header>
  );
}
