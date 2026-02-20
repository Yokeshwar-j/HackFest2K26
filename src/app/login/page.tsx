"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const url = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const body = mode === "login" ? { email, password } : { email, password, name };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong");
        return;
      }
      if (data.hasProfile === false) {
        router.push("/onboarding");
        router.refresh();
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

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md glass rounded-3xl shadow-soft shadow-glow p-8 md:p-10 fade-in-up">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white drop-shadow-md tracking-tight">AI Tutor</h1>
          <p className="text-white/90 text-sm mt-1">Tamil Nadu State Board • Samacheer Kalvi</p>
        </div>

        <div className="flex rounded-2xl bg-white/20 p-1 mb-6">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
              mode === "login" ? "bg-white text-indigo-600 shadow" : "text-white/90 hover:text-white"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
              mode === "register" ? "bg-white text-indigo-600 shadow" : "text-white/90 hover:text-white"
            }`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-sm font-medium text-white/90 mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/95 border border-white/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/80"
                placeholder="Your name"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/95 border border-white/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/80"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={mode === "register" ? 6 : 1}
              className="w-full px-4 py-3 rounded-xl bg-white/95 border border-white/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/80"
              placeholder={mode === "register" ? "Min 6 characters" : "••••••••"}
            />
          </div>
          {error && (
            <p className="text-sm text-red-200 bg-red-500/30 rounded-lg px-3 py-2">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-white text-indigo-600 font-semibold shadow-lg hover:bg-white/95 disabled:opacity-60 transition btn-primary"
          >
            {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/20">
          <p className="text-center text-white/80 text-sm mb-3">Or continue with</p>
          <div className="flex gap-3 justify-center">
            <button
              type="button"
              className="flex-1 py-2.5 rounded-xl bg-white/20 text-white text-sm font-medium hover:bg-white/30 transition border border-white/30"
            >
              Google (coming soon)
            </button>
            <button
              type="button"
              className="flex-1 py-2.5 rounded-xl bg-white/20 text-white text-sm font-medium hover:bg-white/30 transition border border-white/30"
            >
              GitHub (coming soon)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
