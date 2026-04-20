import Link from "next/link";

export default function RetailWholesalePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm md:p-12">
        <h1 className="text-3xl font-semibold">Retail & Wholesale</h1>
        <p className="mt-3 text-gray-700">
          Shakthi Stores supplies Sri Lankan chilli powder and spices for both
          individual customers and wholesale buyers across the UK.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Retail Customers</h2>
          <p className="mt-3 text-sm text-gray-700">
            Perfect for home cooking and everyday use.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• Ideal for Sri Lankan & South Asian dishes</li>
            <li>• Fresh, aromatic spices</li>
            <li>• Available in retail pack sizes</li>
          </ul>
          <div className="mt-4">
            <Link href="/contact" className="text-sm font-medium text-red-700">
              Enquire for retail availability →
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Wholesale Buyers</h2>
          <p className="mt-3 text-sm text-gray-700">
            Bulk supply for shops, restaurants, and caterers.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• Competitive wholesale pricing</li>
            <li>• Flexible quantities</li>
            <li>• UK‑based distribution</li>
          </ul>
          <div className="mt-4">
            <Link href="/contact" className="text-sm font-medium text-red-700">
              Request wholesale pricing →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}