# Animation Patterns

> All animation patterns for premium landing pages.

## Entrance Animation Tiers

- **Tier 1: Fade-Rise** (default) -- opacity 0->1, translateY(24px->0), 0.8s ease-out, 200ms stagger between siblings
- **Tier 2: Character Reveal** (hero only) -- per-character translateX(-18px->0), 30ms stagger, 500ms duration per char
- **Tier 3: Static** (video-heavy pages) -- no entrance animations, rely on video motion entirely

Pick ONE tier per page. Do not mix Tier 1 and Tier 2 on the same page.

## Fade-Rise CSS (Copy-Paste Ready)

```css
@keyframes fade-rise {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-rise { animation: fade-rise 0.8s ease-out forwards; }
.animate-fade-rise-1 { animation: fade-rise 0.8s ease-out 0.2s forwards; opacity: 0; }
.animate-fade-rise-2 { animation: fade-rise 0.8s ease-out 0.4s forwards; opacity: 0; }
.animate-fade-rise-3 { animation: fade-rise 0.8s ease-out 0.6s forwards; opacity: 0; }
.animate-fade-rise-4 { animation: fade-rise 0.8s ease-out 0.8s forwards; opacity: 0; }
```

## GSAP ScrollTrigger Section Reveals

Standard reveal for every below-fold section:

```js
gsap.from(element, {
  y: 60,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: element,
    start: "top 85%",
    toggleActions: "play none none none",
  },
});
```

Batch reveal for card grids (stagger children):

```js
gsap.from(container.children, {
  y: 40,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out",
  stagger: 0.15,
  scrollTrigger: {
    trigger: container,
    start: "top 80%",
    toggleActions: "play none none none",
  },
});
```

## GSAP SplitText Heading Reveals

```js
const split = new SplitText(heading, { type: "chars,words,lines" });
gsap.from(split.chars, {
  y: 40,
  opacity: 0,
  duration: 0.6,
  ease: "power2.out",
  stagger: 0.04,
  scrollTrigger: {
    trigger: heading,
    start: "top 80%",
  },
});
```

Cleanup on unmount (required in React):

```js
return () => split.revert();
```

## Lenis + GSAP Integration

Smooth scroll provider wrapping the app:

```tsx
"use client";
import { ReactLenis } from "lenis/react";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothTouch: false }}>
      {children}
    </ReactLenis>
  );
}
```

Connect Lenis to GSAP ScrollTrigger (in layout or provider):

```tsx
import { useLenis } from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

useLenis(() => {
  ScrollTrigger.update();
});
```

## Motion Micro-Interactions (Framer Motion)

Button hover:
```tsx
<motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
```

Card hover:
```tsx
<motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
```

Link underline (CSS, not Motion):
```css
.link-underline::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s ease;
}
.link-underline:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
```

## Timing Constants

| Animation | Duration | Easing | Delay Pattern |
|-----------|----------|--------|---------------|
| Fade-rise | 0.8s | ease-out | 0, 200ms, 400ms, 600ms |
| Character reveal | 500ms each | ease-out | 30ms per char |
| ScrollTrigger section | 1s | power2.out | per-element (no stagger) |
| ScrollTrigger cards | 0.8s | power2.out | 150ms stagger |
| SplitText chars | 0.6s | power2.out | 40ms stagger |
| Hover scale | 200ms | default spring | immediate |
| Link underline | 300ms | ease | immediate |
| Video fade | 500ms | linear | at start/end |
| Lenis lerp | 0.1 | -- | continuous |

## Rules

- NEVER use `window.addEventListener("scroll")` -- use GSAP ScrollTrigger or Lenis
- NEVER animate layout properties (width, height, top, left) -- use transform and opacity only
- ALWAYS set `opacity: 0` on elements that will fade in (prevents flash of unstyled content)
- ALWAYS clean up SplitText instances on unmount
- ALWAYS register GSAP plugins at module scope, not inside effects
