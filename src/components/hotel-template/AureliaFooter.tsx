import Link from "next/link";

const explore = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Offers", href: "/offers" },
  { label: "Weddings", href: "/weddings" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export default function AureliaFooter() {
  return (
    <footer className="bg-[#1A1A1A] text-[#FBF9F4]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div>
            <p
              className="text-3xl tracking-[0.3em] mb-6"
              style={{ fontFamily: "var(--font-aurelia-serif)" }}
            >
              AURELIA
            </p>
            <p className="text-[#FBF9F4]/55 leading-relaxed max-w-sm mb-8">
              A cliffside retreat where warm stone meets the sea. Slow mornings,
              long dinners, and the quiet luxury of being somewhere that feels
              like nowhere else.
            </p>
            <div className="flex border-b border-[#FBF9F4]/25 max-w-sm">
              <input
                type="email"
                placeholder="Join our list"
                className="flex-1 bg-transparent py-3 text-sm placeholder-[#FBF9F4]/40 focus:outline-none"
              />
              <button
                type="button"
                className="text-xs uppercase tracking-[0.18em] text-[#A8884F] hover:text-[#FBF9F4] transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A8884F] mb-6">
              Explore
            </p>
            <ul className="space-y-3">
              {explore.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-[#FBF9F4]/70 hover:text-[#FBF9F4] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / NAP */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A8884F] mb-6">
              Visit
            </p>
            <address className="not-italic text-sm text-[#FBF9F4]/70 leading-relaxed space-y-3">
              <p>
                Via del Faro 1
                <br />
                Costiera, Italy
              </p>
              <p>
                <a href="tel:+390000000000" className="hover:text-[#FBF9F4]">
                  +39 000 000 0000
                </a>
                <br />
                <a href="mailto:stay@aurelia.demo" className="hover:text-[#FBF9F4]">
                  stay@aurelia.demo
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar — SUUR credit + conversion */}
        <div className="mt-20 pt-8 border-t border-[#FBF9F4]/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#FBF9F4]/40">
            © 2026 Aurelia Hotel — a fictional demo property.
          </p>
          <p className="text-xs text-[#FBF9F4]/55">
            Website template by{" "}
            <a
              href="https://suur.io"
              className="text-[#A8884F] hover:text-[#FBF9F4] transition-colors"
            >
              SUUR
            </a>
            .{" "}
            <Link
              href="https://suur.io/hotel-website-template"
              className="underline underline-offset-4 decoration-[#A8884F] hover:text-[#FBF9F4] transition-colors"
            >
              Get this template for your property &rarr;
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
