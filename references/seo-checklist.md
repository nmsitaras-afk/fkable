# SEO & Accessibility Checklist

> SEO and accessibility requirements for Next.js landing pages.

## Metadata (Next.js App Router)

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: "[Brand] -- [Value Proposition]", // <60 chars
  description: "[What you do] for [who]. [Key benefit].", // <160 chars
  openGraph: {
    title: "[Brand] -- [Value Proposition]",
    description: "[Description]",
    type: "website",
    url: "[URL]",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "[Brand]",
    description: "[Description]",
  },
  robots: { index: true, follow: true },
};
```

## Semantic HTML Structure

```html
<header> -- navbar
<main> -- page content
  <section> -- each content block
    <h1> -- single per page, matches page intent, includes main keyword
    <h2> -- section headings (one per section)
    <h3> -- subsection headings (optional)
  </section>
</main>
<footer> -- footer with links, legal, secondary CTA
```

## JSON-LD Structured Data

```tsx
// app/layout.tsx or page.tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage", // or "Organization", "Product", "SoftwareApplication"
      name: "[Brand]",
      description: "[Description]",
      url: "[URL]",
    }),
  }}
/>
```

## Checklist

- [ ] Single `<h1>` with main keyword (never more than one)
- [ ] All `<img>` have descriptive `alt` text (not "image" or empty string)
- [ ] JSON-LD structured data present (Organization or WebPage minimum)
- [ ] Canonical URL set
- [ ] OG image exists at `/public/og-image.png` (1200x630)
- [ ] Twitter Card meta tags present
- [ ] Viewport meta tag present (automatic in Next.js)
- [ ] `next/image` used for ALL images (AVIF/WebP auto-conversion, responsive srcset)
- [ ] `priority` prop on hero image only (all others lazy-loaded by default)
- [ ] Font display swap enabled (automatic with `next/font`)
- [ ] Semantic HTML used throughout (header, main, section, footer, nav)
- [ ] Mobile-responsive at 375px minimum (test explicitly)
- [ ] No orphaned pages (every section reachable via navigation)
- [ ] Title tag under 60 characters
- [ ] Meta description under 160 characters
- [ ] No duplicate meta tags

## Accessibility Baseline

- [ ] All images have descriptive alt text (not "image" or "photo")
- [ ] Color contrast passes WCAG AA (4.5:1 body text, 3:1 large text)
- [ ] All interactive elements keyboard-focusable with visible focus ring
- [ ] Semantic HTML used (nav, main, section, article, footer)
- [ ] No information conveyed by color alone
- [ ] Skip-to-content link present as first focusable element
- [ ] ARIA labels on icon-only buttons (e.g., mobile menu toggle)
