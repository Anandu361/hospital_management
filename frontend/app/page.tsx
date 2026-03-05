"use client";

import { useState, useEffect } from "react";

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
      </svg>
    ),
    title: "Easy Booking",
    desc: "Patients can browse available slots and book appointments in seconds — no phone calls, no waiting on hold.",
    tag: "For Patients",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
    ),
    title: "Smart Reminders",
    desc: "Automated reminders via email or SMS reduce no-shows and keep patients informed about upcoming visits.",
    tag: "Automated",
    tagColor: "bg-sky-100 text-sky-700",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
    title: "Doctor Dashboard",
    desc: "Physicians get a clean overview of their daily schedule, patient history, and can manage availability effortlessly.",
    tag: "For Doctors",
    tagColor: "bg-violet-100 text-violet-700",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
    title: "Reschedule & Cancel",
    desc: "Life changes — both patients and doctors can reschedule or cancel with a single click, keeping everyone updated in real time.",
    tag: "Flexible",
    tagColor: "bg-amber-100 text-amber-700",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Patient Profiles",
    desc: "Centralized patient records including past appointments, notes, and contact details all in one secure place.",
    tag: "For Patients",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    title: "Analytics & Insights",
    desc: "Track appointment trends, peak hours, and patient retention — data-driven decisions for a better practice.",
    tag: "For Doctors",
    tagColor: "bg-violet-100 text-violet-700",
  },
];

const stats = [
  { value: "10k+", label: "Appointments Booked" },
  { value: "500+", label: "Doctors Onboard" },
  { value: "98%", label: "Patient Satisfaction" },
  { value: "24/7", label: "Platform Availability" },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fc] font-sans text-slate-800 overflow-x-hidden">
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .font-display { font-family: 'Sora', sans-serif; }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.93); }
          to   { opacity: 1; transform: scale(1); }
        }
        .anim-fade-up  { animation: fadeUp 0.7s ease both; }
        .anim-scale-in { animation: scaleIn 0.6s ease both; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .float { animation: float 5s ease-in-out infinite; }
        .card-hover { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .card-hover:hover { transform: translateY(-5px); box-shadow: 0 20px 40px -10px rgba(99,102,241,0.15); }
      `}</style>

      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
              </svg>
            </div>
            <span className="font-display font-700 text-xl text-slate-900 tracking-tight">
              Med<span className="text-indigo-600">Slot</span>
            </span>
          </div>

          {/* Nav Buttons */}
          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200">
              Log In
            </button>
            <button className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 shadow-md hover:shadow-indigo-200 transition-all duration-200">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-28 px-6 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-80px] right-[-100px] w-[520px] h-[520px] rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 opacity-60 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-80px] w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-sky-100 to-indigo-100 opacity-50 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div>
            <span className="anim-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold tracking-wide uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block" />
              Appointment Management Platform
            </span>

            <h1 className="anim-fade-up delay-100 font-display text-5xl lg:text-6xl font-800 text-slate-900 leading-[1.1] tracking-tight mb-6">
              Healthcare
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600">
                scheduling,
              </span>
              <br />
              simplified.
            </h1>

            <p className="anim-fade-up delay-200 text-slate-500 text-lg leading-relaxed mb-10 max-w-lg">
              MedSlot connects patients and doctors on one seamless platform — book, manage, and track appointments without the friction.
            </p>

            <div className="anim-fade-up delay-300 flex flex-wrap gap-4 items-center">
              <button className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-white font-semibold bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 transition-all duration-200">
                Get Started — It's Free
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
              <button className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-slate-600 font-medium bg-white border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 shadow-sm transition-all duration-200">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
                </svg>
                Watch Demo
              </button>
            </div>

            {/* Trust badges */}
            <div className="anim-fade-up delay-400 mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["bg-indigo-400","bg-violet-400","bg-sky-400","bg-emerald-400"].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                    {["D","P","D","P"][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-700">500+ doctors</span> trust MedSlot
              </p>
            </div>
          </div>

          {/* Right — mock card UI */}
          <div className="anim-scale-in delay-300 relative flex justify-center lg:justify-end">
            <div className="float relative w-full max-w-sm">
              {/* Appointment card */}
              <div className="bg-white rounded-3xl shadow-2xl p-6 border border-slate-100">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Upcoming Appointment</p>
                    <p className="text-lg font-display font-700 text-slate-900 mt-0.5">Dr. Sarah Mitchell</p>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-lg font-bold shadow-md">
                    S
                  </div>
                </div>

                <div className="space-y-3 mb-5">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                    <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25" />
                    </svg>
                    <span className="text-sm text-slate-600">Thursday, March 12 · 10:30 AM</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                    <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <span className="text-sm text-slate-600">General Cardiology · Room 4B</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:opacity-90 transition-opacity">
                    Confirm
                  </button>
                  <button className="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors">
                    Reschedule
                  </button>
                </div>
              </div>

              {/* Floating mini badge */}
              <div className="absolute -top-4 -left-6 bg-white rounded-2xl shadow-xl px-4 py-2.5 flex items-center gap-2.5 border border-slate-100">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-700">3 slots available today</span>
              </div>

              {/* Floating stat */}
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl shadow-xl px-4 py-3 text-white">
                <p className="text-xl font-display font-800">98%</p>
                <p className="text-xs opacity-80">Satisfaction rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <p className="font-display text-4xl font-800 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-600">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-xs font-semibold tracking-wide uppercase mb-4">
              Platform Features
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-800 text-slate-900 tracking-tight leading-tight">
              Everything you need,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-600">nothing you don't.</span>
            </h2>
            <p className="mt-5 text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
              Built for the full healthcare journey — from the moment a patient searches for a doctor to the follow-up after their visit.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="card-hover bg-white rounded-3xl p-7 border border-slate-100 shadow-sm group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 flex items-center justify-center text-indigo-600 group-hover:from-indigo-100 group-hover:to-violet-100 transition-colors">
                    {f.icon}
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${f.tagColor}`}>{f.tag}</span>
                </div>
                <h3 className="font-display text-xl font-700 text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-indigo-500 via-violet-600 to-purple-700 rounded-3xl p-16 shadow-2xl shadow-indigo-200 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{backgroundImage:"radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize:"40px 40px"}} />
          <h2 className="relative font-display text-4xl lg:text-5xl font-800 text-white leading-tight mb-5">
            Ready to simplify
            <br />your clinic's workflow?
          </h2>
          <p className="relative text-indigo-100 text-lg mb-10 max-w-lg mx-auto">
            Join thousands of healthcare professionals who've made the switch to smarter scheduling.
          </p>
          <div className="relative flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 rounded-2xl bg-white text-indigo-600 font-semibold hover:bg-indigo-50 shadow-lg transition-all duration-200">
              Get Started — It's Free
            </button>
            <button className="px-8 py-4 rounded-2xl bg-white/10 text-white font-medium border border-white/20 hover:bg-white/20 transition-all duration-200">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-6 border-t border-slate-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
              </svg>
            </div>
            <span className="font-display font-700 text-slate-900">Med<span className="text-indigo-600">Slot</span></span>
          </div>
          <p className="text-sm text-slate-400">© 2026 MedSlot. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}