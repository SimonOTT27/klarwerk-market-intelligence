"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Competitor { name: string; url: string; }

const INDUSTRIES = [
  "Handwerk & Bau", "IT & Software", "Marketing & Medien", "Handel & E-Commerce",
  "Gastronomie & Hotellerie", "Gesundheit & Pflege", "Beratung & Coaching",
  "Bildung & Training", "Logistik & Transport", "Produktion & Industrie", "Sonstiges",
];

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "", industry: "", region: "", targetGroup: "",
    productDesc: "", businessIdea: "", analysisType: "full", notes: "",
  });
  const [competitors, setCompetitors] = useState<Competitor[]>([{ name: "", url: "" }]);

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function addCompetitor() {
    if (competitors.length < 10) setCompetitors((c) => [...c, { name: "", url: "" }]);
  }

  function removeCompetitor(i: number) {
    setCompetitors((c) => c.filter((_, idx) => idx !== i));
  }

  function updateCompetitor(i: number, field: "name" | "url", value: string) {
    setCompetitors((c) => c.map((comp, idx) => idx === i ? { ...comp, [field]: value } : comp));
  }

  function canProceed() {
    if (step === 1) return form.name.length >= 2 && form.industry && form.region;
    if (step === 2) return form.targetGroup.length >= 10 && form.productDesc.length >= 10 && form.businessIdea.length >= 20;
    return true;
  }

  async function handleSubmit() {
    setLoading(true);
    setError("");

    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        competitors: competitors.filter((c) => c.name.trim()),
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Fehler beim Erstellen.");
      return;
    }

    router.push(`/projects/${data.id}`);
  }

  const inputCls = "bg-[rgba(255,255,255,0.04)] border-[rgba(255,255,255,0.08)] focus:border-[rgba(114,200,174,0.4)] text-[#e4eeea] placeholder:text-[#849990]";

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              s < step ? "bg-[#3d9178] text-white" :
              s === step ? "bg-gradient-to-br from-[#27695a] to-[#3d9178] text-white" :
              "bg-[rgba(255,255,255,0.06)] text-[#849990]"
            }`}>{s < step ? "✓" : s}</div>
            {s < 3 && <div className={`h-px w-12 ${s < step ? "bg-[#3d9178]" : "bg-[rgba(255,255,255,0.08)]"}`} />}
          </div>
        ))}
        <span className="ml-2 text-sm text-[#849990]">
          {step === 1 ? "Grundinfos" : step === 2 ? "Projektdetails" : "Wettbewerber & Analyse"}
        </span>
      </div>

      <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.03)] p-6">
        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-950/30 border border-red-900/40 rounded-lg px-3 py-2">{error}</div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold mb-1">Grundinfos</h2>
              <p className="text-sm text-[#849990]">Wie heißt dein Projekt und um welche Branche geht es?</p>
            </div>

            <div className="space-y-2">
              <Label>Projektname *</Label>
              <Input value={form.name} onChange={(e) => set("name", e.target.value)}
                placeholder="z. B. Analyse Handwerksbetrieb Hamburg" className={inputCls} />
            </div>

            <div className="space-y-2">
              <Label>Branche *</Label>
              <select value={form.industry} onChange={(e) => set("industry", e.target.value)}
                className={`w-full rounded-md px-3 py-2 text-sm border ${inputCls}`}>
                <option value="">Bitte wählen...</option>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <Label>Land / Region *</Label>
              <Input value={form.region} onChange={(e) => set("region", e.target.value)}
                placeholder="z. B. Deutschland, Hamburg, Bayern" className={inputCls} />
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold mb-1">Projektdetails</h2>
              <p className="text-sm text-[#849990]">Je mehr Details, desto besser die Analyse.</p>
            </div>

            <div className="space-y-2">
              <Label>Zielgruppe *</Label>
              <Textarea value={form.targetGroup} onChange={(e) => set("targetGroup", e.target.value)}
                placeholder="z. B. Privatkunden im Alter 30–55, die Renovierungen planen und online recherchieren" rows={3}
                className={inputCls} />
            </div>

            <div className="space-y-2">
              <Label>Produkt / Dienstleistung *</Label>
              <Textarea value={form.productDesc} onChange={(e) => set("productDesc", e.target.value)}
                placeholder="Was bietest du an? Was macht es besonders?" rows={3}
                className={inputCls} />
            </div>

            <div className="space-y-2">
              <Label>Geschäftsidee *</Label>
              <Textarea value={form.businessIdea} onChange={(e) => set("businessIdea", e.target.value)}
                placeholder="Beschreibe kurz deine Idee, dein Modell und warum du denkst, dass sie funktioniert." rows={4}
                className={inputCls} />
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold mb-1">Wettbewerber & Analyse</h2>
              <p className="text-sm text-[#849990]">Optional, aber hilfreich für eine bessere Analyse.</p>
            </div>

            <div className="space-y-3">
              <Label>Bekannte Wettbewerber (optional, max. 10)</Label>
              {competitors.map((c, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={c.name} onChange={(e) => updateCompetitor(i, "name", e.target.value)}
                    placeholder="Name" className={`${inputCls} flex-1`} />
                  <Input value={c.url} onChange={(e) => updateCompetitor(i, "url", e.target.value)}
                    placeholder="Website (optional)" className={`${inputCls} flex-1`} />
                  {competitors.length > 1 && (
                    <button onClick={() => removeCompetitor(i)} className="px-2 text-[#849990] hover:text-red-400 transition-colors">✕</button>
                  )}
                </div>
              ))}
              {competitors.length < 10 && (
                <button onClick={addCompetitor} className="text-sm text-[#72c8ae] hover:underline">
                  + Wettbewerber hinzufügen
                </button>
              )}
            </div>

            <div className="space-y-2">
              <Label>Analyseart</Label>
              <div className="flex gap-3">
                {[{ v: "full", l: "Vollanalyse" }, { v: "quick", l: "Schnellcheck" }].map(({ v, l }) => (
                  <label key={v} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="analysisType" value={v} checked={form.analysisType === v}
                      onChange={() => set("analysisType", v)} className="accent-[#3d9178]" />
                    <span className="text-sm">{l}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Weitere Notizen (optional)</Label>
              <Textarea value={form.notes} onChange={(e) => set("notes", e.target.value)}
                placeholder="Sonstige Infos, die die KI wissen sollte..." rows={3}
                className={inputCls} />
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-5 border-t border-[rgba(255,255,255,0.07)]">
          {step > 1 ? (
            <Button variant="outline" onClick={() => setStep(step - 1)}
              className="border-[rgba(255,255,255,0.1)] bg-transparent text-[#849990] hover:text-[#e4eeea]">
              ← Zurück
            </Button>
          ) : <div />}

          {step < 3 ? (
            <Button onClick={() => setStep(step + 1)} disabled={!canProceed()}
              className="bg-gradient-to-r from-[#27695a] to-[#3d9178] text-white border-0 hover:opacity-90 disabled:opacity-40">
              Weiter →
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading}
              className="bg-gradient-to-r from-[#27695a] to-[#3d9178] text-white border-0 hover:opacity-90">
              {loading ? "Wird gespeichert..." : "Projekt erstellen"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
