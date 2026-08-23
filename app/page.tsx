import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, ChevronRight, Gauge, ShieldCheck, ShoppingBag, Sparkles, Star, Truck } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { categories, featuredProducts, newArrivals, reviews } from "@/lib/data/products";

export default function HomePage() {
  return (
    <div className="bg-slate-50">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(239,68,68,0.32),transparent_25%),linear-gradient(120deg,#020617_0%,#0f172a_45%,#111827_100%)]" />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-28">
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1 text-sm text-red-200">
              <Sparkles className="h-4 w-4" />
              Premium automotive parts & accessories
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Find the Right Parts. <span className="text-red-500">Keep Your Vehicle Moving.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-300">
              Quality automotive parts and accessories for cars, trucks, SUVs, and custom builds. Built to perform, last longer, and fit perfectly.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-400">
                Shop Parts <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/shop" className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-red-500 hover:text-red-200">
                Explore Deals
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 text-sm text-slate-300">
              <div><div className="text-3xl font-black text-white">20k+</div><div className="text-slate-400">Parts Sold</div></div>
              <div><div className="text-3xl font-black text-white">4.9/5</div><div className="text-slate-400">Customer Rating</div></div>
              <div><div className="text-3xl font-black text-white">48h</div><div className="text-slate-400">Fast Dispatch</div></div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl shadow-red-500/10 backdrop-blur-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Vehicle Finder</p>
                <h2 className="mt-2 text-2xl font-bold text-white">Select Your Vehicle</h2>
              </div>
              <div className="rounded-xl bg-red-500/10 p-2 text-red-400"><Gauge className="h-6 w-6" /></div>
            </div>
            <div className="space-y-4">
              {[
                { label: "Year", value: "2024" },
                { label: "Make", value: "Toyota" },
                { label: "Model", value: "Corolla" },
                { label: "Variant / Engine", value: "1.8L Petrol" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="mb-2 block text-sm font-medium text-slate-300">{field.label}</label>
                  <select className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-200 outline-none focus:border-red-500">
                    <option>{field.value}</option>
                  </select>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              <div className="flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4" /> Compatible parts found</div>
              <p className="mt-2 text-emerald-100">12 recommended products for your Toyota Corolla 2024.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-600">Shop by category</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Popular Automotive Categories</h2>
          </div>
          <Link href="/shop" className="hidden items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-600 md:inline-flex">
            Browse all categories <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.slice(0, 8).map((category) => (
            <Link key={category.name} href="/shop" className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-52 overflow-hidden">
                <img src={category.image} alt={category.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="text-xl font-bold">{category.name}</div>
                  <div className="text-sm text-slate-200">{category.count}+ parts</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-600">Featured products</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">Top Picks for Your Ride</h2>
            </div>
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-600">
              View all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { title: "Limited-Time Offers", text: "Get up to 40% off premium replacements, filters, and accessories for this month only.", button: "Shop Deals" },
            { title: "New Arrivals", text: "Fresh additions to upgrade your performance, style, and daily driving comfort.", button: "Explore New" },
            { title: "VIP Deals", text: "Member pricing, bundle savings, and free shipping on select upgrades for your garage.", button: "Join Now" },
          ].map((deal) => (
            <div key={deal.title} className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-7 text-white shadow-lg">
              <div className="text-sm uppercase tracking-[0.2em] text-red-300">Deals</div>
              <h3 className="mt-3 text-2xl font-bold">{deal.title}</h3>
              <p className="mt-4 text-slate-300">{deal.text}</p>
              <button type="button" className="mt-6 rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400">{deal.button}</button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-600">Fresh arrivals</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">Recently Added to Inventory</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-600">Why choose us</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Built for Drivers Who Expect More</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {[
            { icon: BadgeCheck, title: "Genuine Quality Parts", text: "OEM-grade products built for reliability." },
            { icon: Truck, title: "Fast Delivery", text: "Quick dispatch and nationwide shipping." },
            { icon: ShieldCheck, title: "Secure Payments", text: "Protected checkout with Stripe integration." },
            { icon: ShoppingBag, title: "Easy Returns", text: "Simple return process with support." },
            { icon: Star, title: "Expert Support", text: "Dedicated guidance from automotive specialists." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-400">Customer reviews</p>
            <h2 className="mt-2 text-3xl font-bold">Drivers Love AutoParts Hub</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
                <div className="mb-4 flex items-center gap-1 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={`${review.id}-${index}`} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-base leading-7 text-slate-200">“{review.comment}”</p>
                <div className="mt-6 border-t border-slate-800 pt-4">
                  <div className="font-semibold text-white">{review.name}</div>
                  <div className="text-sm text-slate-400">Purchased: {review.product}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-r from-slate-950 via-slate-900 to-red-900 p-8 text-white shadow-xl lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-200">Newsletter</p>
              <h2 className="mt-3 text-3xl font-bold">Stay ahead of the next upgrade</h2>
              <p className="mt-3 max-w-xl text-slate-300">Get product alerts, discount codes, and curated recommendations for your next maintenance or performance upgrade.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input type="email" placeholder="Enter your email" className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-red-500 focus:outline-none" />
                <button type="button" className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-400">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
