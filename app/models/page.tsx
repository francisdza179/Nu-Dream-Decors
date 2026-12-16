import type { Metadata } from "next";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { BrandCard } from "@/components/blocks/brand-card";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";
import { brands } from "@/lib/data/brands";
import { FaqSection } from "@/components/blocks/faq-section";
import { StoryReveal } from "@/components/blocks/story-reveal";

/**
 * The source data is a curated ordering (volume-led), so the directory is
 * sorted alphabetically for display. A copy is sorted so `brands` keeps its
 * canonical order for every other consumer.
 */
const sortedBrands = [...brands].sort((a, b) =>
  a.name.localeCompare(b.name, "en", { sensitivity: "base" })
);

export const metadata: Metadata = {
  title: "Car Brands & Models",
  description:
    "Browse popular car brands in India and explore model-specific accessories, upgrades, and styling options at Nu Dream Decors, Chennai.",
  alternates: {
    canonical: "/models",
  },
  openGraph: {
    title: "Car Brands & Models | Nu Dream Decors",
    description:
      "Explore popular car brands and models. Find genuine accessories and upgrades for your car at Nu Dream Decors, Chennai.",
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
  "@type": "CollectionPage",
  name: "Car Brands & Models",
  description:
    "Popular car brands in India with model-specific accessory and upgrade information.",
  provider: {
    "@type": "AutoRepair",
    name: "Nu Dream Decors",
  },
};

export default function ModelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <main>
        <SubHero
          eyebrow="POPULAR IN INDIA"
          title="Car Models"
          description="Explore the car decors we offer across leading brands. Select a brand to view its popular models and discover genuine accessories, upgrades, and styling options at Nu Dream Decors."
          imageSrc="/hero-models-red-swift.jpg"
          imageAlt="Red Maruti Suzuki Swift with illuminated grille styling at night"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Models" },
          ]}
        />

        <section className="bg-white pb-3 pt-8 md:pb-4 md:pt-10" aria-label="Models introduction">
          <div className="container-editorial">
            <p className="max-w-4xl font-sans text-base leading-relaxed text-[#4a4a4a] md:text-lg md:leading-relaxed">
              Every vehicle has its own character, dimensions, and upgrade requirements. Browse popular makes and
              models to discover accessories, interior upgrades, lighting solutions, infotainment systems, and styling
              enhancements that are compatible with your vehicle and professionally installed by our team.
            </p>
          </div>
        </section>

        <section className="bg-graphite py-20 md:py-28">
          <div className="container-editorial">
            <StoryReveal>
              <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
                {sortedBrands.map((brand) => (
                  <BrandCard
                    key={brand.slug}
                    slug={brand.slug}
                    name={brand.name}
                    logo={brand.logo}
                    modelCount={brand.models.length}
                  />
                ))}
              </div>
            </StoryReveal>
          </div>
        </section>

        <FaqSection
          eyebrow="MODEL & BRAND SUPPORT"
          title="Find Accessories For Your Car"
          description="Answers about brand coverage, variant compatibility, and locating parts for different makes and models."
          items={[
            {
              question: "Which car brands do you support?",
              answer:
                "We cover all major Indian car brands including Maruti Suzuki, Hyundai, Tata, Mahindra, Toyota, Honda, Kia, MG, Volkswagen, Skoda, Renault, Nissan, and more.",
            },
            {
              question: "Do you support all variants of a model?",
              answer:
                "Yes. We account for trim-level differences such as base, mid, top-end, automatic, and diesel variants when recommending and fitting accessories.",
            },
            {
              question: "Can I find accessories for older or discontinued models?",
              answer:
                "Yes. We stock and source compatible accessories for older models and can arrange custom solutions when required.",
            },
            {
              question: "How do I find the right part for my car?",
              answer:
                "You can visit us with your car, call us with your model and year details, or send a message through our contact page. We will match you with the correct fitments.",
            },
            {
              question: "Are the accessories OEM or aftermarket?",
              answer:
                "We offer both genuine OEM accessories and high-quality aftermarket options from trusted brands, depending on your preference and budget.",
            },
          ]}
        />
      </main>
      <CtaStrip
        title="Driving One of These Models?"
        subtitle="Get model-specific styling and fitment recommendations from our team in Chennai."
      />
      <Footer />
    </>
  );
}
