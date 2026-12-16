import { SectionHeader } from "@/components/blocks/section-header";
import { ServiceCard } from "@/components/blocks/service-card";

const services = [
  {
    title: "LED & Lighting",
    description:
      "Headlight upgrades, ambient lighting, DRLs, and tail-lamp enhancements for modern visibility.",
    imageSrc: "/service-led.jpg",
    imageAlt: "Car headlight with amber LED DRL upgrade",
    number: "01",
  },
  {
    title: "Audio Systems",
    description:
      "Premium head units, speakers, subwoofers, and amplifier setups tuned to your cabin.",
    imageSrc: "/service-audio.jpg",
    imageAlt: "Polk Audio component speakers and crossovers",
    number: "02",
  },
  {
    title: "Seat Covers",
    description:
      "Custom-fit leather and fabric upholstery that elevates comfort and interior appeal.",
    imageSrc: "/service-seat-covers.jpg",
    imageAlt: "Black leather car seat covers with contrast stitching",
    number: "03",
  },
  {
    title: "Sun Films",
    description:
      "Heat-rejecting, UV-blocking window films installed with precision cut and finish.",
    imageSrc: "/service-sun-films.jpg",
    imageAlt: "Red car with tinted windows parked outside the studio",
    number: "04",
  },
  {
    title: "Interior Styling",
    description:
      "Dashboard trims, steering upgrades, floor mats, and premium interior detailing.",
    imageSrc: "/service-interior-styling.jpg",
    imageAlt: "Custom leather floor mats and steering wheel detail",
    number: "05",
  },
  {
    title: "Exterior Styling",
    description:
      "Body kits, alloy wheels, wraps, and chrome accents for a standout road presence.",
    imageSrc: "/service-exterior-styling.jpg",
    imageAlt: "Rear bumper guard installation on a Toyota",
    number: "06",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-graphite py-24 md:py-32">
      <div className="container-editorial">
        <SectionHeader
          eyebrow="WHAT WE DO"
          title="Upgrade Every Detail"
          description="A complete range of automotive enhancement services, each delivered with genuine products and expert fitting."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
          <div className="md:col-span-2 lg:col-span-1">
            <ServiceCard {...services[3]} />
          </div>
          {services.slice(4).map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
