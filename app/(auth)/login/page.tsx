"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);

    if (result?.error) {
      setError("E-Mail oder Passwort falsch.");
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  }

  return (
    <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-8">
      <h2 className="text-xl font-bold tracking-tight mb-1">Einloggen</h2>
      <p className="text-sm text-[#849990] mb-6">Melde dich mit deiner E-Mail-Adresse an.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="text-sm text-red-400 bg-red-950/30 border border-red-900/40 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium text-[#c8ddd6]">E-Mail</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="deine@email.de"
            required
            className="w-full h-10 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 text-sm text-[#e4eeea] placeholder-[#4a6b60] outline-none focus:border-[rgba(114,200,174,0.4)] transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium text-[#c8ddd6]">Passwort</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full h-10 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 text-sm text-[#e4eeea] placeholder-[#4a6b60] outline-none focus:border-[rgba(114,200,174,0.4)] transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-10 rounded-lg bg-gradient-to-r from-[#27695a] to-[#3d9178] text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity mt-2"
        >
          {loading ? "Anmelden…" : "Anmelden"}
        </button>
      </form>

      <p className="text-sm text-[#849990] text-center mt-5">
        Noch kein Konto?{" "}
        <Link href="/register" className="text-[#72c8ae] hover:underline">
          Kostenlos registrieren
        </Link>
      </p>
    </div>
  );
}
