import Link from "next/link";
import { ModelImage } from "@/components/blocks/model-image";

export interface ModelCardProps {
  brandSlug: string;
  slug: string;
  name: string;
  /** Optional model photography; the card falls back to a placeholder. */
  image?: string;
}

export function ModelCard({ brandSlug, slug, name, image }: ModelCardProps) {
  return (
    <Link href={`/models/${brandSlug}/${slug}`} className="group block h-full">
      <article className="card-matte hover-blue-glow hover-lift flex h-full flex-col overflow-hidden transition-metallic">
        {/*
          `relative` is required: ModelImage uses next/image `fill`, which
          renders position:absolute and needs a positioned ancestor.
        */}
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-graphite-soft">
          <ModelImage
            src={image}
            alt={`${name} model`}
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-sans text-lg tracking-tight text-warm-white">
            {name}
          </h3>
          <span className="mt-2 block text-sm text-metallic-dim">
            View upgrades &amp; accessories
          </span>
        </div>
      </article>
    </Link>
  );
}