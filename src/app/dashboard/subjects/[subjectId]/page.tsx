"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getGradeSyllabus } from "@/lib/syllabus";

export default function SubjectLessonsPage() {
  const params = useParams();
  const subjectId = params.subjectId as string;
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
  const subject = subjects.find((s) => s.id === subjectId);
  if (!subject) {
    return (
      <div className="py-12 text-center text-slate-600">
        Subject not found. <Link href="/dashboard/subjects" className="text-indigo-600 underline">Back to subjects</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Link href="/dashboard/subjects" className="hover:text-indigo-600">Subjects</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">{subject.name}</span>
      </div>
      <h1 className="text-2xl font-bold text-slate-800">{subject.name} – Lessons</h1>
      <div className="grid gap-3">
        {subject.lessons.map((lesson) => (
          <Link
            key={lesson.id}
            href={`/dashboard/lesson/${encodeURIComponent(lesson.id)}`}
            className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-200 shadow-soft hover:shadow-glow hover:border-indigo-200 transition"
          >
            <span className="font-medium text-slate-800">{lesson.name}</span>
            <span className="text-indigo-600 text-sm">Study & Quiz →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
