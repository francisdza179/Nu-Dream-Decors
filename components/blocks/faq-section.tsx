"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./section-header";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  eyebrow?: string;
  title?: string | React.ReactNode;
  description?: string;
  items: FaqItem[];
  titleClassName?: string;
}

export function FaqSection({
  eyebrow = "FAQ",
  title = "Frequently Asked Questions",
  description,
  items,
  titleClassName,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Close any open FAQ when clicking outside the container
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenIndex(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Scroll-reveal animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`bg-graphite-light py-24 md:py-32 transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          alignment="center"
          titleClassName={titleClassName}
        />

        <div ref={containerRef} className="mx-auto max-w-3xl space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded border transition-colors ${
                  isOpen
                    ? "border-electric-blue/30 bg-white shadow-showroom"
                    : "border-metallic/10 bg-white hover:border-metallic/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="text-base font-medium text-warm-white md:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors ${
                      isOpen
                        ? "border-electric-blue bg-electric-blue text-white"
                        : "border-metallic/20 text-metallic"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-metallic leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-metallic/50">
          Have other questions? Feel free to ask us — we&apos;re happy to help.
        </p>
      </div>
    </section>
  );
}
