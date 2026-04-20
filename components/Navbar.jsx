import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Shakthi Stores Logo"
            width={48}
            height={48}
            className="h-12 w-auto"
          />
          <div>
            <div className="text-lg font-semibold">Shakthi Stores</div>
            <div className="text-xs text-gray-600">
              Sri Lankan Chilli & Spices
            </div>
          </div>
        </Link>

        <nav className="hidden gap-6 text-sm md:flex">
          <Link href="/about">About</Link>
          <Link href="/products">Products</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/retail-wholesale">Retail & Wholesale</Link>
          <Link href="/quality">Quality</Link>
        </nav>
      </div>
    </header>
  );
}