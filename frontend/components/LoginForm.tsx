"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  role: "PATIENT" | "DOCTOR" | "ADMIN";
};

export default function LoginForm({ role }: Props) {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:8000/api/token/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Invalid credentials");
      return;
    }

    // store auth info
    document.cookie = `access=${data.access}; path=/`;
    document.cookie = `role=${data.role}; path=/`;

    // redirect based on role
    if (data.role === "PATIENT") router.push("/patient/dashboard");
    if (data.role === "DOCTOR") router.push("/doctor/dashboard");
    if (data.role === "ADMIN") router.push("/admin/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc] flex items-center justify-center px-6">
      <div className="anim-fade-up bg-white rounded-[2.5rem] shadow-xl shadow-indigo-500/5 p-10 border border-slate-100 w-full max-w-md mx-auto">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-200">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="font-display text-3xl font-800 text-slate-900 mb-2">{role} Portal</h2>
          <p className="text-slate-500 text-sm">Welcome back! Access your secure dashboard.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center justify-between px-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-colors" />
              <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">Remember me</span>
            </label>
            <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">Forgot password?</a>
          </div>

          <button type="submit" className="w-full btn-primary py-4.5 text-base mt-4 shadow-lg shadow-indigo-200">
            Sign In to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}