"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getLesson } from "@/lib/syllabus";

type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export default function QuizPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;
  const [grade, setGrade] = useState<number | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [total, setTotal] = useState(0);
  const [report, setReport] = useState("");
  const [reportLoading, setReportLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user?.grade) setGrade(data.user.grade);
      });
  }, []);

  const fetchQuiz = useCallback(() => {
    if (grade == null) return;
    setLoading(true);
    setQuestions([]);
    setTotal(0);
    fetch("/api/ai/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, count: 15 }),
    })
      .then((r) => {
        if (!r.ok) return r.json().then((d) => Promise.reject(new Error(d.error ?? "Failed to load quiz")));
        return r.json();
      })
      .then((data) => {
        const qs = Array.isArray(data.questions) ? data.questions : [];
        setQuestions(qs);
        setTotal(qs.length);
        if (qs.length === 0) {
          setLoadError("No questions received. Please retry.");
        } else {
          setLoadError("");
        }
      })
      .catch((err) => {
        setQuestions([]);
        setTotal(0);
        setLoadError(err?.message ?? "Failed to load quiz. Please retry.");
      })
      .finally(() => setLoading(false));
  }, [grade, lessonId]);

  useEffect(() => {
    if (grade == null) return;
    fetchQuiz();
  }, [grade, lessonId, fetchQuiz]);

  const info = grade != null ? getLesson(grade, lessonId) : null;

  function handleAnswer(qId: string, optionIndex: number) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  }

  async function handleSubmit() {
    if (submitted || questions.length === 0) return;
    const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    setScore(correct);
    setSubmitted(true);
    const res = await fetch("/api/quiz/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lessonId,
        subjectName: info?.subject.name ?? "Subject",
        lessonName: info?.lesson.name ?? "Lesson",
        score: correct,
        total: questions.length,
        answers,
      }),
    });
    const data = await res.json();
    if (data.attemptId) {
      setAttemptId(data.attemptId);
      setReportLoading(true);
      fetch("/api/ai/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attemptId: data.attemptId,
          score: correct,
          total: questions.length,
          lessonName: info?.lesson.name,
          subjectName: info?.subject.name,
          answers,
        }),
      })
        .then((r) => r.json())
        .then((d) => setReport(d.report ?? ""))
        .finally(() => setReportLoading(false));
    }
  }

  if (grade == null) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-slate-500">Loading...</div>
      </div>
    );
  }

  if (!info) {
    return (
      <div className="py-12 text-center text-slate-600">
        Lesson not found. <Link href="/dashboard/subjects" className="text-indigo-600 underline">Back</Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 gap-2 text-slate-500">
        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        Generating quiz...
      </div>
    );
  }

  if (!loading && questions.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Link href="/dashboard/subjects" className="hover:text-indigo-600">Subjects</Link>
          <span>/</span>
          <Link href={`/dashboard/lesson/${encodeURIComponent(lessonId)}`} className="hover:text-indigo-600">{info?.lesson.name}</Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">Quiz</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 shadow-soft p-8 text-center">
          <p className="text-slate-600 mb-2">{loadError || "Quiz could not be loaded."}</p>
          <p className="text-slate-500 text-sm mb-4">Each time you take a quiz, new questions are generated.</p>
          <button
            type="button"
            onClick={() => fetchQuiz()}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (submitted && score != null) {
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="rounded-2xl bg-white border border-slate-200 shadow-soft p-6 text-center">
          <h1 className="text-2xl font-bold text-slate-800">Quiz Complete</h1>
          <p className="text-slate-600 mt-1">{info.subject.name} – {info.lesson.name}</p>
          <div className="mt-6 inline-flex flex-col items-center gap-1 px-8 py-4 rounded-2xl bg-indigo-50">
            <span className="text-4xl font-bold text-indigo-600">{score} / {total}</span>
            <span className="text-slate-600">{percentage}%</span>
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 shadow-soft p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Progress Report</h2>
          {reportLoading && <p className="text-slate-500">Generating report...</p>}
          {report && <div className="text-slate-700 whitespace-pre-wrap">{report}</div>}
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href={`/dashboard/lesson/${encodeURIComponent(lessonId)}`}
            className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition"
          >
            Back to lesson
          </Link>
          <Link
            href={`/dashboard/quiz/${encodeURIComponent(lessonId)}`}
            className="px-5 py-2.5 rounded-xl border border-indigo-300 text-indigo-600 font-medium hover:bg-indigo-50 transition"
          >
            Take quiz again (new questions)
          </Link>
          <Link
            href="/dashboard/stats"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            View all progress
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Link href="/dashboard/subjects" className="hover:text-indigo-600">Subjects</Link>
        <span>/</span>
        <Link href={`/dashboard/lesson/${encodeURIComponent(lessonId)}`} className="hover:text-indigo-600">{info.lesson.name}</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">Quiz</span>
      </div>
      <h1 className="text-2xl font-bold text-slate-800">Quiz – {info.lesson.name}</h1>
      <p className="text-slate-600">Answer all {questions.length} questions. You can retake this quiz anytime for new questions.</p>
      <div className="space-y-6">
        {questions.map((q, i) => (
          <div key={q.id} className="rounded-2xl bg-white border border-slate-200 shadow-soft p-5">
            <p className="font-medium text-slate-800 mb-3">{i + 1}. {q.question}</p>
            <div className="grid gap-2">
              {q.options.map((opt, j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => handleAnswer(q.id, j)}
                  className={`text-left px-4 py-3 rounded-xl border transition ${
                    answers[q.id] === j
                      ? "border-indigo-500 bg-indigo-50 text-indigo-800"
                      : "border-slate-200 hover:border-slate-300 text-slate-700"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
}
