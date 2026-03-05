"use client";

import { useRouter } from "next/navigation";
import { Appointment } from "@/types";

type Props = {
  appointment: Appointment;
};

export default function AppointmentCard({ appointment }: Props) {
  const router = useRouter();

  const statusColors: { [key: string]: string } = {
    "PENDING": "bg-amber-100 text-amber-700 border-amber-200",
    "CONFIRMED": "bg-emerald-100 text-emerald-700 border-emerald-200",
    "CANCELLED": "bg-rose-100 text-rose-700 border-rose-200",
    "COMPLETED": "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <div
      onClick={() => router.push(`/patient/appointments/${appointment.id}`)}
      className="anim-fade-up bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 card-hover cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 flex items-center justify-center text-indigo-600 group-hover:from-indigo-500 group-hover:text-white transition-all duration-300 shadow-inner">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <h3 className="font-display text-lg font-700 text-slate-900 group-hover:text-indigo-600 transition-colors">Dr. {appointment.doctor_name}</h3>
            <p className="text-slate-500 text-sm font-medium">{appointment.specialization}</p>
          </div>
        </div>
        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${statusColors[appointment.status] || "bg-slate-100 text-slate-700 border-slate-200"} tracking-wider uppercase`}>
          {appointment.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
          <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs font-semibold text-slate-700">{appointment.appointment_date}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
          <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-semibold text-slate-700">{appointment.appointment_time}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <span className="text-xs text-slate-400 font-medium italic">Click to view details</span>
        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}