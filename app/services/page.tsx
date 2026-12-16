import type { Metadata } from "next";
import Image from "next/image";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { SectionHeader } from "@/components/blocks/section-header";
import ServicesCatalog from "@/components/blocks/services-catalog";
import { BeforeAfterSection } from "@/components/blocks/before-after";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";
import { FaqSection } from "@/components/blocks/faq-section";
import { BrandMarquee } from "@/components/blocks/brand-marquee";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Nu Dream Decors services: LED lighting, audio systems, seat covers, sun films, interior styling, and exterior upgrades in Chennai.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Car Accessories & Enhancement Services",
    description:
      "LED lighting, audio systems, seat covers, sun films, interior and exterior styling — professionally installed in Chennai.",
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
  "@type": "Service",
  serviceType: "Car Accessories and Automotive Enhancement",
  provider: {
    "@type": "AutoRepair",
    name: "Nu Dream Decors",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Anna Nagar West Extension",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  },
  areaServed: {
    "@type": "City",
    name: "Chennai",
  },
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <main>
        <SubHero
          eyebrow="SERVICES"
          title="Complete Car Enhancement Services"
          description="From lighting to upholstery, every service is delivered with genuine products, precision fitting, and warranty support."
          imageSrc="/hero-services.jpg"
          imageAlt="Technicians installing accessories at Nu Dream Decors workshop"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
          action={{ label: "Book a Consultation", href: "/contact" }}
        />

        <section className="bg-white pb-3 pt-8 md:pb-4 md:pt-10" aria-label="Services introduction">
          <div className="container-editorial">
            <p className="max-w-4xl font-sans text-base leading-relaxed text-[#4a4a4a] md:text-lg md:leading-relaxed">
              From premium interiors and custom seat covers to ambient lighting, infotainment systems, sun films, and
              protection accessories, Nu Dream Decors provides complete vehicle enhancement solutions designed to
              improve comfort, style, and everyday driving enjoyment. Every installation is tailored to your vehicle
              and completed with attention to fit, finish, and long-term durability.
            </p>
          </div>
        </section>

        <ServicesCatalog />
        <BrandMarquee />
        <BeforeAfterSection />

        <FaqSection
          eyebrow="SERVICE FAQ"
          title="What To Expect From Our Services"
          description="Answers about our core services, installation quality, and support for discontinued car models in India."
          items={[
            {
              question: "What are your core services?",
              answer:
                "Our core services include LED and lighting upgrades, premium audio systems, custom seat covers, heat-rejecting sun films, interior styling, and exterior styling enhancements.",
            },
            {
              question: "Do you work on discontinued car models?",
              answer:
                "Yes. We fully entertain discontinued car models in India, including brands like Ford, Chevrolet, Fiat, and others. We source custom parts and provide expert fitting support even when official dealer support is limited.",
            },
            {
              question: "Are your lighting upgrades road-legal?",
              answer:
                "We offer both road-legal and aesthetic lighting options. Our team will guide you on compliant choices based on local regulations and your specific requirements.",
            },
            {
              question: "Do you provide warranty on service work?",
              answer:
                "Yes. Products carry manufacturer warranties where applicable, and our installation workmanship is backed by service support. We provide all relevant warranty documents at handover.",
            },
            {
              question: "How long does installation usually take?",
              answer:
                "It depends on the service. Simple upgrades like sun films can take a few hours, while complete interior or audio packages may take one to two days. We provide a clear timeline before starting work.",
            },
            {
              question: "Do you service and customize Electric Vehicles (EVs)?",
              answer:
                "Yes, absolutely! We handle EV-specific accessory integrations, specialized high-heat rejection sun films, custom interior styling, and dashcam/electronics wiring designed safely around high-voltage architectures without interfering with factory battery systems.",
            },
            {
              question:
                "Do you work on luxury and high-end import cars (like BMW, Mercedes-Benz, Audi, Porsche, and Jaguar)?",
              answer:
                "Yes, we specialize in high-end luxury and performance vehicles. Our technicians use precision tooling, non-invasive coupe-grade wiring harnesses, and premium custom accessories tailored to match the sophisticated electronics and interior standards of luxury imports.",
            },
          ]}
        />
      </main>
      <CtaStrip
        title="Ready to Upgrade Your Vehicle?"
        subtitle="Explore tailored fitments at our Chennai studio or send an enquiry for a custom package."
      />
      <Footer />
    </>
  );
}
