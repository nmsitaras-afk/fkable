# fkable

**One prompt. Five reference images. A landing page that looks like a studio built it.**

Most AI-generated sites look AI-generated. Same purple gradients. Same "Elevate your workflow" copy. Same 3-column card grid with uniform shadows. fkable exists because that's not good enough.

You type one sentence. You drop a few screenshots from sites you like. fkable researches your vertical, extracts a design language from your images down to exact HSL tokens, writes copy using frameworks from the best in the business, generates every image, creates a hero video, and builds the entire page with scroll animations that would cost $15k from a studio.

The output is a production-ready Next.js 15 app. Not a prototype. Not a wireframe. A real site that passes `npm run build` and looks right at 1440px, 768px, and 375px.

## What happens when you run it

| Phase | What it does |
|-------|-------------|
| 0 | Parses your prompt, inventories your reference images |
| 1 | 5 parallel agents research your niche, competitors, copy patterns, and plan every asset |
| 2 | Transforms your one-liner into a 200-line expert prompt with exact colors, fonts, spacing, animations |
| 3 | Generates all website images via Imagen 4.0 Ultra (hero, sections, product shots, avatars) |
| 4 | Creates a hero video via fal.ai -- autoplay loop or scroll-controlled frame sequence |
| 5 | Builds the full landing page with GSAP scroll reveals, Lenis smooth scroll, responsive at 3 viewports |
| 6 | Screenshots every viewport, reads them, fixes issues, re-screenshots until it's right |

You make 3 decisions total: hero video description, video model, and playback mode. Everything else is autonomous.

## The stack it builds

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- GSAP + ScrollTrigger + SplitText (100% free since Webflow acquisition)
- Lenis smooth scroll (the same library behind GTA VI, Microsoft Design, Shopify)
- Framer Motion micro-interactions
- SEO-complete: metadata, JSON-LD, semantic HTML, OpenGraph

## Before you install

- [Claude Code](https://claude.ai/claude-code) installed and running
- `GEMINI_API_KEY` environment variable set (for Imagen 4.0 image generation)
- fal.ai MCP configured (optional -- for video generation)
- ffmpeg installed (optional -- required only for scroll-controlled video mode)
- Node.js and jq installed

## Install

```bash
git clone https://github.com/nmsitaras-afk/fkable.git
cd fkable
bash install.sh
```

The installer symlinks the skill into Claude Code, registers 9 enforcement hooks, and checks your environment. Takes about 5 seconds.

## Use it

In Claude Code:

```
/fkable
```

Then tell it what you want:

```
Landing page for "Prism" -- a real-time analytics dashboard for e-commerce.
Light theme, clean, data-forward. Show a dashboard preview in the hero.
```

Drop 5-8 reference images for design direction. Pinterest screenshots, Dribbble shots, sites you admire -- whatever communicates the visual feel you're after.

## What the 9 hooks enforce

fkable doesn't just generate code. It enforces a build discipline that prevents the shortcuts AI agents usually take:

- **Phase Gate** -- No code gets written until context, plan, and todo exist
- **Re-read Enforcer** -- Can't edit a file you haven't read this session
- **Design Gate** -- No components until the design language is extracted from your images
- **Asset Gate** -- No components that reference images that don't exist yet
- **Observation Enforcer** -- Every action gets logged with what actually happened, not just a checkmark
- **Completion Guard** -- Can't mark done until every step passes with real observations

## What it knows

11 reference files loaded on-demand (never all at once) per pipeline phase:

| Reference | What it contains |
|-----------|-----------------|
| `prompt-anatomy.md` | The 10-section expert prompt template -- reverse-engineered from 8 real prompts by Viktor Oddy |
| `design-language-extraction.md` | How to analyze reference images and extract HSL tokens, typography mood, effects |
| `tech-stack.md` | Exact install commands, GSAP plugin setup, Lenis provider, next/font loading |
| `copy-mastery.md` | Harry Dry's 3 Laws + 12 Rules + Zoom-In Technique for copy that converts |
| `animation-patterns.md` | GSAP ScrollTrigger reveals, SplitText heading animations, Lenis integration, timing constants |
| `image-gen-prompting.md` | Imagen prompt templates by asset type, aspect ratios, quality modifiers |
| `video-gen-pipeline.md` | fal.ai workflow for autoplay MP4 or scroll-controlled frame sequences |
| `scroll-video-frames.md` | GSAP canvas + ScrollTrigger component for Apple-style scroll video |
| `seo-checklist.md` | Next.js metadata API, JSON-LD, 16-point checklist |
| `niche-research-protocol.md` | 5-agent parallel research sprint protocol |
| `creator-dna.md` | Top creator patterns + 10 anti-slop bans |

## Examples

See what goes in and what comes out:

- [`examples/meditation-app.md`](examples/meditation-app.md) -- Dark, cinematic, serif typography, video hero
- [`examples/saas-analytics.md`](examples/saas-analytics.md) -- Light, data-forward, coded dashboard preview

## Uninstall

```bash
bash ~/.claude/skills/fkable/uninstall.sh
```

Removes all hooks and the symlink. Your projects are untouched.

## Credits

Built on research from people who've spent years figuring out what makes websites convert:

- **Viktor Oddy** ([@viktoroddy](https://x.com/viktoroddy)) -- Precision prompting methodology, MotionSites.ai
- **Harry Dry** -- Copywriting frameworks that actually work, Marketing Examples
- **darkroom.engineering** -- Lenis smooth scroll
- **GreenSock / Webflow** -- GSAP, now free for everyone
- **shadcn** -- Component architecture done right
- **Rauno Freiberg, Emil Kowalski, Dennis Snellenberg, Olivier Larose** -- The design engineers who set the bar

## License

MIT
