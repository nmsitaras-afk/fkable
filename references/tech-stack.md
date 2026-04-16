# Tech Stack

> Layer 3 reference. Loaded during Phase 5 (Code Generation).

## Scaffold

```bash
npx create-next-app@latest PROJECT_NAME \
  --typescript --tailwind --eslint --app --src-dir \
  --import-alias "@/*" --turbopack
```

Tailwind CSS v4 ships with create-next-app. Key v4 change: configuration moves from `tailwind.config.ts` to CSS-first `@theme` directives in `globals.css`. The `tailwind.config.ts` file is still supported but optional.

## Dependencies

```bash
npm install gsap @gsap/react lenis framer-motion hls.js lucide-react
```

## shadcn/ui

```bash
npx shadcn@latest init
```

Configuration choices when prompted:
- Style: **New York**
- Base color: **Neutral** (we override with extracted HSL tokens)
- CSS variables: **Yes**

Install components as needed: `npx shadcn@latest add button card badge`

## GSAP Plugin Registration

GSAP is 100% free (Webflow acquisition, Oct 2024). All plugins including ScrollTrigger, SplitText, and DrawSVG are available without a license key.

Register plugins once at the app root:

```tsx
// src/lib/gsap.ts
"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, useGSAP, ScrollTrigger, SplitText };
```

Import from `@/lib/gsap` everywhere — never import gsap directly in components.

## Lenis Smooth Scroll Provider

```tsx
// src/providers/smooth-scroll.tsx
"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
```

Wrap in `layout.tsx` inside `<body>`:

```tsx
<body className={`${displayFont.variable} ${bodyFont.variable}`}>
  <SmoothScrollProvider>{children}</SmoothScrollProvider>
</body>
```

## next/font Loading

```tsx
// src/app/layout.tsx
import localFont from "next/font/local";
// OR for Google Fonts:
import { Inter } from "next/font/google";

const displayFont = localFont({
  src: "../fonts/InstrumentSerif-Regular.woff2",
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
```

Reference in CSS: `font-family: var(--font-display);`

## hls.js (Autoplay Video Hero)

Use when serving HLS-segmented video for hero backgrounds. For simple MP4 autoplay, use a plain `<video>` tag instead.

```bash
npm install hls.js
```

Dynamic import to avoid SSR issues:

```tsx
const Hls = (await import("hls.js")).default;
```

## Canvas + Image Sequence (Scroll-Controlled Video)

For scroll-driven video, extract frames via ffmpeg, convert to WebP, then use GSAP ScrollTrigger to scrub through a canvas-rendered image sequence. See `scroll-video-frames.md` for the full component.

## File Organization

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, providers)
│   ├── page.tsx            # Landing page (imports sections)
│   └── globals.css         # Tailwind v4 @theme + HSL tokens
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── sections/           # Page sections (hero, features, etc.)
│   └── shared/             # Reusable (navbar, footer, video-bg)
├── lib/
│   ├── gsap.ts             # GSAP plugin registration
│   └── utils.ts            # shadcn cn() utility
├── providers/
│   └── smooth-scroll.tsx   # Lenis wrapper
├── fonts/                  # Local font files (.woff2)
└── assets/                 # Generated images
public/
├── videos/                 # MP4/HLS hero video
└── frames/                 # WebP frame sequence (if scroll-controlled)
```

## Performance Checklist

- Use `next/image` with AVIF/WebP automatic format negotiation
- Preload display font: `preload: true` in next/font config
- Lazy load below-fold sections: `dynamic(() => import(...), { ssr: false })`
- Hero video: `preload="metadata"`, `playsInline`, `muted`, `autoPlay`, `loop`
- Image sequences: max 120 frames, WebP format, preload first 10
- Bundle analysis: `npx @next/bundle-analyzer` if build exceeds 200KB JS
- No layout shift: set explicit `width`/`height` on all images and video
