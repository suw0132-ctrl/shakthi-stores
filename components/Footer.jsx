export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-lg font-semibold">Shakthi Stores</div>
            <p className="mt-2 text-sm text-gray-600">
              Authentic Sri Lankan chilli & spices imported to the UK.
              Retail and wholesale supply available.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold">Business</div>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li>Direct sourcing from Sri Lanka</li>
              <li>UK-based distribution</li>
              <li>Retail & bulk supply</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold">Contact</div>
            <p className="mt-2 text-sm text-gray-600">
              Email: info@shakthistores.co.uk <br />
              United Kingdom
            </p>
          </div>
        </div>

        <div className="mt-10 text-xs text-gray-500">
          © {new Date().getFullYear()} Shakthi Stores. All rights reserved.
        </div>
      </div>
    </footer>
  );
}