"use client";

import AppointmentList from "@/components/AppointmentList";
import Link from "next/link";

export default function PatientDashboard() {
  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h1 className="font-display font-800 text-xl text-slate-900 tracking-tight">Patient Portal</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-0.5">MedSlot Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-100 to-violet-100 border border-white shadow-sm flex items-center justify-center text-indigo-600 font-bold text-sm">
              P
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 anim-fade-up">
          <div>
            <h2 className="font-display text-3xl font-800 text-slate-900 tracking-tight mb-2">Welcome back! 👋</h2>
            <p className="text-slate-500">Manage your appointments and healthcare needs in one place.</p>
          </div>
          <Link href="/patient/book">
            <button className="btn-primary py-4 px-8 shadow-lg shadow-indigo-200 group">
              <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Book New Appointment
            </button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 anim-fade-up delay-100">
          {[
            { label: "Total Visits", value: "12", icon: "🏥", color: "bg-blue-50 text-blue-600" },
            { label: "Pending", value: "2", icon: "⏳", color: "bg-amber-50 text-amber-600" },
            { label: "Upcoming", value: "1", icon: "📅", color: "bg-emerald-50 text-emerald-600" },
            { label: "Reports", value: "8", icon: "📄", color: "bg-violet-50 text-violet-600" },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-xl`}>{stat.icon}</span>
                <span className="text-2xl font-display font-800 text-slate-900">{stat.value}</span>
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Appointments Section */}
        <div className="anim-fade-up delay-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl font-800 text-slate-900 tracking-tight">Recent Appointments</h3>
            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1.5">
              View All
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <AppointmentList />
        </div>
      </main>
    </div>
  );
}