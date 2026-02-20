import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { prisma } from "./db";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "ai-tutor-secret-change-in-production"
);
const COOKIE_NAME = "ai-tutor-session";

export type SessionUser = {
  id: string;
  email: string;
  name: string | null;
  hasProfile: boolean;
  grade?: number;
};

export async function createSession(userId: string): Promise<string> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { studentProfile: true },
  });
  if (!user) throw new Error("User not found");
  const token = await new SignJWT({
    sub: user.id,
    email: user.email,
    name: user.name,
    hasProfile: !!user.studentProfile,
    grade: user.studentProfile?.grade,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(JWT_SECRET);
  return token;
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return {
      id: payload.sub!,
      email: payload.email as string,
      name: (payload.name as string) ?? null,
      hasProfile: !!payload.hasProfile,
      grade: payload.grade as number | undefined,
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
