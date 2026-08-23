"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg">
        <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-slate-950 p-8 text-white">
            <div className="text-sm uppercase tracking-[0.26em] text-red-300">Create account</div>
            <h1 className="mt-4 text-4xl font-black">Build your automotive account</h1>
            <p className="mt-4 text-slate-300">Track orders, save favorites, and unlock member pricing on premium parts and accessories.</p>
          </div>

          <div className="p-8 sm:p-10">
            <form className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Full name</label>
                <input type="text" placeholder="Alex Driver" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 focus:border-red-500 focus:outline-none" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                <input type="email" placeholder="alex@email.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 focus:border-red-500 focus:outline-none" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Phone</label>
                <input type="tel" placeholder="+1 415 555 0192" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 focus:border-red-500 focus:outline-none" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <input type={showPassword ? "text" : "password"} placeholder="Minimum 8 characters" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 focus:border-red-500 focus:outline-none" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Confirm password</label>
                <input type={showPassword ? "text" : "password"} placeholder="Repeat password" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 focus:border-red-500 focus:outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" /> Show passwords</label>
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600">Create account</button>
              </div>
            </form>
            <div className="mt-6 text-center text-sm text-slate-600">
              Already have an account? <Link href="/account/login" className="font-semibold text-red-600">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
