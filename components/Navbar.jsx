"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/retail-wholesale", label: "Retail & Wholesale" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ variant = "dark" }) {
  const pathname = usePathname();

  const isDark = variant === "dark";

  // Base styles
  const headerClass = isDark
    ? "sticky top-0 z-50 border-b border-emerald-900/15 bg-emerald-950/85 text-white backdrop-blur"
    : "sticky top-0 z-50 border-b border-emerald-900/10 bg-amber-50/90 text-emerald-950 backdrop-blur";

  const subTextClass = isDark ? "text-emerald-100/80" : "text-emerald-900/70";

  const linkBase = "rounded-xl px-3 py-2 transition";
  const linkClass = (active) => {
    if (isDark) {
      return active
        ? `${linkBase} bg-white/10 text-amber-200 ring-1 ring-white/15`
        : `${linkBase} text-emerald-50/90 hover:bg-white/10 hover:text-white`;
    }
    return active
      ? `${linkBase} bg-emerald-900/10 text-emerald-950 ring-1 ring-emerald-900/15`
      : `${linkBase} text-emerald-950/80 hover:bg-emerald-900/10 hover:text-emerald-950`;
  };

  const ctaClass = isDark
    ? "ml-1 rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-emerald-950 shadow-sm hover:bg-amber-300"
    : "ml-1 rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-amber-50 shadow-sm hover:bg-emerald-800";

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Shakthi Stores Logo"
            width={48}
            height={48}
            className="h-11 w-auto"
            priority
          />
          <div className="leading-tight">
            <div className="text-lg font-semibold tracking-tight">Shakthi Stores</div>
            <div className={`text-xs ${subTextClass}`}>Sri Lankan Chilli & Spices</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-2 text-sm md:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link key={link.href} href={link.href} className={linkClass(active)}>
                {link.label}
              </Link>
            );
          })}

          {/* CTA */}
          <Link href="/contact" className={ctaClass}>
            Enquire
          </Link>
        </nav>
      </div>
    </header>
  );
}
``