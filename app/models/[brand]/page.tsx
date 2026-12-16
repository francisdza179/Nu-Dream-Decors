import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { SectionHeader } from "@/components/blocks/section-header";
import { ModelCard } from "@/components/blocks/model-card";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";
import { brands, getBrand } from "@/lib/data/brands";

interface BrandPageProps {
  params: Promise<{ brand: string }>;
}

/** Flagship model per brand, used as the brand-page hero background. */
const flagshipSlugs: Record<string, string> = {
  "maruti-suzuki": "brezza",
  hyundai: "tucson",
  tata: "safari",
  mahindra: "scorpio",
  toyota: "fortuner",
  honda: "accord",
  kia: "ev6",
  volkswagen: "tiguan",
  skoda: "kodiaq",
  renault: "duster",
  mg: "gloster",
  jeep: "grand-cherokee",
  nissan: "kicks",
  citroen: "c5-aircross",
  byd: "sealion-7",
  bmw: "7-series",
  "mercedes-benz": "s-class",
  audi: "q7",
  porsche: "911",
  jaguar: "f-pace",
};

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { brand: brandSlug } = await params;
  const brand = getBrand(brandSlug);

  if (!brand) {
    return { title: "Brand Not Found" };
  }

  return {
    title: { absolute: `${brand.name} Models | Nu Dream Decors` },
    description: `Explore popular ${brand.name} car models and discover genuine accessories, upgrades, and styling options at Nu Dream Decors, Chennai.`,
    alternates: {
      canonical: `/models/${brand.slug}`,
    },
    openGraph: {
      title: `${brand.name} Models | Nu Dream Decors`,
      description: `Genuine accessories and upgrades for ${brand.name} cars in Chennai.`,
      images: [
        {
          url: "/og-image.jpg",
          alt: "Nu Dream Decors car accessories studio in Chennai",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand.name} Models | Nu Dream Decors`,
      description: `Genuine accessories and upgrades for ${brand.name} cars in Chennai.`,
      images: ["/og-image.jpg"],
    },
  };
}

export async function generateStaticParams() {
  return brands.map((brand) => ({ brand: brand.slug }));
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { brand: brandSlug } = await params;
  const brand = getBrand(brandSlug);

  if (!brand) {
    notFound();
  }

  const flagshipModel =
    brand.models.find((m) => m.slug === flagshipSlugs[brand.slug] && m.image) ??
    brand.models.find((m) => m.image);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${brand.name} Models`,
    description: `Popular ${brand.name} car models with accessory and upgrade options.`,
    provider: {
      "@type": "AutoRepair",
      name: "Nu Dream Decors",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <main>
        <SubHero
          title={`${brand.name} Models`}
          description={`Popular ${brand.name} models we service, with accessory and upgrade options for each.`}
          imageSrc={flagshipModel?.image}
          imageAlt={flagshipModel ? `${brand.name} ${flagshipModel.name}` : undefined}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Models", href: "/models" },
            { label: brand.name },
          ]}
        />

        <section className="bg-graphite py-24 md:py-32">
          <div className="container-editorial">
            <div className="mb-12 flex items-center gap-5">
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={96}
                height={64}
                className="h-12 w-auto object-contain"
              />
              <Link
                href="/models"
                className="inline-flex items-center gap-2 text-sm text-metallic transition hover:text-electric-blue"
              >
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
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
                All Brands
              </Link>
            </div>

            <SectionHeader
              eyebrow="POPULAR MODELS"
              title={`${brand.name} Lineup`}
              description={`Select a model to explore available accessories, upgrades, and styling options for your ${brand.name}.`}
            />

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {brand.models.map((model) => (
                <ModelCard
                  key={model.slug}
                  brandSlug={brand.slug}
                  slug={model.slug}
                  name={model.name}
                  image={model.image}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <CtaStrip
        title="Found Your Perfect Upgrade?"
        subtitle="Send an enquiry with your vehicle details and we'll recommend the right fitment for your model."
      />
      <Footer />
    </>
  );
}
