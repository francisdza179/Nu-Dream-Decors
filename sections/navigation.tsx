"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { SiteSearch } from "@/components/blocks/search-dialog";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/models", label: "Models" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/nudreamdecors",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/nudreamdecors",
    icon: "facebook",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: "linkedin",
  },
  {
    label: "X",
    href: "https://x.com",
    icon: "x",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@nudreamdecors",
    icon: "youtube",
  },
];

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "instagram") {
    return (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "facebook") {
    return (
      <svg {...iconProps}>
        <path d="M14.5 8.5V7c0-.8.2-1.2 1.3-1.2h1.4V3.1c-.3 0-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 3.9v1.6H8.6v3.2h2.6V22h3.3v-10.3h2.6l.4-3.2h-3z" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return (
      <svg {...iconProps}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  if (icon === "x") {
    return (
      <svg {...iconProps}>
        <path d="M4 4l11.733 16h4.267l-11.733-16z" />
        <path d="M4 20l6.768-6.768m2.46-2.46l6.772-6.772" />
      </svg>
    );
  }

  return (
    <svg {...iconProps}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

export const BUSINESS_PHONE_DISPLAY = "09840203504";
export const BUSINESS_PHONE_HREF = "tel:+919840203504";
export const BUSINESS_PHONE_ALT_DISPLAY = "9042306388";
export const BUSINESS_PHONE_ALT_HREF = "tel:+919042306388";

function PhoneIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M21 16.4v2.8a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.2 1.9 1.9 0 0 1 4 2.1h2.8a1.9 1.9 0 0 1 1.9 1.6c.1 1 .35 1.9.7 2.8a1.9 1.9 0 0 1-.43 2L8 9.5a15 15 0 0 0 5.7 5.7l1-1a1.9 1.9 0 0 1 2-.43c.9.35 1.85.6 2.8.7a1.9 1.9 0 0 1 1.5 1.9z" />
    </svg>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const [topBarVisible, setTopBarVisible] = useState(true);
  const [mainBarVisible, setMainBarVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const current = window.scrollY;
        const scrollingDown = current > lastScrollY;

        // Top info bar: visible only near the very top (hysteresis dead zone).
        if (current <= 10) setTopBarVisible(true);
        else if (current > 30) setTopBarVisible(false);

        if (scrollingDown) {
          // Main black bar hides only well past the threshold.
          if (current > 650) setMainBarVisible(false);
        } else {
          // Reveal immediately on any meaningful upward scroll.
          if (lastScrollY - current > 10) setMainBarVisible(true);
        }

        if (current > 100) setScrolled(true);
        else if (current < 60) setScrolled(false);

        lastScrollY = current;
        ticking = false;
      });
    };

    // Initialize state immediately on mount (handles refresh / direct deep links)
    const initialY = window.scrollY;
    setTopBarVisible(initialY <= 10);
    setMainBarVisible(initialY <= 600);
    setScrolled(initialY > 100);
    lastScrollY = initialY;

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on outside tap/click or Escape.
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const linkColor = "text-white/90 hover:text-white";

  return (
    <div ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      {/* Top Header Bar */}
      <div
        className={`grid transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          topBarVisible ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="w-full bg-transparent text-white/90 py-1.5">
            <div className="container-editorial flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-semibold sm:justify-between sm:text-xs">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 16.4v2.8a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.2 1.9 1.9 0 0 1 4 2.1h2.8a1.9 1.9 0 0 1 1.9 1.6c.1 1 .35 1.9.7 2.8a1.9 1.9 0 0 1-.43 2L8 9.5a15 15 0 0 0 5.7 5.7l1-1a1.9 1.9 0 0 1 2-.43c.9.35 1.85.6 2.8.7a1.9 1.9 0 0 1 1.5 1.9z" />
                </svg>
                <a href={BUSINESS_PHONE_HREF} className="hover:text-white hover:underline">
                  {BUSINESS_PHONE_DISPLAY}
                </a>
                <span aria-hidden="true">|</span>
                <a href={BUSINESS_PHONE_ALT_HREF} className="hover:text-white hover:underline">
                  {BUSINESS_PHONE_ALT_DISPLAY}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.2v5.1l3.3 1.9" />
                </svg>
                <span>Open Mon–Sun</span>
                <span aria-hidden="true">|</span>
                <span>10:00 AM – 9:00 PM</span>
                <span aria-hidden="true">|</span>
                <span>Sundays until 3:00 PM</span>
              </div>
            </div>
          </div>
          <div className="h-px w-full bg-[#F4D428] opacity-30" />
        </div>
      </div>

      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-0 bg-black/40 lg:hidden"
        />
      )}

      {/* Second Level Header Strip */}
      <header
        className={`relative z-10 w-full transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mainBarVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        } ${
          scrolled
            ? "border-b border-metallic/10 bg-black/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-editorial grid h-[92px] grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: social icons */}
          <div className="flex items-center justify-self-start gap-4">
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="justify-self-start text-white opacity-100 lg:hidden [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.45))]"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {isOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>

            <ul className="hidden items-center gap-3 lg:flex">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`block transition-colors duration-300 ${linkColor}`}
                  >
                    <SocialIcon icon={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Centre: logo */}
          <Link
            href="/"
            className="flex items-center justify-self-center [filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.35))]"
          >
            <Image
              src="/logo-brand.png"
              alt="Nu Dream Decors"
              width={919}
              height={212}
              sizes="(max-width: 1024px) 110px, 140px"
              className="h-11 w-auto max-w-full object-contain lg:h-14"
              priority
            />
          </Link>

          {/* Right: nav + search */}
          <div className="hidden items-center justify-self-end gap-4 lg:flex xl:gap-5">
            <nav className="flex items-center gap-5 xl:gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors duration-300 ${
                    isActive(link.href)
                      ? "text-[#8fc2f0]"
                      : linkColor
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <span
              aria-hidden="true"
              className={`h-5 w-px ${scrolled ? "bg-metallic/25" : "bg-white/25"}`}
            />
            <SiteSearch className={linkColor} />
          </div>
        </div>

        {isOpen && (
          <div className="border-t border-metallic/10 bg-graphite lg:hidden">
            <nav className="container-editorial flex flex-col gap-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium transition hover:text-electric-blue ${
                 isActive(link.href) ? "text-[#8fc2f0]" : "text-metallic"
               }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex items-center gap-5 border-t border-metallic/10 pt-4">
                <SiteSearch className="text-metallic transition-colors duration-300 hover:text-electric-blue" />
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-metallic transition-colors duration-300 hover:text-electric-blue"
                  >
                    <SocialIcon icon={social.icon} />
                  </a>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}