"use client";

import { supabase } from "@/lib/supabase/client";
import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function CourseDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;


  /* ───────── AUTH GUARD ───────── */
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) router.push("/sign-in");
    };
    checkUser();
  }, [router]);

  /* ───────── COURSE-SPECIFIC MODULES ───────── */
  const courseModules: Record<string, { name: string; value: number }[]> = {
    "web-development": [
      { name: "HTML", value: 90 },
      { name: "CSS", value: 80 },
      { name: "JavaScript", value: 70 },
      { name: "React", value: 60 },
    ],
    "ai-fundamentals": [
      { name: "Python", value: 85 },
      { name: "Machine Learning", value: 70 },
      { name: "NLP", value: 60 },
      { name: "Deep Learning", value: 50 },
    ],
    "data-structures": [
      { name: "Arrays", value: 80 },
      { name: "Trees", value: 65 },
      { name: "Graphs", value: 55 },
      { name: "Dynamic Programming", value: 45 },
    ],
    "javascript-mastery": [
      { name: "ES6+", value: 85 },
      { name: "Async JS", value: 70 },
      { name: "DOM", value: 65 },
      { name: "Testing", value: 55 },
    ],
  };

 const normalizedId =
  typeof id === "string"
    ? id.toLowerCase().replace(/\s+/g, "-")
    : "";

const modules = courseModules[normalizedId] ?? [];


  /* ───────── WEEKLY PROGRESS (UP & DOWN) ───────── */
  const weeklyProgress = [
    { week: "Week 2", value: 30 },
    { week: "Week 4", value: 38 },
    { week: "Week 6", value: 34 },
    { week: "Week 8", value: 48 },
    { week: "Week 10", value: 44 },
    { week: "Week 12", value: 56 },
    { week: "Week 14", value: 63 },
  ];

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="mx-auto max-w-7xl space-y-20">

        {/* BACK */}
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm text-cyan-400 hover:text-cyan-300 transition"
        >
          ← Back to Dashboard
        </button>

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
          {normalizedId
            ?.replace("-", " ")
            .replace(/\b\w/g, (c) => c.toUpperCase())}
        </h1>

        {/* GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24">

          {/* ───────── MODULE PROGRESS ───────── */}
          <div className="space-y-12">
            <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              Module Progress
            </h2>

            <div className="flex justify-center items-end gap-12 h-64">
              {modules.map((mod) => (
                <div key={mod.name} className="flex flex-col items-center gap-3">

                  {/* RECTANGULAR BAR */}
                  <div className="relative h-52 w-12 bg-slate-800 rounded-sm overflow-hidden">
                    <div
                      className="absolute bottom-0 left-0 w-full
                                 bg-gradient-to-t from-cyan-400 to-violet-500
                                 transition-all duration-1000 ease-out"
                      style={{ height: `${mod.value}%` }}
                    />
                  </div>

                  <p className="text-sm text-slate-300">{mod.name}</p>
                  <p className="text-xs text-slate-400">{mod.value}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* ───────── WEEKLY PROGRESS ───────── */}
          <div className="space-y-12">
            <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Weekly Progress
            </h2>

            {(() => {
              const chartHeight = 120;
              const baseY = 160;

              const points = weeklyProgress
                .map((p, i) => {
                  const x = 40 + i * 60;
                  const y = baseY - (p.value / 100) * chartHeight;
                  return `${x},${y}`;
                })
                .join(" ");

              return (
                <>
                  <svg viewBox="0 0 420 180" className="w-full h-64">

                    {/* GRID */}
                    {[0, 25, 50, 75, 100].map((g) => {
                      const y = baseY - (g / 100) * chartHeight;
                      return (
                        <line
                          key={g}
                          x1="40"
                          y1={y}
                          x2="400"
                          y2={y}
                          stroke="#1f2937"
                          strokeWidth="0.6"
                        />
                      );
                    })}

                    {/* AXES */}
                    <line x1="40" y1="20" x2="40" y2={baseY} stroke="#334155" />
                    <line x1="40" y1={baseY} x2="400" y2={baseY} stroke="#334155" />

                    {/* LINE */}
                    <polyline
                      fill="none"
                      stroke="url(#weeklyGradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={points}
                    />

                    {/* SMALL DOTS */}
                    {weeklyProgress.map((p, i) => {
                      const x = 40 + i * 60;
                      const y = baseY - (p.value / 100) * chartHeight;
                      return (
                        <g key={p.week}>
                          <circle cx={x} cy={y} r="4" fill="#a78bfa" />
                          <title>{`${p.week}: ${p.value}%`}</title>
                        </g>
                      );
                    })}

                    <defs>
                      <linearGradient id="weeklyGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#a78bfa" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="flex justify-between text-xs text-slate-400 px-10">
                    {weeklyProgress.map((p) => (
                      <span key={p.week}>{p.week}</span>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>

        </section>
      </div>
    </main>
  );
}
