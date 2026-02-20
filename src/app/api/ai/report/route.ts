import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { attemptId, score, total, lessonName, subjectName, answers } = await req.json();
  if (!attemptId || typeof score !== "number" || typeof total !== "number") {
    return NextResponse.json({ error: "attemptId, score, total required" }, { status: 400 });
  }
  const student = await prisma.student.findUnique({
    where: { userId: session.id },
  });
  if (!student) {
    return NextResponse.json({ error: "Student profile not found" }, { status: 404 });
  }
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  let report = `Quiz: ${subjectName} - ${lessonName}. Score: ${score}/${total} (${percentage}%). `;
  if (process.env.OPENAI_API_KEY) {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a friendly tutor. In 2-4 short paragraphs, write a progress report for a student after a quiz. Mention performance, strengths, and one specific tip to improve. Use simple, encouraging language. Grade level context may be provided.",
          },
          {
            role: "user",
            content: `Student grade: ${student.grade}. Lesson: ${subjectName} - ${lessonName}. Score: ${score} out of ${total} (${percentage}%). Write a brief progress report.`,
          },
        ],
        max_tokens: 400,
      });
      report = completion.choices[0]?.message?.content ?? report;
    } catch {
      report += "Keep practicing to improve!";
    }
  } else {
    report += "Keep practicing to improve!";
  }
  await prisma.quizAttempt.update({
    where: { id: attemptId },
    data: { report },
  });
  return NextResponse.json({ report, score, total, percentage });
}
