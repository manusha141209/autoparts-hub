"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export default function LoginPage() {
  const router = useRouter();
  const { loginUser } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");
    loginUser({ id: "u1", name: normalizedEmail.split("@")[0], email: normalizedEmail, phone: "", role: "customer" });
    router.push("/");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg lg:grid-cols-2">
        <div className="relative min-h-[420px] bg-[radial-gradient(circle_at_top,_rgba(239,68,68,0.18),transparent_32%),linear-gradient(135deg,#020617,#111827_55%,#1e293b)] p-8 text-white">
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.26em] text-red-200">Welcome back</div>
              <h1 className="mt-4 text-4xl font-black">Drive smarter with premium parts.</h1>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
              Trusted by 20,000+ drivers and mechanics nationwide.
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mb-8">
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-red-600">Account access</div>
            <h2 className="mt-2 text-3xl font-black text-slate-900">Login to your account</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 focus:border-red-500 focus:outline-none" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} placeholder="Enter your password" autoComplete="current-password" minLength={6} required aria-invalid={Boolean(error)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-11 text-slate-800 focus:border-red-500 focus:outline-none" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error ? <p className="text-sm font-medium text-red-600" role="alert">{error}</p> : null}
            <div className="flex items-center justify-between text-sm text-slate-600">
              <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Remember me</label>
              <Link href="/account/forgot-password" className="font-medium text-red-600 hover:text-red-500">Forgot password?</Link>
            </div>
            <button type="submit" className="w-full rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600">Login</button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-600">
            Don’t have an account? <Link href="/account/register" className="font-semibold text-red-600">Create one</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
