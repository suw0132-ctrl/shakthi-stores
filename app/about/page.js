import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="space-y-10">
      {/* HERO / INTRO */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-lime-900 p-8 text-emerald-50 shadow-sm ring-1 ring-white/10 md:p-12">
        {/* soft glow blobs */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-lime-400/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl" />
        </div>

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium ring-1 ring-white/15">
            <span className="h-2 w-2 rounded-full bg-lime-300" />
            From Sri Lanka to the UK • Made by us • Supplied with confidence
          </p>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            About Shakthi Stores
          </h1>

          <p className="mt-4 max-w-3xl text-emerald-100/90 md:text-lg">
            Shakthi Stores brings authentic Sri Lankan chilli and spices to the UK — with
            <span className="font-semibold text-amber-200"> quality that starts at the source</span>.
          </p>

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

      {/* STORY */}
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
        <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
          Our Story (Built on Trust & Freshness)
        </h2>

        <p className="mt-4 text-gray-700 leading-relaxed">
          We began with a trusted shop in Sri Lanka, where we carefully collect chillies and manage the
          full process <span className="font-semibold text-emerald-900">in-house</span>.
          From selection to grinding, we handle the work ourselves using dedicated equipment and a reliable team —
          so every batch is made with attention, consistency, and freshness.
        </p>

        <p className="mt-4 text-gray-700 leading-relaxed">
          Today, we import our products into the UK and supply both{" "}
          <span className="font-semibold text-emerald-900">retail customers</span> and{" "}
          <span className="font-semibold text-emerald-900">wholesale buyers</span>, including shops, restaurants,
          and caterers. Our focus is simple:{" "}
          <span className="font-semibold text-emerald-900">
            real Sri Lankan flavour, made with care, delivered with confidence.
          </span>
        </p>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="rounded-3xl bg-amber-50/70 p-8 ring-1 ring-emerald-900/10 md:p-12">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900/70">
            What makes us different
          </p>
          <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
            We don’t just sell spices — we produce them
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-emerald-950/80">
            Because we handle the full process ourselves, we can stand behind the quality of every batch.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start gap-3">
              <div className="mt-1 h-10 w-10 rounded-2xl bg-emerald-900/10 text-emerald-950 grid place-items-center">
                ✓
              </div>
              <div>
                <h3 className="text-lg font-semibold text-emerald-950">
                  Hands-on production
                </h3>
                <p className="mt-2 text-sm text-gray-700">
                  We don’t just resell — we prepare and produce our chilli powder ourselves in Sri Lanka.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start gap-3">
              <div className="mt-1 h-10 w-10 rounded-2xl bg-emerald-900/10 text-emerald-950 grid place-items-center">
                ✦
              </div>
              <div>
                <h3 className="text-lg font-semibold text-emerald-950">
                  Freshness-first
                </h3>
                <p className="mt-2 text-sm text-gray-700">
                  Carefully processed and packed for strong aroma, vibrant colour, and authentic taste.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start gap-3">
              <div className="mt-1 h-10 w-10 rounded-2xl bg-emerald-900/10 text-emerald-950 grid place-items-center">
                ⚙
              </div>
              <div>
                <h3 className="text-lg font-semibold text-emerald-950">
                  Trusted team & machines
                </h3>
                <p className="mt-2 text-sm text-gray-700">
                  A consistent process supported by the right equipment and experienced people.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start gap-3">
              <div className="mt-1 h-10 w-10 rounded-2xl bg-emerald-900/10 text-emerald-950 grid place-items-center">
                ⬤
              </div>
              <div>
                <h3 className="text-lg font-semibold text-emerald-950">
                  Retail + wholesale supply (UK)
                </h3>
                <p className="mt-2 text-sm text-gray-700">
                  Convenient packs for home use and bulk orders for shops, restaurants, and caterers across the UK.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION CALLOUT */}
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-900 to-lime-900 p-6 text-white ring-1 ring-emerald-900/20 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            Our mission
          </p>
          <h2 className="mt-2 text-xl font-semibold md:text-2xl">
            Deliver genuine Sri Lankan flavour with quality you can trust.
          </h2>
          <p className="mt-3 text-sm text-white/85">
            We focus on authenticity, freshness, and reliable supply — from our Sri Lankan production to UK customers.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-amber-300"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}