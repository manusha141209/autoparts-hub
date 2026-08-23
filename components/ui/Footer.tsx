import Link from "next/link";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500 font-black text-white">AH</div>
            <div>
              <div className="text-lg font-black tracking-tight text-white">AutoParts Hub</div>
            </div>
          </div>
          <p className="text-sm leading-7 text-slate-400">
            Premium automotive parts and accessories for cars, trucks, SUVs, and commercial vehicles.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">Company</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><Link href="/about" className="hover:text-red-400">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-red-400">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-red-400">FAQ</Link></li>
            <li><Link href="/shipping" className="hover:text-red-400">Shipping Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">Support</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><Link href="/returns" className="hover:text-red-400">Return Policy</Link></li>
            <li><Link href="/privacy" className="hover:text-red-400">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-red-400">Terms & Conditions</Link></li>
            <li><Link href="/support" className="hover:text-red-400">Customer Support</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">Contact</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-red-400" /> +1 (800) 555-0127</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-red-400" /> support@autopartshub.com</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-red-400" /> 500 Engine Ave, Detroit, MI</li>
          </ul>
          <div className="mt-5 flex gap-3 text-slate-200">
            <span className="rounded-full border border-slate-700 p-2"><Globe className="h-4 w-4" /></span>
            <span className="rounded-full border border-slate-700 p-2"><MessageCircle className="h-4 w-4" /></span>
            <span className="rounded-full border border-slate-700 p-2"><Mail className="h-4 w-4" /></span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 AutoParts Hub. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Secure Payments</span>
            <span>Fast Shipping</span>
            <span>Expert Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
