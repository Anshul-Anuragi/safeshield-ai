"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Dashboard", href: "/" },
  { name: "Upload", href: "/upload" },
  { name: "History", href: "/history" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-2xl font-bold text-blue-500"
        >
          SafeShield AI
        </Link>

        <nav className="hidden gap-8 md:flex">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-blue-400 ${
                  active ? "font-semibold text-blue-400" : "text-slate-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/upload"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Scan APK
        </Link>
      </div>
    </header>
  );
}