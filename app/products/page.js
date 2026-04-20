import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white p-8 shadow-sm md:p-12">
        <h1 className="text-3xl font-semibold">Our Products</h1>
        <p className="mt-3 text-gray-700">
          Authentic Sri Lankan spices imported to the UK.
          Retail packs and wholesale quantities available.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Sri Lankan Chilli Powder</h2>
          <p className="mt-2 text-sm text-gray-700">
            Finely ground chilli powder sourced directly from Sri Lanka,
            offering bold heat, rich colour, and authentic flavour.
          </p>

          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• Direct Sri Lanka sourcing</li>
            <li>• Suitable for home cooking & restaurants</li>
            <li>• Retail and bulk supply available</li>
          </ul>

          <div className="mt-4">
            <Link
              href="/contact"
              className="inline-block rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white"
            >
              Enquire Now
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Other Spices</h2>
          <p className="mt-2 text-sm text-gray-700">
            Traditional Sri Lankan spice blends including curry powder and
            roasted spices. Availability on request.
          </p>

          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• Curry powder</li>
            <li>• Roasted chilli powder</li>
            <li>• Mixed spices (coming soon)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}