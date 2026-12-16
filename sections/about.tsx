import Image from "next/image";
import Link from "next/link";
import { AnimatedStat } from "@/components/blocks/animated-stat";

const pillars = [
  { icon: "/who-we-are/icons/expert_craftsmanship.png", label: "Expert Craftsmanship" },
  { icon: "/who-we-are/icons/genuine_warranty.png", label: "Genuine, Warranty-Backed Accessories" },
  { icon: "/who-we-are/icons/personalized_car.png", label: "Tailored to Your Car" },
  { icon: "/who-we-are/icons/wiresafe_infotainment.png", label: "Wire-Safe Infotainment & Lighting" },
];

export function AboutSection() {
  return (
    <section className="relative w-full overflow-hidden border-t border-metallic/10 bg-graphite-light">
      <div className="container-editorial grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-14">
        {/* Left: single editorial photograph */}
        <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-metallic/10 bg-graphite-soft shadow-showroom transition-shadow duration-300 hover:shadow-blue-soft sm:aspect-[5/4] lg:aspect-[4/5]">
          <Image
            src="/about-workshop.jpg"
            alt="Nu Dream Decors studio with a car being upgraded"
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
        </div>

        {/* Right: stat, heading, story, pillars, CTA */}
        <div className="max-w-xl">
          <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
            Who We Are
          </span>

          <div className="flex flex-wrap items-center gap-6">
            <AnimatedStat value="20+" label="Years" />
            <span aria-hidden="true" className="hidden h-16 w-px bg-metallic/20 sm:block" />
            <h2 className="min-w-[240px] flex-1 font-[family-name:var(--font-anton)] text-5xl leading-[0.95] tracking-tight text-warm-white md:text-6xl">
              Chennai&apos;s Trusted Car Enhancement{" "}
              <span className="text-[#255C90]">Destination</span>
            </h2>
          </div>

          <p className="mt-6 font-sans text-base font-normal leading-relaxed text-metallic">
            From family cars to enthusiast builds, we help owners transform their vehicles with premium accessories, expert installation, and honest guidance. Every project is handled with the precision and pride that Chennai car owners expect.
          </p>

          <div aria-hidden="true" className="mt-8 h-px w-full bg-metallic/15" />

          <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 min-[420px]:grid-cols-2">
            {pillars.map((pillar) => (
              <li key={pillar.label} className="flex items-center gap-3">
                <Image
                  src={pillar.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <span className="font-sans text-base font-semibold leading-snug text-warm-white">{pillar.label}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-[#255C90] px-8 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#1e4a75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#255C90] focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none"
          >
            Explore Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
