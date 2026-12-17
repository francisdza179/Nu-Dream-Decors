import Image from "next/image";
import Link from "next/link";

interface ServiceCard {
  title: string;
  description: string;
  image: string;
}

const services: ServiceCard[] = [
  {
    title: "Seat Covers",
    description: "Custom-fit quilted and Nappa leather seat covers tailored to your cabin.",
    image: "/what-we-do/seat-covers.jpg",
  },
  {
    title: "7D Floor Mats",
    description: "Layered, diamond-stitched mats that protect and elevate your floor.",
    image: "/what-we-do/7d-floor-mats.jpg",
  },
  {
    title: "Trunk Protection",
    description: "Full-coverage quilted trunk mats with premium stitching finishes.",
    image: "/what-we-do/trunk-protection.jpg",
  },
  {
    title: "Infotainment & Dashcams",
    description: "Touchscreens, reverse cameras, dash cams, and premium audio installs.",
    image: "/what-we-do/infotainment-dashcams.jpg",
  },
  {
    title: "Lighting & Audio Upgrades",
    description: "LED headlamps, ambient lighting, and styling enhancements.",
    image: "/what-we-do/lighting-audio-upgrades.jpg",
  },
  {
    title: "Car Care Essentials",
    description: "Detailing kits, ceramic coatings, and everyday care products.",
    image: "/what-we-do/car-care-essentials.jpg",
  },
];

export function WhatWeDoSection() {
  return (
    <section className="relative w-full overflow-hidden bg-graphite-light pb-20 pt-16">
      <div className="container-editorial">
        {/* Header row */}
        <div className="mb-14 max-w-3xl">
          <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
            What We Do
          </span>
          <h2 className="font-[family-name:var(--font-anton)] text-4xl leading-[0.9] tracking-tight text-[#1a1a1a] md:text-5xl">
            Precision <span className="text-[#255C90]">Interiors</span> Built for India
          </h2>
          <p className="mt-5 max-w-2xl font-sans text-base font-normal leading-relaxed text-[#6c757d]">
            From quilted Nappa to 7D mats and XENOS tech — every fitment is
            laser-measured, hand-finished, and installed at Anna Nagar West Extension.
          </p>
        </div>

        {/* Image-rich card grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              href="/services#what-we-offer"
              className="group relative block overflow-hidden rounded-2xl border border-black/[0.04] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#255C90]/20 hover:shadow-[0_14px_36px_rgba(0,0,0,0.09)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-graphite-soft">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <h3
                  className="absolute bottom-5 left-5 font-sans text-xl font-bold tracking-tight text-white drop-shadow-md"
                  style={{
                    fontFamily: "var(--font-sans)",
                    textTransform: "none",
                    letterSpacing: "-0.025em",
                  }}
                >
                  {service.title}
                </h3>
              </div>
              <div className="flex flex-col gap-2.5 p-5">
                <p className="font-sans text-[13px] leading-[1.7] text-[#5a626b]">
                  {service.description}
                </p>
                <span className="mt-1 inline-flex w-fit items-center gap-1.5 text-xs font-medium tracking-wide text-[#255C90] transition-all duration-300 group-hover:gap-2.5 group-hover:text-[#1e4a75] motion-reduce:transition-none">
                  Explore
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

