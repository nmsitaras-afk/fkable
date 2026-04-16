# Design Language Extraction

> Layer 3 reference. Loaded during Phase 1 (Parallel Research Sprint).

## Image Analysis Protocol

For each reference image provided by the user:

1. **Read the image** using the Read tool (multimodal capability)
2. Extract in a single pass:
   - **Dominant colors**: background, foreground, primary accent (convert to HSL)
   - **Secondary colors**: muted text, borders, surface tones (convert to HSL)
   - **Typography mood**: serif / sans-serif / display / monospace
   - **Weight impression**: light (thin strokes, airy) / regular / bold (heavy, impactful)
   - **Spacing rhythm**: tight (dense, editorial) / balanced (standard) / airy (lots of whitespace)
   - **Effect patterns**: glassmorphism, gradient mesh, glow/bloom, grain/noise, parallax depth layers, hard shadows, none
   - **Overall mood**: dark/light, warm/cool, minimal/rich, corporate/creative

3. After analyzing all images, synthesize a unified design language (majority rules, with the strongest image as tiebreaker).

## Color Extraction to HSL Tokens

Convert every extracted color to HSL space-separated format for shadcn/ui compatibility.

| Role | CSS Variable | Source |
|------|-------------|--------|
| Page background | `--background` | Dominant bg across images |
| Primary text | `--foreground` | Main text color |
| Accent / CTA | `--primary` | Most prominent accent color |
| Primary on accent | `--primary-foreground` | Text color on primary bg |
| Muted text | `--muted-foreground` | Secondary/caption text |
| Card/surface | `--card` | Panel/card background |
| Border/separator | `--border` | Divider lines, subtle edges |
| Destructive | `--destructive` | Error/warning (default: 0 84% 60%) |

Format: `H S% L%` (no commas, no `hsl()` wrapper). Example: `210 40% 98%`

Use in CSS: `hsl(var(--background))` or with opacity: `hsl(var(--primary) / 0.8)`

## Typography Direction

Map the detected mood to a font pairing. Always one display font + one body font.

| Mood | Display Font | Body Font | Weights |
|------|-------------|-----------|---------|
| Elegant / editorial | Instrument Serif | Inter | 400 display, 400-500 body |
| Warm / approachable | Fustat | Inter | 400-500 display, 400 body |
| Modern / geometric | General Sans | Inter | 500-600 display, 400 body |
| Bold / impactful | Anton | system-ui monospace | 400 display, 400 body |
| Technical / precise | JetBrains Mono | Inter | 400 display, 400 body |
| Luxury / fashion | Cormorant Garamond | Outfit | 300-400 display, 300-400 body |

Weight rules:
- Display headings: never exceed 600. Premium = restraint.
- Body text: 400 default, 500 for emphasis only.
- If the reference images show thin/light typography, use 300-400 for display.

## Effect Direction

| Detected Pattern | Action |
|-----------------|--------|
| Dark bg + glassmorphism | Liquid-glass variant 1: `rgba(255,255,255,0.01)` bg, `blur(4px)`, `1px solid rgba(255,255,255,0.05)` |
| Dark bg + need readability | Liquid-glass variant 2: `rgba(0,0,0,0.4)` bg, `blur(4px)`, `1px solid rgba(255,255,255,0.08)` |
| Light bg + glassmorphism | Liquid-glass variant 3: `rgba(255,255,255,0.3)` bg, `blur(50px)`, `1px solid rgba(0,0,0,0.05)` |
| Gradient/glow detected | Define `--gradient-start` and `--gradient-end` HSL tokens. Use as `background: linear-gradient(...)` |
| Grain/noise detected | Add SVG turbulence overlay: `<filter><feTurbulence baseFrequency="0.65" numOctaves="3"/></filter>` at 4-8% opacity |
| No effects detected | Clean/flat design. No glass, no overlays. Let spacing and typography carry the design. |

## Output Format

Write to `.fkable/design-language.md`:

```markdown
# Design Language

## Mood
[dark|light] / [warm|cool] / [minimal|rich] / [corporate|creative]

## Colors (HSL)
--background: H S% L%
--foreground: H S% L%
--muted-foreground: H S% L%
--primary: H S% L%
--primary-foreground: H S% L%
--card: H S% L%
--border: H S% L%
--destructive: 0 84% 60%

## Typography
Display: [font name] ([weights])
Body: [font name] ([weights])

## Effects
Glass variant: [1|2|3|none]
Gradient: [CSS gradient string or "none"]
Grain: [yes at N% opacity | no]

## Spacing
Rhythm: [tight|balanced|airy]
Section padding: [tight: 4rem | balanced: 6rem | airy: 8rem]
```
