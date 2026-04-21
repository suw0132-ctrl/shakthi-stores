import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-12">
      {/* NATURAL HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-lime-900 text-white shadow-sm ring-1 ring-white/10">
        {/* Soft organic glow */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-lime-400/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl" />
        </div>

        <div className="relative grid gap-10 px-8 py-12 md:grid-cols-2 md:px-12 md:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-lime-300" />
              Imported from Sri Lanka • Supplied in the UK
            </p>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
              Natural Sri Lankan Chilli & Spices
            </h1>

            <p className="mt-4 max-w-xl text-white/85 md:text-lg">
              Shakthi Stores supplies authentic Sri Lankan spices with a focus on freshness,
              clean sourcing, and reliable UK distribution for retail and wholesale.
            </p>

            {/* Organic badges */}
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                Fresh Stock
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                Trusted Sourcing
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                UK Supply
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-xl bg-lime-300 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-sm transition hover:bg-lime-200"
              >
                View Products
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Wholesale Enquiry
              </Link>
            </div>
          </div>

          {/* Natural card */}
          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
            <p className="text-xs font-medium text-white/70">Signature</p>
            <h2 className="mt-2 text-xl font-semibold">Sri Lankan Chilli Powder</h2>
            <p className="mt-2 text-sm text-white/80">
              A vibrant, aromatic chilli powder for everyday cooking and food businesses.
            </p>

            <div className="mt-5 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold text-lime-200">Retail + Wholesale</div>
              <div className="mt-1 text-xs text-white/70">
                Ask for pack sizes, bulk availability and delivery options.
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-white/90"
              >
                Request Availability
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
``