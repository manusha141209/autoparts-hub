"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/components/providers/StoreProvider";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, addToWishlist, wishlist, removeFromWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden">
        <img src={product.images[0]} alt={product.name} className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => (isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id))}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/90 text-slate-700 shadow-sm transition hover:scale-105"
          aria-label="Add to wishlist"
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-slate-700"}`} />
        </button>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
          <span>{product.brand}</span>
          <span className="rounded-full bg-slate-100 px-2 py-1 font-medium text-slate-700">{product.category}</span>
        </div>

        <Link href={`/product/${product.slug}`} className="block text-lg font-semibold text-slate-900 transition hover:text-red-600">
          {product.name}
        </Link>

        <div className="flex items-center gap-2 text-sm text-amber-500">
          <Star className="h-4 w-4 fill-current" />
          <span className="font-medium text-slate-700">{product.rating}</span>
          <span className="text-slate-500">({product.reviewCount})</span>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-slate-950">${product.price}</span>
              {product.originalPrice ? (
                <span className="text-sm text-slate-400 line-through">${product.originalPrice}</span>
              ) : null}
            </div>
            <p className={`mt-1 text-xs font-medium ${product.stock > 0 ? "text-emerald-600" : "text-red-600"}`}>
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-950 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-red-600"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
