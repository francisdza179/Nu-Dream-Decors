import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Consult & Plan",
    description: "We listen to your goals and inspect your car — no upselling.",
  },
  {
    number: "02",
    title: "Select & Customize",
    description: "Genuine products matched to your budget, model, and style.",
  },
  {
    number: "03",
    title: "Install & Handover",
    description: "Expert fitting, warranty documents, and a car that feels new.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="w-full bg-white py-20">
      <div className="container-editorial">
        <div className="mb-12 max-w-2xl">
          <span className="mb-3 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
            How It Works
          </span>
          <h2 className="font-[family-name:var(--font-anton)] text-5xl leading-[0.9] tracking-tight text-[#1a1a1a] md:text-6xl">
            From Idea to Installed
          </h2>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-[#255C90]/20 md:block" />
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#255C90]/30 bg-white text-sm font-semibold text-[#255C90] shadow-sm">
                {step.number}
              </div>
              <h3 className="font-sans text-lg font-medium tracking-tight text-[#1a1a1a]">
                {step.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#6c757d]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/services"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#255C90] px-7 text-sm font-medium text-white transition hover:bg-[#1e4a75]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}