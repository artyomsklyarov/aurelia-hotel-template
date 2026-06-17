import type { Metadata } from "next";
import PageHero from "@/components/hotel-template/PageHero";

const serif = { fontFamily: "var(--font-aurelia-serif)" } as const;
const IMG = "/images";

export const metadata: Metadata = {
  title: "Contact — Aurelia",
  description: "Reach Aurelia — reservations, events, and weddings.",
};

const field =
  "w-full bg-transparent border-b border-[#1A1A1A]/25 py-3 text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:border-[#A8884F] transition-colors";

export default function ContactPage() {
  return (
    <>
      <PageHero img={`${IMG}/contact-exterior.jpg`} eyebrow="Arrive" title="Contact" />

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Details */}
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-8" style={serif}>
              Aurelia
            </h2>
            <div className="space-y-8 text-[#1A1A1A]/75">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#A8884F] mb-2">Address</p>
                <p className="leading-relaxed">Via del Faro 1<br />Costiera, Italy</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#A8884F] mb-2">Reservations</p>
                <p><a href="tel:+390000000000" className="hover:text-[#A8884F]">+39 000 000 0000</a></p>
                <p><a href="mailto:stay@aurelia.demo" className="hover:text-[#A8884F]">stay@aurelia.demo</a></p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#A8884F] mb-2">Events & Weddings</p>
                <p><a href="mailto:celebrate@aurelia.demo" className="hover:text-[#A8884F]">celebrate@aurelia.demo</a></p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#A8884F] mb-2">Getting here</p>
                <p className="leading-relaxed">90 minutes from the international airport by car or private transfer, arranged on request.</p>
              </div>
            </div>
          </div>

          {/* Enquiry form (UI shell) */}
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-8" style={serif}>
              Make an enquiry
            </h2>
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <input type="text" placeholder="First name" className={field} />
                <input type="text" placeholder="Last name" className={field} />
              </div>
              <input type="email" placeholder="Email" className={field} />
              <select className={field}>
                <option>Reservation</option>
                <option>Event</option>
                <option>Wedding</option>
                <option>General</option>
              </select>
              <textarea placeholder="Tell us a little about your visit" rows={4} className={`${field} resize-none`} />
              <button
                type="button"
                className="bg-[#1A1A1A] text-[#FBF9F4] text-xs uppercase tracking-[0.2em] px-10 py-4 hover:bg-[#A8884F] transition-colors"
              >
                Send enquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder band */}
      <section className="border-t border-[#E7E1D6]">
        <div className="h-[40vh] min-h-[320px] bg-[#EFE9DD] flex items-center justify-center">
          <p className="text-[#1A1A1A]/40 text-xs uppercase tracking-[0.22em]">
            Map — Costiera, Italy
          </p>
        </div>
      </section>
    </>
  );
}
