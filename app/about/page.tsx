import type { Metadata } from "next";
import Image from "next/image";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";
import { Reveal } from "@/components/blocks/reveal";
import { StoryReveal } from "@/components/blocks/story-reveal";
import { BrandMarquee } from "@/components/blocks/brand-marquee";
import { CraftsmanshipShowcase } from "@/components/blocks/craftsmanship-showcase";
import { NuDreamStandard } from "@/components/blocks/nu-dream-standard";
import { TestimonialsSection } from "@/sections/testimonials";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Nu Dream Decors — Chennai's trusted car accessories studio offering genuine products, expert workmanship, and warranty-backed installations.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Nu Dream Decors",
    description:
      "Trusted car enhancement studio in Chennai. Genuine products, expert installation, warranty backed.",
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
  "@type": "AboutPage",
  mainEntity: {
    "@type": "AutoRepair",
    name: "Nu Dream Decors",
    description:
      "Premium car accessories and automotive enhancement studio based in Chennai.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Anna Nagar West Extension",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <main>
        <SubHero
          eyebrow="ABOUT US"
          title="Built On Trust & Craftsmanship"
          description="A Chennai-based studio passionate about transforming cars with premium accessories, genuine products, and precision installation."
          imageSrc="/hero-about.jpg"
          imageAlt="Nu Dream Decors workshop"
          action={{ label: "Our Services", href: "/services" }}
        />

        {/* Story */}
        <section className="bg-white py-24 md:py-32">
          <div className="container-editorial">
            {/* Section heading */}
            <StoryReveal className="mb-10 max-w-3xl md:mb-12">
              <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
                OUR STORY
              </span>
              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-[#1a1a1a] md:text-4xl lg:text-5xl">
                A Small Studio with a Stubborn Standard
              </h2>
            </StoryReveal>

            {/* Alternating image / narrative rows */}
            <div className="space-y-20 md:space-y-24">
              {/* Row 1 — content left, storefront image right */}
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
                <StoryReveal>
                  <p className="font-sans text-base leading-relaxed text-metallic md:text-lg">
                    What began as a modest car accessories business with a simple goal, helping car owners personalize and improve their vehicles, has grown into one of Chennai's trusted destinations for premium automotive enhancements. Over the years, drivers have come to us looking for upgrades that do more than fill a cabin—they want cleaner finishes, dependable electronics, and thoughtful touches that make daily commuting feel effortless.
                  </p>
                  <h3 className="mb-3 mt-8 text-xl font-semibold text-warm-white md:text-2xl">
                    A Family Legacy
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-metallic md:text-lg">
                    Nu Dream Decors was founded by a passionate first-generation entrepreneur who believed that every vehicle deserves the same level of care and attention as its owner. What started as a small storefront built on hard work, honest recommendations, and quality installations gradually earned the trust of customers across the city. Many of those early customers remain loyal patrons to this day, returning with new vehicles and recommending the studio to family and friends.
                  </p>
                </StoryReveal>
                <StoryReveal delay={120}>
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-metallic/10 shadow-showroom">
                    <Image
                      src="/story-neon.jpg"
                      alt="Neon sign at the Nu Dream Decors studio in Chennai"
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </StoryReveal>
              </div>

              {/* Row 2 — dashboard image left, content right */}
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <StoryReveal delay={100} className="hidden lg:block">
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-metallic/10 shadow-showroom">
                    <Image
                      src="/story-dashboard.jpg"
                      alt="Car dashboard with illuminated display at Nu Dream Decors"
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </StoryReveal>
                <StoryReveal>
                  <h3 className="mb-3 text-xl font-semibold text-warm-white md:text-2xl">
                    The Next Generation
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-metallic md:text-lg">
                    Today, the business proudly continues as a second-generation family venture, with the founder's son carrying forward the same values while introducing modern products, updated styling solutions, and new technologies for today's drivers. While the business has evolved, the philosophy remains unchanged: provide genuine products, expert workmanship, and upgrades that genuinely enhance the ownership experience.
                  </p>
                  <StoryReveal delay={120} className="mt-6 lg:hidden">
                    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-metallic/10 shadow-showroom">
                      <Image
                        src="/story-dashboard.jpg"
                        alt="Car dashboard with illuminated display at Nu Dream Decors"
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </StoryReveal>
                  <StoryReveal delay={180}>
                    <blockquote className="my-8 px-2 md:my-10 md:px-6">
                      <p className="font-sans text-[26px] font-medium leading-snug text-warm-white">
                        Our goal has never been to sell accessories. It's to help every customer drive away with a car that feels better, looks better, and suits their lifestyle.
                      </p>
                      <cite className="mt-6 block font-sans text-sm font-medium uppercase tracking-[0.15em] text-metallic-dim not-italic">
                        — FOUNDER, NU DREAM DECORS
                      </cite>
                    </blockquote>
                  </StoryReveal>
                </StoryReveal>
              </div>

              {/* Row 3 — content left, detailing image right */}
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <StoryReveal>
                  <h3 className="mb-3 text-xl font-semibold text-warm-white md:text-2xl">
                    A One-Stop Enhancement Studio
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-metallic md:text-lg">
                    Over the years, Nu Dream Decors has expanded far beyond traditional car accessories. From premium leather seat covers and custom interior transformations to infotainment systems, ambient lighting, sun films, floor mats, dash cameras, and exterior styling upgrades, the studio has become a one-stop destination for car owners looking to enhance comfort, convenience, and style.
                  </p>
                  <StoryReveal delay={120} className="mt-6 lg:hidden">
                    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-metallic/10 shadow-showroom">
                      <Image
                        src="/story-detailing.jpg"
                        alt="Technician carefully cleaning and detailing a car at Nu Dream Decors"
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </StoryReveal>
                  <p className="mt-4 font-sans text-base leading-relaxed text-metallic md:text-lg">
                    Because every category is handled under one roof, owners can coordinate cabin comfort, everyday utility, and visual polish without juggling multiple vendors or uneven finishes. Each fitment is planned to complement the vehicle's factory lines while standing up to daily city driving.
                  </p>
                </StoryReveal>
                <StoryReveal delay={120} className="hidden lg:block">
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-metallic/10 shadow-showroom">
                    <Image
                      src="/story-detailing.jpg"
                      alt="Technician carefully cleaning and detailing a car at Nu Dream Decors"
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </StoryReveal>
              </div>

              {/* Row 4 — seats-up image left, content right */}
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <StoryReveal delay={100} className="hidden lg:block">
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-metallic/10 shadow-showroom">
                    <Image
                      src="/story-orange-interior.jpg"
                      alt="Car interior with orange leather seats fitted at Nu Dream Decors"
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </StoryReveal>
                <StoryReveal>
                  <h3 className="mb-3 text-xl font-semibold text-warm-white md:text-2xl">
                    Built Around Every Customer
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-metallic md:text-lg">
                    What sets Nu Dream Decors apart is its commitment to personalization. No two drivers are alike, and no two vehicles should be treated the same. Every recommendation is made with the customer's needs, preferences, and budget in mind, ensuring that each upgrade feels purposeful and well-considered rather than simply added for the sake of it.
                  </p>
                  <StoryReveal delay={120} className="mt-6 lg:hidden">
                    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-metallic/10 shadow-showroom">
                      <Image
                        src="/story-orange-interior.jpg"
                        alt="Car interior with orange leather seats fitted at Nu Dream Decors"
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </StoryReveal>
                  <p className="mt-4 font-sans text-base leading-relaxed text-metallic md:text-lg">
                    With thousands of installations completed, partnerships with trusted automotive brands, and a growing base of loyal customers across Chennai, Nu Dream Decors continues to focus on what has mattered from the very beginning: quality craftsmanship, honest service, and attention to every detail.
                  </p>
                  <StoryReveal delay={180}>
                    <p className="mt-6 font-sans text-base leading-relaxed text-metallic-dim">
                      Today, Nu Dream Decors continues to serve car owners across Chennai with the same values it was founded on: quality products, honest recommendations, and attention to every detail.
                    </p>
                  </StoryReveal>
                </StoryReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Brand marquee — same as Home, below Our Story */}
        <BrandMarquee />

        <CraftsmanshipShowcase />

        <NuDreamStandard />

        <TestimonialsSection />
      </main>
      <CtaStrip
        title="Come Experience the Nu Dream Difference"
        subtitle="Visit our Chennai studio or send an enquiry — we'll help you plan the right upgrades."
      />
      <Footer />
    </>
  );
}