import { SectionHeader } from "@/components/blocks/section-header";
import { ContactForm } from "@/components/blocks/contact-form";

const contactDetails = [
  { label: "Address", value: "Anna Nagar West Extension, Chennai, Tamil Nadu" },
  { label: "Phone", value: "+91 98765 43210" },
  { label: "Email", value: "hello@nudreamdecors.com" },
  { label: "Hours", value: "Mon – Sat: 10:00 AM – 8:00 PM" },
];

export function ContactSection() {
  return (
    <section className="bg-graphite py-24 md:py-32">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="START YOUR UPGRADE"
          title="Get In Touch"
          description="Visit our Chennai studio or send us your requirements. We will recommend the right upgrades for your car and budget."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="space-y-8">
              {contactDetails.map((detail) => (
                <div key={detail.label}>
                  <span className="block font-sans text-lg font-medium tracking-wider text-electric-blue">
                    {detail.label}
                  </span>
                  <span className="mt-1 block text-lg text-metallic">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
