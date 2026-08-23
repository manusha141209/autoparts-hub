"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";
import { products } from "@/lib/data/products";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useStore();
  const wishlistProducts = products.filter((product) => wishlist.includes(product.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600">
          <Heart className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-3xl font-black text-slate-900">Your wishlist is empty</h1>
        <p className="mt-3 text-slate-600">Save parts you love and compare them later.</p>
        <Link href="/shop" className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-600">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-red-600">Wishlist</div>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Saved for Later</h1>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {wishlistProducts.map((product) => (
          <div key={product.id} className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
            <button type="button" onClick={() => removeFromWishlist(product.id)} className="absolute right-6 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-500 shadow-md">
              <Heart className="h-4 w-4 fill-red-500" />
            </button>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
