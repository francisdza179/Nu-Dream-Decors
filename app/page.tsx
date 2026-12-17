import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/sections/navigation";
import HeroSlider from "@/components/HeroSlider";
import { AboutSection } from "@/sections/about";
import { BrandPromiseSection } from "@/sections/brand-promise";
import { WhatWeDoSection } from "@/sections/what-we-do";
import { BrandMarquee } from "@/components/blocks/brand-marquee";
import { TrustMarquee } from "@/components/blocks/trust-marquee";

import { PopularPackagesSection } from "@/sections/popular-packages";
import { PopularModelsSection } from "@/sections/popular-models";
import { OurExpertiseSection } from "@/sections/our-expertise";
import { TestimonialsSection } from "@/sections/testimonials";
import { GsapReveal as Reveal } from "@/components/blocks/gsap-reveal";

import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";
import { FaqSection } from "@/components/blocks/faq-section";

export const metadata: Metadata = {
  title: { absolute: "Premium Car Accessories & Upgrades in Chennai" },
  description:
    "Nu Dream Decors offers premium car accessories, LED lighting, audio systems, seat covers, sun films, and professional installation in Chennai. Genuine products, warranty backed.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    description:
      "Genuine car accessories and expert installation in Chennai. LED lighting, audio, seat covers, sun films, and styling.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "Nu Dream Decors car accessories studio in Chennai",
      },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Nu Dream Decors",
  description:
    "Premium car accessories and automotive enhancement studio in Chennai.",
  url: "https://nudreamdecors.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Anna Nagar West Extension",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  telephone: "+91-98765-43210",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <main>
        <HeroSlider />
        <Reveal>
          <BrandMarquee />
        </Reveal>
        <Reveal>
          <AboutSection />
        </Reveal>

        <Reveal>
          <TrustMarquee />
        </Reveal>

        <Reveal>
          <WhatWeDoSection />
        </Reveal>

        <BrandPromiseSection />

        <Reveal>
          <PopularModelsSection />
        </Reveal>

        <OurExpertiseSection />

        <Reveal>
          <PopularPackagesSection />
        </Reveal>
        <Reveal>
          <TestimonialsSection />
        </Reveal>
        <Reveal>
          <FaqSection
          eyebrow="FAQs"
          title={
            <>
              Everything You Need To{" "}
              <span className="text-[#255C90]">Know</span>
            </>
          }
          titleClassName="text-[36px] leading-[1.1] md:text-[48px] md:leading-[1.05]"
          description="Quick answers about our store location, working hours, product authenticity, and warranty."
          items={[
            {
              question: "Will installing accessories or aftermarket electronics void my car's manufacturer warranty?",
              answer:
                "No. We use professional, coupe-safe wiring techniques and plug-and-play harnesses wherever possible so that your factory wiring is never cut or spliced, keeping your vehicle warranty safe and secure.",
            },
            {
              question: "Do I need to book an appointment in advance, or can I walk in?",
              answer:
                "While walk-ins are always welcome for consultations and minor upgrades, we recommend booking an appointment—especially for custom seat covers, audio setups, or comprehensive detailing—so we can dedicate a slot exclusively to your car without wait times.",
            },
            {
              question: "How long does a typical installation take (e.g., seat covers or lighting upgrades)?",
              answer:
                "Most minor upgrades like LED headlights or dash cams take under an hour. Custom-fit seat covers and audio system tuning usually take a few hours, and we’ll give you an exact time estimate when you drop off your vehicle at our studio.",
            },
            {
              question: "Are the brands you stock authentic, and do they come with a warranty?",
              answer:
                "Yes, 100%. We source strictly from authorized channels and official partner brands (like Blaupunkt, JBL, 3M, and Autoform). Every product carries its official manufacturer warranty, and we provide proper documentation on delivery.",
            },
            {
              question: "Can I customize the design and colors of my seat covers?",
              answer:
                "Absolutely. We offer fully tailored options where you can choose your preferred materials, colors, diamond stitching patterns, and contrast welting to match your personal style and car interior.",
            },
            {
              question: "What payment methods do you accept at the studio?",
              answer:
                "We accept all major payment methods, including UPI/QR code payments, credit and debit cards, net banking, and cash for your convenience.",
            },
            {
              question: "Can I see samples or touch the materials before finalizing an upgrade?",
              answer:
                "Yes! We encourage you to visit our Anna Nagar West Extension studio where we have physical swatches, material samples, and demo setups so you can feel the quality and see how the finished upgrade looks before making a decision.",
            },
            {
              question: "Can I leave my car safely at your workshop overnight during major upgrades?",
              answer:
                "Yes. Our studio is fully secure with 24/7 CCTV surveillance and shutter security, ensuring your vehicle remains safe with us overnight while multi-day upgrades or custom work are completed.",
            },
            {
              question: "Do you help with insurance claims or repairs if an accessory gets damaged?",
              answer:
                "While we don't handle direct insurance settlements, we can provide proper invoices, authenticity certificates, and replacement parts or re-installations for any upgraded components you need to claim.",
            },
            {
              question: "Can I mix and match products from different brands (e.g., Sony infotainment with JBL speakers)?",
              answer:
                "Absolutely. Most modern car electronics use standard wiring harnesses and interfaces, allowing you to combine the best components from different top-tier brands for your ideal audio or tech setup.",
            },
            {
              question: "What should I do if I notice an issue or loose fitting after my installation?",
              answer:
                "All our installations are backed by our workmanship guarantee. If you notice any rattles, loose fittings, or electronic glitches post-installation, just drop by our Anna Nagar West Extension studio and our technicians will inspect and fix it promptly.",
            },
          ]}
        />
        </Reveal>
      </main>
      <CtaStrip />
      <Footer />
    </>
  );
}
