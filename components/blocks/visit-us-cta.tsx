import Link from "next/link";
import type { ReactNode } from "react";

interface VisitUsCtaProps {
  title?: ReactNode;
  subtitle?: string;
  image?: string;
}

export function VisitUsCta({
  title = "Visit Nu-Dream Decors",
  subtitle = "Experience Nu Dream Decors in Chennai and plan your vehicle upgrades with genuine products, expert fitment, and personalized service.",
}: VisitUsCtaProps) {
  return (
    <section className="w-full bg-white py-24 md:py-32">
      <div className="container-editorial">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-5 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
            Visit Us
          </span>

          <h2 className="font-[family-name:var(--font-anton)] text-4xl leading-[0.95] tracking-tight text-[#1a1a1a] no-underline md:text-5xl lg:text-6xl">
            {title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl font-sans text-sm leading-relaxed text-metallic md:text-base">
            {subtitle}
          </p>

          <div className="mt-9 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#255C90] px-8 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-[#1e4a75] motion-reduce:transition-none"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
