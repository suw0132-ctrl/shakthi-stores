import Link from "next/link";

export default function QualityPage() {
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
            Freshness-first • Trusted sourcing • UK supply
          </p>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Quality & Sourcing
          </h1>

          <p className="mt-4 max-w-3xl text-emerald-100/90 md:text-lg">
            Quality and authenticity are at the heart of Shakthi Stores. We carefully
            source and handle spices from Sri Lanka and supply responsibly in the UK —
            focusing on freshness, hygiene, and consistency in every batch.
          </p>

          {/* CTA buttons (no stray text lines) */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-sm hover:bg-amber-300"
            >
              View Products
            </Link>

            <Link
              href="/contact"
              className="rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
            >
              Wholesale Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* QUALITY PILLARS */}
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900/70">
          Our Quality Promise
        </p>
        <h2 className="mt-2 text-xl font-semibold text-emerald-950 md:text-2xl">
          Clean process. Clear standards. Consistent supply.
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-gray-600">
          We focus on responsible sourcing and careful handling so customers and wholesale
          buyers can order with confidence.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Pillar
            icon="✓"
            title="Direct sourcing from Sri Lanka"
            desc="We work with trusted sources and carefully select chillies and spices to maintain authenticity."
          />
          <Pillar
            icon="🧼"
            title="Hygienic handling & packaging"
            desc="Clean handling and secure packaging help preserve aroma, colour, and freshness."
          />
          <Pillar
            icon="🏷"
            title="Clear product labelling"
            desc="We aim to provide clear product information so customers know what they are buying."
          />
          <Pillar
            icon="🛡"
            title="Commitment to UK supply standards"
            desc="We support responsible distribution and align our practices with UK food safety expectations."
          />
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="rounded-3xl bg-amber-50/70 p-8 ring-1 ring-emerald-900/10 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900/70">
          From Sri Lanka to the UK
        </p>
        <h2 className="mt-2 text-xl font-semibold text-emerald-950 md:text-2xl">
          A simple process that protects freshness
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-emerald-950/80">
          We follow a consistent approach to keep quality high at each stage.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-5">
          <Step number="1" title="Select" desc="Choose chillies/spices carefully." />
          <Step number="2" title="Prepare" desc="Clean and ready for processing." />
          <Step number="3" title="Process" desc="Grind/powder consistently." />
          <Step number="4" title="Pack" desc="Pack to protect aroma & colour." />
          <Step number="5" title="Supply" desc="Retail + wholesale delivery in the UK." />
        </div>
      </section>

      {/* WHOLESALE DOCUMENTATION / CTA */}
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
        <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
              Wholesale documentation & transparency
            </h2>
            <p className="mt-3 text-sm text-gray-700">
              For wholesale buyers, available product documentation and supplier details can be provided
              upon request. Share the product name, quantities, and delivery postcode — we’ll respond with
              availability and pricing.
            </p>

            <div className="mt-6 rounded-3xl border border-emerald-900/10 bg-emerald-50 p-6">
              <p className="text-sm font-semibold text-emerald-950">
                Freshness note
              </p>
              <p className="mt-2 text-sm text-emerald-950/80">
                We aim to keep stock fresh and consistent by focusing on careful processing, clean packaging,
                and reliable distribution between Sri Lanka and the UK.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-900 to-lime-900 p-6 text-white ring-1 ring-emerald-900/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Bulk orders
            </p>
            <h3 className="mt-2 text-lg font-semibold">
              Request wholesale pricing
            </h3>
            <p className="mt-2 text-sm text-white/85">
              Fast response for shops, restaurants, and caterers.
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/contact"
                className="rounded-xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-emerald-950 hover:bg-amber-300"
              >
                Contact Us →
              </Link>

              <Link
                href="/retail-wholesale"
                className="rounded-xl bg-white/10 px-5 py-3 text-center text-sm font-semibold ring-1 ring-white/15 hover:bg-white/15"
              >
                Retail & Wholesale →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Pillar({ icon, title, desc }) {
  return (
    <div className="rounded-3xl bg-gray-50 p-6 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="mt-1 grid h-10 w-10 place-items-center rounded-2xl bg-emerald-900/10 text-emerald-950">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-emerald-950">{title}</h3>
          <p className="mt-2 text-sm text-gray-700">{desc}</p>
        </div>
      </div>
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