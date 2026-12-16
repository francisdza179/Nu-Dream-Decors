"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

interface Slide {
  id: number;
  eyebrow: string;
  heading: string;
  subheading: string;
  highlights: string[];
  ctaText: string;
  ctaLink: string;
  image: string;
  alt: string;
}

const slides: Slide[] = [
  {
    id: 1,
    eyebrow: "Chennai's Trusted Car Styling Experts",
    heading: "MAKE YOUR CAR\nSTAND OUT",
    subheading:
      "High-end accessories, refined detailing, and expert installation for a superior driving experience.",
    highlights: ["Genuine Branded Parts", "Precision Fitment", "Warranty Coverage"],
    ctaText: "Explore Services",
    ctaLink: "/services",
    image:
      "/hero-slider/Slide 1.jpg",
    alt: "Hyundai Creta car styling",
  },
  {
    id: 2,
    eyebrow: "Designed Your Way",
    heading: "CUSTOM SEATS,\nPERFECT FIT",
    subheading:
      "Choose your colors, patterns, stitching, and finish. We build it exactly how you imagine.",
    highlights: ["Custom Color Matching", "Premium Stitching", "Tailored Fit"],
    ctaText: "View Seat Designs",
    ctaLink: "/services",
    image:
      "/hero-slider/Slide 2.jpg",
    alt: "Custom quilted car seats",
  },
  {
    id: 3,
    eyebrow: "Luxury in Every Corner",
    heading: "BOOT SPACE,\nREIMAGINED",
    subheading:
      "Full-coverage quilted mats with gold or tan stitching for a refined, premium finish.",
    highlights: ["Full-Coverage Protection", "Luxury Quilting", "Custom Stitching"],
    ctaText: "Upgrade Boot Space",
    ctaLink: "/services",
    image:
      "/hero-slider/Slide 3.jpg",
    alt: "Luxury boot space upgrade",
  },
  {
    id: 4,
    eyebrow: "Style Meets Protection",
    heading: "PREMIUM 7D &\nCUSTOM MATS",
    subheading:
      "Diamond-stitched, layered, and color‑matched mats that elevate your entire cabin.",
    highlights: ["Diamond Stitching", "Color-Matched Design", "All-Weather Durability"],
    ctaText: "Shop Floor Mats",
    ctaLink: "/services",
    image:
      "/hero-slider/Slide 4.jpg",
    alt: "Premium floor mats",
  },
  {
    id: 5,
    eyebrow: "Smarter Drives",
    heading: "SMARTER DRIVES\nSTART HERE",
    subheading:
      "Touchscreens, reverse cameras, dash cams, and premium audio — installed professionally.",
    highlights: ["OEM-Grade Install", "Seamless Integration", "After-Sales Support"],
    ctaText: "Explore Electronics",
    ctaLink: "/services",
    image:
      "/hero-slider/Slide 5.jpg",
    alt: "Modern car electronics",
  },
  {
    id: 6,
    eyebrow: "Make a Statement",
    heading: "EXTERIOR STYLING\nTHAT TURNS HEADS",
    subheading:
      "Grilles, trims, door guards, and premium car covers — crafted for protection and style.",
    highlights: ["Aerodynamic Styling", "Durable Finishes", "Model-Specific Fit"],
    ctaText: "View Exterior Upgrades",
    ctaLink: "/services",
    image:
      "/hero-slider/Slide 6.jpg",
    alt: "Exterior car styling",
  },
  {
    id: 7,
    eyebrow: "Trusted by Chennai",
    heading: "TAILORED UPGRADES\nFOR EVERY CAR",
    subheading:
      "A decade of craftsmanship, branded products, and expert installation — all under one roof.",
    highlights: ["10+ Years Experience", "Trusted by 5000+ Cars", "50+ Partner Brands"],
    ctaText: "Explore Upgrades",
    ctaLink: "/services",
    image:
      "/hero-slider/Slide 7.jpg",
    alt: "Nu Dream Decors Storefront",
  },
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    setProgress(0);
    const progressTimer = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 100 / (6000 / 100)));
    }, 100);
    const slideTimer = setInterval(nextSlide, 6000);
    return () => {
      clearInterval(progressTimer);
      clearInterval(slideTimer);
    };
  }, [currentIndex, nextSlide]);

  const goToSlide = (idx: number) => {
    setCurrentIndex(idx);
  };

  return (
    <section className="relative w-full h-[62vh] min-h-[420px] overflow-hidden bg-black">
      {slides.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[900ms] ease-in-out ${
              isActive ? "opacity-100 visible z-10" : "opacity-0 invisible z-0"
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                className={`object-cover transform transition-transform duration-[6000ms] ease-out ${
                  isActive ? "scale-100" : "scale-105"
                }`}
              />
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_20%,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.75)_70%)] bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            {/* Content Container */}
            <div className="relative z-20 max-w-7xl mx-auto h-full flex flex-col justify-center px-6 md:px-8 pt-24 md:pt-28 pb-12 md:pb-16">
              <div className="max-w-2xl">
                {/* Eyebrow */}
                <span
                  className={`mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-[#8fc2f0] transition-all duration-700 delay-100 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  {slide.eyebrow}
                </span>

                {/* (Generic trust badges removed — highlights are now slide-specific below) */}

                {/* Heading */}
                <h1
                  className={`font-[family-name:var(--font-anton)] text-5xl font-normal uppercase leading-[0.92] tracking-tight text-white mb-3 min-h-[2.1em] transition-all duration-700 delay-200 sm:text-6xl md:text-[64px] ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  {slide.heading.split("\n").map((line, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <br className="hidden md:block" />}
                      {line}
                    </React.Fragment>
                  ))}
                </h1>

                {/* Subheading */}
                <p
                  className={`text-base md:text-lg text-white/75 mb-5 leading-relaxed transition-all duration-700 delay-300 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  {slide.subheading}
                </p>

                {/* Slide-specific highlight points (inline, minimalist) */}
                <div
                  className={`mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 transition-all duration-700 delay-350 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  {slide.highlights.map((highlight, index) => (
                    <span key={highlight} className="inline-flex items-center gap-3">
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="text-[#8fc2f0]/60"
                        >
                          •
                        </span>
                      )}
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8fc2f0]">
                        {highlight}
                      </span>
                    </span>
                  ))}
                </div>

                {/* CTA Group */}
                <div
                  className={`flex flex-wrap gap-4 transition-all duration-700 delay-400 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  <Link
                    href={slide.ctaLink}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#255C90] px-7 py-3.5 text-sm font-bold text-white shadow-[0_4px_20px_rgba(37,92,144,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#1e4a75] hover:shadow-[0_8px_30px_rgba(37,92,144,0.45)]"
                  >
                    {slide.ctaText}
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/15"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Slider Controls & Indicators */}
      <div className="absolute bottom-8 right-6 md:right-12 z-30 flex items-center gap-6">
        {/* Indicators */}
        <div className="flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`relative h-[3px] overflow-hidden rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-12 bg-white/30" : "w-6 bg-white/40"
              }`}
            >
              {idx === currentIndex && (
                <span
                  className="absolute inset-y-0 left-0 bg-[#255C90]"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="w-11 h-11 rounded-full bg-white/20 border border-white/30 text-white flex items-center justify-center backdrop-blur-md hover:bg-[#255C90] hover:text-white hover:border-[#255C90] transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="w-11 h-11 rounded-full bg-white/20 border border-white/30 text-white flex items-center justify-center backdrop-blur-md hover:bg-[#255C90] hover:text-white hover:border-[#255C90] transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}