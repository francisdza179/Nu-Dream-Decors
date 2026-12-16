"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ShowcaseImage = {
  src: string;
  alt: string;
  caption: string;
};

const movements: ShowcaseImage[][] = [
  [
    {
      src: "/recent-work/the-interior-of-a-car-57141312.jpg",
      alt: "Car cabin interior finished at Nu Dream Decors",
      caption: "Cabin Detail",
    },
    {
      src: "/recent-work/the-seat-covers-are-designed-to-look-like-a-triangle-e8fc8bfe.jpg",
      alt: "Custom stitched seat cover detail",
      caption: "Seat Stitch",
    },
    {
      src: "/recent-work/a-car-with-a-headlight-on-it-7bcff037.jpg",
      alt: "Car headlight with ambient glow finish",
      caption: "Ambient Glow",
    },
    {
      src: "/recent-work/a-car-with-a-blue-seat-cover-and-black-leather-e628c1e5.jpg",
      alt: "Blue and black leather seat cover fitment",
      caption: "Finished Fit",
    },
  ],
  [
    {
      src: "/recent-work/a-car-with-a-black-and-tan-interior-a8cac169.jpg",
      alt: "Black and tan car interior transformation",
      caption: "Interior Contrast",
    },
    {
      src: "/recent-work/the-interior-of-a-car-with-red-leather-seats-abfde709.jpg",
      alt: "Red leather seats installed in car interior",
      caption: "Leather Finish",
    },
    {
      src: "/recent-work/the-seat-covers-are-made-from-carbon-fiber-2ee3e442.jpg",
      alt: "Carbon fiber style seat covers",
      caption: "Carbon Texture",
    },
    {
      src: "/recent-work/a-car-trunk-with-a-black-diamond-pattern-7db141b4.jpg",
      alt: "Car trunk with black diamond pattern lining",
      caption: "Trunk Lining",
    },
  ],
  [
    {
      src: "/recent-work/the-interior-of-a-car-with-a-red-and-black-seat-cover-dca32a4a.jpg",
      alt: "Red and black seat cover interior fitment",
      caption: "Sport Trim",
    },
    {
      src: "/recent-work/a-car-seat-cover-with-a-quilting-pattern-262f81bd.jpg",
      alt: "Quilted pattern car seat cover",
      caption: "Quilted Craft",
    },
    {
      src: "/recent-work/the-seat-covers-are-made-from-a-combination-of-leather-and-leather-aa8c5581.jpg",
      alt: "Dual leather combination seat covers",
      caption: "Dual Leather",
    },
    {
      src: "/recent-work/a-car-with-a-seat-cushion-and-a-seat-belt-8a254d7c.jpg",
      alt: "Car seat cushion and seat belt detail",
      caption: "Comfort Fit",
    },
  ],
  [
    {
      src: "/recent-work/the-seat-covers-are-made-from-a-combination-of-leather-and-poly-polyester-c9059d7e.jpg",
      alt: "Leather and polyester combination seat covers",
      caption: "Material Blend",
    },
    {
      src: "/recent-work/a-car-with-a-seat-and-a-cup-holder-d904071a.jpg",
      alt: "Car seat and cup holder detail",
      caption: "Console Detail",
    },
    {
      src: "/recent-work/a-red-car-with-a-door-open-and-a-bunch-of-junk-4128357a.jpg",
      alt: "Red car door open showing interior work",
      caption: "Door Panel",
    },
    {
      src: "/recent-work/the-front-of-a-white-car-with-a-number-plate-3b77a929.jpg",
      alt: "Front of a white car after studio finish",
      caption: "Final Finish",
    },
  ],
];

const AUTO_ADVANCE_MS = 4500;

export function CraftsmanshipShowcase() {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [restartNonce, setRestartNonce] = useState(0);
  const total = movements.length;
  const paused = isHovered || isFocusWithin;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReducedMotion(media.matches);

    updateReducedMotion();
    media.addEventListener("change", updateReducedMotion);

    return () => media.removeEventListener("change", updateReducedMotion);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || total <= 1) return;

    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, restartNonce, total]);

  const restartAutoplay = () => setRestartNonce((n) => n + 1);

  const goTo = (index: number) => {
    setActive(index);
    restartAutoplay();
  };

  const prev = () => {
    setActive((i) => (i - 1 + total) % total);
    restartAutoplay();
  };

  const next = () => {
    setActive((i) => (i + 1) % total);
    restartAutoplay();
  };

  return (
    <section
      className="bg-white py-24 md:py-32"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
    >
      <div className="container-editorial">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
              OUR CRAFTSMANSHIP
            </span>
            <h2 className="font-heading text-3xl font-bold normal-case leading-tight tracking-tight text-[#1a1a1a] md:text-4xl">
              Crafted, Fitted &amp; Finished
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous showcase movement"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1a1a1a]/15 text-[#1a1a1a] transition-colors duration-200 hover:border-[#255C90] hover:text-[#255C90]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next showcase movement"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1a1a1a]/15 text-[#1a1a1a] transition-colors duration-200 hover:border-[#255C90] hover:text-[#255C90]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex w-full transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {movements.map((group, groupIndex) => (
              <div
                key={groupIndex}
                aria-hidden={groupIndex !== active}
                className="grid w-full shrink-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
              >
                {group.map((item) => (
                  <div key={item.src} className="group flex flex-col">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-metallic/10 shadow-showroom">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                    <p className="mt-3 font-sans text-sm font-semibold leading-snug text-[#1a1a1a]">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2.5" role="tablist" aria-label="Showcase movements">
          {movements.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to movement ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-[#255C90]" : "w-2.5 bg-[#255C90]/25 hover:bg-[#255C90]/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}