"use client";

import DoctorAppointmentList from "@/components/DoctorAppointmentList";

export default function DoctorDashboard() {
  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
              </svg>
            </div>
            <div>
              <h1 className="font-display font-800 text-xl text-slate-900 tracking-tight">Doctor Portal</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-0.5">MedSlot Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors relative">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-100 to-indigo-100 border border-white shadow-sm flex items-center justify-center text-violet-600 font-bold text-sm">
              D
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 anim-fade-up">
          <div>
            <h2 className="font-display text-3xl font-800 text-slate-900 tracking-tight mb-2">Good morning, Doctor! 🩺</h2>
            <p className="text-slate-500">You have 5 appointments scheduled for today.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary py-4 px-6">
              Manage Schedule
            </button>
            <button className="btn-primary py-4 px-8 shadow-lg shadow-indigo-200">
              Update Availability
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 anim-fade-up delay-100">
          {[
            { label: "Total Patients", value: "248", icon: "👥", color: "bg-indigo-50 text-indigo-600" },
            { label: "Today's slots", value: "12", icon: "🕒", color: "bg-sky-50 text-sky-600" },
            { label: "Confirmed", value: "5", icon: "✅", color: "bg-emerald-50 text-emerald-600" },
            { label: "Pending Requests", value: "3", icon: "📨", color: "bg-amber-50 text-amber-600" },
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
            <h3 className="font-display text-2xl font-800 text-slate-900 tracking-tight">Today's Schedule</h3>
            <div className="flex bg-white p-1 rounded-xl border border-slate-100">
              <button className="px-4 py-1.5 rounded-lg text-sm font-semibold bg-indigo-50 text-indigo-600">Pending</button>
              <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700">Finished</button>
            </div>
          </div>

          <DoctorAppointmentList />
        </div>
      </main>
    </div>
  );
}