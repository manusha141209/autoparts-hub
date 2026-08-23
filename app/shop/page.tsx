"use client";

import { useMemo, useState } from "react";
import { Filter, Grid2x2, List, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/lib/data/products";

const filters = {
  category: ["Brake Parts", "Batteries", "Tires & Wheels", "Engine Parts", "Lighting", "Electrical & Electronics", "Filters", "Suspension", "Tools", "Interior Accessories", "Exterior Accessories", "Oils & Fluids"],
  brand: ["Bosch", "Exide", "Michelin", "Philips", "NGK", "Castrol", "Monroe", "Craftsman", "AUTOFORM", "Hella", "Sachs", "MAHLE"],
};

export default function ShopPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [price, setPrice] = useState(300);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesBrand = selectedBrand === "All" || product.brand === selectedBrand;
      const matchesPrice = product.price <= price;
      return matchesCategory && matchesBrand && matchesPrice;
    });
  }, [selectedBrand, selectedCategory, price]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-red-600">Shop</div>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Parts & Accessories</h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">{visibleProducts.length} products</span>
          <div className="flex overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm">
            <button type="button" onClick={() => setView("grid")} className={`p-2.5 ${view === "grid" ? "bg-slate-950 text-white" : "text-slate-600"}`}><Grid2x2 className="h-4 w-4" /></button>
            <button type="button" onClick={() => setView("list")} className={`p-2.5 ${view === "list" ? "bg-slate-950 text-white" : "text-slate-600"}`}><List className="h-4 w-4" /></button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Filters</h2>
            <SlidersHorizontal className="h-4 w-4 text-slate-500" />
          </div>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Category</label>
              <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:border-red-500 focus:outline-none">
                <option>All</option>
                {filters.category.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Brand</label>
              <select value={selectedBrand} onChange={(event) => setSelectedBrand(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:border-red-500 focus:outline-none">
                <option>All</option>
                {filters.brand.map((brand) => <option key={brand}>{brand}</option>)}
              </select>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
                <span>Price range</span>
                <span className="text-red-600">Up to ${price}</span>
              </div>
              <input type="range" min="20" max="400" value={price} onChange={(event) => setPrice(Number(event.target.value))} className="w-full accent-red-500" />
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                <span>Availability</span>
                <Filter className="h-4 w-4 text-slate-400" />
              </div>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> In stock</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> On sale</label>
                <label className="flex items-center gap-2"><input type="checkbox" /> New arrivals</label>
              </div>
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-600">Showing <span className="font-semibold text-slate-900">{visibleProducts.length}</span> results</div>
            <select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 focus:border-red-500 focus:outline-none">
              <option>Relevance</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Highest Rated</option>
              <option>Newest</option>
            </select>
          </div>

          <div className={view === "grid" ? "grid gap-6 md:grid-cols-2 xl:grid-cols-3" : "space-y-4"}>
            {visibleProducts.map((product) => (
              <div key={product.id} className={view === "list" ? "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" : ""}>
                {view === "list" ? (
                  <div className="flex flex-col gap-4 p-4 md:flex-row">
                    <img src={product.images[0]} alt={product.name} className="h-48 w-full rounded-2xl object-cover md:w-56" />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-red-600">{product.brand}</div>
                        <h3 className="mt-2 text-xl font-bold text-slate-900">{product.name}</h3>
                        <p className="mt-2 text-sm text-slate-600">{product.shortDescription}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <div className="text-2xl font-black text-slate-950">${product.price}</div>
                          {product.originalPrice ? <div className="text-sm text-slate-400 line-through">${product.originalPrice}</div> : null}
                        </div>
                        <button type="button" className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white">Add to Cart</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <ProductCard product={product} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
