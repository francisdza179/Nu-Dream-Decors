"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

interface BeforeAfterPair {
  title: string;
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
}

const defaultPairs: BeforeAfterPair[] = [
  {
    title: "Premium Cream Seat Cover Upgrade",
    before: "/before-after/1a.jpg",
    after: "/before-after/1b.jpg",
    beforeAlt: "Worn grey fabric seats before upgrading to custom seat covers",
    afterAlt: "Cream and black custom seat covers with red stitching installed",
  },
  {
    title: "Bold Orange Leather Interior Revamp",
    before: "/before-after/2a.jpg",
    after: "/before-after/2b.jpg",
    beforeAlt: "Faded grey Toyota interior before leather revamp",
    afterAlt: "Orange leather seats, steering wheel and door panels installed",
  },
  {
    title: "7D Floor Mat Installation",
    before: "/before-after/3a.jpg",
    after: "/before-after/3b.jpg",
    beforeAlt: "Dirty bare driver footwell carpet before floor mat installation",
    afterAlt: "Black 7D moulded floor mat fitted in driver footwell",
  },
  {
    title: "Geometric-Stitch Leather Seat Covers",
    before: "/before-after/4a.jpg",
    after: "/before-after/4b.jpg",
    beforeAlt: "Worn grey fabric seats before leather seat cover upgrade",
    afterAlt: "Black leather seat covers with geometric orange stitching installed",
  },
  {
    title: "Full-Cabin Custom Floor Mats",
    before: "/before-after/5a.jpg",
    after: "/before-after/5b.jpg",
    beforeAlt: "Dirty bare Mercedes cabin carpet with seats removed",
    afterAlt: "Black and grey checkered custom floor mats covering the full cabin",
  },
  {
    title: "Driver Footwell 7D Mat Refresh",
    before: "/before-after/6a.jpg",
    after: "/before-after/6b.jpg",
    beforeAlt: "Dirty worn driver footwell mat before replacement",
    afterAlt: "New striped 7D driver footwell mat installed",
  },
  {
    title: "Diamond-Quilted Trunk Protection",
    before: "/before-after/7a.jpg",
    after: "/before-after/7b.jpg",
    beforeAlt: "Dirty black boot carpet and seat backs before trunk protection",
    afterAlt: "Tan diamond-quilted trunk lining and boot protection installed",
  },
  {
    title: "Tan Premium Floor Mat Upgrade",
    before: "/before-after/8a.jpg",
    after: "/before-after/8b.jpg",
    beforeAlt: "Dirty beige bare Mercedes cabin carpet with seats removed",
    afterAlt: "Tan and orange premium custom floor mats covering the full cabin",
  },
];

function BeforeAfterSlider({ pair }: { pair: BeforeAfterPair }) {
  const [pos, setPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [beforeCrossed, setBeforeCrossed] = useState(false);
  const [afterCrossed, setAfterCrossed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const beforeLabelRef = useRef<HTMLDivElement>(null);
  const afterLabelRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const snapRafs = useRef<number[]>([]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReducedMotion(media.matches);

    updateReducedMotion();
    media.addEventListener("change", updateReducedMotion);

    return () => media.removeEventListener("change", updateReducedMotion);
  }, []);

  const cancelSnapBack = useCallback(() => {
    snapRafs.current.forEach((id) => cancelAnimationFrame(id));
    snapRafs.current = [];
  }, []);

  const endDrag = useCallback(() => {
    if (!dragging.current) return;
    dragging.current = false;
    setIsDragging(false);
    cancelSnapBack();

    // Two frames: first render applies the transition, then animate back to center.
    const outer = requestAnimationFrame(() => {
      const inner = requestAnimationFrame(() => {
        setPos(50);
        setBeforeCrossed(false);
        setAfterCrossed(false);
      });
      snapRafs.current.push(inner);
    });
    snapRafs.current.push(outer);
  }, [cancelSnapBack]);

  useEffect(() => {
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    return () => {
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      cancelSnapBack();
    };
  }, [endDrag, cancelSnapBack]);

  const updatePos = (clientX: number) => {
    const el = containerRef.current;
    if (!el || el.getBoundingClientRect().width === 0) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPos(pct);

    // Keep a pill slid out once the divider has crossed past it toward its
    // edge (including at 0%/100%) until the divider returns past the pill.
    const labelBounds = (labelEl: HTMLElement | null) => {
      if (!labelEl) return null;
      const labelRect = labelEl.getBoundingClientRect();
      return {
        left: ((labelRect.left - rect.left) / rect.width) * 100,
        right: ((labelRect.right - rect.left) / rect.width) * 100,
      };
    };

    const beforeBounds = labelBounds(beforeLabelRef.current);
    const afterBounds = labelBounds(afterLabelRef.current);

    setBeforeCrossed(beforeBounds ? pct <= beforeBounds.right : false);
    setAfterCrossed(afterBounds ? pct >= afterBounds.left : false);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    cancelSnapBack();
    dragging.current = true;
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePos(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) updatePos(e.clientX);
  };

  const snapTransition = isDragging || reducedMotion ? "none" : "500ms cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_24px_70px_rgba(46,109,168,0.25)]">
      <div
        ref={containerRef}
        className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <Image
          src={pair.after}
          alt={pair.afterAlt ?? "After"}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          draggable={false}
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
            transition: isDragging || reducedMotion ? "none" : `clip-path ${snapTransition}`,
          }}
        >
          <Image
            src={pair.before}
            alt={pair.beforeAlt ?? "Before"}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            draggable={false}
          />
        </div>

        <div
          className="absolute top-0 bottom-0 z-20 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]"
          style={{
            left: `${pos}%`,
            transition: isDragging || reducedMotion ? "none" : `left ${snapTransition}`,
          }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#255C90] text-white shadow-[0_4px_16px_rgba(37,92,144,0.4)] transition-transform duration-200 group-hover:scale-110">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>
        </div>

        <div
          ref={beforeLabelRef}
          aria-hidden={beforeCrossed}
          className={`absolute left-4 top-4 z-10 overflow-hidden ${beforeCrossed ? "pointer-events-none" : ""}`}
        >
          <span
            className={`inline-block rounded-full bg-black/55 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur transition-transform duration-300 ease-out motion-reduce:transition-none ${
              beforeCrossed ? "-translate-x-[110%]" : "translate-x-0"
            }`}
          >
            Before
          </span>
        </div>
        <div
          ref={afterLabelRef}
          aria-hidden={afterCrossed}
          className={`absolute right-4 top-4 z-10 overflow-hidden ${afterCrossed ? "pointer-events-none" : ""}`}
        >
          <span
            className={`inline-block rounded-full bg-[#255C90] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-white transition-transform duration-300 ease-out motion-reduce:transition-none ${
              afterCrossed ? "translate-x-[110%]" : "translate-x-0"
            }`}
          >
            After
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between p-5">
        <h3 className="font-heading text-lg font-medium text-white">{pair.title}</h3>
        <span className="font-sans text-xs text-white/50">Drag to compare</span>
      </div>
    </div>
  );
}

export function BeforeAfterSection({
  pairs = defaultPairs,
}: {
  pairs?: BeforeAfterPair[];
}) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const update = () => setVisibleCount(window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const total = pairs.length;
  const maxIndex = Math.max(0, total - visibleCount);

  const go = useCallback((dir: number) => {
    setIndex((prev) => {
      const next = prev + dir;
      if (next > maxIndex) return 0;
      if (next < 0) return maxIndex;
      return next;
    });
  }, [maxIndex]);

  // Auto-advance every 4 seconds
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (pausedRef.current) return;
      go(1);
    }, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [go]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go(1), 4000);
  };

  const handlePrev = () => {
    go(-1);
    resetTimer();
  };
  const handleNext = () => {
    go(1);
    resetTimer();
  };

  const trackWidth = (total / visibleCount) * 100;
  const translateX = (index / total) * 100;

  return (
    <section className="relative overflow-hidden bg-[#0a0c10] py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(46,109,168,0.18),transparent_70%)]" />
      <div className="container-editorial relative">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#8fc2f0]">
              Transformations
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-5xl leading-[0.9] tracking-tight text-white md:text-6xl">
              Before &amp; After
            </h2>
            <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-white/60">
              Real results from our workshop — drag any slider, or let it auto-play.
            </p>
          </div>

          {/* Arrow controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition-all hover:border-[#255C90] hover:bg-[#255C90]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition-all hover:border-[#255C90] hover:bg-[#255C90]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel track */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${(index * 100) / visibleCount}%)` }}
          >
            {pairs.map((pair, i) => (
              <div
                key={`${pair.title}-${i}`}
                className="shrink-0 px-3"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <BeforeAfterSlider pair={pair} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setIndex(i); resetTimer(); }}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-[#255C90]" : "w-3 bg-white/25 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}