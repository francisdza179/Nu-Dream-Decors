import Image from "next/image";

const brands = [
  { file: "3m_600x400.png", name: "3M" },
  { file: "autoform_600x400.png", name: "Autoform" },
  { file: "blaupunkt_600x400.png", name: "Blaupunkt" },
  { file: "dolphin_600x400.png", name: "Dolphin" },
  { file: "infinity_600x400.png", name: "Infinity" },
  { file: "jbl_600x400.png", name: "JBL" },
  { file: "pioneer_600x400.png", name: "Pioneer" },
  { file: "sony_xplod_600x400.png", name: "Sony Xplod" },
  { file: "wurth_600x400.png", name: "Wurth" },
];

export function BrandMarquee() {
  const loop = [...brands, ...brands];

  return (
    <section className="w-full border-y border-metallic/10 bg-graphite-light py-3">
      <div className="container-editorial">
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div className="flex w-max items-center gap-16 animate-marquee">
            {loop.map((brand, index) => (
              <div
                key={`${brand.file}-${index}`}
                className="flex h-16 w-44 shrink-0 items-center justify-center"
              >
                <Image
                  src={`/brands/${brand.file}`}
                  alt={brand.name}
                  width={200}
                  height={133}
                  className="max-h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}