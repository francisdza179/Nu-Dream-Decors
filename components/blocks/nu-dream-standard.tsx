"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function RevealOnScroll({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReducedMotion(media.matches);

    updateReducedMotion();
    media.addEventListener("change", updateReducedMotion);

    return () => media.removeEventListener("change", updateReducedMotion);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const values = [
  {
    number: "01",
    title: "GENUINE PRODUCTS ONLY",
    lead: "We install products we can confidently stand behind.",
    body:
      "From premium seat covers and infotainment systems to sun films and accessories, we focus on trusted brands and proven products that deliver long-term value.",
    highlight: "Trusted automotive brands",
  },
  {
    number: "02",
    title: "PRECISION IN EVERY DETAIL",
    lead: "Small details create lasting impressions.",
    body:
      "Whether it's seat stitching, floor mat fitment, ambient lighting placement, or infotainment installation, every job is completed with careful attention to finishing and fit.",
    highlight: "Clean, factory-like fitment",
  },
  {
    number: "03",
    title: "THOUGHTFUL RECOMMENDATIONS",
    lead: "Every customer deserves honest guidance.",
    body:
      "We don't believe in selling unnecessary upgrades. Our goal is to understand your vehicle, needs, and budget before recommending solutions that genuinely make sense.",
    highlight: "Solutions tailored to your needs",
  },
  {
    number: "04",
    title: "BUILT AROUND THE CUSTOMER",
    lead: "No two cars and no two owners are alike.",
    body:
      "Some customers prioritize comfort. Others want styling, technology, or protection. Every installation is customized around how you use and enjoy your vehicle.",
    highlight: "Personalized upgrade plans",
  },
  {
    number: "05",
    title: "CRAFTSMANSHIP BEFORE VOLUME",
    lead: "Quality always comes before speed.",
    body:
      "We believe a well-executed installation will always outperform a rushed one. Every vehicle receives the same attention regardless of its make, model, or budget.",
    highlight: "Consistent workmanship standards",
  },
  {
    number: "06",
    title: "A LEGACY OF TRUST",
    lead: "Relationships matter more than transactions.",
    body:
      "Founded by one generation and carried forward by the next, Nu Dream Decors has grown through referrals, repeat customers, and long-term relationships built on trust.",
    highlight: "Family-owned and customer-focused",
  },
];

export function NuDreamStandard() {
  return (
    <section className="bg-black py-24 text-white md:py-32" aria-labelledby="nu-dream-standard-heading">
      <div className="container-editorial">
        <RevealOnScroll className="max-w-3xl">
          <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">
            THE NU DREAM STANDARD
          </span>
          <h2
            id="nu-dream-standard-heading"
            className="font-heading text-3xl font-bold normal-case leading-tight tracking-tight text-white md:text-4xl"
          >
            Six Values We Never Compromise On
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-neutral-300 md:text-lg">
            The standards we've followed since day one. These principles guide every recommendation, installation, and
            upgrade that leaves our studio.
          </p>
        </RevealOnScroll>

        <div className="mt-10 border-t border-white/15 pt-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {values.map((value, index) => (
              <RevealOnScroll key={value.number} className="h-full" delay={index * 80}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-7">
                  <span className="block font-sans text-xs font-semibold uppercase tracking-[0.24em] text-white">
                    {value.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold normal-case leading-snug tracking-tight text-white md:text-2xl">
                    {value.title}
                  </h3>
                  <p className="mt-4 font-sans text-base font-semibold leading-relaxed text-neutral-100">{value.lead}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-400 md:text-base">{value.body}</p>
                  <p className="mt-auto border-t border-white/10 pt-4 font-sans text-sm font-semibold leading-snug text-sky-300">
                    {value.highlight}
                  </p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
