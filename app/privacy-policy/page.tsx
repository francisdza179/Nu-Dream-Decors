import type { Metadata } from "next";
import { Navigation } from "@/sections/navigation";
import { SubHero } from "@/components/blocks/sub-hero";
import { SectionHeader } from "@/components/blocks/section-header";
import { Footer } from "@/sections/footer";
import { CtaStrip } from "@/components/blocks/cta-strip";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Nu Dream Decors collects, uses, and protects information from inquiries, bookings, and website visits at our Chennai car accessories studio.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Nu Dream Decors",
    description:
      "Learn how we handle inquiry, booking, and website data at our Chennai car enhancement studio.",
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
    title: "Information We Collect",
    paragraphs: [
      "When you contact us by phone, message, email, or through the enquiry form, we collect the details you choose to share — typically your name, phone number, email address, vehicle make and model, and the services or products you are interested in.",
      "When you visit our studio or confirm a booking, we may also record the vehicle registration number, work performed, invoice details, and relevant photographs needed to plan and document an installation.",
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "We use your information to answer inquiries, prepare quotations, schedule installations, supply products and services, process payments, manage warranties, and provide after-service support. We may also use it to improve our website and customer experience.",
      "We do not sell your personal information. We share it only with trusted service providers who help us operate our business — such as payment processors, delivery partners, or technical hosts — and only to the extent needed for those purposes.",
    ],
  },
  {
    title: "Cookies & Analytics",
    paragraphs: [
      "Our website may use cookies and similar technologies to remember preferences, understand how visitors use the site, and measure performance. Analytics data is generally aggregated and does not identify you personally.",
      "You can disable cookies in your browser settings. Some parts of the site may then function less effectively, but you can still contact us directly by phone or by visiting the studio.",
    ],
  },
  {
    title: "Data Retention & Security",
    paragraphs: [
      "We keep inquiry and booking records only as long as needed to provide services, honour warranties, meet tax and accounting obligations, and resolve disputes. Records are then deleted or anonymised in line with applicable requirements.",
      "We use reasonable administrative and technical safeguards to protect your information from unauthorised access, loss, or misuse. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Your Choices & Requests",
    paragraphs: [
      "You may ask us to confirm what information we hold about you, request a copy, ask for corrections, or request deletion where permitted by law. You may also withdraw consent for optional communications such as promotional updates.",
      "To make a privacy request, contact us using the details below. We will respond within a reasonable period and may ask for information to verify your identity before acting on the request.",
    ],
  },
  {
    title: "Contact for Privacy Requests",
    paragraphs: [
      "Nu Dream Decors, 7/929, Radial Nagar, TVS Colony, Anna Nagar West Extension, Chennai, Tamil Nadu 600101. Phone: 09840203504 or 9042306388. GSTIN: 33FPAPS7982P1ZW.",
      "We may update this policy to reflect changes in our practices or legal requirements. The latest version will always be available on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navigation />
      <main>
        <SubHero
          eyebrow="LEGAL"
          title="Privacy Policy"
          description="What we collect when you enquire, book, or visit — and how we use and protect that information."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
          ]}
          action={{ label: "Contact the Studio", href: "/contact" }}
        />

        <section className="bg-graphite-light py-20 md:py-28">
          <div className="container-editorial">
            <SectionHeader
              eyebrow="PRIVACY POLICY"
              title="Your Information, Respected"
              description="We collect only what we need to serve you and handle it with care. This policy explains the details."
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
              Last updated: November 2026.
            </p>
          </div>
        </section>
      </main>
      <CtaStrip
        title="Need Help with Your Enquiry?"
        subtitle="Send us a message or visit our Chennai studio — we're happy to answer any questions."
      />
      <Footer />
    </>
  );
}
