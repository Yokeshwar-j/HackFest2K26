import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const student = await prisma.student.findUnique({
    where: { userId: session.id },
    include: {
      quizAttempts: {
        orderBy: { createdAt: "desc" },
        take: 100,
      },
    },
  });
  if (!student) {
    return NextResponse.json({ attempts: [] });
  }
  const attempts = student.quizAttempts.map((a) => ({
    id: a.id,
    lessonName: a.lessonName,
    subjectName: a.subjectName,
    score: a.score,
    total: a.total,
    createdAt: a.createdAt.toISOString(),
    report: a.report,
  }));
  return NextResponse.json({ attempts });
}
