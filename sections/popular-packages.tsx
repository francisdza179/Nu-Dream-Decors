"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const packages = [
  {
    title: "Signature Cabin Refresh",
    tag: "Most Popular",
    description: "Upgrade your cabin comfort and aesthetics with a curated set of interior enhancements.",
    includes: ["Premium seat covers", "7D floor mats", "Ambient lighting", "Steering wrap"],
    image: "/curated-packages/SIGNATURE CABIN REFRESH.jpg",
  },
  {
    title: "Studio Sound Package",
    tag: "Best Value",
    description: "Transform your in-car sound with a professionally tuned audio package.",
    includes: ["Touchscreen infotainment", "Component speakers", "Subwoofer & amp", "DSP tuning"],
    image: "/curated-packages/STUDIO SOUND PACKAGE.jpg",
  },
  {
    title: "Complete Transformation Package",
    tag: "Premium",
    description: "A complete interior and exterior transformation with protection included.",
    includes: ["Seat covers & mats", "LED lighting package", "Sun films", "Ceramic coating"],
    image: "/curated-packages/COMPLETE TRANSFORMATION PACKAGE.jpg",
  },
  {
    title: "Vision & Ambient Lighting Package",
    tag: "Style",
    description: "Modern LED upgrades for a sharper, more premium look day and night.",
    includes: ["LED headlamps", "Ambient lighting", "DRL upgrade", "Fog lamps"],
    image: "/curated-packages/VISION & AMBIENT LIGHTING PACKAGE.jpg",
  },
  {
    title: "Road Presence Styling Package",
    tag: "Bold",
    description: "Body kits, wraps, and accents that give your car a standout road presence.",
    includes: ["Body kit", "Alloy wheels", "Chrome accents", "Body cover"],
    image: "/curated-packages/ROAD PRESENCE STYLING PACKAGE.jpg",
  },
  {
    title: "Paint & Surface Armor Package",
    tag: "Smart",
    description: "Keep your car looking new with premium protection treatments.",
    includes: ["Ceramic coating", "PPF front kit", "Sun films", "Underbody coating"],
    image: "/curated-packages/PAINT & SURFACE ARMOR PACKAGE.jpg",
  },
  {
    title: "Luxury Interior Package",
    tag: "Comfort",
    description: "Enhance cabin comfort with premium upholstery and soft-touch finishes.",
    includes: ["Seat covers", "Armrest upgrade", "Roof liner", "Ambient lighting"],
    image: "/curated-packages/LUXURY INTERIOR PACKAGE.jpg",
  },
  {
    title: "Connected Drive Package",
    tag: "Tech",
    description: "Add smart tech and convenience features to your daily drive.",
    includes: ["Dashcam", "GPS navigation", "Fast chargers", "Bluetooth module"],
    image: "/curated-packages/CONNECTED DRIVE PACKAGE.jpg",
  },
  {
    title: "Heat & UV Protection Package",
    tag: "Climate",
    description: "Heat-rejecting films and tints for a cooler, more private cabin.",
    includes: ["IR heat rejection", "UV protection", "Ceramic tint", "Windshield film"],
    image: "/curated-packages/HEAT & UV PROTECTION PACKAGE.jpg",
  },
  {
    title: "Showroom Restoration Package",
    tag: "Care",
    description: "Restore and maintain your car's finish with professional detailing.",
    includes: ["Interior deep clean", "Ceramic coating", "Foam wash", "Odor removal"],
    image: "/curated-packages/SHOWROOM RESTORATION PACKAGE.jpg",
  },
];

export function PopularPackagesSection() {
  const [visibleCount, setVisibleCount] = useState(1);
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const update = () => setVisibleCount(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const total = packages.length;
  const maxIndex = Math.max(0, total - visibleCount);

  const go = useCallback((dir: number) => {
    setIndex((prev) => {
      const next = prev + dir;
      if (next > maxIndex) return 0;
      if (next < 0) return maxIndex;
      return next;
    });
  }, [maxIndex]);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (pausedRef.current) return;
      go(1);
    }, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [go]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (pausedRef.current) return;
      go(1);
    }, 4000);
  };

  const handlePrev = () => { go(-1); resetTimer(); };
  const handleNext = () => { go(1); resetTimer(); };

  return (
    <section className="relative overflow-hidden bg-[#0a0c10] py-16 md:py-20">
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <Image
          src="/hero-services.jpg"
          alt=""
          fill
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c10]/80 via-[#0a0c10]/60 to-[#0a0c10]/90" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(46,109,168,0.18),transparent_70%)]" />

      <div className="container-editorial relative">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#8fc2f0]">
              Curated Packages
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-4xl leading-[0.9] tracking-tight text-white md:text-5xl">
              Featured Upgrades
            </h2>
            <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-white/60">
              Designed around comfort, protection, and everyday driving convenience.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition-all hover:border-[#255C90] hover:bg-[#255C90]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition-all hover:border-[#255C90] hover:bg-[#255C90]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden"
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${(index * 100) / visibleCount}%)` }}
          >
            {packages.map((pkg) => (
              <div
                key={pkg.title}
                className="shrink-0 px-3"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <Link
                  href="/contact"
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-[#255C90]/40 hover:bg-white/[0.07]"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover brightness-[1.2] transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10]/60 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col bg-gradient-to-b from-transparent to-black/40 p-6">
                    <span className="mb-2 inline-block w-fit rounded-full border border-[#255C90]/30 bg-[#255C90]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8fc2f0]">
                      {pkg.tag}
                    </span>
                    <h3 className="font-sans text-xl font-medium tracking-tight text-white">
                      {pkg.title}
                    </h3>
                    <span className="mt-1 h-px w-10 bg-[#255C90]/60 transition-all duration-300 group-hover:w-16" />
                    <p className="mt-2 font-sans text-sm leading-relaxed text-white/60">
                      {pkg.description}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#255C90]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: Math.max(1, packages.length - visibleCount + 1) }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setIndex(i); resetTimer(); }}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-[#255C90]" : "w-3 bg-white/25 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}