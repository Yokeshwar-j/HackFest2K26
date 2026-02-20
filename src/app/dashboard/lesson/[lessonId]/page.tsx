"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getLesson } from "@/lib/syllabus";

export default function LessonPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;
  const [grade, setGrade] = useState<number | null>(null);
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user?.grade) setGrade(data.user.grade);
      });
  }, []);

  useEffect(() => {
    if (grade == null) return;
    const info = getLesson(grade, lessonId);
    if (!info) {
      setError("Lesson not found");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    setContent(null);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);
    fetch("/api/ai/study", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId }),
      signal: controller.signal,
    })
      .then((r) => r.json())
      .then((data) => {
        const text = data.content ?? data.fallback;
        if (text) {
          setContent(text);
          setError("");
        } else {
          setError(data.error ?? "Could not load study material");
        }
      })
      .catch((err) => {
        if (err.name === "AbortError") {
          setError("Request took too long. Please try again.");
        } else {
          setError("Failed to load study material. Please try again.");
        }
      })
      .finally(() => {
        clearTimeout(timeoutId);
        setLoading(false);
      });
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [grade, lessonId]);

  if (grade == null) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-slate-500">Loading...</div>
      </div>
    );
  }

  const info = getLesson(grade, lessonId);
  if (!info) {
    return (
      <div className="py-12 text-center text-slate-600">
        Lesson not found. <Link href="/dashboard/subjects" className="text-indigo-600 underline">Back to subjects</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Link href="/dashboard/subjects" className="hover:text-indigo-600">Subjects</Link>
        <span>/</span>
        <Link href={`/dashboard/subjects/${encodeURIComponent(info.subject.id)}`} className="hover:text-indigo-600">{info.subject.name}</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">{info.lesson.name}</span>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-800">{info.lesson.name}</h1>
        <Link
          href={`/dashboard/quiz/${encodeURIComponent(lessonId)}`}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
        >
          Take Quiz (15 questions)
        </Link>
      </div>
      <div className="rounded-2xl bg-white border border-slate-200 shadow-soft p-6 md:p-8">
        {loading && (
          <div className="flex items-center gap-2 text-slate-500">
            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating study material...
          </div>
        )}
        {error && (
          <div className="space-y-2">
            <p className="text-red-600">{error}</p>
            <button
              type="button"
              onClick={() => {
                setError("");
                setContent(null);
                setLoading(true);
                fetch("/api/ai/study", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ lessonId }),
                })
                  .then((r) => r.json())
                  .then((data) => {
                    const text = data.content ?? data.fallback;
                    if (text) {
                      setContent(text);
                      setError("");
                    } else {
                      setError(data.error ?? "Could not load study material");
                    }
                  })
                  .catch(() => setError("Failed to load study material. Please try again."))
                  .finally(() => setLoading(false));
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
            >
              Try again
            </button>
          </div>
        )}
        {content && !loading && (
          <div
            className="markdown-content prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{
              __html: content
                .replace(/^### (.*)$/gm, "<h3>$1</h3>")
                .replace(/^## (.*)$/gm, "<h2>$1</h2>")
                .replace(/^# (.*)$/gm, "<h1>$1</h1>")
                .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                .replace(/^- (.*)$/gm, "<li>$1</li>")
                .replace(/\n/g, "<br/>"),
            }}
          />
        )}
        {content && (
          <div className="mt-6 pt-6 border-t border-slate-200">
            <p className="text-slate-600 text-sm mb-2">Ready to test yourself?</p>
            <Link
              href={`/dashboard/quiz/${encodeURIComponent(lessonId)}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
            >
              Take Quiz (15 questions)
            </Link>
            <p className="text-slate-500 text-xs mt-2">You can retake this quiz anytime; new questions are generated each time.</p>
          </div>
        )}
      </div>
    </div>
  );
}
