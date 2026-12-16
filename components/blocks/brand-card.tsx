import Link from "next/link";
import Image from "next/image";

export interface BrandCardProps {
  slug: string;
  name: string;
  logo: string;
  modelCount: number;
}

export function BrandCard({ slug, name, logo, modelCount }: BrandCardProps) {
  return (
    <Link
      href={`/models/${slug}`}
      className="group block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-4"
    >
      {/*
        Deliberately borderless: the brand mark sits straight on the page
        surface with no enclosing card. Interactivity is carried by a lift on
        the mark, the accent underline (mirroring the header nav treatment)
        and the title colour shift.

        Every mark ships on an identical 400x300 transparent canvas with its
        optical weight normalised, so all 20 cards occupy the same footprint
        regardless of how wide or tall each individual artwork is.

        The image uses explicit intrinsic width/height plus max-w/max-h and
        object-contain rather than `fill`. `fill` positions absolutely and
        requires a positioned ancestor; without one it escapes the card and
        anchors to a distant ancestor, blowing up across the page. Bounding it
        in normal flow makes that structurally impossible.
      */}
      <article className="flex h-full flex-col items-center justify-center px-3 py-8 text-center">
        <div className="flex h-20 w-full items-center justify-center sm:h-24 lg:h-28">
          <Image
            src={logo}
            alt={`${name} logo`}
            width={400}
            height={300}
            className="h-auto max-h-full w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105"
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
          />
        </div>

        <h3 className="relative mt-6 inline-block font-sans text-base tracking-tight text-warm-white transition-colors duration-300 group-hover:text-electric-blue sm:text-lg">
          {name}
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-electric-blue transition-all duration-300 group-hover:w-full" />
        </h3>

        <span className="mt-2 block text-sm text-metallic-dim">
          {modelCount} models
        </span>
      </article>
    </Link>
  );
}