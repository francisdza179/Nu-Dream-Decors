"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  value: string;
  label: string;
}

/**
 * Parses a stat string like "5000+" into its numeric part and suffix,
 * then animates the number upward (ease-out) when the element scrolls
 * into view. Triggers once per mount.
 */
export function AnimatedStat({ value, label }: AnimatedStatProps) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const [count, setCount] = useState(target);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const duration = 1800;
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * target));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };

      requestAnimationFrame(step);
    };

    // If IntersectionObserver is unavailable, animate immediately.
    if (typeof IntersectionObserver === "undefined") {
      startAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div>
      <span
        ref={elementRef}
        className="block font-[family-name:var(--font-anton)] text-6xl uppercase leading-none tracking-tight text-[#255C90] md:text-7xl"
      >
        {count}
        {suffix}
      </span>
      <span className="mt-1 block font-sans text-xs uppercase tracking-[0.15em] text-metallic-dim">
        {label}
      </span>
    </div>
  );
}