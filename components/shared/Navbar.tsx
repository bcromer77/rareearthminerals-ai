"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/instrument", label: "Upload" },
    { href: "/", label: "Intelligence" },
    { href: "/search", label: "Search" },
    { href: "/supply-chain", label: "Supply Chain" },
    { href: "/vault", label: "Vault" },
    {
      label: "Proof Packs",
      submenu: [
        { href: "/proof-packs", label: "Standard Packs" },
        { href: "/proof-packs/onchain", label: "On-Chain Registry" },
      ],
    },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="w-full border-b border-slate-300 bg-white text-slate-700 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-emerald-700 font-semibold tracking-tight hover:text-emerald-800 transition-colors text-sm"
        >
          VERACITY101 — Unified Evidence Platform
        </Link>

        {/* NAVIGATION */}
        <nav className="flex items-center gap-6 text-sm">
          {navLinks.map((item) =>
            !item.submenu ? (
              // Standard nav link
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "relative hover:text-emerald-700 transition-colors",
                  isActive(item.href) &&
                    "text-emerald-700 font-medium after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-emerald-700"
                )}
              >
                {item.label}
              </Link>
            ) : (
              // DROPDOWN MENU
              <div key={item.label} className="relative group">
                <span
                  className={clsx(
                    "cursor-pointer hover:text-emerald-700 transition-colors",
                    pathname.startsWith("/proof-packs") &&
                      "text-emerald-700 font-medium"
                  )}
                >
                  {item.label}
                </span>

                {/* DROPDOWN */}
                <div className="absolute right-0 mt-2 hidden group-hover:flex flex-col bg-white border border-slate-300 rounded-lg shadow-lg p-2 w-48 z-50">
                  {item.submenu.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className={clsx(
                        "px-3 py-2 rounded-md hover:bg-slate-100 text-slate-700 hover:text-emerald-700 transition-colors",
                        isActive(sub.href) && "text-emerald-700 font-medium"
                      )}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            )
          )}
        </nav>

      </div>
    </header>
  );
}

