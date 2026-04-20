export default function ContactPage() {
  const whatsappNumber = "44XXXXXXXXX"; // replace later

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm md:p-12">
        <h1 className="text-3xl font-semibold">Contact Shakthi Stores</h1>
        <p className="mt-3 text-gray-700">
          We welcome enquiries from both retail and wholesale customers.
          Please contact us with your requirements.
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Contact Details</h2>

        <p className="mt-3 text-sm text-gray-700">
          📧 Email: info@shakthistores.co.uk <br />
          📍 United Kingdom
        </p>

        <a
          href={`https://wa.me/${whatsappNumber}`}
          className="mt-4 inline-block rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white"
        >
          Message on WhatsApp
        </a>
      </div>
    </div>
  );
}
``