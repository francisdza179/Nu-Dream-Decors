import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { ModelImage } from "@/components/blocks/model-image";
import { SectionHeader } from "@/components/blocks/section-header";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";
import { brands, getBrand, getModel } from "@/lib/data/brands";
import { getModelUpgrades } from "@/lib/data/model-upgrades";

/**
 * Recommended protection treatments. These sit alongside the accessory
 * upgrades and are the most requested add-ons across the models we service.
 */
type ProtectionService = {
  title: string;
  description: string;
};

const protectionLibrary: Record<string, ProtectionService> = {
  ppf: {
    title: "Paint Protection Film",
    description:
      "A virtually invisible polyurethane film applied to painted panels. It absorbs stone chips, resists UV yellowing, and self-heals light scratches with heat.",
  },
  ceramic: {
    title: "Ceramic Coating",
    description:
      "A liquid-silane 9H coating that bonds to the clear coat for deeper gloss and a hydrophobic finish — water beads roll off and washing becomes far easier.",
  },
  underbody: {
    title: "Underbody & Rust Proofing",
    description:
      "Anti-corrosion coating that seals the chassis and suspension against monsoon water, road salt, and Chennai's coastal humidity before corrosion sets in.",
  },
  interior: {
    title: "Interior Shield",
    description:
      "UV-blocking, anti-stain treatment for dashboards, leather, and fabric that prevents fading, cracking, and odour build-up over time.",
  },
  sunFilm: {
    title: "Sun / Heat Control Film",
    description:
      "Heat-rejecting window film that cuts cabin temperatures and UV exposure while preserving outward clarity for hot, sunny drives.",
  },
  acoustic: {
    title: "Acoustic & Cabin Care",
    description:
      "Sound-damping and cabin-sealing treatments that quiet road noise and keep the cabin feeling refined on longer journeys.",
  },
  alloyTrim: {
    title: "Alloy & Trim Care",
    description:
      "Wheel, tyre, and exterior-trim protection that resists brake dust, road film, and fading while restoring a factory-fresh finish.",
  },
  detailing: {
    title: "Detailing & Maintenance",
    description:
      "Periodic wash, decontamination, polish, and interior care that keeps paint, glass, and trim at their best between major treatments.",
  },
};

const evModelSlugs = new Set([
  "zs-ev",
  "comet",
  "windsor",
  "ev6",
  "e-tron",
  "taycan",
  "i-pace",
  "atto-3",
  "seal",
  "sealion-7",
  "emax-7",
]);

const luxuryBrandSlugs = new Set(["mercedes-benz", "bmw", "audi", "porsche", "jaguar"]);

const mpvModelSlugs = new Set([
  "innova-crysta",
  "innova-hycross",
  "ertiga",
  "marazzo",
  "triber",
  "carens",
  "carnival",
]);

function getProtectionServices(brandSlug: string, modelSlug: string): ProtectionService[] {
  const pick = (...keys: string[]) => keys.map((key) => protectionLibrary[key]);

  if (evModelSlugs.has(modelSlug)) {
    return pick("ceramic", "sunFilm", "underbody", "interior");
  }
  if (luxuryBrandSlugs.has(brandSlug)) {
    return pick("ppf", "ceramic", "interior", "detailing");
  }
  if (mpvModelSlugs.has(modelSlug)) {
    return pick("ppf", "ceramic", "acoustic", "interior");
  }

  const brandIndex = Math.max(
    0,
    brands.findIndex((brand) => brand.slug === brandSlug),
  );

  switch (brandIndex % 3) {
    case 1:
      return pick("ppf", "sunFilm", "underbody", "detailing");
    case 2:
      return pick("ceramic", "alloyTrim", "interior", "detailing");
    default:
      return pick("ppf", "ceramic", "underbody", "interior");
  }
}


interface ModelPageProps {
  params: Promise<{ brand: string; model: string }>;
}

export async function generateMetadata({
  params,
}: ModelPageProps): Promise<Metadata> {
  const { brand: brandSlug, model: modelSlug } = await params;
  const brand = getBrand(brandSlug);
  const model = getModel(brandSlug, modelSlug);

  if (!brand || !model) {
    return { title: "Model Not Found" };
  }

  const ogDescription = `Genuine accessories and upgrades for the ${brand.name} ${model.name} in Chennai.`;
  const ogImage = model.image ?? "/og-image.jpg";

  return {
    title: { absolute: `${brand.name} ${model.name} Accessories & Upgrades | Nu Dream Decors` },
    description: `Explore genuine accessories, upgrades, and styling options for the ${brand.name} ${model.name} at Nu Dream Decors, Chennai.`,
    alternates: {
      canonical: `/models/${brand.slug}/${model.slug}`,
    },
    openGraph: {
      title: `${brand.name} ${model.name} Accessories & Upgrades | Nu Dream Decors`,
      description: ogDescription,
      url: `/models/${brand.slug}/${model.slug}`,
      // Prefer the model's own photo as the social card, fall back to the
      // generic brand image when no photography is bound.
      images: [{ url: ogImage, alt: `${brand.name} ${model.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand.name} ${model.name} Accessories & Upgrades | Nu Dream Decors`,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

export async function generateStaticParams() {
  return brands.flatMap((brand) =>
    brand.models.map((model) => ({
      brand: brand.slug,
      model: model.slug,
    }))
  );
}

export default async function ModelPage({ params }: ModelPageProps) {
  const { brand: brandSlug, model: modelSlug } = await params;
  const brand = getBrand(brandSlug);
  const model = getModel(brandSlug, modelSlug);
  const modelUpgrades = getModelUpgrades(brandSlug, modelSlug);

  if (!brand || !model) {
    notFound();
  }

  const protectionServices = getProtectionServices(brand.slug, model.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${brand.name} ${model.name} Accessories`,
    description: `Genuine accessories and upgrades for the ${brand.name} ${model.name}.`,
    brand: {
      "@type": "Brand",
      name: brand.name,
    },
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
          title={`${brand.name} ${model.name}`}
          description={`Genuine accessories, upgrades, and protection options for the ${brand.name} ${model.name}.`}
          imageSrc={model.image}
          imageAlt={`${brand.name} ${model.name}`}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Models", href: "/models" },
            { label: brand.name, href: `/models/${brand.slug}` },
            { label: model.name },
          ]}
        />

        <section className="bg-graphite py-24 md:py-32">
          <div className="container-editorial">
            <div className="mb-12">
              <Link
                href={`/models/${brand.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-metallic transition-colors hover:text-warm-white"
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
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
                <span className="relative">
                  {brand.name} Models
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-electric-blue transition-all duration-300 group-hover:w-full" />
                </span>
              </Link>
            </div>

            <div className="grid gap-12 lg:grid-cols-12">
              {/*
                Primary feature image. `relative` is required because
                ModelImage uses next/image `fill` (position:absolute).
                ModelImage falls back to its own placeholder when the model
                has no photo bound or the file fails to load.
              */}
              <div className="lg:col-span-7">
                <div className="group relative aspect-[16/10] overflow-hidden rounded border border-metallic/20 bg-graphite-soft">
                  <ModelImage
                    src={model.image}
                    alt={`${brand.name} ${model.name}`}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority
                  />

                  {/* Caption plate — rendered only over a real photo */}
                  {model.image && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                        <div className="min-w-0">
                          <span className="block font-accent text-xs uppercase tracking-[0.3em] text-white/70">
                            {brand.name}
                          </span>
                          <p className="font-sans text-2xl uppercase leading-none tracking-tight text-white md:text-3xl">
                            {model.name}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Info panel */}
              <div className="lg:col-span-4 lg:col-start-9">
                <SectionHeader
                  eyebrow="AVAILABLE UPGRADES"
                  title="Enhance Your Drive"
                  description={
                    modelUpgrades.description ??
                    `The ${brand.name} ${model.name} is a popular choice in Chennai. We offer a wide range of genuine accessories and upgrades tailored to this model.`
                  }
                />

                <div className="space-y-3">
                  {modelUpgrades.upgrades.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#255C90]" />
                      <span className="text-metallic">{item}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-[10px] leading-relaxed text-metallic/40">
                  Listed upgrades are indicative, not exhaustive. Any other requirement for this model can be accommodated on request.
                </p>

                <div className="mt-10">
                  <Link
                    href="/contact"
                    className="btn-liquid inline-flex h-12 items-center justify-center rounded-full bg-electric-blue px-8 text-sm font-medium text-white transition hover:bg-electric-blue-bright"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended protection services */}
        <section className="border-y border-black/[0.06] bg-graphite-light py-24 md:py-32" aria-labelledby="protect-your-finish-heading">
          <div className="container-editorial">
            <div className="mb-12 max-w-3xl md:mb-14">
              <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
                RECOMMENDED PROTECTION
              </span>
              <h2
                id="protect-your-finish-heading"
                className="font-heading text-3xl font-bold leading-tight tracking-tight text-[#1a1a1a] md:text-4xl"
              >
                Protect Your Finish
              </h2>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#6c757d]">
                Paint, glass, and trim take the most abuse on Indian roads. These treatments are the protection options
                we most often recommend alongside accessories for the {brand.name} {model.name}.
              </p>
            </div>

            <div className="grid gap-5 border-t border-black/[0.06] pt-10 sm:grid-cols-2 lg:grid-cols-4">
              {protectionServices.map((service, index) => (
                <article
                  key={service.title}
                  className="group flex flex-col rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#255C90]/20 hover:shadow-[0_14px_36px_rgba(0,0,0,0.09)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-7"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-xs font-semibold tracking-[0.24em] text-[#255C90]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-black/10 transition-colors duration-300 group-hover:bg-[#255C90]/30" />
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold leading-snug tracking-tight text-[#1a1a1a]">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-[#5a626b]">{service.description}</p>
                  <Link
                    href="/services"
                    aria-label={`Explore ${service.title} services`}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#255C90] transition-colors duration-300 hover:text-[#1e4a75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#255C90] focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none"
                  >
                    Explore
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-black/[0.06] pt-10">
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-black/15 bg-white px-8 font-sans text-sm font-semibold text-[#1a1a1a] transition-colors duration-300 hover:border-[#255C90]/40 hover:text-[#255C90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#255C90] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f9fa] motion-reduce:transition-none"
              >
                View All Services
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#255C90] px-8 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#1e4a75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#255C90] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f9fa] motion-reduce:transition-none"
              >
                Get a Protection Quote
              </Link>
            </div>
          </div>
        </section>
      </main>
      <CtaStrip
        title="Ready to Upgrade This Model?"
        subtitle="Tell us your model and preferences — our Chennai team will tailor the right upgrades for you."
      />
      <Footer />
    </>
  );
}
