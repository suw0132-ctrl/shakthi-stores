import Link from "next/link";

export default function Home() {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm md:p-12">
      <p className="text-sm font-medium text-red-700">
        Imported from Sri Lanka • Supplied in the UK
      </p>

      <h1 className="mt-3 text-3xl font-semibold md:text-5xl">
        Authentic Sri Lankan Chilli & Spices
      </h1>

      <p className="mt-4 max-w-2xl text-gray-700 md:text-lg">
        Shakthi Stores brings the bold flavours of Sri Lanka to the UK.
        We supply high‑quality chilli powder and traditional spices for
        retail customers and wholesale buyers.
      </p>

      <div className="mt-6 flex gap-3">
        <Link
          href="/products"
          className="rounded-xl bg-red-700 px-6 py-3 text-sm font-medium text-white"
        >
          View Products
        </Link>

        <Link
          href="/contact"
          className="rounded-xl border px-6 py-3 text-sm font-medium"
        >
          Wholesale Enquiry
        </Link>
      </div>
    </section>
  );
}
``