import type { ReactNode } from "react";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string | ReactNode;
  description?: string;
  alignment?: "left" | "center";
  titleClassName?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  alignment = "left",
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-12 md:mb-16 ${alignment === "center" ? "text-center" : ""}`}
    >
      {eyebrow && (
        <span className="mb-3 block font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#255C90]">
          {eyebrow}
        </span>
      )}
      <h2 className={`${titleClassName ?? "text-2xl md:text-3xl lg:text-4xl"} text-warm-white`}>
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 max-w-2xl text-metallic ${alignment === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
