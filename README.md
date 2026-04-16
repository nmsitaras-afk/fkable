# fkable

Premium landing page builder for Claude Code. Raw prompt + reference images in, deployed-ready Next.js landing page out.

Built on Lovable's execution discipline, Manus's observation logging, ICM's 5-layer architecture, and Viktor Oddy's precision prompting methodology.

## What it does

1. You give it a one-liner ("Build a meditation app landing page") + 5-8 design reference images
2. It researches your niche with 5 parallel agents
3. Extracts a design language from your reference images (colors, typography, effects → HSL tokens)
4. Transforms your raw prompt into a Viktor Oddy-level expert prompt (the "DNA Translation")
5. Generates all website images via Imagen 4.0 Ultra
6. Creates a hero video via fal.ai (autoplay or scroll-controlled)
7. Builds the entire landing page with GSAP scroll animations, Lenis smooth scroll, world-class copy
8. Visually verifies at 3 viewports (desktop, tablet, mobile)

## Tech Stack (what gets built)

- Next.js 15 + App Router + TypeScript
- Tailwind CSS v4 + shadcn/ui
- GSAP + ScrollTrigger + SplitText
- Lenis smooth scroll
- Framer Motion micro-interactions
- SEO-optimized (metadata, JSON-LD, semantic HTML)

## Prerequisites

- [Claude Code](https://claude.ai/claude-code) installed
- `GEMINI_API_KEY` environment variable (for Imagen 4.0 image generation)
- fal.ai MCP configured (optional, for video generation)
- Node.js (for hooks)
- jq (for install script)

## Install

```bash
git clone https://github.com/nikositaras/fkable.git
cd fkable
bash install.sh
```

This will:
- Symlink the skill to `~/.claude/skills/fkable/`
- Register 9 enforcement hooks in `~/.claude/hooks/hooks.json`
- Check for required environment variables

## Usage

In Claude Code, type:

```
/fkable
```

Then provide your prompt:

```
Build a meditation app landing page for "Stillness" —
a mindfulness platform for busy professionals.
Dark theme, minimal, cinematic.
```

Drop 5-8 reference images for design direction (Pinterest board screenshots, Dribbble shots, etc.).

The skill handles everything else autonomously. You'll only be asked about:
1. Hero video description (if not in your prompt)
2. Video model preference (Seedance 2 or Veo)
3. Playback mode (autoplay or scroll-controlled)

## How it works

### 7-Phase Pipeline

| Phase | What happens |
|-------|-------------|
| 0: Intent Capture | Parse prompt, accept images, create `.fkable/` |
| 1: Research Sprint | 5 parallel agents research your niche |
| 2: DNA Translation | Transform raw prompt → expert-level enhanced prompt |
| 3: Asset Generation | Generate all images via Imagen 4.0 Ultra |
| 4: Video Generation | Create hero video via fal.ai |
| 5: Code Generation | Build the landing page (Manus execution discipline) |
| 6: Visual Verification | Playwright screenshots at 3 viewports |
| 7: Completion Gate | Final quality checks |

### 9 Enforcement Hooks

Hooks activate when `.fkable/` exists and enforce execution discipline:

- **Phase Gate** — No code until context, plan, and todo exist
- **Re-read Enforcer** — No editing files you haven't read
- **Design Gate** — No components until design language is extracted
- **Asset Gate** — No components referencing images that don't exist yet
- **Observation Enforcer** — Log what happened, not just checkmarks
- **Completion Guard** — Can't stop until all steps are done

### 11 Reference Files

Layer 3 knowledge loaded on-demand per pipeline phase (never all at once):

- `prompt-anatomy.md` — Viktor Oddy's 10-section prompt format
- `design-language-extraction.md` — How to analyze images → HSL tokens
- `tech-stack.md` — The definitive premium stack with setup patterns
- `copy-mastery.md` — Harry Dry's frameworks for landing page copy
- `animation-patterns.md` — GSAP + Lenis + Motion patterns
- `image-gen-prompting.md` — Imagen prompt templates by asset type
- `video-gen-pipeline.md` — fal.ai video generation workflow
- `scroll-video-frames.md` — GSAP canvas + ScrollTrigger frame sequence
- `seo-checklist.md` — Next.js SEO requirements
- `niche-research-protocol.md` — 5-agent research sprint protocol
- `creator-dna.md` — Top creators' patterns + anti-slop rules

## Uninstall

```bash
bash ~/.claude/skills/fkable/uninstall.sh
```

## Credits

Built on research from:
- **Viktor Oddy** ([@viktoroddy](https://x.com/viktoroddy)) — Prompt anatomy, MotionSites.ai
- **Harry Dry** — Copywriting frameworks, Marketing Examples
- **darkroom.engineering** — Lenis smooth scroll
- **GreenSock/Webflow** — GSAP (now 100% free)
- **shadcn** — Component architecture
- **Rauno Freiberg, Emil Kowalski, Dennis Snellenberg, Olivier Larose** — Design engineering patterns

## License

MIT
