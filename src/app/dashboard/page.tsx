import Link from "next/link";

export default function DashboardHome() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Welcome back</h1>
        <p className="text-slate-600 mt-1">Choose a subject to study or check your progress.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/dashboard/subjects"
          className="block p-6 rounded-2xl bg-white border border-slate-200 shadow-soft hover:shadow-glow hover:border-indigo-200 transition"
        >
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-slate-800">Subjects & Lessons</h2>
          <p className="text-slate-600 text-sm mt-1">Browse Tamil Nadu Board syllabus and study materials.</p>
        </Link>
        <Link
          href="/dashboard/stats"
          className="block p-6 rounded-2xl bg-white border border-slate-200 shadow-soft hover:shadow-glow hover:border-indigo-200 transition"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-slate-800">My Progress</h2>
          <p className="text-slate-600 text-sm mt-1">View quiz scores, reports and statistics.</p>
        </Link>
      </div>
    </div>
  );
}
