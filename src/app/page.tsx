export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      {/* Container */}
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 lg:px-16">
        
        {/* Hero Section */}
        <section className="text-center">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Track Your{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Learning Journey
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-slate-300 text-sm md:text-base">
            A clean and secure learning dashboard to monitor your skills,
            progress, and growth — all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="/sign-in"
              className="rounded-lg bg-cyan-500 px-8 py-3 text-sm font-semibold text-black transition hover:bg-cyan-400"
            >
              Sign In
            </a>

            <a
              href="/sign-up"
              className="rounded-lg border border-slate-700 px-8 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Create Account
            </a>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Skill Tracking",
              desc: "Monitor the skills you are learning and improving over time.",
            },
            {
              title: "Progress Insights",
              desc: "Visualize your course progress with clean, simple metrics.",
            },
            {
              title: "Secure Access",
              desc: "Protected authentication powered by Supabase.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur transition hover:border-cyan-400"
            >
              <h3 className="text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
