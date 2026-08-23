"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, subtotal } = useStore();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-3xl font-black text-slate-900">Your cart is empty</h1>
        <p className="mt-3 text-slate-600">Add a few essential parts and accessories to get started.</p>
        <Link href="/shop" className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-600">Continue shopping</Link>
      </div>
    );
  }

  const shipping = subtotal > 150 ? 0 : 18;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black text-slate-900">Shopping Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.product.id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
              <img src={item.product.images[0]} alt={item.product.name} className="h-28 w-full rounded-2xl object-cover sm:w-32" />
              <div className="flex flex-1 flex-col justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-red-600">{item.product.brand}</div>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">{item.product.name}</h2>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50">
                    <button type="button" onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)} className="p-2.5 text-slate-700"><Minus className="h-4 w-4" /></button>
                    <span className="min-w-9 text-center font-semibold text-slate-900">{item.quantity}</span>
                    <button type="button" onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)} className="p-2.5 text-slate-700"><Plus className="h-4 w-4" /></button>
                  </div>
                  <div className="text-xl font-black text-slate-950">${item.product.price * item.quantity}</div>
                </div>
              </div>
              <button type="button" onClick={() => removeFromCart(item.product.id)} className="flex items-center justify-center rounded-xl border border-slate-200 p-3 text-slate-500 transition hover:border-red-200 hover:text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Coupon</span><span>—</span></div>
          </div>
          <div className="mt-6 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between text-lg font-bold text-slate-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <Link href="/checkout" className="mt-6 block w-full rounded-xl bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-600">Proceed to Checkout</Link>
          <Link href="/shop" className="mt-3 block w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:text-red-600">Continue Shopping</Link>
        </aside>
      </div>
    </div>
  );
}
