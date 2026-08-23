import Link from "next/link";

const stats = [
  { label: "Total sales", value: "$224,850", change: "+12.4%" },
  { label: "Total orders", value: "1,368", change: "+8.2%" },
  { label: "Total customers", value: "842", change: "+14.6%" },
  { label: "Total products", value: "248", change: "+9.1%" },
];

const lowStock = [
  { name: "Bosch Brake Pads", sku: "BOS-BP-204", stock: 12 },
  { name: "Exide Battery", sku: "EXI-BAT-410", stock: 9 },
  { name: "LED Fog Light Set", sku: "HEL-FOG-300", stock: 7 },
];

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-red-600">Admin</div>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Dashboard Overview</h1>
        </div>
        <Link href="/admin/products" className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Manage products</Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-sm text-slate-500">{stat.label}</div>
            <div className="mt-3 text-3xl font-black text-slate-950">{stat.value}</div>
            <div className="mt-2 text-sm font-medium text-emerald-600">{stat.change}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Revenue overview</h2>
          <div className="mt-6 h-52 rounded-2xl bg-gradient-to-r from-slate-100 via-white to-red-50 p-4">
            <div className="flex h-full items-end gap-3">
              {[42, 58, 65, 78, 90, 120, 160, 140, 180, 205, 190, 245].map((height, index) => (
                <div key={index} className="flex-1 rounded-t-2xl bg-gradient-to-t from-red-500 to-red-300" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Low-stock alerts</h3>
          <div className="mt-5 space-y-4">
            {lowStock.map((item) => (
              <div key={item.sku} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-semibold text-slate-900">{item.name}</div>
                <div className="mt-1 text-sm text-slate-600">{item.sku}</div>
                <div className="mt-2 text-sm font-semibold text-red-600">Only {item.stock} left</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
