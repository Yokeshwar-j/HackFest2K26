import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { message } = await req.json();
  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "message required" }, { status: 400 });
  }
  const grade = session.grade ?? 10;
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      reply: "I'm your AI tutor. Please set OPENAI_API_KEY to enable answers. You can ask doubts related to your grade " + grade + " syllabus.",
    });
  }
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a friendly AI tutor for Tamil Nadu State Board (Samacheer Kalvi). The student is in grade ${grade}. Answer their doubts clearly and at an appropriate level for their grade. Use simple language, examples, and short explanations. If the question is outside syllabus, still help kindly and suggest checking the textbook.`,
        },
        { role: "user", content: message },
      ],
      max_tokens: 600,
    });
    const reply = completion.choices[0]?.message?.content ?? "I couldn't generate a response. Please try again.";
    return NextResponse.json({ reply });
  } catch (e) {
    return NextResponse.json(
      { reply: "Sorry, I'm unable to answer right now. Please check your connection and try again." },
      { status: 500 }
    );
  }
}
