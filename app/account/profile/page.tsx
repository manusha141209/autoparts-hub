"use client";

import { useStore } from "@/components/providers/StoreProvider";

export default function ProfilePage() {
  const { user } = useStore();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black text-slate-900">My Profile</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500 text-xl font-bold text-white">{user?.name?.slice(0, 1) || "A"}</div>
            <div>
              <div className="text-xl font-bold text-slate-900">{user?.name || "Alex Driver"}</div>
              <div className="text-sm text-slate-600">{user?.email || "alex@example.com"}</div>
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl bg-slate-50 p-3">Total purchases: $1,240</div>
            <div className="rounded-2xl bg-slate-50 p-3">Orders: 7</div>
            <div className="rounded-2xl bg-slate-50 p-3">Saved addresses: 2</div>
          </div>
        </aside>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 text-xl font-bold text-slate-900">Account information</div>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Full name</label>
              <input defaultValue={user?.name || "Alex Driver"} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
              <input defaultValue={user?.email || "alex@example.com"} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Phone</label>
              <input defaultValue={user?.phone || "+1 415 555 0192"} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Role</label>
              <input defaultValue={user?.role || "customer"} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
            </div>
          </div>
          <button type="button" className="mt-6 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600">Save changes</button>
        </div>
      </div>
    </div>
  );
}
