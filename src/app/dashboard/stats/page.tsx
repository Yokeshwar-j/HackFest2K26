"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Attempt = {
  id: string;
  lessonName: string;
  subjectName: string;
  score: number;
  total: number;
  createdAt: string;
  report: string | null;
};

export default function StatsPage() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((data) => setAttempts(data.attempts ?? []))
      .catch(() => setAttempts([]))
      .finally(() => setLoading(false));
  }, []);

  const totalQuizzes = attempts.length;
  const totalCorrect = attempts.reduce((s, a) => s + a.score, 0);
  const totalQuestions = attempts.reduce((s, a) => s + a.total, 0);
  const avgPercent = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-slate-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">My Progress</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 shadow-soft p-5">
          <p className="text-slate-500 text-sm">Quizzes taken</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{totalQuizzes}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 shadow-soft p-5">
          <p className="text-slate-500 text-sm">Total score</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{totalCorrect} / {totalQuestions}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 shadow-soft p-5">
          <p className="text-slate-500 text-sm">Average</p>
          <p className="text-2xl font-bold text-indigo-600 mt-1">{avgPercent}%</p>
        </div>
      </div>
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Quiz history</h2>
        {attempts.length === 0 ? (
          <p className="text-slate-500 py-6">No quizzes yet. <Link href="/dashboard/subjects" className="text-indigo-600 underline">Start studying</Link> and take a quiz.</p>
        ) : (
          <div className="space-y-3">
            {attempts.map((a) => {
              const pct = a.total > 0 ? Math.round((a.score / a.total) * 100) : 0;
              return (
                <div
                  key={a.id}
                  className="rounded-xl bg-white border border-slate-200 shadow-soft p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <p className="font-medium text-slate-800">{a.subjectName} – {a.lessonName}</p>
                    <p className="text-slate-500 text-sm">{new Date(a.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-slate-800">{a.score}/{a.total}</span>
                    <span className={`text-sm font-medium ${pct >= 70 ? "text-emerald-600" : pct >= 50 ? "text-amber-600" : "text-red-600"}`}>
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
