"use client";

import { useRouter } from "next/navigation";

const roles = [
  {
    id: "patient",
    title: "Patient",
    desc: "Book appointments and view your medical history.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: "from-emerald-500 to-teal-600",
    lightColor: "bg-emerald-50 text-emerald-600",
  },
  {
    id: "doctor",
    title: "Doctor",
    desc: "Manage your schedule and provide care to patients.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
      </svg>
    ),
    color: "from-indigo-500 to-violet-600",
    lightColor: "bg-indigo-50 text-indigo-600",
  },
  {
    id: "admin",
    title: "Admin",
    desc: "System configuration and staff management.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774a1.125 1.125 0 01.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.166.398-.143.854.107 1.204l.527.738a1.125 1.125 0 01-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527a1.125 1.125 0 01-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.738.527c.35.25.805.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "from-slate-700 to-slate-900",
    lightColor: "bg-slate-100 text-slate-700",
  },
];

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#f7f8fc] flex items-center justify-center px-6 py-12">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-16 anim-fade-up">
          <h1 className="font-display text-4xl lg:text-5xl font-800 text-slate-900 mb-4 tracking-tight">
            Select Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-600">Portal</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed italic">
            "Your health is our priority. Choose your portal to begin."
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {roles.map((role, i) => (
            <button
              key={role.id}
              onClick={() => router.push(`/login/${role.id}`)}
              className="anim-fade-up group relative text-left bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 card-hover overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-16 h-16 rounded-2xl ${role.lightColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {role.icon}
              </div>

              <h3 className="font-display text-2xl font-700 text-slate-900 mb-3">{role.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {role.desc}
              </p>

              <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">
                Access Portal
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>

              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${role.color} opacity-0 group-hover:opacity-[0.03] rounded-tr-[2rem] transition-opacity`} />
            </button>
          ))}
        </div>

        <div className="mt-16 text-center anim-fade-up delay-300">
          <p className="text-slate-400 text-sm">
            Don't have an account? <a href="#" className="text-indigo-600 font-semibold hover:underline transition-all">Get started today</a>
          </p>
        </div>
      </div>
    </div>
  );
}