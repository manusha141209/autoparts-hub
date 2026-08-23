import Link from "next/link";
import { products } from "@/lib/data/products";

export default function AdminProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-red-600">Admin</div>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Product Management</h1>
        </div>
        <button type="button" className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Add product</button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-6 gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <span>Product</span>
          <span>SKU</span>
          <span>Category</span>
          <span>Price</span>
          <span>Stock</span>
          <span>Actions</span>
        </div>
        {products.slice(0, 8).map((product) => (
          <div key={product.id} className="grid grid-cols-6 gap-3 border-b border-slate-200 px-4 py-4 text-sm text-slate-700 last:border-b-0">
            <div className="font-semibold text-slate-900">{product.name}</div>
            <span>{product.sku}</span>
            <span>{product.category}</span>
            <span>${product.price}</span>
            <span>{product.stock}</span>
            <div className="flex gap-2">
              <Link href={`/product/${product.slug}`} className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700">View</Link>
              <button type="button" className="rounded-lg bg-red-50 px-2 py-1 text-xs font-medium text-red-600">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
