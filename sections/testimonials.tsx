const testimonials = [
  {
    quote: "I purchase dvr for my car at very good price from here.The price is reasonable compare to other outlets staff are very friendly and explained about the dvr.i like this car accessories shop.",
    author: "Mohamed Rafi",
  },
  {
    quote: "Excellent service. I bought leds for my car and am happy and content with the quality and lifespan of each product. Branded products available at a competitive price with warranty. Highly skilled professionals available there who tirelessly work until we're satisfied. Good job 👌🏻 Keep up the good work. 👍🏻",
    author: "Carmel Agency – Virugambakkam",
  },
  {
    quote: "This shop did great job. Actually I already changed led bulb (d5s socket) in some local shop for harrier. I’m very disappointed that shop. There was focus and throw issues because fittings was not right. I found this shop. I explained to vivek this problem. They did removed bulb and fitted properly. Problem solved. They did leveling focus adjusted. Thanks a lot. 👌🏻👍🏻",
    author: "Akhil Raj Jayachandran",
  },
  {
    quote: "Nu Dream Decors delivers beautiful and premium car jewel decorations. The craftsmanship, quality, and attention to detail are impressive. The team is friendly and professional, making the entire experience smooth and satisfying. Highly recommended! If you want, I can also write a more premium review (sounds like a luxury client review) which usually helps the business attract high-end customers.",
    author: "Gopinath Hari",
  },
  {
    quote: "Excellent service. Affordable price. I visited to fix Android auto screen player, replaced sun film and led head lamps. The owner is very cooperative and friendly manner. His suggestions are appreciable. Thanks to Nu Dreams Decors. Especially thanks to co-worker, very good attitude.",
    author: "Capt. V Gopinath",
  },
  {
    quote: "Very delighted service. I have done all Accessories work for my new Innova Crysta. Upgraded LED warm white, leather ceat cover. Excellent quality and he has good experience and explained me about all products briefly. Value for money. I strongly recommend this shop 👍👍",
    author: "Lakshman Raj",
  },
  {
    quote: "Excellent place to get modifications. I had issue with my media system so changed to Blaupankt excellent service but owner and team and comparitively prices are cheaper than other places. Must recommend for others and planning for more in d future!!!",
    author: "Thanigahai Vel",
  },
  {
    quote: "I strongly recommend this nudream decor, Pls do visit here for experiencing a professional service with original spares with warranty support , this is my second car head light upgrade .. value for money product with no cheap trips being sold .. thanks to the Vivek and his team for providing excellent customer service explaining all features pros and cons before selling the product .. kudos !!",
    author: "Davey Sap",
  },
];

export function TestimonialsSection() {
  const loop = testimonials;

  return (
    <section className="w-full overflow-hidden bg-white py-20">
      <div className="container-editorial mb-8">
        <span className="mb-3 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
          Customer Voices
        </span>
        <h2 className="font-[family-name:var(--font-anton)] text-4xl leading-[0.9] tracking-tight text-[#1a1a1a] md:text-5xl">
          Trusted By <span className="text-[#255C90]">Car</span> Owners
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#6c757d]">
          <span className="inline-flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.19 3.32v2.77h3.56c2.08-1.92 3.27-4.74 3.27-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google Verified Business
          </span>
          <span className="text-metallic/30">•</span>
          <span>Open on Google Maps</span>
          <span className="text-metallic/30">•</span>
          <span>Mogappair, Chennai</span>
        </div>
      </div>

      <div
        className="relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="flex w-max items-stretch gap-6 animate-marquee">
          {loop.map((t, i) => (
            <div
              key={i}
              className="flex w-[360px] shrink-0 flex-col rounded-2xl border border-black/[0.06] bg-[#f8f9fa] p-6"
            >
              <p className="flex-1 font-sans text-sm leading-relaxed text-[#4a4a4a]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-black/[0.06] pt-3">
                <span className="font-sans text-sm font-semibold text-[#1a1a1a]">
                  {t.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}