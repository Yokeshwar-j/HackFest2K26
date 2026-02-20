"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getGradeSyllabus } from "@/lib/syllabus";

export default function SubjectsPage() {
  const [grade, setGrade] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user?.grade) setGrade(data.user.grade);
      });
  }, []);

  if (grade == null) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-slate-500">Loading...</div>
      </div>
    );
  }

  const { subjects } = getGradeSyllabus(grade);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Grade {grade} – Subjects</h1>
        <p className="text-slate-600 mt-1">Tamil Nadu State Board (Samacheer Kalvi) syllabus.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <Link
            key={subject.id}
            href={`/dashboard/subjects/${encodeURIComponent(subject.id)}`}
            className="block p-5 rounded-2xl bg-white border border-slate-200 shadow-soft hover:shadow-glow hover:border-indigo-200 transition"
          >
            <h2 className="text-lg font-semibold text-slate-800">{subject.name}</h2>
            <p className="text-slate-500 text-sm mt-1">{subject.lessons.length} lessons</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
