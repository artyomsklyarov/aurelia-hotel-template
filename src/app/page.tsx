import Link from "next/link";
import BookingBar from "@/components/hotel-template/BookingBar";
import Parallax from "@/components/hotel-template/Parallax";
import ParallaxImage from "@/components/hotel-template/ParallaxImage";

const serif = { fontFamily: "var(--font-aurelia-serif)" } as const;
const IMG = "/images";

const rooms = [
  { name: "Sea View Suite", img: "room-seaview", note: "Canopy bed, open balcony, blue horizon" },
  { name: "Cliffside Villa", img: "room-villa", note: "Private plunge pool above the sea" },
  { name: "Garden Room", img: "room-garden", note: "Quiet greens and a private patio" },
];

const gallery = ["gallery-1", "gallery-2", "gallery-3", "gallery-4", "gallery-5", "gallery-6"];

const press = ["Condé Nast Traveler", "Travel + Leisure", "Mr & Mrs Smith", "Robb Report"];

export default function AureliaHome() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen min-h-[640px] w-full">
        <div className="absolute inset-0 overflow-hidden">
          <Parallax range={120} className="absolute inset-0">
            <img
              src={`${IMG}/home-hero.jpg`}
              alt="Aurelia at golden hour, an infinity pool over the sea"
              className="absolute top-1/2 left-0 w-full h-[130%] -translate-y-1/2 object-cover"
            />
          </Parallax>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" />
        <div className="relative h-full max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col justify-center">
          <Parallax range={-50}>
            <p className="text-[#FBF9F4] text-xs uppercase tracking-[0.32em] mb-6">
              Costiera, Italy
            </p>
            <h1
              className="text-[#FBF9F4] text-5xl md:text-7xl lg:text-8xl font-light leading-[1.02] max-w-3xl"
              style={serif}
            >
              Where the cliffs meet the sea.
            </h1>
            <p className="text-[#FBF9F4]/85 text-lg md:text-xl mt-6 max-w-xl font-light">
              A cliffside boutique retreat of warm stone, olive groves, and slow
              Mediterranean light.
            </p>
          </Parallax>
        </div>

        {/* Booking bar overlapping the hero base */}
        <div
          id="book"
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 w-[92%] max-w-[1040px] z-20"
        >
          <BookingBar />
        </div>
      </section>

      {/* Welcome */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 pt-44 md:pt-52 pb-24 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#A8884F] mb-6">
              Welcome to Aurelia
            </p>
            <h2 className="text-4xl md:text-5xl font-light leading-[1.1] mb-8" style={serif}>
              An intimate retreat, <em className="italic">above the sea</em>
            </h2>
            <p className="text-[#1A1A1A]/70 text-lg leading-relaxed mb-6 max-w-xl">
              Twenty-two rooms carved into the cliffside, each opening to the
              water. Days here are unhurried: a swim before breakfast, an
              afternoon in the shade of an olive tree, a dinner that lasts long
              past sunset.
            </p>
            <Link
              href="/rooms"
              className="inline-block text-xs uppercase tracking-[0.2em] border-b border-[#A8884F] pb-1 hover:text-[#A8884F] transition-colors"
            >
              Discover the rooms
            </Link>
          </div>
          <ParallaxImage
            src={`${IMG}/home-welcome.jpg`}
            alt="A sunlit interior corner with a sea view"
            className="aspect-[4/5]"
            range={50}
          />
        </div>
      </section>

      {/* Rooms teaser */}
      <section className="bg-[#F2ECE1] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#A8884F] mb-5">
                Rooms &amp; Suites
              </p>
              <h2 className="text-4xl md:text-5xl font-light leading-[1.1]" style={serif}>
                Rest, with a view of forever
              </h2>
            </div>
            <Link
              href="/rooms"
              className="text-xs uppercase tracking-[0.2em] border-b border-[#1A1A1A] pb-1 hover:text-[#A8884F] hover:border-[#A8884F] transition-colors self-start"
            >
              View all rooms
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {rooms.map((r) => (
              <Link key={r.name} href="/rooms" className="group block">
                <ParallaxImage
                  src={`${IMG}/${r.img}.jpg`}
                  alt={r.name}
                  className="aspect-[3/4] mb-5"
                  imgClassName="group-hover:scale-105 transition-transform duration-700"
                  range={50}
                />
                <h3 className="text-2xl font-light mb-2" style={serif}>
                  {r.name}
                </h3>
                <p className="text-[#1A1A1A]/60 text-sm">{r.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences — full bleed */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0 overflow-hidden">
          <Parallax range={100} className="absolute inset-0">
            <img
              src={`${IMG}/home-experiences.jpg`}
              alt="A wooden boat on turquoise water at sunrise"
              loading="lazy"
              className="absolute top-1/2 left-0 w-full h-[130%] -translate-y-1/2 object-cover"
            />
          </Parallax>
        </div>
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative h-full max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col justify-center items-start">
          <p className="text-[#FBF9F4] text-[11px] uppercase tracking-[0.24em] mb-5">
            Experiences
          </p>
          <h2 className="text-[#FBF9F4] text-4xl md:text-6xl font-light leading-[1.05] max-w-2xl mb-8" style={serif}>
            Days here are yours to shape
          </h2>
          <Link
            href="/amenities"
            className="text-[#FBF9F4] text-xs uppercase tracking-[0.2em] border-b border-[#FBF9F4] pb-1 hover:text-[#A8884F] hover:border-[#A8884F] transition-colors"
          >
            Explore amenities
          </Link>
        </div>
      </section>

      {/* Dining */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <ParallaxImage
            src={`${IMG}/home-dining-teaser.jpg`}
            alt="A candlelit terrace dinner table above the sea"
            className="aspect-[3/2] order-2 lg:order-1"
            range={50}
          />
          <div className="order-1 lg:order-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#A8884F] mb-6">
              Dining
            </p>
            <h2 className="text-4xl md:text-5xl font-light leading-[1.1] mb-8" style={serif}>
              Dinners that last <em className="italic">past midnight</em>
            </h2>
            <p className="text-[#1A1A1A]/70 text-lg leading-relaxed max-w-xl">
              A single seasonal menu, a cellar carved into the rock, and a
              terrace where the only thing louder than the conversation is the
              sea below. We cook what the coast gives us that morning.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="bg-[#F2ECE1] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between mb-12">
            <h2 className="text-4xl md:text-5xl font-light leading-[1.1]" style={serif}>
              The gallery
            </h2>
            <Link
              href="/gallery"
              className="text-xs uppercase tracking-[0.2em] border-b border-[#1A1A1A] pb-1 hover:text-[#A8884F] hover:border-[#A8884F] transition-colors"
            >
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {gallery.map((g) => (
              <ParallaxImage
                key={g}
                src={`${IMG}/${g}.jpg`}
                alt="Aurelia"
                className="aspect-square"
                range={40}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Press */}
      <section className="py-16 border-y border-[#E7E1D6]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-center text-[11px] uppercase tracking-[0.24em] text-[#A8884F] mb-8">
            Featured in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {press.map((p) => (
              <span
                key={p}
                className="text-lg md:text-xl text-[#1A1A1A]/50 font-light"
                style={serif}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative py-32 md:py-44 overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0 overflow-hidden">
          <Parallax range={90} className="absolute inset-0">
            <img
              src={`${IMG}/amenity-pool.jpg`}
              alt="The infinity pool at golden hour"
              loading="lazy"
              className="absolute top-1/2 left-0 w-full h-[130%] -translate-y-1/2 object-cover"
            />
          </Parallax>
        </div>
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative max-w-[700px] mx-auto px-6 text-center">
          <h2 className="text-[#FBF9F4] text-4xl md:text-6xl font-light leading-[1.05] mb-8" style={serif}>
            Your stay begins here
          </h2>
          <Link
            href="/#book"
            className="inline-block bg-[#FBF9F4] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] px-10 py-5 hover:bg-[#A8884F] hover:text-[#FBF9F4] transition-colors"
          >
            Check Availability
          </Link>
        </div>
      </section>
    </>
  );
}
