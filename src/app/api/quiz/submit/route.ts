import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const student = await prisma.student.findUnique({
    where: { userId: session.id },
  });
  if (!student) {
    return NextResponse.json({ error: "Student profile not found" }, { status: 404 });
  }
  const { lessonId, subjectName, lessonName, score, total, answers } = await req.json();
  if (!lessonId || typeof score !== "number" || typeof total !== "number") {
    return NextResponse.json({ error: "lessonId, score, total required" }, { status: 400 });
  }
  const attempt = await prisma.quizAttempt.create({
    data: {
      studentId: student.id,
      lessonId,
      subjectName: subjectName ?? "Subject",
      lessonName: lessonName ?? "Lesson",
      score,
      total,
      answers: typeof answers === "string" ? answers : JSON.stringify(answers ?? {}),
    },
  });
  return NextResponse.json({ attemptId: attempt.id, score, total });
}
