"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import Link from "next/link";

export default function DoctorManagement() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await apiRequest("/doctors/");
        setDoctors(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  async function enableAccess(id: number) {
    try {
      await apiRequest(`/doctors/${id}/enable-access/`, {
        method: "POST",
      });
      alert("Portal access enabled successfully");
    } catch (err) {
      alert("Failed to enable access");
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin/dashboard" className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-md hover:bg-slate-800 transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </Link>
            <div>
              <h1 className="font-display font-800 text-xl text-slate-900 tracking-tight">Manage Doctors</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-0.5">Admin Control Panel</p>
            </div>
          </div>
          <Link href="/admin/create-doctor">
            <button className="btn-primary py-2.5 px-5 text-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add New Doctor
            </button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8 anim-fade-up">
          <h2 className="font-display text-3xl font-800 text-slate-900 tracking-tight mb-2">Medical Staff</h2>
          <p className="text-slate-500">Overview of all registered doctors and their portal access status.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 rounded-3xl bg-white border border-slate-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doc: any, i) => (
              <div
                key={doc.id}
                className="anim-fade-up bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-display font-800 text-xl shadow-inner group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                    {doc.full_name?.charAt(0) || "D"}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-700 text-slate-900 line-clamp-1">{doc.full_name}</h3>
                    <p className="text-indigo-600 text-sm font-semibold">{doc.specialization}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center justify-between text-sm py-2 border-b border-slate-50">
                    <span className="text-slate-400 font-medium">Experience</span>
                    <span className="text-slate-700 font-bold">{doc.experience_years || 0} Years</span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2 border-b border-slate-50">
                    <span className="text-slate-400 font-medium">Consultation Fee</span>
                    <span className="text-emerald-600 font-bold">₹{doc.consultation_fee || 0}</span>
                  </div>
                </div>

                <button
                  onClick={() => enableAccess(doc.id)}
                  className="w-full btn-secondary py-3 text-sm justify-between group/btn"
                >
                  Enable Portal Access
                  <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && doctors.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-700 text-slate-900 mb-2">No doctors found</h3>
            <p className="text-slate-500 max-w-xs mx-auto mb-8">Start by adding your first medical staff member to the platform.</p>
            <Link href="/admin/create-doctor">
              <button className="btn-primary py-3 px-8">Add New Doctor</button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}