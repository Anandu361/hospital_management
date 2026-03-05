"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import Link from "next/link";

export default function DoctorAppointmentDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [appointment, setAppointment] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchAppointment() {
      const data = await apiRequest(`/appointments/${id}/`);
      setAppointment(data);
    }

    fetchAppointment();
  }, [id]);

  async function markCompleted() {
    setLoading(true);
    try {
      await apiRequest(`/appointments/${id}/complete/`, {
        method: "POST",
      });
      alert("Appointment marked as completed");
      const updated = await apiRequest(`/appointments/${id}/`);
      setAppointment(updated);
    } catch (err) {
      alert("Failed to update appointment");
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
          <Link href="/doctor/dashboard" className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white hover:bg-slate-800 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </Link>
          <h1 className="font-display font-800 text-xl text-slate-900 tracking-tight">Patient Appointment</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="anim-fade-up bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* Status Header */}
          <div className="bg-slate-50/50 px-10 py-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Order Status</p>
              <div className={`px-4 py-1.5 rounded-full border text-xs font-bold inline-block tracking-wide uppercase ${statusColors[appointment.status] || statusColors.PENDING}`}>
                {appointment.status}
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Time</p>
                <p className="text-sm font-bold text-slate-900 tracking-tight">{appointment.appointment_time || "Morning"}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Date</p>
                <p className="text-sm font-bold text-slate-900 tracking-tight">{appointment.appointment_date}</p>
              </div>
            </div>
          </div>

          <div className="p-10">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Patient Details */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Patient Information</h3>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[2rem] bg-violet-50 flex items-center justify-center text-violet-500 shadow-inner">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display text-2xl font-800 text-slate-900 mb-1">{appointment.patient_name || appointment.patient}</h4>
                    <p className="text-slate-400 text-sm font-medium">Regular Patient</p>
                  </div>
                </div>
              </div>

              {/* Consultation Info */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Consultation Summary</h3>
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                  <p className="text-sm text-slate-600 leading-relaxed italic">
                    "General health checkup and follow-up on previous prescription. Patient reported minor symptoms."
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-12 pt-10 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <p className="text-slate-500 text-sm font-medium">Patient is waiting in the digital queue</p>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none btn-secondary px-6">
                  View Medical History
                </button>
                {appointment.status === "SCHEDULED" && (
                  <button
                    onClick={markCompleted}
                    disabled={loading}
                    className="flex-1 sm:flex-none btn-primary px-8 shadow-lg shadow-indigo-100 transition-all disabled:opacity-50"
                  >
                    {loading ? "Updating..." : "Complete Appointment"}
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