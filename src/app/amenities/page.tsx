import type { Metadata } from "next";
import PageHero from "@/components/hotel-template/PageHero";
import ParallaxImage from "@/components/hotel-template/ParallaxImage";

const serif = { fontFamily: "var(--font-aurelia-serif)" } as const;
const IMG = "/images";

export const metadata: Metadata = {
  title: "Amenities — Aurelia",
  description:
    "A cliffside spa, an infinity pool, a seasonal restaurant, a rock-cut cellar, and private sea access.",
};

const amenities = [
  {
    name: "The Spa",
    img: "amenity-spa",
    desc: "Treatments drawn from the coast — sea salt, olive oil, citrus — in candlelit rooms cut from the stone. Quiet is the first ingredient.",
  },
  {
    name: "Infinity Pool",
    img: "amenity-pool",
    desc: "Suspended over the water, the pool dissolves into the sea at golden hour. Loungers, shade, and a long, slow afternoon.",
  },
  {
    name: "The Restaurant",
    img: "amenity-restaurant",
    desc: "One seasonal menu, changed by what the coast gives us each morning. Arched windows, candlelight, and the sea just beyond.",
  },
  {
    name: "Cellar & Bar",
    img: "amenity-bar",
    desc: "A cellar carved into the rock, stocked deep in coastal and old-world wines. A nightcap where the temperature never changes.",
  },
  {
    name: "Private Sea Access",
    img: "amenity-beach",
    desc: "Weathered steps wind down to clear, sheltered water between the rocks — yours for a morning swim before the day begins.",
  },
];

export default function AmenitiesPage() {
  return (
    <>
      <PageHero img={`${IMG}/amenity-pool.jpg`} eyebrow="Experience" title="Amenities" />

      <div className="space-y-24 md:space-y-32 py-24 md:py-32">
        {amenities.map((a, i) => (
          <section key={a.name} className="max-w-[1280px] mx-auto px-6 md:px-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <ParallaxImage
                src={`${IMG}/${a.img}.jpg`}
                alt={a.name}
                className={`aspect-[3/2] ${i % 2 === 1 ? "lg:order-2" : ""}`}
                range={50}
              />
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#A8884F] mb-4">
                  0{i + 1}
                </p>
                <h2 className="text-3xl md:text-4xl font-light mb-6" style={serif}>
                  {a.name}
                </h2>
                <p className="text-[#1A1A1A]/70 text-lg leading-relaxed max-w-xl">
                  {a.desc}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
