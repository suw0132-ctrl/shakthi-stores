import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-emerald-900/10 bg-gradient-to-b from-emerald-950 via-emerald-950 to-emerald-900 text-emerald-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Top grid */}
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand / Story */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber-300" />
              <h3 className="text-lg font-semibold tracking-tight">
                Shakthi Stores
              </h3>
            </div>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-100/80">
              Authentic Sri Lankan chilli & spices imported to the UK. We focus on
              freshness, trusted sourcing, and reliable supply for both{" "}
              <span className="font-semibold text-amber-200">retail</span> customers and{" "}
              <span className="font-semibold text-amber-200">wholesale</span> buyers.
            </p>

            {/* Trust badges */}
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
                Imported from Sri Lanka
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
                UK-based Supply
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
                Retail + Wholesale
              </span>
            </div>

            {/* Mini CTA */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-emerald-950 shadow-sm hover:bg-amber-300"
              >
                View Products
              </Link>
              <Link
                href="/contact"
                className="rounded-xl bg-white/5 px-4 py-2 text-sm font-semibold text-emerald-50 ring-1 ring-white/15 hover:bg-white/10"
              >
                Wholesale Enquiry
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-emerald-50">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-emerald-100/80">
              <li>
                <Link className="hover:text-amber-200" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:text-amber-200" href="/products">
                  Products
                </Link>
              </li>
              <li>
                <Link className="hover:text-amber-200" href="/retail-wholesale">
                  Retail & Wholesale
                </Link>
              </li>
              <li>
                <Link className="hover:text-amber-200" href="/quality">
                  Quality & Sourcing
                </Link>
              </li>
              <li>
                <Link className="hover:text-amber-200" href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-emerald-50">Contact</h4>

            <div className="mt-4 space-y-3 text-sm text-emerald-100/80">
              <p>
                <span className="block text-xs uppercase tracking-wider text-emerald-100/60">
                  Email
                </span>
                <a className="hover:text-amber-200" href="mailto:info@shakthistores.co.uk">
                  info@shakthistores.co.uk
                </a>
              </p>

              <p>
                <span className="block text-xs uppercase tracking-wider text-emerald-100/60">
                  Location
                </span>
                United Kingdom
              </p>

              {/* WhatsApp (optional) */}
              <p>
                <span className="block text-xs uppercase tracking-wider text-emerald-100/60">
                  WhatsApp (Wholesale)
                </span>
                <a
                  className="hover:text-amber-200"
                  href="https://wa.me/44XXXXXXXXXX"
                  target="_blank"
                  rel="noreferrer"
                >
                  Message us on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 text-xs text-emerald-100/70 md:flex-row md:items-center md:justify-between">
          <p>© {year} Shakthi Stores. All rights reserved.</p>

          <div className="flex flex-wrap gap-4">
            <Link className="hover:text-amber-200" href="/quality">
              Quality
            </Link>
            <Link className="hover:text-amber-200" href="/contact">
              Enquiries
            </Link>
            <a className="hover:text-amber-200" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-amber-200" href="#">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
``