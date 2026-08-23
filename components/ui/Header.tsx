"use client";

import Link from "next/link";
import { Menu, Search, ShoppingCart, User, Heart, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { products } from "@/lib/data/products";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/shop" },
  { label: "Brands", href: "/shop" },
  { label: "Deals", href: "/shop" },
  { label: "New Arrivals", href: "/shop" },
];

export function Header() {
  const { cartCount, wishlistCount, user } = useStore();
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const suggestions = useMemo(() => {
    if (!search.trim()) return [];
    const query = search.toLowerCase();
    return products
      .filter((product) => {
        const haystack = [
          product.name,
          product.brand,
          product.category,
          product.partNumber,
          product.sku,
          product.shortDescription,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      })
      .slice(0, 5);
  }, [search]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-slate-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500 font-black text-white shadow-lg shadow-red-500/30">
            AH
          </div>
          <div>
            <div className="text-lg font-black tracking-tight text-white">AutoParts Hub</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Automotive Store</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-sm font-medium text-slate-200 transition hover:text-red-400">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden flex-1 px-6 lg:block">
          <div className="relative mx-auto max-w-xl">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search parts, brands, models..."
              className="w-full rounded-full border border-slate-700 bg-slate-900 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-red-500 focus:outline-none"
            />
            {suggestions.length > 0 ? (
              <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-xl">
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    className="flex items-center justify-between px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-800"
                  >
                    <span>{item.name}</span>
                    <span className="text-xs text-slate-400">{item.brand}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/wishlist" className="relative rounded-full border border-slate-700 p-2.5 text-slate-200 transition hover:border-red-500 hover:text-red-400">
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>
          <Link href="/cart" className="relative rounded-full border border-slate-700 p-2.5 text-slate-200 transition hover:border-red-500 hover:text-red-400">
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            ) : null}
          </Link>
          <Link href={user ? "/account/profile" : "/account/login"} className="hidden items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:border-red-500 lg:flex">
            <User className="h-4 w-4" />
            {user ? user.name.split(" ")[0] : "Account"}
          </Link>
          <button type="button" onClick={() => setMobileOpen((prev) => !prev)} className="rounded-full border border-slate-700 p-2.5 text-slate-200 lg:hidden">
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 lg:hidden">
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search parts..."
              className="w-full rounded-full border border-slate-700 bg-slate-900 py-2.5 pl-11 pr-4 text-sm text-white"
            />
          </div>
          <div className="space-y-3">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="block text-sm font-medium text-slate-200" onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
