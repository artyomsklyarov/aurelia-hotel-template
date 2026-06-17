"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const menu: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  {
    label: "Rooms",
    href: "/rooms",
    children: [
      { label: "Garden Room", href: "/rooms" },
      { label: "Sea View Suite", href: "/rooms" },
      { label: "Cliffside Villa", href: "/rooms" },
      { label: "The Penthouse", href: "/rooms" },
    ],
  },
  {
    label: "Experience",
    href: "/amenities",
    children: [
      { label: "Amenities", href: "/amenities" },
      { label: "Gallery", href: "/gallery" },
      { label: "Offers", href: "/offers" },
    ],
  },
  {
    label: "Celebrations",
    href: "/weddings",
    children: [
      { label: "Weddings", href: "/weddings" },
      { label: "Events", href: "/events" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function AureliaNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || mobileOpen;
  const ink = solid ? "text-[#1A1A1A]" : "text-[#FBF9F4]";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        solid
          ? "bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#E7E1D6]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Wordmark */}
        <Link
          href="/"
          className={`text-2xl tracking-[0.3em] ${ink} transition-colors`}
          style={{ fontFamily: "var(--font-aurelia-serif)" }}
        >
          AURELIA
        </Link>

        {/* Desktop menu */}
        <nav className="hidden lg:flex items-center gap-9">
          {menu.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                className={`text-xs uppercase tracking-[0.18em] ${ink} hover:text-[#A8884F] transition-colors`}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-[#FBF9F4] border border-[#E7E1D6] shadow-xl py-3 min-w-[200px]">
                    {item.children.map((c) => (
                      <Link
                        key={c.label}
                        href={c.href}
                        className="block px-6 py-2.5 text-xs uppercase tracking-[0.14em] text-[#1A1A1A] hover:text-[#A8884F] hover:bg-[#F2ECE1] transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Reserve + mobile toggle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("aurelia:open-booking"))}
            className={`hidden sm:inline-block text-xs uppercase tracking-[0.18em] border px-6 py-3 transition-colors ${
              solid
                ? "border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FBF9F4]"
                : "border-[#FBF9F4] text-[#FBF9F4] hover:bg-[#FBF9F4] hover:text-[#1A1A1A]"
            }`}
          >
            Reserve
          </button>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className={`lg:hidden ${ink}`}
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className="block w-6 h-px bg-current" />
              <span className="block w-6 h-px bg-current" />
              <span className="block w-6 h-px bg-current" />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FBF9F4] border-t border-[#E7E1D6] px-6 py-6">
          <nav className="flex flex-col gap-1">
            {[
              { label: "Rooms", href: "/rooms" },
              { label: "Amenities", href: "/amenities" },
              { label: "Gallery", href: "/gallery" },
              { label: "Offers", href: "/offers" },
              { label: "Weddings", href: "/weddings" },
              { label: "Events", href: "/events" },
              { label: "Contact", href: "/contact" },
            ].map((c) => (
              <Link
                key={`${c.label}-${c.href}`}
                href={c.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm uppercase tracking-[0.16em] text-[#1A1A1A] border-b border-[#E7E1D6]"
              >
                {c.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.dispatchEvent(new Event("aurelia:open-booking"));
              }}
              className="mt-4 text-center text-xs uppercase tracking-[0.18em] bg-[#1A1A1A] text-[#FBF9F4] px-6 py-4"
            >
              Reserve
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
