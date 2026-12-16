import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export interface HeroSlide {
  src: string;
  alt: string;
}

export interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  slides?: HeroSlide[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  alignment?: "left" | "center";
}

export function HeroSection({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  slides,
  primaryCta,
  secondaryCta,
  alignment = "left",
}: HeroSectionProps) {
  const isSlideshow = slides && slides.length > 0;
  const alignClass = alignment === "center" ? "text-center items-center" : "items-start";
  const mxClass = alignment === "center" ? "mx-auto" : "";

  const slideCount = slides?.length ?? 0;
  const slideInterval = 5;
  const totalDuration = slideCount * slideInterval;

  return (
    <section
      className={`relative flex items-center overflow-hidden ${
        isSlideshow ? "h-screen min-h-[600px]" : "min-h-[80vh] md:min-h-screen"
      }`}
    >
      {/* Background image(s) */}
      <div className="absolute inset-0 z-0">
        {isSlideshow ? (
          <>
            {slides.map((slide, index) => (
              <div
                key={slide.src}
                className="absolute inset-0 animate-hero-crossfade"
                style={{
                  animationDelay: `${index * slideInterval}s`,
                  animationDuration: `${totalDuration}s`,
                }}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </div>
            ))}
            {/* Rich dark overlay on the left for maximum text contrast, fading to clear on the right */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 via-[25%] to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
          </>
        ) : (
          <>
            <Image
              src={imageSrc!}
              alt={imageAlt!}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          </>
        )}
      </div>

      {/* Content */}
      <div className="container-editorial relative z-10 py-24 md:py-32">
        <div className={`flex max-w-5xl flex-col ${alignClass}`}>
          {subtitle && (
            <span className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#F3F4F6] [text-shadow:0_1px_3px_rgba(0,0,0,0.5)] md:text-sm">
              {subtitle}
            </span>
          )}
          <h1
            className={`font-[family-name:var(--font-anton)] whitespace-pre-line uppercase leading-[0.92] tracking-tight text-5xl md:text-6xl lg:text-7xl xl:text-8xl ${
              isSlideshow ? "text-white" : "text-chrome"
            }`}
          >
            {title}
          </h1>
          {description && (
            <p
              className={`mt-7 max-w-2xl font-sans text-base leading-relaxed md:text-lg lg:text-xl ${mxClass} ${
                isSlideshow ? "text-white/90" : "text-metallic"
              }`}
            >
              {description}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryCta && (
                <Button className="btn-liquid rounded-full bg-electric-blue px-8 text-white hover:bg-electric-blue-bright">
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              )}
              {secondaryCta && (
                <Button
                  variant="outline"
                  className={`rounded-full px-8 ${
                    isSlideshow
                      ? "border-white/40 text-white hover:border-electric-blue hover:text-electric-blue"
                      : "border-metallic/40 text-warm-white hover:border-electric-blue hover:text-electric-blue"
                  }`}
                >
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
