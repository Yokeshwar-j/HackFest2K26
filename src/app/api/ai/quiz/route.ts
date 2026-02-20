import OpenAI from "openai";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getLesson } from "@/lib/syllabus";

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function getAIClient(): { client: OpenAI; model: string } | null {
  if (process.env.GROQ_API_KEY?.trim()) {
    return {
      client: new OpenAI({
        apiKey: process.env.GROQ_API_KEY,
        baseURL: "https://api.groq.com/openai/v1",
      }),
      model: "llama-3.1-8b-instant",
    };
  }
  if (process.env.OPENAI_API_KEY?.trim()) {
    return {
      client: new OpenAI({ apiKey: process.env.OPENAI_API_KEY }),
      model: "gpt-4o-mini",
    };
  }
  return null;
}

async function generateQuizWithAI(
  client: OpenAI,
  model: string,
  lessonInfo: { subject: { name: string }; lesson: { name: string } },
  grade: number,
  count: number
): Promise<QuizQuestion[]> {
  const numQuestions = Math.min(Math.max(count || 15, 5), 20);
  const completion = await client.chat.completions.create({
    model,
    messages: [
      {
        role: "system",
        content:
          "You are an expert Tamil Nadu State Board (Samacheer Kalvi) school tutor. Generate exam-style multiple-choice questions that strictly follow the Tamil Nadu syllabus for the given subject, lesson and grade. Never ask meta-questions (like which subject is this, what is the lesson name, what should you revise). Each question must test a concrete concept, fact, definition, formula, event, or example that would reasonably appear in that lesson for that grade. Respond ONLY with a valid JSON array, no extra text.",
      },
      {
        role: "user",
        content: `Grade: ${grade}
Board: Tamil Nadu State Board (Samacheer Kalvi)
Subject: ${lessonInfo.subject.name}
Lesson: ${lessonInfo.lesson.name}

Generate exactly ${numQuestions} multiple-choice questions (MCQs) for this lesson.

Requirements for each question:
- Ask about an actual concept, fact, definition, formula, or event from this lesson as per Tamil Nadu syllabus.
- Difficulty should match Grade ${grade}.
- Each question must have exactly 4 options.
- Only ONE option is correct.

Output format (JSON only, no markdown, no explanation):
[{\"question\":\"...\",\"options\":[\"option1\",\"option2\",\"option3\",\"option4\"],\"correctIndex\":0}]`,
      },
    ],
    max_tokens: 4000,
  });

  const raw = completion.choices[0]?.message?.content ?? "[]";
  const cleaned = raw.replace(/```json?\s*|\s*```/g, "").trim();

  let parsed: any;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  const questions: QuizQuestion[] = parsed.slice(0, numQuestions).map((q: any, i: number) => {
    const opts = Array.isArray(q.options) ? q.options.map((o: any) => String(o).trim()) : [];
    const safeOptions = opts.length === 4 ? opts : ["Option A", "Option B", "Option C", "Option D"];
    const idx = typeof q.correctIndex === "number" ? Math.max(0, Math.min(3, q.correctIndex)) : 0;
    return {
      id: `q-${i + 1}`,
      question: String(q.question ?? "Question").trim(),
      options: safeOptions,
      correctIndex: idx,
    };
  });

  return questions;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.hasProfile || session.grade == null) {
    return NextResponse.json({ error: "Unauthorized or complete onboarding first" }, { status: 401 });
  }
  const { lessonId, count = 15 } = await req.json();
  if (!lessonId) {
    return NextResponse.json({ error: "lessonId required" }, { status: 400 });
  }
  const lessonInfo = getLesson(session.grade, lessonId);
  if (!lessonInfo) {
    return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
  }
  const numQuestions = Math.min(Math.max(Number(count) || 15, 5), 20);

  const aiConfig = getAIClient();
  if (aiConfig) {
    try {
      const questions = await generateQuizWithAI(aiConfig.client, aiConfig.model, lessonInfo, session.grade, numQuestions);
      if (questions.length > 0) {
        return NextResponse.json({ questions });
      }
    } catch {
      // fall through to procedural fallback
    }
  }

  const questions = getProceduralQuiz(lessonInfo, session.grade, numQuestions);
  return NextResponse.json({ questions });
}

function getLessonContentHint(subjectName: string, lessonName: string): string {
  const ln = lessonName.toLowerCase();
  const hints: Record<string, string> = {
    history: "Past events, dates, and civilizations",
    geography: "Places, maps, and physical features",
    civics: "Government, rights, and citizenship",
    economics: "Money, trade, and resources",
    algebra: "Equations, variables, and expressions",
    geometry: "Shapes, angles, and measurements",
    physics: "Forces, motion, and energy",
    chemistry: "Elements, compounds, and reactions",
    biology: "Living things and life processes",
    prose: "Stories, passages, and comprehension",
    poetry: "Poems, rhyme, and meaning",
    grammar: "Rules of language and sentences",
    "environmental science": "Nature, conservation, and our surroundings",
    tamil: "Tamil language and literature",
    english: "English language and comprehension",
    mathematics: "Numbers, operations, and problem-solving",
    science: "Experiments and scientific concepts",
    "social science": "Society, history, and the world",
  };
  for (const [key, hint] of Object.entries(hints)) {
    if (ln.includes(key)) return hint;
  }
  return "Key concepts and content from this chapter";
}

function getSubjectDistractors(subjectName: string): string[] {
  const m: Record<string, string[]> = {
    "Social Science": ["Geography", "Civics", "Economics", "History"],
    "Science": ["Physics", "Chemistry", "Biology", "Scientific method"],
    "Mathematics": ["Algebra", "Geometry", "Arithmetic", "Statistics"],
    "English": ["Grammar", "Literature", "Comprehension", "Writing"],
    "Tamil": ["இலக்கணம்", "இலக்கியம்", "படிப்பு", "எழுத்து"],
    "Environmental Science": ["Plants and animals", "Water and air", "Health", "Our environment"],
    "Physics": ["Mechanics", "Optics", "Electromagnetism", "Thermodynamics"],
    "Chemistry": ["Organic", "Inorganic", "Physical chemistry", "Reactions"],
    "Biology": ["Cell biology", "Genetics", "Ecology", "Human body"],
    "Accountancy": ["Financial accounting", "Cost accounting", "Auditing", "Taxation"],
    "Commerce": ["Business studies", "Marketing", "Finance", "Economics"],
    "Economics": ["Microeconomics", "Macroeconomics", "Indian economy", "Statistics"],
  };
  for (const [key, opts] of Object.entries(m)) {
    if (subjectName.toLowerCase().includes(key.toLowerCase())) return opts;
  }
  return ["Topic A", "Topic B", "Topic C", "Topic D"];
}

function getProceduralQuiz(
  lessonInfo: { subject: { name: string }; lesson: { name: string } },
  grade: number,
  count: number
): QuizQuestion[] {
  const { subject, lesson } = lessonInfo;
  const sub = subject.name;
  const les = lesson.name;
  const distractors = getSubjectDistractors(sub);
  const d1 = distractors[0] ?? "Option A";
  const d2 = distractors[1] ?? "Option B";
  const d3 = distractors[2] ?? "Option C";
  const contentHint = getLessonContentHint(sub, les);
  const templates: Array<{ q: string; opts: string[]; correct: number }> = [
    { q: `A key concept in the lesson "${les}" (${sub}) is:`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `In "${les}", students learn about:`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `Which of these is part of "${les}" in ${sub}?`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `The lesson "${les}" in Grade ${grade} ${sub} includes:`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `What does the chapter "${les}" teach?`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `In ${sub}, the chapter "${les}" deals with:`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `Which topic is studied in "${les}"?`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `Grade ${grade} "${les}" content includes:`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `The "${les}" lesson covers:`, opts: [contentHint, d1, d2, d3], correct: 0 },
    { q: `Students learn in "${les}" (${sub}):`, opts: [contentHint, d1, d2, d3], correct: 0 },
  ];
  const shuffledTemplates = shuffle([...templates]);
  const result: QuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const t = shuffledTemplates[i % shuffledTemplates.length];
    const options = [...t.opts];
    while (options.length < 4) options.push("Other");
    const correctAnswer = options[t.correct];
    const shuffledOpts = shuffle(options);
    const correctIndex = shuffledOpts.indexOf(correctAnswer);
    result.push({
      id: `q-${i + 1}`,
      question: t.q,
      options: shuffledOpts,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
    });
  }
  return result;
}
