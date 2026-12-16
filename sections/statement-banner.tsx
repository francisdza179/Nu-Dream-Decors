export function StatementBanner() {
  return (
    <section className="relative w-full bg-white py-24 md:py-36">
      <div className="container-editorial flex flex-col items-center text-center">
        <h1 className="flex flex-col items-center gap-2 font-[family-name:var(--font-anton)] text-4xl leading-[0.9] tracking-tight text-[#1a1a1a] md:gap-4 md:text-6xl">
          <span className="block">
            <span className="text-[#255C90]">Tailored</span> to your car.
          </span>
          <span className="block">
            Installed with <span className="text-[#255C90]">Precision</span>.
          </span>
          <span className="block">
            <span className="text-[#255C90]">Built</span> to Last.
          </span>
        </h1>
      </div>
    </section>
  );
}
