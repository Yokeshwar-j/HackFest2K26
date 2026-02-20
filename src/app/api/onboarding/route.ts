import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession, createSession, setSessionCookie } from "@/lib/auth";
import { prisma } from "@/lib/db";

const schema = z.object({
  fullName: z.string().min(1),
  schoolName: z.string().min(1),
  schoolLocation: z.string().min(1),
  grade: z.number().min(1).max(12),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { fullName, schoolName, schoolLocation, grade } = schema.parse(body);
    await prisma.student.upsert({
      where: { userId: session.id },
      create: {
        userId: session.id,
        fullName,
        schoolName,
        schoolLocation,
        grade,
      },
      update: {
        fullName,
        schoolName,
        schoolLocation,
        grade,
      },
    });
    const token = await createSession(session.id);
    await setSessionCookie(token);
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.errors[0]?.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Onboarding failed." }, { status: 500 });
  }
}
