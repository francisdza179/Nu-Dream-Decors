import Link from "next/link";
import Image from "next/image";

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

const services = [
  "LED & Lighting",
  "Audio Systems",
  "Seat Covers",
  "Sun Films",
  "Interior Styling",
  "7D Floor Mats",
  "Trunk Protection",
  "Infotainment & Dashcams",
  "Car Care Essentials",
  "Ceramic Coatings",
];

const servicesFirst = services.slice(0, Math.ceil(services.length / 2));
const servicesSecond = services.slice(Math.ceil(services.length / 2));

const BUSINESS_PHONE_DISPLAY = "09840203504";
const BUSINESS_PHONE_HREF = "tel:+919840203504";
const BUSINESS_PHONE_ALT_DISPLAY = "9042306388";
const BUSINESS_PHONE_ALT_HREF = "tel:+919042306388";
const BUSINESS_EMAIL = "hello@nudreamdecors.com";
const BUSINESS_GST = "33FPAPS7982P1ZW";
const BUSINESS_ADDRESS_HREF = "https://maps.app.goo.gl/pFicnCzeqGU4NyMp9";
const WHATSAPP_HREF = "https://wa.me/919840203504";

const columnHeading =
  "font-heading text-lg font-semibold tracking-[0.015em] text-[#1f2933]";
const fieldLabel =
  "font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#255C90]";
const footerLink =
  "block py-0.5 font-sans text-sm text-metallic-dim transition-colors duration-300 hover:text-[#255C90]";

const socialLinkClass =
  "text-metallic transition-colors duration-300 hover:text-[#255C90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#255C90] focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-light";

const socialLinks = [
  { href: "https://www.facebook.com", label: "Facebook", icon: "/social-icons/icon-1.svg" },
  { href: "https://www.instagram.com", label: "Instagram", icon: "/social-icons/icon-2.svg" },
  { href: "https://x.com", label: "X", icon: "/social-icons/icon-3.svg" },
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: "/social-icons/icon-4.svg" },
  { href: "https://business.google.com", label: "Google Business", icon: "/social-icons/icon-5.svg" },
];

export function Footer() {
  return (
    <footer className="border-t border-metallic/10 bg-graphite-light">
      <div className="container-editorial">
        {/* Top brand row */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <Link href="/" className="inline-block" aria-label="Nu Dream Decors home">
            <Image
              src="/logo-footer-transparent.png"
              alt="Nu Dream Decors"
              width={2000}
              height={503}
              className="h-11 w-auto sm:h-12 lg:h-14"
              sizes="(max-width: 640px) 200px, (max-width: 1280px) 224px, 256px"
              priority={false}
            />
          </Link>
          <span className="hidden items-center gap-2 rounded-full border border-[#255C90]/30 px-4 py-2 font-sans text-xs font-semibold tracking-[0.18em] text-[#255C90] sm:inline-flex">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <path d="M3 13l1.8-4.6A2 2 0 0 1 6.7 7h10.6a2 2 0 0 1 1.9 1.4L21 13" />
              <path d="M3 13h18" />
              <path d="M5.5 16.5a1.8 1.8 0 1 0 0 .01M18.5 16.5a1.8 1.8 0 1 0 0 .01" />
              <path d="M7.3 16.5h9.4" />
            </svg>
            Anna Nagar West • Chennai
          </span>
        </div>

        <div aria-hidden="true" className="h-px w-full bg-metallic/15" />

        {/* Main columns + assistance */}
        <div className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-12">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h4 className={columnHeading}>
                <Link href="/services" className="transition-colors duration-300 hover:text-[#255C90]">
                  Services
                </Link>
              </h4>
              <ul className="mt-3 space-y-0.5">
                {servicesFirst.map((service) => (
                  <li key={service}>
                    <Link href="/services" className={footerLink}>
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={columnHeading}>Our Range</h4>
              <ul className="mt-3 space-y-0.5">
                {servicesSecond.map((service) => (
                  <li key={service}>
                    <Link href="/services" className={footerLink}>
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={columnHeading}>Company</h4>
              <ul className="mt-3 space-y-0.5">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h4 className="font-heading text-xl font-semibold tracking-[0.015em] text-[#255C90]">
              We’d Be Happy To Assist You!
            </h4>

            <form
              action={WHATSAPP_HREF}
              method="get"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center gap-2 rounded-full border border-black/[0.06] bg-white p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
            >
              <label htmlFor="footer-whatsapp-message" className="sr-only">
                Type your enquiry
              </label>
              <input
                id="footer-whatsapp-message"
                name="text"
                type="text"
                required
                placeholder="Type your enquiry…"
                className="min-w-0 flex-1 bg-transparent px-4 font-sans text-sm text-[#1a1a1a] outline-none placeholder:text-metallic-dim"
              />
              <button
                type="submit"
                aria-label="Send enquiry via WhatsApp"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#255C90] px-5 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#1e4a75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#255C90] focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                Send
              </button>
            </form>

            <div className="mt-8 grid grid-cols-1 gap-6 min-[420px]:grid-cols-2">
              <div>
                <p className={fieldLabel}>Timing</p>
                <dl className="mt-2 space-y-1 font-sans text-sm leading-relaxed">
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 whitespace-nowrap text-metallic">Mon – Sat</dt>
                    <dd className="text-metallic-dim">10AM – 9PM</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 whitespace-nowrap text-metallic">Sundays</dt>
                    <dd className="text-metallic-dim">10AM – 3:30PM</dd>
                  </div>
                </dl>
              </div>

              <div>
                <p className={fieldLabel}>Email / Contact</p>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="mt-2 block break-all font-sans text-sm text-metallic transition-colors duration-300 hover:text-[#255C90]"
                >
                  {BUSINESS_EMAIL}
                </a>
                <a
                  href={BUSINESS_PHONE_HREF}
                  className="mt-1 block font-sans text-sm font-medium text-warm-white transition-colors duration-300 hover:text-[#255C90]"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
                <a
                  href={BUSINESS_PHONE_ALT_HREF}
                  className="mt-1 block font-sans text-sm font-medium text-warm-white transition-colors duration-300 hover:text-[#255C90]"
                >
                  {BUSINESS_PHONE_ALT_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom utility strip */}
        <div className="flex flex-col gap-4 border-t border-metallic/15 py-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <a
              href={BUSINESS_ADDRESS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm leading-relaxed text-metallic transition-colors duration-300 hover:text-[#255C90]"
            >
              7/929, Radial Nagar, TVS Colony, Anna Nagar West Extension, Chennai, Tamil Nadu 600101
            </a>
            <p className="mt-1 font-sans text-xs tracking-[0.08em] text-metallic-dim">
              GSTIN: {BUSINESS_GST}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-heading text-sm font-semibold tracking-[0.015em] text-[#255C90]">
              Follow Us On
            </span>
            <div className="flex items-center gap-3" aria-label="Social media">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={socialLinkClass}
                >
                  <Image
                    src={social.icon}
                    alt={social.label}
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] object-contain"
                    unoptimized
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="border-t border-metallic/10 py-4 text-center font-sans text-xs text-metallic-dim">
          © {new Date().getFullYear()} Nu Dream Decors. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
