const trustItems = [
  "100% Genuine Products",
  "Expert Precision Fitting",
  "Warranty Backed",
  "Chennai's Trusted Studio",
  "Professional Installation",
  "Genuine Brands",
];

export function TrustMarquee() {
  const loop = [...trustItems, ...trustItems];

  return (
    <section className="w-full border-y border-metallic/10 bg-white py-6">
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
          <div className="flex w-max items-center gap-12 animate-marquee">
            {loop.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex shrink-0 items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#4a4a4a]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#255C90]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}