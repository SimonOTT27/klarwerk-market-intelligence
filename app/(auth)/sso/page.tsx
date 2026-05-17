"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function SSOPage() {
  const params = useSearchParams();
  const router = useRouter();
  const called = useRef(false);

  useEffect(() => {
    if (called.current) return;
    called.current = true;

    const token = params.get("token");
    if (!token) {
      router.replace("/login");
      return;
    }

    signIn("sso", { token, redirect: false }).then((result) => {
      if (result?.ok) {
        router.replace("/dashboard");
      } else {
        router.replace("/login?error=sso");
      }
    });
  }, [params, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <svg className="animate-spin w-8 h-8 text-[#3d9178]" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
      </svg>
      <p className="text-sm text-[#849990]">Anmelden über Klarwerk Hub…</p>
    </div>
  );
}
