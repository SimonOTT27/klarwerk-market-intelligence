import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { renderToBuffer } from "@react-pdf/renderer";
import { createElement, type ReactElement } from "react";
import { AnalysisPdfDocument } from "@/components/pdf/AnalysisPdfDocument";
import type { AnalysisResult } from "@/types/analysis";
import type { DocumentProps } from "@react-pdf/renderer";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });

  const { id } = await params;

  const analysis = await prisma.analysis.findFirst({
    where: { id, project: { userId: session.user.id }, status: "COMPLETED" },
    include: { project: true },
  });

  if (!analysis || !analysis.result) {
    return NextResponse.json({ error: "Analyse nicht gefunden oder nicht abgeschlossen" }, { status: 404 });
  }

  const buffer = await renderToBuffer(
    createElement(AnalysisPdfDocument, {
      result: analysis.result as unknown as AnalysisResult,
      projectName: analysis.project.name,
      createdAt: analysis.createdAt.toISOString(),
    }) as ReactElement<DocumentProps>
  );

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="klarwerk-analyse-${id.slice(0, 8)}.pdf"`,
    },
  });
}
