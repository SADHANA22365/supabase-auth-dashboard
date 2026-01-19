"use client";

import { supabase } from "@/lib/supabase/client";

export default function SignUpPage() {
  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Account created! Please sign in.");
      window.location.href = "/sign-in";
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 backdrop-blur">
        
        <h1 className="text-2xl font-bold text-white text-center">
          Create Account
        </h1>
        <p className="mt-2 text-center text-sm text-slate-400">
          Start tracking your skills and progress
        </p>

        <form onSubmit={handleSignUp} className="mt-8 space-y-5">
          <div>
            <label className="text-sm text-slate-300">Email</label>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white outline-none focus:border-violet-400"
            />
          </div>

          <div>
            <label className="text-sm text-slate-300">Password</label>
            <input
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white outline-none focus:border-violet-400"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-violet-500 py-2 font-semibold text-black transition hover:bg-violet-400"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <a href="/sign-in" className="text-violet-400 hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </main>
  );
}
