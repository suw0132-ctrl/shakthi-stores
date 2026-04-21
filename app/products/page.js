import Link from "next/link";

const products = [
  {
    title: "Sri Lankan Chilli Powder",
    subtitle: "Bold heat • Rich colour • Authentic aroma",
    description:
      "Finely ground chilli powder prepared with a freshness-first approach—ideal for Sri Lankan and South Asian cooking.",
    tags: ["Direct Sri Lanka sourcing", "Retail packs", "Wholesale / bulk"],
    highlight: "Best Seller",
  },
  {
    title: "Curry Powder & Spice Blends",
    subtitle: "Traditional blends • Balanced flavour",
    description:
      "A range of Sri Lankan spice blends including curry powder and roasted spices. Availability depends on stock and season.",
    tags: ["Available on request", "Wholesale friendly", "Great for restaurants"],
    highlight: "Available on Request",
  },
];

const comingSoon = [
  "Roasted chilli powder",
  "Mixed spices",
  "Special curry blends",
  "Restaurant-size packs",
];

export default function ProductsPage() {
  return (
    <div className="space-y-10">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-lime-900 p-8 text-white shadow-sm ring-1 ring-white/10 md:p-12">
        {/* soft organic glow */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-lime-400/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl" />
        </div>

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium ring-1 ring-white/15">
            <span className="h-2 w-2 rounded-full bg-lime-300" />
            Retail & Wholesale • Imported from Sri Lanka • Supplied in the UK
          </p>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Our Products
          </h1>

          <p className="mt-4 max-w-3xl text-emerald-100/90 md:text-lg">
            Authentic Sri Lankan chilli and spices imported to the UK. Choose
            retail packs for home cooking or request wholesale pricing for shops,
            restaurants, and caterers.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-sm hover:bg-amber-300"
            >
              Wholesale Enquiry
            </Link>

            <Link
              href="/retail-wholesale"
              className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              Retail & Wholesale Details
            </Link>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="grid gap-6 md:grid-cols-2">
        {products.map((p) => (
          <ProductCard key={p.title} product={p} />
        ))}
      </section>

      {/* COMING SOON */}
      <section className="rounded-3xl bg-amber-50/70 p-8 ring-1 ring-emerald-900/10 md:p-12">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900/70">
            Expanding our range
          </p>
          <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
            Coming Soon
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-emerald-950/80">
            We’re growing our product list. If you’re a wholesale buyer, tell us what you need and we’ll confirm availability.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {comingSoon.map((item) => (
            <span
              key={item}
              className="rounded-full bg-white px-3 py-1 text-xs font-medium text-emerald-950 ring-1 ring-emerald-900/10"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-7">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-amber-50 shadow-sm hover:bg-emerald-800"
          >
            Request stock list →
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
              Need retail packs or bulk supply?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-gray-600">
              Message us with product name, pack size, quantity, and delivery postcode. We’ll respond with availability and pricing.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-sm hover:bg-amber-300"
            >
              Contact Us
            </Link>
            <Link
              href="/quality"
              className="rounded-xl border border-emerald-900/15 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-100"
            >
              Quality & Sourcing →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Top label */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-emerald-950">
            {product.title}
          </h2>
          <p className="mt-1 text-sm text-emerald-950/70">{product.subtitle}</p>
        </div>

        <span className="shrink-0 rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold text-emerald-950 ring-1 ring-emerald-900/10">
          {product.highlight}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-gray-700">
        {product.description}
      </p>

      {/* Tags */}
      <div className="mt-5 flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700 ring-1 ring-black/5"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-amber-50 shadow-sm hover:bg-emerald-800"
        >
          Enquire Now
        </Link>

        <Link
          href="/quality"
          className="rounded-xl border border-emerald-900/15 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-emerald-100"
        >
          Quality & Sourcing
        </Link>
      </div>

      {/* Subtle bottom accent line */}
      <div className="mt-6 h-px w-full bg-gradient-to-r from-amber-300/0 via-amber-300/40 to-amber-300/0 opacity-0 transition group-hover:opacity-100" />
    </div>
  );
}