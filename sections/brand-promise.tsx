import Image from "next/image";
import { GsapReveal as Reveal } from "@/components/blocks/gsap-reveal";

const items = [
  { icon: "/why-choose/genuine_products.png", label: "Genuine Products" },
  { icon: "/why-choose/expert_fitment.png", label: "Expert Fitment" },
  { icon: "/why-choose/trusted_brands.png", label: "Trusted Brands" },
  { icon: "/why-choose/personalized_solutions.png", label: "Personalized Solutions" },
  { icon: "/why-choose/family_legacy.png", label: "Family-Owned Legacy" },
  { icon: "/why-choose/happy_drivers.png", label: "Thousands of Happy Drivers" },
];

export function BrandPromiseSection() {
  return (
    <section className="relative w-full bg-[#255C90] py-20 md:py-28">
      <Reveal>
        <div className="container-editorial flex flex-col items-center text-center">
          <span className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#93C5FD]">
            WHY CHOOSE US
          </span>
          <h2 className="font-[family-name:var(--font-anton)] text-4xl leading-[0.9] tracking-tight text-white md:text-6xl">
            Built Around <span className="text-[#93C5FD]">Quality, Trust &amp; Craftsmanship</span>
          </h2>
          <ul className="mt-14 grid w-full grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
            {items.map((item) => (
              <li
                key={item.label}
                className="flex flex-col items-center gap-3 px-4 text-center font-sans text-base font-semibold text-white lg:border-l lg:border-white/15 lg:first:border-l-0"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={60}
                  height={60}
                  className="h-14 w-14 object-contain brightness-0 invert"
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

        </div>
      </Reveal>
    </section>
  );
}
