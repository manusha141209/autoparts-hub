"use client";

import { notFound } from "next/navigation";
import { useState } from "react";
import { Heart, Minus, Plus, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";
import { products } from "@/lib/data/products";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);
  const { addToCart, addToWishlist, wishlist, removeFromWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    notFound();
  }

  const isWishlisted = wishlist.includes(product.id);
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
            <img src={product.images[selectedImage]} alt={product.name} className="h-[430px] w-full rounded-2xl object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {product.images.map((image, index) => (
              <button key={image} type="button" onClick={() => setSelectedImage(index)} className={`overflow-hidden rounded-2xl border ${selectedImage === index ? "border-red-500" : "border-slate-200"}`}>
                <img src={image} alt={`${product.name} view ${index + 1}`} className="h-24 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-red-600">{product.brand}</div>
            <button type="button" onClick={() => (isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id))} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-red-200 hover:text-red-500">
              <Heart className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
            </button>
          </div>

          <h1 className="mt-4 text-3xl font-black text-slate-950">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
            <div className="flex items-center gap-1 text-amber-500"><Star className="h-4 w-4 fill-current" /> {product.rating}</div>
            <span>({product.reviewCount} reviews)</span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">{product.stock > 0 ? "In stock" : "Out of stock"}</span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <div className="text-4xl font-black text-slate-950">${product.price}</div>
            {product.originalPrice ? <div className="text-lg text-slate-400 line-through">${product.originalPrice}</div> : null}
          </div>

          <p className="mt-5 text-slate-600">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50">
              <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} className="p-3 text-slate-700"><Minus className="h-4 w-4" /></button>
              <span className="min-w-10 text-center font-semibold text-slate-900">{quantity}</span>
              <button type="button" onClick={() => setQuantity((current) => current + 1)} className="p-3 text-slate-700"><Plus className="h-4 w-4" /></button>
            </div>
            <button type="button" onClick={() => addToCart(product, quantity)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 font-semibold text-white transition hover:bg-red-600">
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </button>
            <button type="button" className="rounded-xl border border-slate-200 bg-white px-5 py-3.5 font-semibold text-slate-700 transition hover:border-red-200 hover:text-red-600">Buy Now</button>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-600">
            <div className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Warranty: {product.warranty}</div>
            <div className="flex items-center gap-3"><Truck className="h-4 w-4 text-emerald-600" /> Free shipping over $150</div>
            <div className="flex items-center gap-3"><Star className="h-4 w-4 text-amber-500" /> SKU: {product.sku}</div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Product Specifications</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{key}</div>
                <div className="mt-2 text-base font-semibold text-slate-900">{value}</div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-slate-900">Vehicle Compatibility</h3>
            <div className="mt-5 space-y-3">
              {product.compatibleVehicles.map((vehicle) => (
                <div key={`${vehicle.make}-${vehicle.model}`} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <div className="font-semibold text-slate-900">{vehicle.make} {vehicle.model}</div>
                    <div className="text-sm text-slate-600">{vehicle.year} • {vehicle.engine}</div>
                  </div>
                  <div className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">Compatible</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Why customers buy this</h2>
          <div className="mt-6 space-y-5">
            {[
              "Premium-grade materials and reliable build quality",
              "Compatible with many popular vehicle models",
              "Easy installation and low maintenance needs",
              "Backed by warranty and trusted automotive support",
            ].map((point) => (
              <div key={point} className="flex gap-3 text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-600">✓</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-red-600">Related products</div>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Similar & alternative picks</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
