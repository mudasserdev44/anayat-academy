"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <main className="pt-24 pb-16">
      <section className="container mx-auto px-6">
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 shadow">
          <h1 className="text-3xl md:text-4xl font-black text-primary mb-2">Login</h1>
          <p className="text-slate-600 mb-8">Access your dashboard</p>
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:shadow-neon hover:scale-[1.01] transition-all uppercase tracking-widest"
            >
              Login
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
