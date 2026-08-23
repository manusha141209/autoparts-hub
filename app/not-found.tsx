import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="text-sm font-semibold uppercase tracking-[0.28em] text-red-600">404</div>
      <h1 className="mt-4 text-5xl font-black text-slate-900">Page not found</h1>
      <p className="mt-4 text-lg text-slate-600">The part you are looking for is not available in this garage.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-600">Return home</Link>
    </div>
  );
}
