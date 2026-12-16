import type { Metadata } from "next";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { SectionHeader } from "@/components/blocks/section-header";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing bookings, installations, pricing, warranties, and use of Nu Dream Decors' car accessories and automotive enhancement services in Chennai.",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Nu Dream Decors",
    description:
      "Read the terms for bookings, installations, warranties, and services at our Chennai car accessories studio.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "Nu Dream Decors car accessories studio in Chennai",
      },
    ],
  },
};

const sections = [
  {
    title: "Scope of Services",
    paragraphs: [
      "Nu Dream Decors provides car accessories, interior styling, lighting, audio systems, seat covers, sun films, and related fitment and enhancement services at our studio in Anna Nagar West Extension, Chennai. These terms apply to all walk-in visits, quotations, bookings, and installations carried out by us.",
      "Product illustrations, descriptions, and compatibility information on this website are indicative. Final fitment is confirmed after inspecting your vehicle, and we will recommend only upgrades that are suitable for its make, model, and configuration.",
    ],
  },
  {
    title: "Bookings & Installations",
    paragraphs: [
      "A booking is confirmed once we acknowledge your request by phone, message, or in person. Please arrive at the scheduled time; where a particular product or technician has been reserved for your vehicle, delays may affect the installation slot.",
      "Installation is carried out by our trained technicians. Where dismantling or modification of existing components is required, we will explain the process before work begins. Any additional work discovered during inspection will be quoted and approved by you before it is undertaken.",
    ],
  },
  {
    title: "Pricing, Payments & Warranties",
    paragraphs: [
      "All prices are quoted in Indian Rupees and are exclusive of applicable taxes unless stated otherwise. A quotation is valid for the period mentioned on it and may change if product availability, import costs, or taxes change. Payment is due on completion of the agreed work unless a deposit has been requested for special-order items.",
      "Genuine products supplied by us carry the manufacturer's warranty where applicable. Installation workmanship is supported by our studio warranty, the duration of which is stated on your invoice. Warranty claims require the original invoice and are subject to inspection; damage caused by accidental use, external alterations, or unauthorised servicing is excluded.",
    ],
  },
  {
    title: "Customer Responsibilities",
    paragraphs: [
      "Please provide accurate vehicle, contact, and registration details and disclose any existing modifications, electrical issues, or prior repairs before work starts. You are responsible for removing personal valuables from the vehicle; we cannot be held liable for items left inside during an installation.",
      "You should review and approve the completed work at handover. Once the vehicle leaves our studio, subsequent complaints regarding external damage or changes made elsewhere will be assessed on a case-by-case basis.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "Our liability is limited to the value of the products supplied and the services paid for under the relevant invoice. We are not liable for indirect or consequential losses, loss of use, or third-party claims arising from your vehicle, except where caused by our proven negligence or wilful misconduct.",
      "While we take care to protect your vehicle during work, existing wear, corrosion, pre-existing faults, and manufacturer defects remain outside our responsibility. Nothing in these terms limits any rights you have under applicable consumer protection law.",
    ],
  },
  {
    title: "Governing Law & Jurisdiction",
    paragraphs: [
      "These terms are governed by the laws of India. Subject to applicable consumer forums and dispute-resolution mechanisms, the courts at Chennai, Tamil Nadu, shall have exclusive jurisdiction over any dispute arising out of or in connection with our products or services.",
    ],
  },
  {
    title: "Contact & Updates",
    paragraphs: [
      "For questions about these terms, a quotation, or a warranty claim, contact us at 09840203504 or 9042306388, or visit 7/929, Radial Nagar, TVS Colony, Anna Nagar West Extension, Chennai, Tamil Nadu 600101. We may update these terms from time to time; the current version will always be published on this page.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <Navigation />
      <main>
        <SubHero
          eyebrow="LEGAL"
          title="Terms of Service"
          description="The terms that apply to bookings, installations, pricing, warranties, and every upgrade we fit at our Chennai studio."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Terms of Service" },
          ]}
          action={{ label: "Contact the Studio", href: "/contact" }}
        />

        <section className="bg-graphite-light py-20 md:py-28">
          <div className="container-editorial">
            <SectionHeader
              eyebrow="TERMS OF SERVICE"
              title="The Details, Clearly"
              description="Please read these terms before booking an installation or purchasing an accessory from Nu Dream Decors."
            />

            <div className="mx-auto max-w-4xl space-y-6">
              {sections.map((section, index) => (
                <article
                  key={section.title}
                  className="rounded-2xl border border-black/[0.06] bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:p-9"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#255C90]/30 bg-[#255C90]/5 font-numeric text-sm font-semibold text-[#255C90]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-sans text-xl font-semibold tracking-tight text-[#1a1a1a]">
                        {section.title}
                      </h3>
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="mt-3 text-sm leading-[1.8] text-[#4a4a4a]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-10 max-w-4xl text-xs text-metallic-dim">
              Last updated: November 2026. GSTIN: 33FPAPS7982P1ZW.
            </p>
          </div>
        </section>
      </main>
      <CtaStrip
        title="Questions Before You Visit?"
        subtitle="Reach out to our Chennai studio and we'll walk you through products, fitment, and bookings."
      />
      <Footer />
    </>
  );
}
