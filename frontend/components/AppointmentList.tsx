"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { Appointment } from "@/types";
import AppointmentCard from "./AppointmentCard";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAppointments() {
      try {
        const data = await apiRequest("/appointments/my-appointments/");
        setAppointments(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchAppointments();
  }, []);

  if (loading) return (
    <div className="flex flex-col gap-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-48 rounded-3xl bg-white border border-slate-100 animate-pulse" />
      ))}
    </div>
  );

  if (appointments.length === 0) return (
    <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
      <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
        </svg>
      </div>
      <p className="text-slate-500 font-medium">No appointments found.</p>
      <p className="text-slate-400 text-sm mt-1">Book your first appointment to see it here.</p>
    </div>
  );

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
      {appointments.map((appt) => (
        <AppointmentCard key={appt.id} appointment={appt} />
      ))}
    </div>
  );
}