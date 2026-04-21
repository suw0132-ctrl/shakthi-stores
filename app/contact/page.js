import Link from "next/link";

export default function ContactPage() {
  // Replace these with your real details
  const whatsappNumber = "44XXXXXXXXXX"; // UK format, no +, e.g. 447123456789
  const email = "info@shakthistores.co.uk";

  const whatsappMessage = encodeURIComponent(
    "Hi Shakthi Stores, I would like to enquire about chilli powder (Retail/Wholesale). Please share pack sizes, pricing, and delivery options. My postcode is:"
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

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
            Retail & Wholesale Enquiries • Fast Response
          </p>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Contact Shakthi Stores
          </h1>

          <p className="mt-4 max-w-3xl text-emerald-100/90 md:text-lg">
            We welcome enquiries from both retail customers and wholesale buyers across the UK.
            Send your requirement and we’ll reply with availability and pricing.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappLink}
              className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-sm hover:bg-amber-300"
            >
              Message on WhatsApp
            </a>

            <a
              href={`mailto:${email}`}
              className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-medium text-white ring-1 ring-white/20 hover:bg-white/15"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start gap-3">
            <div className="mt-1 grid h-10 w-10 place-items-center rounded-2xl bg-emerald-900/10 text-emerald-950">
              ✉️
            </div>
            <div>
              <h2 className="text-lg font-semibold text-emerald-950">Email</h2>
              <p className="mt-1 text-sm text-gray-600">
                Best for invoices & formal wholesale requests.
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-3 inline-block text-sm font-semibold text-emerald-900 hover:text-emerald-800"
              >
                {email} →
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start gap-3">
            <div className="mt-1 grid h-10 w-10 place-items-center rounded-2xl bg-emerald-900/10 text-emerald-950">
              🟢
            </div>
            <div>
              <h2 className="text-lg font-semibold text-emerald-950">WhatsApp</h2>
              <p className="mt-1 text-sm text-gray-600">
                Fastest for availability & bulk pricing.
              </p>
              <a
                href={whatsappLink}
                className="mt-3 inline-flex items-center rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-amber-50 hover:bg-emerald-800"
              >
                Message now →
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start gap-3">
            <div className="mt-1 grid h-10 w-10 place-items-center rounded-2xl bg-emerald-900/10 text-emerald-950">
              📍
            </div>
            <div>
              <h2 className="text-lg font-semibold text-emerald-950">Location</h2>
              <p className="mt-1 text-sm text-gray-600">United Kingdom</p>
              <p className="mt-3 text-sm text-gray-700">
                Serving retail customers and wholesale buyers across the UK.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK CHECKLIST (CONVERSION BOOSTER) */}
      <section className="rounded-3xl bg-amber-50/70 p-8 ring-1 ring-emerald-900/10 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900/70">
          For a fast quote
        </p>
        <h2 className="mt-2 text-xl font-semibold text-emerald-950 md:text-2xl">
          Share these details in your message
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-emerald-950/80">
          Including these helps us respond quickly with availability and pricing.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <InfoStep number="1" title="Product" desc="Chilli powder / spice blend" />
          <InfoStep number="2" title="Type" desc="Retail or wholesale/bulk" />
          <InfoStep number="3" title="Quantity" desc="Pack size & number of packs" />
          <InfoStep number="4" title="Delivery" desc="Your UK postcode" />
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={whatsappLink}
            className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-emerald-950 hover:bg-amber-300"
          >
            WhatsApp Enquiry →
          </a>

          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-950 ring-1 ring-emerald-900/10 hover:bg-emerald-50"
          >
            View Products →
          </Link>
        </div>
      </section>

      {/* BUSINESS HOURS / FINAL CTA */}
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
        <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold text-emerald-950 md:text-2xl">
              Business enquiries welcome
            </h2>
            <p className="mt-3 text-sm text-gray-700">
              If you are a grocery shop, restaurant, or caterer, we can support wholesale and bulk supply.
              Message us your requirements and we’ll get back to you.
            </p>

            <div className="mt-6 rounded-3xl border border-emerald-900/10 bg-emerald-50 p-6">
              <p className="text-sm font-semibold text-emerald-950">Suggested hours (edit anytime)</p>
              <p className="mt-2 text-sm text-emerald-950/80">
                Monday – Saturday: 9:00am – 6:00pm <br />
                Sunday: Closed
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-900 to-lime-900 p-6 text-white ring-1 ring-emerald-900/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Wholesale
            </p>
            <h3 className="mt-2 text-lg font-semibold">Request bulk pricing</h3>
            <p className="mt-2 text-sm text-white/85">
              Fast response for UK businesses.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={whatsappLink}
                className="rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-emerald-950 hover:bg-amber-300"
              >
                WhatsApp →
              </a>
              <a
                href={`mailto:${email}`}
                className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
              >
                Email →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoStep({ number, title, desc }) {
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