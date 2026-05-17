import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateAnalysis, type AnalysisInput } from "@/lib/ai";

// Rate Limit: max 5 Analysen pro Stunde pro Nutzer (In-Memory, reicht für MVP)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(userId: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(userId);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + 3600_000 });
    return true;
  }

  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
  }

  const userId = session.user.id;

  if (!checkRateLimit(userId)) {
    return NextResponse.json(
      { error: "Zu viele Analysen. Bitte warte eine Stunde." },
      { status: 429 }
    );
  }

  const { projectId } = await req.json();
  if (!projectId) {
    return NextResponse.json({ error: "projectId fehlt" }, { status: 422 });
  }

  // Projekt laden + Eigentümer prüfen
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
    include: { competitors: true },
  });

  if (!project) {
    return NextResponse.json({ error: "Projekt nicht gefunden" }, { status: 404 });
  }

  // Analyse-Eintrag anlegen
  const analysis = await prisma.analysis.create({
    data: {
      projectId,
      status: "PROCESSING",
      inputData: {
        name: project.name,
        industry: project.industry,
        region: project.region,
        targetGroup: project.targetGroup,
        productDesc: project.productDesc,
        businessIdea: project.businessIdea,
        analysisType: project.analysisType,
        notes: project.notes,
        competitors: project.competitors.map((c) => ({
          name: c.name, url: c.url, notes: c.notes,
        })),
      },
    },
  });

  // Claude API asynchron aufrufen (fire & forget — Seite pollt den Status)
  runAnalysis(analysis.id, project as AnalysisInput & { competitors: { name: string; url: string | null; notes: string | null }[] });

  return NextResponse.json({ analysisId: analysis.id, status: "processing" }, { status: 202 });
}

async function runAnalysis(
  analysisId: string,
  project: AnalysisInput & { competitors: { name: string; url: string | null; notes: string | null }[] }
) {
  try {
    const input: AnalysisInput = {
      name: project.name,
      industry: project.industry,
      region: project.region,
      targetGroup: project.targetGroup,
      productDesc: project.productDesc,
      businessIdea: project.businessIdea,
      analysisType: project.analysisType,
      notes: project.notes ?? undefined,
      competitors: project.competitors.map((c) => ({
        name: c.name,
        url: c.url ?? undefined,
        notes: c.notes ?? undefined,
      })),
    };

    const { result, tokensUsed, modelUsed } = await generateAnalysis(input);

    await prisma.analysis.update({
      where: { id: analysisId },
      data: { status: "COMPLETED", result: result as object, tokensUsed, modelUsed },
    });

    // Analysezähler hochzählen
    await prisma.user.updateMany({
      where: { projects: { some: { analyses: { some: { id: analysisId } } } } },
      data: { analysisCount: { increment: 1 } },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unbekannter Fehler";
    await prisma.analysis.update({
      where: { id: analysisId },
      data: { status: "FAILED", errorMessage: msg },
    });
  }
}
