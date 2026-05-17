import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { CreateProjectSchema } from "@/lib/validations/project";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });

  const projects = await prisma.project.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: { select: { analyses: true } },
      competitors: true,
    },
  });

  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });

  const body = await req.json();
  const parsed = CreateProjectSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Ungültige Eingaben", details: parsed.error.flatten() }, { status: 422 });
  }

  const { competitors, ...projectData } = parsed.data;

  const project = await prisma.project.create({
    data: {
      ...projectData,
      userId: session.user.id,
      competitors: {
        create: competitors.map((c) => ({
          name: c.name,
          url: c.url || null,
          notes: c.notes || null,
        })),
      },
    },
    include: { competitors: true },
  });

  return NextResponse.json(project, { status: 201 });
}
