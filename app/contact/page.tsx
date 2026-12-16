import type { Metadata } from "next";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { SectionHeader } from "@/components/blocks/section-header";
import { ContactForm } from "@/components/blocks/contact-form";
import { SocialLinks } from "@/components/blocks/social-links";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Visit Nu Dream Decors at 7/929, Radial Nagar, TVS Colony, Anna Nagar West Extension, Chennai 600101. Call 09840203504 to book a consultation for premium car accessories and installation.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Nu Dream Decors",
    description:
      "Get in touch for car accessories, LED lighting, audio, seat covers, and styling in Chennai.",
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
  "@type": "ContactPage",
  mainEntity: {
    "@type": "AutoRepair",
    name: "Nu Dream Decors",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7/929, Radial Nagar, TVS Colony, Anna Nagar West Extension",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600101",
      addressCountry: "IN",
    },
    telephone: ["+91-98402-03504", "+91-90423-06388"],
    openingHours: ["Mo-Sa 10:00-21:00", "Su 10:00-15:30"],
  },
};

const contactDetails = [
  {
    label: "Address",
    value: "7/929, Radial Nagar, TVS Colony, Anna Nagar West Extension, Chennai, Tamil Nadu 600101",
    href: "https://maps.app.goo.gl/pFicnCzeqGU4NyMp9",
  },
  {
    label: "Phone",
    value: "09840203504",
    href: "tel:+919840203504",
  },
  {
    label: "Alt. Phone",
    value: "9042306388",
    href: "tel:+919042306388",
  },
  {
    label: "GST No.",
    value: "33FPAPS7982P1ZW",
  },
  {
    label: "Email",
    value: "hello@nudreamdecors.com",
    href: "mailto:hello@nudreamdecors.com",
  },
  {
    label: "Working Hours",
    value: "Mon – Sat: 10AM – 9PM",
  },
  {
    label: "Sunday Hours",
    value: "10AM – 3:30PM",
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <main>
        <SubHero
          eyebrow="CONTACT"
          title="Start Your Car Transformation"
          description="Visit our Chennai studio or send us your requirements. We will get back with a tailored upgrade plan."
          imageSrc="/hero-contact.jpg"
          imageAlt="Nu Dream Decors storefront in Anna Nagar West Extension, Chennai"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
        />

        <section className="bg-graphite py-24 md:py-32">
          <div className="container-editorial">
            <SectionHeader
              eyebrow="VISIT OR WRITE TO US"
              title="Let's Decor Cars"
              description="Whether you need a quick accessory fit or a complete interior makeover, we are here to help."
            />

            <div className="grid gap-12 lg:grid-cols-12">
              <div className="space-y-10 lg:col-span-5">
                {contactDetails.map((detail) => (
                  <div key={detail.label}>
                    <span className="block font-sans text-xl font-medium tracking-wider text-electric-blue">
                      {detail.label}
                    </span>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="mt-1 block text-lg text-metallic transition-colors duration-300 hover:text-electric-blue"
                        {...(detail.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="mt-1 block text-lg text-metallic">
                        {detail.value}
                      </span>
                    )}
                  </div>
                ))}

                <div className="border-t border-metallic/15 pt-8">
                  <h3 className="font-sans text-lg text-warm-white">
                    Follow Us
                  </h3>
                  <SocialLinks className="mt-4" />
                </div>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Google Maps */}
        <section className="bg-graphite-light py-24 md:py-32">
          <div className="container-editorial">
            <SectionHeader
              eyebrow="FIND US"
              title="Visit Our Chennai Studio"
              description="We are located in Anna Nagar West Extension, easily accessible from across the city."
              alignment="center"
            />
            <div className="mt-12 overflow-hidden rounded-xl border border-metallic/15 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <iframe
                title="Nu Dream Decors location on Google Maps"
                src="https://www.google.com/maps/embed?origin=mfe&pb=!1m5!3m2!1m1!4s12370718106455838457!5e0!6i17"
                width="100%"
                height="520"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>
          </div>
        </section>
      </main>
      <CtaStrip
        title="Planning Your Studio Visit?"
        subtitle="Reach out with your vehicle details or drop by our Chennai studio to get started."
      />
      <Footer />
    </>
  );
}
