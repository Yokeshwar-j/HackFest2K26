# AI Tutor – Tamil Nadu State Board

An AI-powered tutor app for Tamil Nadu State Board (Samacheer Kalvi) students (Grades 1–12). Features login, onboarding, subjects/lessons, AI study materials, auto-generated quizzes (15 per lesson), progress reports, statistics, and a grade-level chatbot.

## Features

- **Auth**: Email/password sign up & sign in (DB-backed). Placeholders for Google/GitHub.
- **Onboarding**: Student name, school name, school location, grade (1–12).
- **Syllabus**: Tamil Nadu State Board structure by grade – subjects and lessons.
- **Study materials**: AI-generated easy study content per lesson (OpenAI API).
- **Quizzes**: 15 AI-generated MCQs per lesson (OpenAI or **Groq**; or lesson-specific procedural fallback if no key).
- **Progress**: AI-generated report after each quiz; stats page with history and averages.
- **Chatbot**: Grade-aware AI tutor for clearing doubts (OpenAI API).

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment**

   Create `.env` in the project root:

   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-secret-key-change-in-production"
   OPENAI_API_KEY="sk-your-openai-api-key"
   GROQ_API_KEY="gsk_your-groq-api-key"
   ```

   - `DATABASE_URL`: SQLite path (default `file:./dev.db`).
   - `JWT_SECRET`: Any long random string for session signing.
   - `OPENAI_API_KEY`: From [OpenAI](https://platform.openai.com/api-keys). Used for study materials, quizzes, reports, chatbot.
   - `GROQ_API_KEY`: (Optional) From [Groq Console](https://console.groq.com) (free tier). If set, **quizzes** use Groq when OpenAI is not set. If neither key is set, quizzes still work via a lesson-specific procedural generator.

3. **Database**

   ```bash
   npx prisma db push
   ```

   This creates/updates the SQLite DB and Prisma client.

4. **Run**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). Sign up, complete onboarding, then use Subjects → Lesson → Study & Quiz, and My Progress / chatbot.

## Scripts

- `npm run dev` – Start dev server
- `npm run build` – Build (runs `prisma generate` then Next.js build)
- `npm run start` – Start production server
- `npm run db:push` – Apply Prisma schema to DB
- `npm run db:studio` – Open Prisma Studio

## Tech

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS** for UI
- **Prisma** + **SQLite** for users, students, quiz attempts
- **OpenAI API** for study content, quiz generation, reports, chatbot
- **JWT** (jose) in httpOnly cookie for sessions

## Adding OAuth (Google/GitHub)

Use NextAuth.js or similar with the same `User` table (e.g. `provider`, `passwordHash` nullable). Call the same onboarding flow when `hasProfile` is false after first login.
