import Image from "next/image";
import { StoryReveal } from "@/components/blocks/story-reveal";

const expertiseItems = [
  { icon: "/who-we-are/our-expertise/premium_interiors.png", label: "Premium Interiors" },
  { icon: "/who-we-are/our-expertise/led_ambient.png", label: "LED & Ambient Lighting" },
  { icon: "/who-we-are/our-expertise/audio_systems.png", label: "Audio Systems" },
  { icon: "/who-we-are/our-expertise/infotainment_solutions.png", label: "Infotainment Solutions" },
  { icon: "/who-we-are/our-expertise/sun_films.png", label: "Sun Films" },
  { icon: "/who-we-are/our-expertise/protection_accessories.png", label: "Protection Accessories" },
];

export function OurExpertiseSection() {
  return (
    <section className="relative w-full bg-white py-12 md:py-16" aria-labelledby="our-expertise-heading">
      <div className="container-editorial flex flex-col items-center text-center">
        <StoryReveal className="flex w-full flex-col items-center">
          <h2
            id="our-expertise-heading"
            className="font-heading text-4xl font-medium leading-tight tracking-tight text-[#1a1a1a] md:text-5xl"
          >
            Complete Car <span className="text-[#255C90]">Solutions</span>
          </h2>
          <p className="mt-2 font-sans text-base leading-relaxed text-[#6c757d] md:text-lg">
            Everything Your Car Needs, Under One Roof
          </p>
        </StoryReveal>

        <ul className="mt-8 grid w-full grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {expertiseItems.map((item, index) => (
            <li key={item.label}>
              <StoryReveal className="h-full" delay={index * 80}>
                <div className="flex h-full flex-col items-center gap-2 text-center">
                  <Image
                    src={item.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14 object-contain"
                  />
                  <span className="font-sans text-sm font-semibold leading-snug text-[#1a1a1a]">{item.label}</span>
                </div>
              </StoryReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
