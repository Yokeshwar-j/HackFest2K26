import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getLesson } from "@/lib/syllabus";
import OpenAI from "openai";

function getFallbackStudy(lessonInfo: { subject: { name: string }; lesson: { name: string } }, grade: number) {
  return `# ${lessonInfo.lesson.name}\n\n**Subject:** ${lessonInfo.subject.name}  \n**Grade:** ${grade}\n\n## Key Points\n\n- Study the chapter from your Tamil Nadu State Board (Samacheer Kalvi) textbook.\n- Note important definitions and examples given in the lesson.\n- Practice the exercises at the end of the chapter.\n- Revise key terms and concepts before the quiz.\n\n## Summary\n\nThis lesson covers topics from **${lessonInfo.subject.name}**. Focus on understanding the main ideas and practising with the exercises in your textbook.`;
}

async function generateWithAI(
  client: OpenAI,
  model: string,
  lessonInfo: { subject: { name: string }; lesson: { name: string } },
  grade: number
): Promise<string> {
  const completion = await client.chat.completions.create({
    model,
    messages: [
      {
        role: "system",
        content: `You are an expert Tamil Nadu State Board (Samacheer Kalvi) tutor. Create easy-to-understand study material for a student in grade ${grade}. Use simple language, bullet points, examples, and short paragraphs. Output in Markdown only.`,
      },
      {
        role: "user",
        content: `Create comprehensive but easy study material for this lesson: Subject: ${lessonInfo.subject.name}, Lesson: ${lessonInfo.lesson.name}. Cover key concepts, definitions, and 2-3 examples. Keep it suitable for grade ${grade}.`,
      },
    ],
    max_tokens: 2000,
  });
  return completion.choices[0]?.message?.content?.trim() ?? "";
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.hasProfile || session.grade == null) {
    return NextResponse.json({ error: "Unauthorized or complete onboarding first" }, { status: 401 });
  }
  let lessonId: string;
  try {
    const body = await req.json();
    lessonId = body?.lessonId;
  } catch {
    return NextResponse.json({ error: "lessonId required" }, { status: 400 });
  }
  if (!lessonId) {
    return NextResponse.json({ error: "lessonId required" }, { status: 400 });
  }
  const lessonInfo = getLesson(session.grade, lessonId);
  if (!lessonInfo) {
    return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
  }

  const grade = session.grade;
  const fallback = getFallbackStudy(lessonInfo, grade);
  const payload = { subject: lessonInfo.subject.name, lesson: lessonInfo.lesson.name };

  let content = "";

  if (process.env.OPENAI_API_KEY?.trim()) {
    try {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      content = await generateWithAI(openai, "gpt-4o-mini", lessonInfo, grade);
    } catch {
      content = "";
    }
  }

  if (!content && process.env.GROQ_API_KEY?.trim()) {
    try {
      const groq = new OpenAI({
        apiKey: process.env.GROQ_API_KEY,
        baseURL: "https://api.groq.com/openai/v1",
      });
      content = await generateWithAI(groq, "llama-3.1-8b-instant", lessonInfo, grade);
    } catch {
      content = content || "";
    }
  }

  return NextResponse.json({ content: content || fallback, ...payload });
}
