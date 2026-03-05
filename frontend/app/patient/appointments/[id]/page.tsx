"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import Link from "next/link";

export default function AppointmentDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [appointment, setAppointment] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    async function fetchAppointment() {
      try {
        const data = await apiRequest(`/appointments/${id}/`);
        setAppointment(data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchAppointment();
  }, [id]);

  async function cancelAppointment() {
    if (!confirm("Are you sure you want to cancel this appointment?")) return;

    setLoading(true);
    try {
      await apiRequest(`/appointments/${id}/cancel/`, {
        method: "POST",
      });
      alert("Appointment cancelled successfully");
      router.push("/patient/dashboard");
    } catch (err) {
      alert("Failed to cancel appointment");
    } finally {
      setLoading(false);
    }
  }

  if (!appointment) return (
    <div className="min-h-screen bg-[#f7f8fc] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const statusColors: { [key: string]: string } = {
    "PENDING": "text-amber-600 bg-amber-50 border-amber-100",
    "CONFIRMED": "text-emerald-600 bg-emerald-50 border-emerald-100",
    "CANCELLED": "text-rose-600 bg-rose-50 border-rose-100",
    "SCHEDULED": "text-indigo-600 bg-indigo-50 border-indigo-100",
    "COMPLETED": "text-slate-600 bg-slate-50 border-slate-100",
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
          <Link href="/patient/dashboard" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </Link>
          <h1 className="font-display font-800 text-xl text-slate-900 tracking-tight">Appointment Details</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="anim-fade-up bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* Status Header */}
          <div className="bg-slate-50/50 px-10 py-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Status</p>
              <div className={`px-4 py-1.5 rounded-full border text-xs font-bold inline-block tracking-wide uppercase ${statusColors[appointment.status] || statusColors.PENDING}`}>
                {appointment.status}
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Appointment ID</p>
              <p className="font-mono text-sm font-bold text-slate-900">#{String(id || "").padStart(6, '0')}</p>
            </div>
          </div>

          <div className="p-10">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Doctor Details */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Medical Professional</h3>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[2rem] bg-indigo-50 flex items-center justify-center text-indigo-500 shadow-inner">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display text-2xl font-800 text-slate-900 mb-1">Dr. {appointment.doctor_name}</h4>
                    <p className="text-indigo-600 font-semibold">{appointment.specialization}</p>
                  </div>
                </div>
              </div>

              {/* Schedule Details */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Schedule Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-500 shadow-sm border border-slate-100">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Date</p>
                      <p className="text-sm font-bold text-slate-700">{appointment.appointment_date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-500 shadow-sm border border-slate-100">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Time</p>
                      <p className="text-sm font-bold text-slate-700">{appointment.appointment_time || "Morning Slot"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-12 pt-10 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-slate-500 text-sm max-w-xs italic">
                {appointment.status === "SCHEDULED"
                  ? "Please arrive at the clinic 15 minutes prior to your scheduled time."
                  : "This appointment has been updated to its current status."}
              </p>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button
                  onClick={() => window.print()}
                  className="flex-1 sm:flex-none btn-secondary px-6"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.89l-4.72-4.72 4.72-4.72M17.28 10.11l4.72 4.72-4.72 4.72M4.5 9h15M3 13.5V21h18v-7.5" />
                  </svg>
                  Print Summary
                </button>
                {appointment.status === "SCHEDULED" && (
                  <button
                    onClick={cancelAppointment}
                    disabled={loading}
                    className="flex-1 sm:flex-none py-3 px-8 rounded-xl text-sm font-bold text-rose-600 bg-rose-50 border border-rose-100 hover:bg-rose-100 transition-all disabled:opacity-50"
                  >
                    {loading ? "Processing..." : "Cancel Appointment"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}