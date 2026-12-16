# Nu Dream Decors Website — Agent Guide

## Project Overview

This is a **Next.js 15** application using the **App Router**, **TypeScript**, and **Tailwind CSS v4**. It is designed as a premium automotive accessories and modification services website for Nu Dream Decors in Chennai.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode enabled)
- **Styling:** Tailwind CSS v4 (CSS-first configuration via `@theme` in `app/globals.css`)
- **Build Tool:** Next.js built-in tooling with `@tailwindcss/postcss`

## Directory Structure

```
.
├── .agents/
│   └── AGENTS.md              # This file
├── app/                        # Next.js App Router
│   ├── about/page.tsx          # About route
│   ├── contact/page.tsx        # Contact route
│   ├── models/page.tsx         # Car brands grid
│   ├── models/[brand]/page.tsx # Brand models list
│   ├── models/[brand]/[model]/page.tsx # Model detail
│   ├── services/page.tsx       # Services route
│   ├── globals.css             # Tailwind v4 + design tokens
│   ├── layout.tsx              # Root layout + fonts + metadata
│   ├── not-found.tsx           # Custom 404 page
│   └── page.tsx                # Home route
├── components/                 # Reusable UI primitives & blocks
│   ├── blocks/                 # Larger composable layout blocks
│   │   ├── brand-card.tsx
│   │   ├── contact-form.tsx
│   │   ├── hero-section.tsx
│   │   ├── model-card.tsx
│   │   ├── section-header.tsx
│   │   ├── service-card.tsx
│   │   ├── stat-item.tsx
│   │   └── testimonial-card.tsx
│   └── ui/
│       ├── button.tsx          # Client button component (supports asChild)
│       ├── card.tsx            # Card primitive
│       └── input.tsx           # Input primitive
├── lib/                        # Utility helpers
│   └── utils.ts                # cn() helper (clsx + tailwind-merge)
├── public/                     # Static assets
│   ├── favicon.png
│   └── og-image.jpg
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Import Hierarchy

Maintain a strict dependency direction to avoid circular imports and keep the architecture clean:

```
components → sections → app/pages
```

- `components/` should never import from `sections/` or `app/`.
- `sections/` may import from `components/`, but never from `app/`.
- `app/` (pages) may import from both `components/` and `sections/`.

Use absolute path aliases defined in `tsconfig.json`:

- `@/components/*` → `./components/*`
- `@/sections/*` → `./sections/*`

Example:

```tsx
import { Button } from "@/components/ui/button";
import { Hero } from "@/sections/hero";
```

## Server vs. Client Components

- **Default to Server Components.** All page files (`app/**/page.tsx`) and most section files should be Server Components.
- Mark interactive components with `"use client";` at the very top of the file. Examples include components using `useState`, `useEffect`, event handlers, or browser APIs.
- The `Navigation` component is a client component because it manages mobile menu state.
- The `Button` component is a client component to support `onClick` and event handlers consistently.

## Tailwind CSS v4 Configuration

Tailwind v4 is configured entirely in CSS. Do **not** create a `tailwind.config.js` file.

Design tokens are defined in `app/globals.css` using `@theme`:

```css
@theme {
  --color-graphite: #0f0f0f;
  --color-metallic: #c9c9c9;
  --color-electric-blue: #3a7bff;
  --color-warm-white: #f5f5f5;
}
```

Font families are also configured in CSS:

```css
:root {
  --font-sans: var(--font-inter);
  --font-heading: var(--font-oswald);
}
```

## Code Quality Expectations

- Keep TypeScript `strict: true` and `noImplicitAny: true`.
- Prefer explicit types over `any`.
- Use function components with named exports for sections.
- Keep components small and focused on a single responsibility.
- Use semantic HTML and accessibility best practices.
- Do not mutate props or state directly.
- Run `npm run build` and `npm run typecheck` before concluding any task.

## Design Direction

Refer to the brand brief for Nu Dream Decors:

- **Colors:** Graphite Black (`#0F0F0F`), Metallic Silver (`#C9C9C9`), Electric Blue (`#3A7BFF`), Warm White (`#F5F5F5`).
- **Typography:** Oswald for headings, Inter for body text.
- **Aesthetic:** Premium automotive editorial — clean lines, high contrast, metallic accents, subtle glows.

When adding new sections or components, align with this visual language.
