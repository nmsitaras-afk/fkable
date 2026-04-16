# Example: SaaS Analytics Landing Page

## Raw User Prompt

```
Landing page for "Prism" — a real-time analytics dashboard for e-commerce.
Light theme, clean, data-forward. Show a dashboard preview in the hero.
```

## Reference Images (6)

User drops 6 images showing light-themed SaaS landing pages:
- Clean white backgrounds with subtle blue accents
- Large dashboard screenshots as hero elements
- Strong typography hierarchy (bold sans-serif headings)
- Card-based feature sections with soft shadows
- Social proof with company logos
- Gradient CTAs (blue-to-indigo)

## What fkable Produces

### Phase 2 Output: Enhanced Prompt (excerpt)

```
Build a single-page landing page for "Prism" — a real-time analytics
dashboard for e-commerce brands.

Tech Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 +
shadcn/ui + GSAP + Lenis + Framer Motion. Icons: lucide-react.

Fonts:
- Display: Fustat (600, 700) — headings, logo, nav
- Body: Inter (400, 500) — descriptions, UI text
Load via next/font with CSS variable injection.

:root {
  --background: 0 0% 100%;
  --foreground: 222 47% 11%;
  --muted-foreground: 220 9% 46%;
  --primary: 217 91% 60%;
  --primary-foreground: 0 0% 100%;
  --secondary: 220 14% 96%;
  --accent: 220 14% 96%;
  --border: 220 13% 91%;
}

Strong Liquid Glass navbar: rgba(255,255,255,0.3), blur(50px),
rounded-[16px], outer stroke rgba(0,0,0,0.1), inner highlight
inset 0 4px 4px rgba(255,255,255,0.25).

Hero layout: 2-column grid on lg+.
Left: Social proof badge ("Trusted by 2,400+ brands"), H1, subtext, CTA.
Right: Dashboard preview (coded in React, NOT a screenshot).

H1: "See every sale before your competitors do."
text-4xl md:text-5xl lg:text-6xl xl:text-7xl, Fustat Bold,
tracking-[-0.02em], leading-[1.1].

Subtext: "Real-time analytics that turn raw data into revenue decisions.
Track what matters, ignore what doesn't."

Primary CTA: "Start Free Trial" — bg-primary text-white rounded-[16px]
px-8 py-4, inner highlight, hover:scale-[1.02].
Secondary CTA: "Watch Demo" — ghost button, liquid-glass border.

Sections: Hero → Logo bar → Features (3 cards) → Dashboard deep-dive →
Social proof → CTA repeat.

Animations: fade-rise entrance (0/200/400ms stagger).
GSAP ScrollTrigger for section reveals (y:60, opacity:0, power2.out).

DO NOT:
- No dark theme
- No decorative blobs or gradients behind content
- No rounded-full buttons (use rounded-[16px])
- No stock dashboard screenshots (code it in React)
- No 3-column equal card grid (use asymmetric layout)
```

### Final Output
A complete Next.js 15 SaaS landing page with:
- Strong liquid glass navbar
- 2-column hero with coded dashboard preview (not an image)
- Logo bar with 5 grayscale company logos
- Asymmetric feature cards with hover effects
- Dashboard deep-dive section with scroll-triggered reveals
- Social proof with quotes and headshots
- Repeated CTA section
- All responsive, SEO complete, `npm run build` passes
