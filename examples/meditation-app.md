# Example: Meditation App Landing Page

## Raw User Prompt

```
Build a meditation app landing page for "Stillness" — a mindfulness platform
for busy professionals. Dark theme, minimal, cinematic.
```

## Reference Images (5)

User drops 5 images from a Pinterest board of zen/minimal dark-themed websites:
- Dark gradient backgrounds with soft glow
- Serif typography with generous whitespace
- Muted earth tones (warm grays, soft gold accents)
- Glassmorphic cards on dark backgrounds
- Cinematic photography of nature (mountains, water, sky)

## What fkable Produces

### Phase 1 Output: Research
- Top meditation apps: Calm, Headspace, Insight Timer, Balance
- Positioning language: "quiet", "intentional", "space", "breathe", "present"
- Copy patterns: benefit-first ("Find your calm in 5 minutes"), not feature-first

### Phase 2 Output: Enhanced Prompt (excerpt)

```
Build a single-page landing page for "Stillness" — a mindfulness platform
for busy professionals.

Tech Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 +
shadcn/ui + GSAP + Lenis + Framer Motion. Icons: lucide-react.

Fonts:
- Display: Instrument Serif (400) — headings, logo
- Body: Inter (400, 500) — nav, descriptions
Load via next/font with CSS variable injection.

:root {
  --background: 220 20% 6%;
  --foreground: 40 10% 92%;
  --muted-foreground: 220 8% 55%;
  --primary: 42 60% 65%;
  --secondary: 220 15% 12%;
  --accent: 220 15% 12%;
  --border: 220 12% 18%;
}

Liquid glass: rgba(255,255,255,0.01), blur(4px), gradient ::before border.

Hero H1: "Find the silence between thoughts."
"silence" and "between thoughts." in --muted-foreground (em tags, not italic).
text-5xl md:text-7xl lg:text-8xl, tracking-[-2.46px], leading-[0.95],
max-w-5xl, Instrument Serif.

Subtext: "Five minutes of stillness can reshape your entire day.
Built for minds that never stop moving."

CTA: "Begin Your Practice" — liquid-glass rounded-full px-14 py-5

Background: Cinematic hero video (slow ambient mountain fog), autoplay loop.

DO NOT:
- No purple gradients
- No decorative blobs
- No bright neon accents
- No stock photo aesthetic in generated images
- No busy animations (everything slow, intentional)
```

### Phase 3: Generated Images
- Hero: Cinematic mountain landscape at dawn, fog rolling through valleys (16:9)
- Section 2: Abstract warm gradient, gold to deep charcoal (16:9)
- Feature icons: Minimal line icons for timer, breath, journal (1:1 each)
- Social proof: 3 professional headshots (1:1 each)

### Phase 4: Hero Video
- Source: Best hero mountain image → animated via Seedance 2
- Prompt: "Fixed camera, locked lens, ultra slow fog drift through mountain valley,
  gentle light shift from warm gold to soft blue, cinematic 4K"
- Mode: Autoplay loop with requestAnimationFrame fade

### Final Output
A complete Next.js 15 landing page with:
- Liquid glass navbar with "Stillness" logo
- Full-viewport hero with video background + fade-rise text animation
- 3-section layout: Hero → Features → Social Proof + CTA
- GSAP ScrollTrigger reveals on each section
- Lenis smooth scroll
- All images AI-generated, no placeholders
- Responsive at 1440/768/375
- SEO complete (metadata, JSON-LD, semantic HTML)
- `npm run build` passes
