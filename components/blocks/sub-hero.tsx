import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export interface SubHeroCrumb {
  label: string;
  /** Omit on the final crumb so it renders as the current page. */
  href?: string;
}

export interface SubHeroProps {
  title: string;
  description?: string;
  eyebrow?: string;
  imageSrc?: string;
  imageAlt?: string;
  breadcrumbs?: SubHeroCrumb[];
  action?: { label: string; href: string };
}

/**
 * Compact dark sub-hero for internal (non-home) pages.
 *
 * The home page uses the full-height cinematic `HeroSection`. Every other
 * route uses this instead so the fixed global header always lands on a dark
 * surface — which keeps its light logo, nav links and quote button legible
 * on first paint, without a tall hero pushing page content down.
 *
 * Height is capped at 28vh–35vh. Content carries top padding to clear the
 * 72px fixed header, since the section itself extends beneath it.
 */
export function SubHero({
  title,
  description,
  eyebrow,
  imageSrc,
  imageAlt,
  breadcrumbs = [],
  action,
}: SubHeroProps) {
  return (
    <section className="relative isolate flex min-h-[40vh] flex-col justify-end overflow-hidden bg-[#0a0c10] md:min-h-[50vh]">
      {/* Atmospheric background — mirrors the home hero treatment */}
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt ?? title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(46,109,168,0.25), transparent 70%)",
          }}
        />
      )}

      {/* Deep gradient overlays, consistent with the home hero — inner pages lightened 20% */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-noise opacity-25" />

      <div className="container-editorial relative z-10 pb-10 pt-40 md:pb-14 md:pt-32">
        <h1 className="mt-3 font-heading text-4xl uppercase leading-[0.95] tracking-tight text-white md:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/70 md:text-lg">
            {description}
          </p>
        )}

        {action && (
          <Button className="btn-liquid mt-7 bg-[#255C90] px-7 text-white hover:bg-[#1e4a75]">
            <Link href={action.href}>{action.label}</Link>
          </Button>
        )}
      </div>
    </section>
  );
}