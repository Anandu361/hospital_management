"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BookAppointment() {
  const router = useRouter();
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await apiRequest("/doctors/");
        setDoctors(data);
      } catch (err) {
        console.error(err);
      } finally {
        setFetching(false);
      }
    }

    fetchDoctors();
  }, []);

  async function bookAppointment(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await apiRequest("/appointments/book/", {
        method: "POST",
        body: JSON.stringify({
          doctor: doctorId,
          appointment_date: date,
          appointment_time: time,
        }),
      });

      alert("Appointment booked successfully!");
      router.push("/patient/dashboard");
    } catch (err) {
      alert("Failed to book appointment");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <Link href="/patient/dashboard" className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center shadow-md hover:bg-indigo-600 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </Link>
          <div>
            <h1 className="font-display font-800 text-xl text-slate-900 tracking-tight">Book Appointment</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-0.5">Patient Portal</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="anim-fade-up bg-white rounded-[2.5rem] shadow-xl shadow-indigo-500/5 p-10 border border-slate-100 relative overflow-hidden">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] pointer-events-none opacity-50 transition-all duration-700" />

          <div className="relative mb-10">
            <h2 className="font-display text-3xl font-800 text-slate-900 mb-2 font-display">Schedule Your Visit</h2>
            <p className="text-slate-500">Fill in the details below to secure your consultation with our specialists.</p>
          </div>

          <form onSubmit={bookAppointment} className="space-y-8 relative">
            <div className="space-y-1.5 anim-fade-up">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Select Specialist</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none z-10">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <select
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-slate-900 appearance-none cursor-pointer"
                  required
                >
                  <option value="" disabled>Choose a doctor...</option>
                  {doctors.map((doc: any) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.full_name} — {doc.specialization}
                    </option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </div>
              {fetching && <p className="text-[10px] text-indigo-500 font-bold ml-1 animate-pulse">Loading doctors...</p>}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-1.5 anim-fade-up delay-100">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Appointment Date</label>
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
                    </svg>
                  </div>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-slate-900 cursor-pointer"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5 anim-fade-up delay-200">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Preferred Time</label>
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-slate-900 cursor-pointer"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 anim-fade-up delay-300">
              <button
                type="submit"
                disabled={loading || fetching}
                className="w-full btn-primary py-4.5 text-base shadow-lg shadow-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed group transition-all duration-300"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Booking Slot...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Confirm Booking
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                )}
              </button>
              <Link href="/patient/dashboard" className="block text-center mt-6 text-slate-400 font-semibold hover:text-indigo-600 transition-colors text-sm">
                Cancel and return to dashboard
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}