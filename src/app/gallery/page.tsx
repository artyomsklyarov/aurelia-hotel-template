import type { Metadata } from "next";
import PageHero from "@/components/hotel-template/PageHero";
import ParallaxImage from "@/components/hotel-template/ParallaxImage";

const IMG = "/images";

export const metadata: Metadata = {
  title: "Gallery — Aurelia",
  description: "A cliffside retreat in pictures — rooms, sea, stone, and light.",
};

// Uniform portrait tiles — a clean, fully responsive grid (no masonry gaps).
const shots = [
  "gallery-1",
  "room-seaview-detail",
  "home-welcome",
  "gallery-2",
  "amenity-spa",
  "room-villa-detail",
  "gallery-3",
  "home-dining-teaser",
  "amenity-bar",
  "gallery-4",
  "room-penthouse-detail",
  "offer-spa",
  "gallery-5",
  "wedding-reception",
  "room-garden-detail",
  "gallery-6",
];

export default function GalleryPage() {
  return (
    <>
      <PageHero img={`${IMG}/gallery-3.jpg`} eyebrow="Aurelia" title="Gallery" />

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {shots.map((s, i) => (
            <ParallaxImage
              key={`${s}-${i}`}
              src={`${IMG}/${s}.jpg`}
              alt="Aurelia"
              className="aspect-[4/5]"
              range={30}
            />
          ))}
        </div>
      </section>
    </>
  );
}
