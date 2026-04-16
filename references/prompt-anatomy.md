# Prompt Anatomy

> Layer 3 reference. Loaded during Phase 2 (Prompt Enhancement / DNA Translation).

The 10-section format below is reverse-engineered from 8+ Viktor Oddy prompts. Every section is mandatory. The enhanced prompt is written to `.fkable/enhanced-prompt.md` and becomes the single source of truth for Phase 5 code generation.

Replace all `{{PLACEHOLDER}}` markers with values from `.fkable/context.md`, `.fkable/research.md`, and `.fkable/design-language.md`.

---

## Template

### SECTION 1: Opening Declaration

```
Create a single-page premium landing page called "{{BRAND}}" with {{SECTION_COUNT}} sections.
{{ONE_SENTENCE_VISUAL_IDENTITY}}
```

The opening sentence must convey scope (single page vs multi-page), brand name, section count, and the dominant visual mood in one breath. No preamble.

### SECTION 2: Tech Stack

```
Tech Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui + GSAP + Lenis + Framer Motion
Icons: lucide-react
```

Always identical. Never deviate. This is the fkable standard stack.

### SECTION 3: Font System

```
Fonts:
- Display: {{DISPLAY_FONT}} ({{DISPLAY_WEIGHTS}}) — for headings, logo, hero text
- Body: {{BODY_FONT}} ({{BODY_WEIGHTS}}) — for navigation, descriptions, body text, UI elements
Load via next/font with CSS variable injection: --font-display, --font-body.
```

Values come from `design-language.md` Typography section. Always specify exact weights. Always specify what each font is used for.

### SECTION 4: Color Palette

```css
:root {
  --background: {{BG_HSL}};
  --foreground: {{FG_HSL}};
  --muted-foreground: {{MUTED_FG_HSL}};
  --primary: {{PRIMARY_HSL}};
  --primary-foreground: {{PRIMARY_FG_HSL}};
  --card: {{CARD_HSL}};
  --border: {{BORDER_HSL}};
  --destructive: {{DESTRUCTIVE_HSL}};
}
```

All values in HSL space-separated format. Sourced directly from `design-language.md` Colors section. No raw hex or rgb anywhere in the prompt.

### SECTION 5: Global Effects

```
Global Effects:
{{GLASS_VARIANT_CSS}}

{{OPTIONAL_GRAIN_OVERLAY}}

{{OPTIONAL_GRADIENT_TOKENS}}
```

Include the full CSS class definition for the selected liquid-glass variant. Example for variant 1:

```css
.liquid-glass {
  background: rgba(255, 255, 255, 0.01);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
```

If grain is specified, include the SVG filter markup. If no effects, write: "No global effects. Clean design — typography and spacing carry the aesthetic."

### SECTION 6: Video Background

```
Hero Video:
- Source: {{VIDEO_URL_OR_PATH}}
- Position: fixed / absolute, cover, center
- Attributes: autoplay, muted, loop, playsInline, preload="metadata"
- Overlay: {{YES_WITH_CSS | NO}}
- CSS filter: {{FILTER_STRING | none}}
- Playback: {{autoplay-loop | scroll-controlled}}
```

Every field must have an explicit value. If no video, write: "No hero video. Use static background with {{FALLBACK_STRATEGY}}."

### SECTION 7: Navigation

```
Navigation:
- Layout: left ({{LOGO_TEXT_OR_IMAGE}}) / center ({{NAV_LINKS}}) / right ({{CTA_LABEL}})
- Responsive: hamburger below {{BREAKPOINT}}px
- Effect: {{liquid-glass | solid | transparent}}
- Position: fixed top, z-50
- Transition: {{SCROLL_BEHAVIOR}} (e.g., "solid bg after 100px scroll")
```

Specify exact link labels, CTA text, and responsive breakpoint. The nav is always the first component built after the design system.

### SECTION 8: Hero Content

```
Hero:
- H1: "{{HEADLINE}}"
  - Responsive: text-{{MOBILE_SIZE}} md:text-{{TABLET_SIZE}} lg:text-{{DESKTOP_SIZE}}
  - Tracking: tracking-{{VALUE}} (e.g., tracking-tighter)
  - Leading: leading-{{VALUE}} (e.g., leading-[0.9])
  - Emphasis: wrap "{{EMPHASIS_WORDS}}" in <span> with {{EMPHASIS_STYLE}}
- Subtext: "{{SUBTEXT}}"
  - Style: text-{{SIZE}} text-muted-foreground max-w-{{WIDTH}}
- CTA: {{PRIMARY_CTA_LABEL}} (primary) + {{SECONDARY_CTA_LABEL}} (outline/ghost)
- Layout: {{centered | two-column | bottom-aligned}}
- Vertical position: {{top-third | center | bottom-third}}
```

All copy must be final — no placeholders, no Lorem ipsum. Apply Harry Dry's 3 Laws: visualizable, falsifiable, uniquely the brand's. See `copy-mastery.md`.

### SECTION 9: Animations

```
Animations:
- Entrance tier: {{1_FADE_RISE | 2_CHARACTER_REVEAL | 3_STATIC}}
- Stagger: {{STAGGER_MS}}ms between elements, {{CHAR_STAGGER_MS}}ms between characters
- Hero entrance: {{ANIMATION_DESCRIPTION}}
- Section reveals: ScrollTrigger, trigger at {{TRIGGER_POINT}}, scrub: {{true|false}}
- Hover states: {{HOVER_DESCRIPTION}}
- Timing: duration {{DURATION}}s, ease "{{EASE_STRING}}"
```

All timing values must be explicit constants. Never use GSAP defaults. Typical values: duration 0.8-1.2s, ease "power3.out", stagger 200ms elements / 30ms characters, trigger "top 85%".

### SECTION 10: Explicit Constraints

```
DO NOT:
1. {{CONSTRAINT_1}}
2. {{CONSTRAINT_2}}
3. {{CONSTRAINT_3}}
4. {{CONSTRAINT_4}}
5. {{CONSTRAINT_5}}
...
```

Minimum 5 constraints. These target common AI generation defaults. Standard set (customize per project):

1. Do NOT use purple/violet gradients or any color outside the defined palette
2. Do NOT add decorative blobs, orbs, or floating geometric shapes
3. Do NOT use Inter, system-ui, or any sans-serif for display headings (use the specified display font)
4. Do NOT use emojis anywhere in the UI
5. Do NOT use `h-screen` for section heights (use `min-h-svh` or padding-based height)
6. Do NOT create 3-column card grid layouts (use asymmetric or staggered layouts)
7. Do NOT add stock photography placeholders — every image must be generated or specified
8. Do NOT use default shadcn/ui colors — all colors come from the HSL palette above
9. Do NOT use opacity below 0.6 for any readable text
10. Do NOT center all text — mix left-aligned and centered based on section purpose

---

## Usage

During Phase 2, populate every placeholder by cross-referencing:
- `.fkable/context.md` for brand, intent, section structure
- `.fkable/research.md` for copy, competitor insights, niche language
- `.fkable/design-language.md` for colors, fonts, effects, spacing

The completed prompt is written to `.fkable/enhanced-prompt.md` and must be self-contained — a developer reading only that file should be able to build the entire page without referencing any other `.fkable/` artifact.
