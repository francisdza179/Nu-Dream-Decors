"use client";

import Image from "next/image";
import { useState } from "react";

export interface ModelImageProps {
  /** Public path to the model photo. Falsy triggers the placeholder. */
  src?: string;
  alt: string;
  sizes: string;
  /** Set when the image is the page's primary (LCP) feature image. */
  priority?: boolean;
}

/**
 * Model photograph with a graceful placeholder.
 *
 * Two fallback paths are covered:
 *  1. no `src` supplied (brand has no photography wired up yet)
 *  2. `src` present but the file 404s or fails to decode at runtime
 *
 * Renders either an absolutely-filled image or a placeholder occupying the
 * same box, so the surrounding card layout never shifts or collapses.
 */
export function ModelImage({ src, alt, sizes, priority = false }: ModelImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-graphite-soft to-graphite-raised px-4 text-center"
        role="img"
        aria-label={`${alt} — photo coming soon`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-metallic-dark"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M5 17h14M4 17v-4.2a2 2 0 0 1 .3-1L6 8.6A2 2 0 0 1 7.7 7.8h8.6a2 2 0 0 1 1.7.8l1.7 2.4a2 2 0 0 1 .3 1V17" />
          <circle cx="7.5" cy="17.5" r="1.6" />
          <circle cx="16.5" cy="17.5" r="1.6" />
        </svg>
        <span className="text-xs uppercase tracking-wider text-metallic-dim">
          Photo coming soon
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}
