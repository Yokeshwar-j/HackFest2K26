"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { GRADES } from "@/lib/syllabus";

export default function OnboardingPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [schoolLocation, setSchoolLocation] = useState("");
  const [grade, setGrade] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((data) => {
        if (!data.user) {
          router.push("/login");
          return;
        }
        if (data.user.hasProfile) {
          router.push("/dashboard");
          return;
        }
        setChecking(false);
      })
      .catch(() => router.push("/login"));
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (grade == null) {
      setError("Please select your grade");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          schoolName,
          schoolLocation,
          grade,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-white text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-lg glass rounded-3xl shadow-soft p-8 md:p-10">
        <h1 className="text-2xl font-bold text-white text-center mb-2">Tell us about you</h1>
        <p className="text-white/90 text-sm text-center mb-6">We&apos;ll personalize your learning.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">Full name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/95 border border-white/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/80"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">School name</label>
            <input
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/95 border border-white/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/80"
              placeholder="Your school name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">School location</label>
            <input
              type="text"
              value={schoolLocation}
              onChange={(e) => setSchoolLocation(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/95 border border-white/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/80"
              placeholder="City / District"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">Grade (1–12)</label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrade(g)}
                  className={`py-2.5 rounded-xl text-sm font-medium transition ${
                    grade === g
                      ? "bg-white text-indigo-600 shadow"
                      : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          {error && (
            <p className="text-sm text-red-200 bg-red-500/30 rounded-lg px-3 py-2">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-white text-indigo-600 font-semibold shadow-lg hover:bg-white/95 disabled:opacity-60 transition"
          >
            {loading ? "Saving..." : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
