import Image from "next/image";
import Link from "next/link";

const popularModels = [
  {
    brand: "maruti-suzuki",
    brandName: "Maruti Suzuki",
    model: "swift",
    modelName: "Swift",
    subtitle: "Premium fitment packages",
    image: "/hero-slides/Maruti Swift.png",
    tags: ["Seat Covers", "7D Mats", "Audio", "Sun Film", "Lighting"],
  },
  {
    brand: "hyundai",
    brandName: "Hyundai",
    model: "creta",
    modelName: "Creta",
    subtitle: "Premium fitment packages",
    image: "/hero-slides/Hyundai Creta.png",
    tags: ["Seat Covers", "7D Mats", "Audio", "Sun Film", "Lighting"],
  },
  {
    brand: "tata",
    brandName: "Tata",
    model: "nexon",
    modelName: "Nexon",
    subtitle: "Premium fitment packages",
    image: "/hero-slides/Tata Nexon.png",
    tags: ["Seat Covers", "7D Mats", "Audio", "Sun Film", "Lighting"],
  },
  {
    brand: "mahindra",
    brandName: "Mahindra",
    model: "thar",
    modelName: "Thar Roxx",
    subtitle: "Premium fitment packages",
    image: "/hero-slides/Thar Roxx.png",
    tags: ["Seat Covers", "7D Mats", "Audio", "Sun Film", "Lighting"],
  },
  {
    brand: "honda",
    brandName: "Honda",
    model: "city",
    modelName: "City",
    subtitle: "Premium fitment packages",
    image: "/hero-slides/Honda City.png",
    tags: ["Seat Covers", "7D Mats", "Audio", "Sun Film", "Lighting"],
  },
  {
    brand: "toyota",
    brandName: "Toyota",
    model: "fortuner",
    modelName: "Fortuner",
    subtitle: "Premium fitment packages",
    image: "/hero-slides/Toyota Fortuner.png",
    tags: ["Seat Covers", "7D Mats", "Audio", "Sun Film", "Lighting"],
  },
];

export function PopularModelsSection() {
  return (
    <section className="w-full bg-[#f8f9fa] py-20">
      <div className="container-editorial">
        <div className="mb-12 max-w-2xl">
          <span className="mb-3 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
            Popular Models
          </span>
          <h2 className="font-[family-name:var(--font-anton)] text-4xl leading-[0.9] tracking-tight text-[#1a1a1a] md:text-5xl">
            Pick Your <span className="text-[#255C90]">Car,</span> Choose Your <span className="text-[#255C90]">Style,</span> Get <span className="text-[#255C90]">Fitted</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#4a4a4a]">
            Select your model to discover genuine accessories and upgrade options tailored to it.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularModels.map((m) => (
            <Link
              key={`${m.brand}-${m.model}`}
              href={`/models/${m.brand}/${m.model}`}
              className="group overflow-hidden rounded-2xl border border-black/[0.05] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              {/* Top visual container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={m.image}
                  alt={`${m.brandName} ${m.modelName}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Brand label top-left */}
                <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur">
                  {m.brandName}
                </span>
                {/* NU-DREAM FIT tag bottom-right */}
                <span className="absolute bottom-3 right-3 rounded-md bg-[#255C90] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white">
                  NU-DREAM FIT
                </span>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="block font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#6c757d]">
                      {m.brandName}
                    </span>
                    <span className="mt-1 block font-sans text-xl font-bold tracking-tight text-[#1a1a1a]">
                      {m.modelName}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#6c757d]">
                      Upgrade from
                    </span>
                    <span className="mt-1 block text-sm font-medium text-[#255C90]">
                      {m.subtitle}
                    </span>
                  </div>
                </div>

                {/* Compact upgrade tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {m.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#255C90]/15 bg-[#255C90]/5 px-2.5 py-0.5 text-[10px] font-medium text-[#255C90]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Full-width dark pill CTA */}
                <span className="mt-5 flex w-full items-center justify-center rounded-full bg-[#1a1a1a] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 group-hover:bg-[#255C90]">
                  View Upgrades →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/models"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#255C90]/30 px-7 text-sm font-medium text-[#255C90] transition hover:bg-[#255C90] hover:text-white"
          >
            Browse All Brands
          </Link>
        </div>
      </div>
    </section>
  );
}