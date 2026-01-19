"use client";

import { supabase } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        window.location.href = "/sign-in";
      } else {
        setEmail(data.user?.email ?? null);
      }
    };
    getUser();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/sign-in";
  };

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <header className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-sm text-slate-400">{email}</p>
          </div>

          <button
            onClick={handleSignOut}
            className="rounded-lg border border-red-500 px-5 py-2 text-sm text-red-400 hover:bg-red-500 hover:text-black transition"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* CONTENT */}
      <div className="mx-auto max-w-7xl px-6 py-16 space-y-28">

        {/* STATS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Courses Enrolled", value: "4" },
            { title: "Skills Acquired", value: "16" },
            { title: "Overall Progress", value: "63%" },
            { title: "Learning Streak", value: "14 Weeks" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-slate-900/70 border border-slate-800 p-8
                         transition-all duration-300 hover:-translate-y-2
                         hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]"
            >
              <p className="text-sm text-slate-400">{item.title}</p>
              <p className="mt-3 text-4xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        {/* COURSE PROGRESS + WEEKLY GRAPH */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

            {/* LEFT — COURSE PROGRESS (DONUT) */}
            <div className="space-y-10">
              <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
                Course Progress
              </h2>

              <div className="flex justify-center">
                <svg width="280" height="280" viewBox="0 0 42 42" className="-rotate-90">
                  {/* Background ring */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15"
                    fill="transparent"
                    stroke="#1e293b"
                    strokeWidth="6"
                    pathLength="100"
                  />

                  {/* Web Development – 31.37% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15"
                    fill="transparent"
                    stroke="#22d3ee"
                    strokeWidth="6"
                    pathLength="100"
                    strokeDasharray="31.37 68.63"
                    strokeDashoffset="0"
                    strokeLinecap="butt"
                  />

                  {/* AI Fundamentals – 23.53% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15"
                    fill="transparent"
                    stroke="#a78bfa"
                    strokeWidth="6"
                    pathLength="100"
                    strokeDasharray="23.53 76.47"
                    strokeDashoffset="-31.37"
                    strokeLinecap="butt"
                  />

                  {/* Data Structures – 17.65% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15"
                    fill="transparent"
                    stroke="#34d399"
                    strokeWidth="6"
                    pathLength="100"
                    strokeDasharray="17.65 82.35"
                    strokeDashoffset="-54.9"
                    strokeLinecap="butt"
                  />

                  {/* JavaScript Mastery – 27.45% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15"
                    fill="transparent"
                    stroke="#f472b6"
                    strokeWidth="6"
                    pathLength="100"
                    strokeDasharray="27.45 72.55"
                    strokeDashoffset="-72.55"
                    strokeLinecap="butt"
                  />
                </svg>

              </div>

              <div className="grid grid-cols-2 gap-4 text-sm max-w-sm mx-auto">
                <p><span className="inline-block w-3 h-3 bg-cyan-400 rounded-full mr-2" /> Web Development</p>
                <p><span className="inline-block w-3 h-3 bg-violet-400 rounded-full mr-2" /> AI Fundamentals</p>
                <p><span className="inline-block w-3 h-3 bg-emerald-400 rounded-full mr-2" /> Data Structures</p>
                <p><span className="inline-block w-3 h-3 bg-pink-400 rounded-full mr-2" /> JavaScript Mastery</p>
              </div>
            </div>

            {/* RIGHT — WEEKLY OVERALL PROGRESS */}
            <div className="space-y-10">
              <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Weekly Overall Progress
              </h2>

              <svg viewBox="0 0 360 160" className="w-full h-60">

                {/* Grid */}
                {[0, 25, 50, 75, 100].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={160 - y * 1.2}
                    x2="360"
                    y2={160 - y * 1.2}
                    stroke="#1e293b"
                    strokeWidth="0.6"
                  />
                ))}

                {/* Non-linear realistic progress */}
                <polyline
                  fill="none"
                  stroke="url(#weeklyGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="
                    30,110
                    80,104
                    130,108
                    180,96
                    230,90
                    280,84
                    330,78
                  "
                />

                {/* Points */}
                {[110, 104, 108, 96, 90, 84, 78].map((y, i) => (
                  <circle key={i} cx={30 + i * 50} cy={y} r="4" fill="#a78bfa" />
                ))}

                <defs>
                  <linearGradient id="weeklyGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="flex justify-between text-xs text-slate-400 px-6">
                <span>Week 2</span>
                <span>Week 4</span>
                <span>Week 6</span>
                <span>Week 8</span>
                <span>Week 10</span>
                <span>Week 12</span>
                <span>Week 14</span>
              </div>
            </div>

          </div>
        </section>

        {/* ACTIVE COURSES */}
        <section>
          <h2 className="text-3xl font-extrabold text-center mb-14 bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
            Active Courses
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { id: "web-development", name: "Web Development", progress: 80 },
              { id: "ai-fundamentals", name: "AI Fundamentals", progress: 60 },
              { id: "data-structures", name: "Data Structures", progress: 45 },
              { id: "javascript-mastery", name: "JavaScript Mastery", progress: 70 },
            ].map((course) => (
              <Link
                key={course.id}
                href={`/dashboard/course/${course.id}`}
                className="rounded-2xl bg-slate-900/70 border border-slate-800 p-7
                           transition-all duration-300 hover:-translate-y-1
                           hover:border-violet-400 hover:shadow-[0_0_30px_rgba(167,139,250,0.25)]"
              >
                <div className="flex justify-between mb-3">
                  <span className="font-semibold">{course.name}</span>
                  <span className="text-slate-400">{course.progress}%</span>
                </div>

                <div className="h-2 w-full bg-slate-800 rounded-full">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
