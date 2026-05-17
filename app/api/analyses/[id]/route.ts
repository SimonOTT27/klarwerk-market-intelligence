import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });

  const { id } = await params;

  const analysis = await prisma.analysis.findFirst({
    where: {
      id,
      project: { userId: session.user.id },
    },
    include: { project: true },
  });

  if (!analysis) return NextResponse.json({ error: "Nicht gefunden" }, { status: 404 });
  return NextResponse.json(analysis);
}
