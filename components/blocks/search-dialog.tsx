"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { brands } from "@/lib/data/brands";

type HitKind = "Brand" | "Model";

interface Hit {
  key: string;
  href: string;
  title: string;
  subtitle: string;
  kind: HitKind;
  haystack: string;
}

const MAX_RESULTS = 10;

/** Strip everything except alphanumerics so "tata harrier" matches "Tata Harrier". */
const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

export interface SiteSearchProps {
  /** Classes for the trigger icon, used to match the active header colour. */
  className?: string;
}

/**
 * Site-wide search across brands and models.
 *
 * The header trigger sits alongside the nav links; the dialog is rendered in
 * a portal-like fixed layer above the header (z-60) so it is never clipped by
 * the header's own stacking context.
 */
export function SiteSearch({ className = "" }: SiteSearchProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const index = useMemo<Hit[]>(() => {
    const items: Hit[] = [];
    for (const brand of brands) {
      items.push({
        key: `brand:${brand.slug}`,
        href: `/models/${brand.slug}`,
        title: brand.name,
        subtitle: `${brand.models.length} model${brand.models.length === 1 ? "" : "s"}`,
        kind: "Brand",
        haystack: normalise(brand.name),
      });
      for (const model of brand.models) {
        items.push({
          key: `model:${brand.slug}/${model.slug}`,
          href: `/models/${brand.slug}/${model.slug}`,
          title: model.name,
          subtitle: brand.name,
          kind: "Model",
          haystack: normalise(`${brand.name} ${model.name}`),
        });
      }
    }
    return items;
  }, []);

  const suggestions = useMemo(
    () => index.filter((item) => item.kind === "Brand").slice(0, 6),
    [index]
  );

  const results = useMemo(() => {
    const q = normalise(query);
    if (!q) return [];
    return index.filter((item) => item.haystack.includes(q)).slice(0, MAX_RESULTS);
  }, [index, query]);

  const visible = query.trim() ? results : suggestions;

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  /* Focus the field and lock page scroll while the dialog is open. */
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [open]);

  /* Keep the highlighted row inside the listbox as results change. */
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  /* Global shortcuts: Escape closes, Ctrl/Cmd+K toggles. */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        close();
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!visible.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % visible.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + visible.length) % visible.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = visible[activeIndex];
      if (target) {
        close();
        window.location.href = target.href;
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search brands and models"
        aria-haspopup="dialog"
        className={`flex items-center justify-center transition-colors duration-300 ${className}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search brands and models"
          className="fixed inset-0 z-[60]"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />

          <div className="relative mx-auto mt-20 w-[min(680px,92vw)] md:mt-28">
            <div className="overflow-hidden rounded-lg border border-metallic/20 bg-white shadow-showroom">
              <div className="flex items-center gap-3 border-b border-metallic/15 px-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className="shrink-0 text-metallic-dim"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="11" cy="11" r="7" />
                  <line x1="16.5" y1="16.5" x2="21" y2="21" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder="Search brands or models — e.g. Harrier"
                  aria-label="Search brands and models"
                  className="h-14 w-full bg-transparent text-base text-warm-white outline-none placeholder:text-metallic/60"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close search"
                  className="shrink-0 text-metallic-dim transition hover:text-warm-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </svg>
                </button>
              </div>

              <ul ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
                {visible.length === 0 && (
                  <li className="px-3 py-8 text-center text-sm text-metallic-dim">
                    No matches for “{query.trim()}”. Try a brand like Tata, or a
                    model like Creta.
                  </li>
                )}

                {visible.map((item, position) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={close}
                      onMouseEnter={() => setActiveIndex(position)}
                      aria-selected={position === activeIndex}
                      className={`flex items-center justify-between gap-4 rounded px-3 py-3 transition-colors ${
                        position === activeIndex
                          ? "bg-electric-blue/10 text-warm-white"
                          : "text-metallic"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">
                          {item.title}
                        </span>
                        <span className="block truncate text-xs text-metallic-dim">
                          {item.subtitle}
                        </span>
                      </span>
                      <span className="shrink-0 font-numeric text-xs uppercase tracking-wider text-electric-blue">
                        {item.kind}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-4 border-t border-metallic/15 px-4 py-2.5 text-[11px] text-metallic-dim">
                <span>
                  {query.trim()
                    ? `${results.length}${results.length === MAX_RESULTS ? "+" : ""} result${results.length === 1 ? "" : "s"}`
                    : "Popular brands"}
                </span>
                <span className="hidden gap-3 sm:flex">
                  <span>↑↓ navigate</span>
                  <span>↵ open</span>
                  <span>esc close</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}