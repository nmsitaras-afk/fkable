# Creator DNA

> Top creators' patterns and the anti-slop engineering system.

## Viktor Oddy Pattern (Precision Prompting)

- Every value is exact: `rgba(255,255,255,0.01)`, `18px`, `hsl(220 14% 10%)`, `0.8s ease-out`
- 10 small prompts > 1 monolithic prompt (each prompt handles one section or concern)
- Screenshot sections, feed back to model for refinement (visual feedback loop)
- Design tokens BEFORE layout. Always. Never pick colors during component creation.
- Stack: Next.js 15 + App Router + TS + Tailwind + shadcn/ui + GSAP + Lenis + Framer Motion + hls.js (Oddy's original stack was Vite-based; fkable adapts his methodology to Next.js)

## Harry Dry Pattern (Copy That Converts)

- 3 Laws: visualizable, falsifiable, uniquely yours (see copy-mastery.md)
- Zoom-In: "We help businesses" --> "We turned a 2-person bakery into a 50-store chain"
- Title + Subtitle + Visual + Social Proof + CTA (5-part formula)
- Write copy in context (Figma or the actual page), never in a plain text doc

## Linear/Vercel/Apple Design Pattern (Premium SaaS)

- Dark-first aesthetics (off-black `zinc-950`, never pure `#000000`)
- Monochrome base with single accent color (one hue family maximum)
- Generous whitespace (sections breathe -- `py-24` minimum between sections)
- Typography as hero (massive display type, tight tracking like `-0.04em`)
- Motion as identity (scroll reveals define the brand feel)

## Premium Effects Catalog

| Effect | When to Use | CSS Pattern |
|--------|-------------|-------------|
| Liquid Glass (dark) | Dark bg cards, nav | `rgba(255,255,255,0.01)` + `blur(4px)` + gradient border |
| Liquid Glass (light) | Light bg surfaces | `rgba(255,255,255,0.3)` + `blur(50px)` + strong border |
| Gradient Mesh | Hero backgrounds | Blurred ellipses with absolute positioning, mix-blend-mode |
| Glow | Accent elements | `box-shadow` with primary color at 30% opacity |
| Grain/Noise | Texture overlay | SVG turbulence filter, fixed position, `pointer-events-none`, z-50 |
| Text Gradient | Hero headlines | `bg-clip-text`, `text-transparent`, `bg-gradient-to-r` |

## Typography Pairing Rules

| Mood | Display Font | Body Font |
|------|-------------|-----------|
| Elegant/Editorial | Instrument Serif | Inter |
| Bold/Impact | Anton or Fustat Bold | Inter or system mono |
| Modern/Clean | General Sans | Inter |
| Technical/Data | Space Grotesk | JetBrains Mono |

Load display fonts via `next/font/google` or `next/font/local`. Body font Inter is always loaded via `next/font/google`.

## Anti-Slop Bans

Apply to ALL fkable output. Zero tolerance.

1. No purple-to-blue gradients (universal AI slop signature)
2. No Inter or Roboto for display/headline text (body only)
3. No decorative blobs or random radial gradients with no purpose
4. No emojis anywhere on the page
5. No `h-screen` (use `min-h-[100dvh]` for full-viewport sections)
6. No pure `#000000` black (use off-black like `zinc-950` or `hsl(0 0% 4%)`)
7. No 3-column equal card grids with uniform shadows (the most generic layout possible)
8. No AI copywriting cliches ("Elevate", "Seamless", "Unleash", "Revolutionary", "Next-Gen")
9. No placeholder images or Lorem ipsum (generate every asset, write every word)
10. No `window.addEventListener("scroll")` (use GSAP ScrollTrigger or Lenis)
