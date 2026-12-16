import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="container mx-auto grid items-center gap-12 px-4 md:grid-cols-2">
        <div className="space-y-6">
          <h1 className="font-heading text-5xl uppercase leading-tight tracking-tight text-warm-white md:text-6xl lg:text-7xl">
            Premium Car Accessories & Upgrades You Can Trust
          </h1>
          <p className="max-w-lg text-lg text-metallic">
            Genuine parts, warranty-backed products, and expert installation for
            car owners in Chennai.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center rounded-full bg-electric-blue px-6 text-sm font-medium text-white transition hover:bg-electric-blue-bright"
            >
              Explore Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center rounded-full border border-metallic px-6 text-sm font-medium text-warm-white transition hover:border-electric-blue hover:text-electric-blue"
            >
              Get in Touch
            </Link>
          </div>
        </div>
        <div className="relative hidden h-[480px] rounded border border-metallic/30 bg-gradient-to-br from-metallic/10 to-transparent md:block" />
      </div>
    </section>
  );
}
