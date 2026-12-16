"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote: "Nu Dream Decors transformed my car completely. The fitment was flawless and the finish looks factory-perfect.",
    author: "Rahul S.",
    location: "Chennai",
  },
  {
    quote: "The audio upgrade exceeded my expectations. Clean install, no rattles, and the sound is incredible.",
    author: "Priya M.",
    location: "Anna Nagar",
  },
  {
    quote: "Professional team, genuine products, and honest pricing. Highly recommended for any car upgrade.",
    author: "Karthik R.",
    location: "Mogappair",
  },
  {
    quote: "My Swift looks and feels brand new after the interior makeover. Worth every rupee.",
    author: "Anitha V.",
    location: "Chennai",
  },
];

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedRef = useRef(false);

  const go = useCallback((dir: number) => {
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (pausedRef.current) return;
      go(1);
    }, 4500);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [go]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (pausedRef.current) return;
      go(1);
    }, 4500);
  };

  return (
    <section
      className="w-full bg-white py-20"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
    >
      <div className="container-editorial max-w-3xl text-center">
        <span className="mb-6 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
          Customer Voice
        </span>

        <div className="relative min-h-[140px]">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-out ${
                i === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              <blockquote className="font-sans text-2xl font-light leading-relaxed text-[#1a1a1a] md:text-3xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p className="mt-6 font-sans text-sm font-semibold text-[#255C90]">
                — {t.author}, {t.location}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setIndex(i); resetTimer(); }}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-[#255C90]" : "w-3 bg-[#255C90]/25 hover:bg-[#255C90]/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}