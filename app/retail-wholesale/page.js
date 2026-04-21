import Link from "next/link";

export default function RetailWholesalePage() {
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
            Retail packs • Wholesale & bulk supply • UK distribution
          </p>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Retail & Wholesale
          </h1>

          <p className="mt-4 max-w-3xl text-emerald-100/90 md:text-lg">
            Shakthi Stores supplies Sri Lankan chilli powder and spices to the UK for
            both <span className="font-semibold text-amber-200">home customers</span> and{" "}
            <span className="font-semibold text-amber-200">business buyers</span>.
            Whether you need retail packs or bulk quantities, we respond quickly with availability and pricing.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-sm hover:bg-amber-300"
            >
              Request Pricing
            </Link>

            <Link
              href="/products"
              className="rounded-xl bg-white/10 px-6 py-3 text-sm font-medium text-white ring-1 ring-white/15 hover:bg-white/15"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>

      {/* TWO CARDS */}
      <section className="grid gap-6 md:grid-cols-2">
        {/* RETAIL */}
        <div className="group rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
                Retail Customers
              </h2>
              <p className="mt-2 text-sm text-emerald-950/70">
                Perfect for home cooking and everyday use.
              </p>
            </div>
            <span className="rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold text-emerald-950 ring-1 ring-emerald-900/10">
              Retail Packs
            </span>
          </div>

          <div className="mt-5 space-y-3 text-sm text-gray-700">
            <Feature icon="✓" text="Ideal for Sri Lankan & South Asian dishes" />
            <Feature icon="✦" text="Fresh, aromatic spices with authentic flavour" />
            <Feature icon="⬤" text="Available in convenient retail pack sizes" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-amber-50 hover:bg-emerald-800"
            >
              Retail Enquiry
            </Link>

            <Link
              href="/products"
              className="rounded-xl px-5 py-2.5 text-sm font-medium text-emerald-950 ring-1 ring-emerald-900/15 hover:bg-emerald-50"
            >
              Browse Products
            </Link>
          </div>

          {/* subtle accent line */}
          <div className="mt-6 h-px w-full bg-gradient-to-r from-amber-300/0 via-amber-300/50 to-amber-300/0 opacity-0 transition group-hover:opacity-100" />
        </div>

        {/* WHOLESALE */}
        <div className="group rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
                Wholesale Buyers
              </h2>
              <p className="mt-2 text-sm text-emerald-950/70">
                Bulk supply for shops, restaurants, and caterers.
              </p>
            </div>
            <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-emerald-950 ring-1 ring-amber-400/30">
              Wholesale
            </span>
          </div>

          <div className="mt-5 space-y-3 text-sm text-gray-700">
            <Feature icon="£" text="Competitive wholesale pricing" />
            <Feature icon="⚡" text="Flexible quantities and fast response" />
            <Feature icon="🚚" text="UK‑based distribution & support" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-amber-300"
            >
              Request Wholesale Pricing
            </Link>

            <Link
              href="/quality"
              className="rounded-xl px-5 py-2.5 text-sm font-medium text-emerald-950 ring-1 ring-emerald-900/15 hover:bg-emerald-50"
            >
              Quality & Sourcing
            </Link>
          </div>

          <div className="mt-6 h-px w-full bg-gradient-to-r from-amber-300/0 via-amber-300/50 to-amber-300/0 opacity-0 transition group-hover:opacity-100" />
        </div>
      </section>

      {/* HOW TO ORDER (CONVERSION BOOSTER) */}
      <section className="rounded-3xl bg-amber-50/70 p-8 ring-1 ring-emerald-900/10 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900/70">
          How to order
        </p>
        <h2 className="mt-2 text-xl font-semibold text-emerald-950 md:text-2xl">
          Simple steps for retail or wholesale
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-emerald-950/80">
          Share a few details and we’ll respond with stock availability and pricing.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <Step number="1" title="Choose product" desc="Chilli powder or spice blends." />
          <Step number="2" title="Select type" desc="Retail or wholesale/bulk." />
          <Step number="3" title="Send details" desc="Quantity + pack size + postcode." />
          <Step number="4" title="Get pricing" desc="We reply with availability & quote." />
        </div>

        <div className="mt-7">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-amber-50 hover:bg-emerald-800"
          >
            Contact Shakthi Stores →
          </Link>
        </div>
      </section>

      {/* WHOLESALE CTA PANEL */}
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
        <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
              Wholesale support for UK businesses
            </h2>
            <p className="mt-3 text-sm text-gray-700">
              If you’re a shop, restaurant, or caterer, we can support bulk orders with
              consistent supply. Share your requirements and we’ll send a quote.
            </p>

            <div className="mt-6 rounded-3xl border border-emerald-900/10 bg-emerald-50 p-6">
              <p className="text-sm font-semibold text-emerald-950">Tip for fast quotes</p>
              <p className="mt-2 text-sm text-emerald-950/80">
                Include product name, pack size, quantity, delivery postcode, and your business name.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-900 to-lime-900 p-6 text-white ring-1 ring-emerald-900/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Bulk orders
            </p>
            <h3 className="mt-2 text-lg font-semibold">Request a quote</h3>
            <p className="mt-2 text-sm text-white/85">
              We respond quickly for wholesale enquiries.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/contact"
                className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-amber-300"
              >
                Wholesale Enquiry →
              </Link>
              <Link
                href="/products"
                className="rounded-xl bg-white/10 px-5 py-2.5 text-sm font-medium text-white ring-1 ring-white/15 hover:bg-white/15"
              >
                View Products →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, text }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-2xl bg-emerald-900/10 text-sm font-semibold text-emerald-950">
        {icon}
      </div>
      <p className="text-sm text-gray-700">{text}</p>
    </div>
  );
}

function Step({ number, title, desc }) {
  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-black/5">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-emerald-900/10 text-sm font-semibold text-emerald-950">
          {number}
        </div>
        <div className="text-sm font-semibold text-emerald-950">{title}</div>
      </div>
      <p className="mt-3 text-sm text-gray-700">{desc}</p>
    </div>
  );
}