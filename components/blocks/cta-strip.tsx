import Link from "next/link";

interface CtaStripProps {
  title?: string;
  subtitle?: string;
}

/**
 * Full-container rounded blue CTA strip placed directly above the footer.
 */
export function CtaStrip({
  title = "Ready to Love Your Drive Again?",
  subtitle = "Visit the Anna Nagar West studio or send an enquiry — we will build your package today.",
}: CtaStripProps) {
  return (
    <section className="bg-white py-12 md:py-16" aria-label={title}>
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#255C90] px-8 py-10 md:flex-row md:items-center md:px-12 md:py-14">
          {/* Left: heading + supporting copy */}
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
              {title}
            </h2>
            <p className="mt-3 font-sans text-base leading-relaxed text-white/80">
              {subtitle}
            </p>
          </div>

          {/* Right: pill CTA */}
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-7 py-3 font-sans text-sm font-semibold text-[#255C90] transition-colors duration-300 hover:bg-white/90 motion-reduce:transition-none"
          >
            Start My Enquiry →
          </Link>
        </div>
      </div>
    </section>
  );
}
