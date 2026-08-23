"use client";

import Link from "next/link";
import { useStore } from "@/components/providers/StoreProvider";

export default function CheckoutPage() {
  const { cart, subtotal } = useStore();

  const shipping = subtotal > 150 ? 0 : 18;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black text-slate-900">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 text-lg font-bold text-slate-900">Shipping address</div>
            <div className="grid gap-4 md:grid-cols-2">
              <input placeholder="Full name" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
              <input placeholder="Phone" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
              <div className="md:col-span-2"><input placeholder="Address" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" /></div>
              <input placeholder="City" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
              <input placeholder="State" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
              <input placeholder="Postal code" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
              <input placeholder="Country" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800" />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 text-lg font-bold text-slate-900">Delivery</div>
            <div className="space-y-3">
              {[
                { label: "Standard Shipping", detail: "3-5 business days", cost: "$18" },
                { label: "Express Shipping", detail: "1-2 business days", cost: "$35" },
                { label: "Pickup in Store", detail: "Same-day availability", cost: "$0" },
              ].map((option) => (
                <label key={option.label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div>
                    <div className="font-semibold text-slate-900">{option.label}</div>
                    <div className="text-sm text-slate-600">{option.detail}</div>
                  </div>
                  <div className="font-semibold text-slate-900">{option.cost}</div>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 text-lg font-bold text-slate-900">Payment</div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Stripe payment integration ready. Add your stripe public/live keys in the environment config to enable secure card processing.
            </div>
          </div>
        </div>

        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Order review</h2>
          <div className="mt-5 space-y-4">
            {cart.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div>
                  <div className="font-semibold text-slate-900">{item.product.name}</div>
                  <div className="text-sm text-slate-500">Qty: {item.quantity}</div>
                </div>
                <div className="font-semibold text-slate-900">${(item.product.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-base font-bold text-slate-900"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <button type="button" className="mt-6 block w-full rounded-xl bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-600">Pay with Stripe</button>
          <Link href="/cart" className="mt-3 block w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:text-red-600">Back to cart</Link>
        </aside>
      </div>
    </div>
  );
}
