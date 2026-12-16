"use client";

import React, { useEffect, useRef, useState } from "react";

interface ServiceCategory {
  title: string;
  icon: React.ReactNode;
  image: string;
  items: { name: string; detail: string }[];
}

// (categories data unchanged from previous version)
const categories: ServiceCategory[] = [
  {
    title: "Interior Styling & Comfort",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <path d="M4 12h16M4 12a2 2 0 0 0-2 2v4h4v-2h12v2h4v-4a2 2 0 0 0-2-2M6 12V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
      </svg>
    ),
    image: "/cat-interior.jpg",
    items: [
      { name: "Premium Seat Covers (PU, Leather, Custom Stitching)", detail: "PU, leather, and custom-stitched covers tailored to your cabin. Professionally fitted and warranty-backed." },
      { name: "Full Interior Upholstery", detail: "Complete cabin re-upholstery in premium materials. Professionally fitted and warranty-backed." },
      { name: "Dashboard Styling & Wraps", detail: "Dashboard trims and wraps for a refined cockpit. Professionally fitted and warranty-backed." },
      { name: "Door Pad Upholstery", detail: "Door panel re-trimming to match your interior theme. Professionally fitted and warranty-backed." },
      { name: "Steering Wheel Wraps", detail: "Leather and PU steering wraps for grip and style. Professionally fitted and warranty-backed." },
      { name: "Armrests & Storage Solutions", detail: "Custom armrests and storage add-ons for comfort. Professionally fitted and warranty-backed." },
      { name: "Roof Liner Replacement", detail: "Headliner replacement in premium fabrics. Professionally fitted and warranty-backed." },
      { name: "Ambient Lighting (Footwell, Roof, Dashboard)", detail: "Footwell, roof, and dashboard ambient LED kits. Professionally fitted and warranty-backed." },
      { name: "Custom Color Interiors (Orange, Beige, Black, Tan, etc.)", detail: "Full custom color interior themes. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Seat Customization",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <path d="M6 3h12l2 6v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9l2-6zM4 9h16" />
      </svg>
    ),
    image: "/cat-seats.jpg",
    items: [
      { name: "Custom Seat Designs (Diamond, Ribbed, Geometric Stitching)", detail: "Diamond, ribbed, and geometric stitch patterns. Professionally fitted and warranty-backed." },
      { name: "Embroidered Logos & Branding", detail: "Custom embroidered logos and branding on seats. Professionally fitted and warranty-backed." },
      { name: "Bucket Seat Styling", detail: "Bucket seat styling for a sporty look. Professionally fitted and warranty-backed." },
      { name: "Seat Repairs & Re-foaming", detail: "Seat repairs and re-foaming for restored comfort. Professionally fitted and warranty-backed." },
      { name: "Two-tone Seat Designs", detail: "Two-tone seat designs for contrast styling. Professionally fitted and warranty-backed." },
      { name: "Luxury Seat Packages (Mercedes-style, Premium Leather)", detail: "Mercedes-style luxury seat packages in premium leather. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Floor & Boot Space Upgrades",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18M7 14h4" />
      </svg>
    ),
    image: "/cat-floor.jpg",
    items: [
      { name: "7D / 9D Premium Floor Mats", detail: "7D/9D premium floor mats, laser-measured. Professionally fitted and warranty-backed." },
      { name: "Custom Boot Space Lining (Diamond, Gold Stitching, Tan Quilted)", detail: "Custom boot lining with diamond/gold stitching. Professionally fitted and warranty-backed." },
      { name: "Layered Mats (Carpet + Rubber)", detail: "Layered carpet + rubber mats for all-weather protection. Professionally fitted and warranty-backed." },
      { name: "Branded Mats (OTOMAT, ONDOU, etc.)", detail: "Branded mats from OTOMAT, ONDOU and more. Professionally fitted and warranty-backed." },
      { name: "Waterproof Mats", detail: "Waterproof mats for easy cleaning. Professionally fitted and warranty-backed." },
      { name: "Full Cabin Mat Coverage", detail: "Full cabin mat coverage for complete protection. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "LED & Lighting Upgrades",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    image: "/cat-lighting.jpg",
    items: [
      { name: "Interior LED Ambient Lighting", detail: "Interior ambient LED lighting kits. Professionally fitted and warranty-backed." },
      { name: "Footwell Lighting", detail: "Footwell LED lighting for a premium glow. Professionally fitted and warranty-backed." },
      { name: "Roof LED Strips", detail: "Roof LED strip lighting. Professionally fitted and warranty-backed." },
      { name: "Exterior LED DRLs", detail: "Exterior LED DRL upgrades. Professionally fitted and warranty-backed." },
      { name: "Fog Lamps", detail: "Fog lamp upgrades for better visibility. Professionally fitted and warranty-backed." },
      { name: "Headlight Upgrades (Projectors, LEDs)", detail: "Projector and LED headlight upgrades. Professionally fitted and warranty-backed." },
      { name: "Tail Light Upgrades", detail: "Tail light upgrades for a modern look. Professionally fitted and warranty-backed." },
      { name: "Underbody LED Kits", detail: "Underbody LED kits for standout styling. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Audio & Infotainment Systems",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <rect x="4" y="4" width="16" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
        <circle cx="12" cy="10" r="2" />
      </svg>
    ),
    image: "/cat-audio.jpg",
    items: [
      { name: "Touchscreen Infotainment Units", detail: "Touchscreen infotainment units with Android Auto/CarPlay. Professionally fitted and warranty-backed." },
      { name: "Android Auto / Apple CarPlay Installation", detail: "Android Auto and Apple CarPlay integration. Professionally fitted and warranty-backed." },
      { name: "Speaker Upgrades (Coaxial, Component)", detail: "Coaxial and component speaker upgrades. Professionally fitted and warranty-backed." },
      { name: "Subwoofers & Amplifiers", detail: "Subwoofers and amplifiers for deep bass. Professionally fitted and warranty-backed." },
      { name: "DSP (Digital Sound Processor) Tuning", detail: "DSP tuning for studio-grade sound. Professionally fitted and warranty-backed." },
      { name: "Reverse Camera Installation", detail: "Reverse camera installation for safer parking. Professionally fitted and warranty-backed." },
      { name: "Parking Sensors", detail: "Parking sensor installation. Professionally fitted and warranty-backed." },
      { name: "Full Audio System Packages", detail: "Complete audio system packages. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Electronics & Smart Accessories",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M9 6h6M9 10h6M9 14h4" />
      </svg>
    ),
    image: "/cat-electronics.jpg",
    items: [
      { name: "Dash Cameras (Front + Rear)", detail: "Front + rear dash cameras for full coverage. Professionally fitted and warranty-backed." },
      { name: "GPS Navigation Systems", detail: "GPS navigation system installation. Professionally fitted and warranty-backed." },
      { name: "Car Chargers & USB Ports", detail: "Fast car chargers and USB ports. Professionally fitted and warranty-backed." },
      { name: "Bluetooth Modules", detail: "Bluetooth module upgrades. Professionally fitted and warranty-backed." },
      { name: "Car Security Systems", detail: "Car security and alarm systems. Professionally fitted and warranty-backed." },
      { name: "Remote Locking", detail: "Remote locking system installation. Professionally fitted and warranty-backed." },
      { name: "TPMS (Tyre Pressure Monitoring System)", detail: "TPMS for real-time tyre pressure. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Sun Films & Glass Treatment",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
    image: "/cat-sunfilms.jpg",
    items: [
      { name: "UV Sun Films", detail: "UV-blocking sun films for cabin protection. Professionally fitted and warranty-backed." },
      { name: "IR Heat Rejection Films", detail: "IR heat rejection films for cooler cabins. Professionally fitted and warranty-backed." },
      { name: "Windshield Sun Film", detail: "Windshield sun film installation. Professionally fitted and warranty-backed." },
      { name: "Anti-glare Film", detail: "Anti-glare films for safer driving. Professionally fitted and warranty-backed." },
      { name: "Ceramic Tint Film", detail: "Ceramic tint films for premium heat rejection. Professionally fitted and warranty-backed." },
      { name: "Premium 3M Sun Films", detail: "Premium 3M sun films with warranty. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Exterior Styling & Protection",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <path d="M3 12l9-9 9 9M5 10v10h14V10" />
      </svg>
    ),
    image: "/cat-exterior.jpg",
    items: [
      { name: "Front Grille Upgrades", detail: "Front grille upgrades for a bold look. Professionally fitted and warranty-backed." },
      { name: "Chrome Garnish Kits", detail: "Chrome garnish kits for premium accents. Professionally fitted and warranty-backed." },
      { name: "Door Visors / Rain Visors", detail: "Door and rain visors for weather protection. Professionally fitted and warranty-backed." },
      { name: "Spoilers (Rear / Roof)", detail: "Rear and roof spoilers for aerodynamic styling. Professionally fitted and warranty-backed." },
      { name: "Body Kits", detail: "Body kits for a complete exterior makeover. Professionally fitted and warranty-backed." },
      { name: "Number Plate Frames", detail: "Number plate frames for a clean finish. Professionally fitted and warranty-backed." },
      { name: "Mud Flaps", detail: "Mud flaps for underbody protection. Professionally fitted and warranty-backed." },
      { name: "Roof Rails", detail: "Roof rails for added utility and style. Professionally fitted and warranty-backed." },
      { name: "Door Guards (Imported Korean Brands)", detail: "Imported Korean door guards for protection. Professionally fitted and warranty-backed." },
      { name: "Car Body Covers (Standard, Camouflage, Luxury Branded)", detail: "Standard, camouflage, and luxury branded body covers. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Car Care & Protection",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <path d="M12 2l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1 3-6z" />
      </svg>
    ),
    image: "/cat-care.jpg",
    items: [
      { name: "Paint Protection Film (PPF)", detail: "PPF for stone-chip and scratch protection. Professionally fitted and warranty-backed." },
      { name: "Ceramic Coating", detail: "Ceramic coating for long-lasting gloss. Professionally fitted and warranty-backed." },
      { name: "Interior Cleaning & Detailing", detail: "Interior deep cleaning and detailing. Professionally fitted and warranty-backed." },
      { name: "Dashboard Polish", detail: "Dashboard polish and restoration. Professionally fitted and warranty-backed." },
      { name: "Anti-rust Underbody Coating", detail: "Anti-rust underbody coating for longevity. Professionally fitted and warranty-backed." },
      { name: "Scratch Protection Films", detail: "Scratch protection films for high-wear areas. Professionally fitted and warranty-backed." },
      { name: "Car Perfumes & Air Fresheners", detail: "Premium car perfumes and air fresheners. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Functional Accessories",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
    image: "/cat-functional.jpg",
    items: [
      { name: "Mobile Holders", detail: "Secure mobile holders for safe driving. Professionally fitted and warranty-backed." },
      { name: "Fast Chargers", detail: "Fast car chargers for quick top-ups. Professionally fitted and warranty-backed." },
      { name: "Boot Mats", detail: "Boot mats for trunk protection. Professionally fitted and warranty-backed." },
      { name: "Trunk Organizers", detail: "Trunk organizers for neat storage. Professionally fitted and warranty-backed." },
      { name: "Seat Belt Clips", detail: "Seat belt clips and accessories. Professionally fitted and warranty-backed." },
      { name: "Sunshades", detail: "Sunshades for UV and heat protection. Professionally fitted and warranty-backed." },
      { name: "Phone Mounts", detail: "Phone mounts for navigation. Professionally fitted and warranty-backed." },
      { name: "Cup Holder Accessories", detail: "Cup holder accessories for convenience. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Store & Brand Services",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
    image: "/cat-store.jpg",
    items: [
      { name: "On-site Installation", detail: "On-site installation at your location. Professionally fitted and warranty-backed." },
      { name: "Custom Orders", detail: "Custom orders tailored to your needs. Professionally fitted and warranty-backed." },
      { name: "Branded Accessories (3M, JBL, Blaupunkt, Pioneer, Wurth)", detail: "Branded accessories from 3M, JBL, Blaupunkt, Pioneer, Wurth. Professionally fitted and warranty-backed." },
      { name: "Consultation for Interior Themes", detail: "Interior theme consultation. Professionally fitted and warranty-backed." },
      { name: "Full Car Makeover Packages", detail: "Full car makeover packages. Professionally fitted and warranty-backed." },
      { name: "Luxury Car Customization (Mercedes, BMW, Audi)", detail: "Luxury customization for Mercedes, BMW, Audi. Professionally fitted and warranty-backed." },
    ],
  },
  {
    title: "Car Body Care & Detailing",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-5 w-5">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M8 12l2 2 4-4" />
      </svg>
    ),
    image: "/cat-body.jpg",
    items: [
      { name: "Interior Deep Cleaning", detail: "Interior deep cleaning for a fresh cabin. Professionally fitted and warranty-backed." },
      { name: "Exterior Detailing", detail: "Exterior detailing for a showroom finish. Professionally fitted and warranty-backed." },
      { name: "Dashboard & Plastic Restoration", detail: "Dashboard and plastic restoration. Professionally fitted and warranty-backed." },
      { name: "Leather Conditioning", detail: "Leather conditioning for longevity. Professionally fitted and warranty-backed." },
      { name: "Foam Wash", detail: "Foam wash for a gentle clean. Professionally fitted and warranty-backed." },
      { name: "Engine Bay Cleaning", detail: "Engine bay cleaning. Professionally fitted and warranty-backed." },
      { name: "Headlight Restoration", detail: "Headlight restoration for clarity. Professionally fitted and warranty-backed." },
      { name: "Odor Removal", detail: "Odor removal for a fresh interior. Professionally fitted and warranty-backed." },
      { name: "Windshield Treatment", detail: "Windshield treatment for visibility. Professionally fitted and warranty-backed." },
      { name: "Water Spot Removal", detail: "Water spot removal for spotless paint. Professionally fitted and warranty-backed." },
    ],
  },
];

export default function ServicesCatalog() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [visible, setVisible] = useState<boolean[]>(() => categories.map(() => false));
  const [query, setQuery] = useState("");

  const filteredCategories = query.trim()
    ? categories
        .map((cat) => ({
          ...cat,
          items: cat.items.filter(
            (item) =>
              item.name.toLowerCase().includes(query.toLowerCase()) ||
              item.detail.toLowerCase().includes(query.toLowerCase())
          ),
        }))
        .filter((cat) => cat.items.length > 0)
    : categories;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-idx"));
          if (entry.isIntersecting) {
            setVisible((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="what-we-offer" className="scroll-mt-24 bg-graphite py-24 md:py-32">
      <div className="container-editorial">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="mb-3 block font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#255C90]">
              What We Offer
            </span>
            <h2 className="font-heading text-3xl tracking-tight text-warm-white md:text-4xl">
              Every Upgrade, Covered
            </h2>
            <p className="mt-5 text-base leading-relaxed text-metallic">
              Browse our complete service catalogue. Each offering is tailored to your car model and personal style.
            </p>
          </div>

          {/* In-section search (right) */}
          <div className="w-full max-w-md">
            <div className="relative">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-metallic/60"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a service or requirement..."
                className="w-full rounded-full border border-metallic/20 bg-graphite-light/40 py-3 pl-11 pr-4 text-sm text-warm-white placeholder:text-metallic/50 focus:border-[#255C90] focus:outline-none focus:ring-1 focus:ring-[#255C90]/40"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-metallic/60 hover:text-warm-white"
                >
                  ✕
                </button>
              )}
            </div>
            {query && (
              <p className="mt-2 text-xs text-metallic/60">
                {filteredCategories.reduce((n, c) => n + c.items.length, 0)} result(s) found
              </p>
            )}
          </div>
        </div>

        <div className="space-y-16">
          {filteredCategories.length === 0 && (
            <p className="text-center text-sm text-metallic/60">
              No services match &quot;{query}&quot;. Try a different keyword or contact us to confirm availability.
            </p>
          )}
          {filteredCategories.map((category, index) => (
            <div
              key={category.title}
              ref={(el) => { refs.current[index] = el; }}
              data-idx={index}
              className={`grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-16 transition-all duration-700 ease-out ${
                visible[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex items-start gap-4 lg:sticky lg:top-24 lg:self-start">
                <span className="font-numeric text-4xl font-semibold leading-none text-[#255C90]/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="mt-2 font-sans text-xl tracking-tight text-warm-white">
                    {category.title}
                  </h3>
                  <div className="mt-2 h-px w-10 bg-[#255C90]/40" />
                </div>
              </div>

              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex items-start gap-2 border-b border-metallic/10 pb-2 text-xs text-metallic"
                  >
                    <span className="mt-1 h-px w-3 shrink-0 bg-[#255C90]/50" />
                    <div className="flex-1">
                      <span className="block font-medium text-warm-white/90">{item.name}</span>
                      <span className="block text-[11px] leading-snug text-metallic/60">
                        {item.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs leading-relaxed text-metallic/60">
          Don&apos;t see a service listed here? Reach out to confirm if we can get it done for your car.
        </p>
      </div>
    </section>
  );
}