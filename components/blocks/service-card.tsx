import Image from "next/image";

export interface ServiceCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  number?: string;
}

export function ServiceCard({
  title,
  description,
  imageSrc,
  imageAlt,
  number,
}: ServiceCardProps) {
  return (
    <article className="card-matte group hover-blue-glow hover-lift overflow-hidden transition-metallic">
      {imageSrc && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-sans text-xl tracking-tight text-warm-white">
            {title}
          </h3>
          {number && (
            <span className="font-numeric text-2xl leading-none text-electric-blue">
              {number}
            </span>
          )}
        </div>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-metallic-dim">
            {description}
          </p>
        )}
      </div>
    </article>
  );
}
