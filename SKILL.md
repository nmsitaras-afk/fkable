---
name: fkable
description: >-
  Premium landing page builder. Raw prompt + reference images in,
  deployed-ready Next.js landing page out. AI-generated images, hero video,
  world-class copy, scroll animations, responsive design. 7-phase pipeline
  with 9 hook-enforced execution discipline.
origin: custom
---

# fkable -- Premium Landing Page Builder

Raw intent + reference images in, deployed-ready Next.js landing page out. fkable extracts design language from reference images multimodally, runs a 5-agent parallel research sprint, translates everything into an expert-level prompt (Viktor Oddy anatomy), generates all visual assets via /imagen, produces hero video via fal.ai, writes world-class copy using Harry Dry frameworks, and builds the entire page with GSAP scroll animations, Lenis smooth scroll, and responsive polish at 3 viewports. 7-phase pipeline. 9 hook-enforced gates. No generic templates. No AI slop.

---

## THE #1 RULE: BUILD, DON'T ASK

This is an autonomous execution skill. The user gives you a prompt and reference images. You:

1. Plan internally (do NOT present for approval)
2. Research, extract, generate, build -- the full pipeline
3. Report back with the finished, verified landing page

**NEVER ask clarifying questions** beyond the 5 defined decision points below.
Make reasonable decisions and move forward. Note assumptions in `.fkable/context.md`.

**NEVER stop mid-execution to chat.** Every response must include tool calls
that advance the build. The completion guard hook blocks you if you try
to talk without doing.

**NEVER present a plan for approval.** Internal planning only. Write it and execute.

---

## USER DECISION POINTS

The skill asks the user exactly 5 times. No more.

| # | When | Question | Default if no answer |
|---|------|----------|---------------------|
| 1 | Start | Raw prompt + reference images (user provides these unprompted) | N/A -- required input |
| 2 | Phase 4 | Video provider: fal.ai Seedance 2 or Veo? | Seedance 2 |
| 3 | Phase 4 | Video description (if not already in the original prompt) | Derive from hero image + brand mood |
| 4 | Phase 4 | Playback mode: autoplay loop or GSAP scroll-controlled frames? | Autoplay |
| 5 | End | Present final result: build output, screenshots, summary | N/A -- always presented |

Everything else is decided autonomously. If the user did not provide reference
images, proceed with niche research only and note it in context.md.

---

## ENFORCEMENT LAYER (9 Hooks)

### Activation

Create `.fkable/` at the start of every session. All hooks activate when this
directory exists. Delete it to deactivate: `rm -rf .fkable`

### Hooks

| # | Hook File | Lifecycle | Purpose |
|---|-----------|-----------|---------|
| 1 | `fkable-phase-gate.js` | PreToolUse: Edit\|Write\|Bash | Blocks file modifications until phase artifacts exist |
| 2 | `fkable-reread-enforcer.js` | PreToolUse: Edit | Blocks edits to files not Read in this session |
| 3 | `fkable-read-tracker.js` | PostToolUse: Read | Logs every Read call to `.fkable/.reads` (sync) |
| 4 | `fkable-observation-enforcer.js` | PostToolUse: Edit\|Write\|Bash | Reminds to log observation to todo.md after state changes |
| 5 | `fkable-action-tracker.js` | PostToolUse: * | Writes `.fkable/.acted` marker after every tool call |
| 6 | `fkable-completion-guard.js` | Stop | Blocks stop if unchecked steps or missing observations |
| 7 | `fkable-pre-compact.js` | PreCompact | Injects state reminder before context compaction |
| 8 | `fkable-design-gate.js` | PreToolUse: Write\|Edit | Blocks `.tsx`/`.ts`/`.css` in `src/`/`app/` unless `design-language.md` exists |
| 9 | `fkable-asset-gate.js` | PreToolUse: Write\|Edit | Blocks components that import images not yet on disk |

Hooks 1-7 are adapted from the manus/lovable protocol. Hooks 8-9 are novel
to fkable and enforce the design-first, assets-first pipeline ordering.

---

## PIPELINE (7 Phases)

### Phase 0: Intent Capture + Context Loading

**References to load:** none (this phase gathers raw input)

**Actions:**
1. Create `.fkable/` directory. Add to `.gitignore` if not present.
2. Parse user prompt: extract project name, vertical, brand voice, features
3. Inventory reference images: count, read each multimodally, note dominant aesthetics
4. If no reference images provided, note this -- proceed with research-only path
5. Write `.fkable/context.md`

**Output:** `.fkable/context.md`

```markdown
# Context: {project name}
## User Request
{exact prompt}
## Reference Images
{for each: filename, dominant colors, typography feel, mood, effects observed}
## Vertical
{industry/niche}
## Constraints
{anything discovered}
```

**Gate:** `.fkable/context.md` must exist before Phase 1.

---

### Phase 1: Parallel Research Sprint [5 AGENTS]

**References to load:** `niche-research-protocol.md`, `design-language-extraction.md`

**Actions -- launch 5 agents in parallel using the Agent tool:**

Use a SINGLE message with 5 Agent tool calls (all `subagent_type: "general-purpose"`).
Each agent RETURNS its findings as the agent result -- agents do NOT write to disk.
After all 5 return, YOU consolidate the results into the output files.

| Agent | Task | Prompt includes | Returns |
|-------|------|-----------------|---------|
| Niche researcher | Top performers in vertical, positioning language, what converts | User prompt from `context.md`, read `niche-research-protocol.md` | Markdown: `## Niche Analysis` section |
| Design language extractor | Analyze all reference images: HSL palette, typography mood, spacing rhythm, effects | User prompt + reference images from `context.md`, read `design-language-extraction.md` | Full `design-language.md` content (this agent writes directly to `.fkable/design-language.md`) |
| Copy researcher | Vertical-specific copy patterns, competitor headlines, CTA language, social proof conventions | User prompt from `context.md`, read `niche-research-protocol.md` | Markdown: `## Copy Patterns` section |
| Competitor analyzer | Top 3-5 landing pages in this space via web search, strengths | User prompt from `context.md`, read `niche-research-protocol.md` | Markdown: `## Competitor Landscape` section |
| Asset planner | What images are needed (hero bg, section bgs, product shots, social proof), aspect ratios, style direction | User prompt from `context.md`, research from other agents (runs last or receives context) | Markdown: `## Asset Manifest` section |

**After all agents return:** Write consolidated `.fkable/research.md` with sections:
```
## Niche Analysis
[Agent 1 output]

## Copy Patterns
[Agent 3 output]

## Competitor Landscape
[Agent 4 output]

## Asset Manifest
[Agent 5 output]
```

Agent 2 (design language extractor) writes `.fkable/design-language.md` directly.

**Output:** `.fkable/research.md` + `.fkable/design-language.md`

**Gate:** Both files must exist before Phase 2. Design-gate hook (Hook 8) enforces
`design-language.md` existence before any source code creation.

---

### Phase 2: Prompt Enhancement (DNA Translation)

**References to load:** `prompt-anatomy.md`, `creator-dna.md`, `copy-mastery.md`

**Actions:**
1. Read `.fkable/context.md`, `.fkable/research.md`, `.fkable/design-language.md`
2. Transform into expert-level prompt following the 9-section anatomy:
   - Opening declaration (project + scope + brand)
   - Tech stack specification
   - Font system (display + body pair, weights, loaded via next/font)
   - HSL design tokens (from design-language.md)
   - Global effects (liquid-glass, texture overlay if applicable)
   - Video background specification
   - Navigation spec (logo, links, CTA, glass effect, responsive)
   - Hero content spec (headline with emphasis spans, subtext, CTA, responsive sizes)
   - Animation spec (entrance tier + stagger formula + hover states)
   - Explicit constraints (the "DO NOT" rules targeting AI defaults)
3. Apply Harry Dry's 3 Laws to all copy: visualizable, falsifiable, uniquely yours
4. Apply Zoom-In Technique: specific details over vague claims
5. Write `.fkable/enhanced-prompt.md`

**Output:** `.fkable/enhanced-prompt.md`

---

### Phase 3: Asset Generation [PARALLEL]

**References to load:** `image-gen-prompting.md`

**Tool:** `/imagen` (Imagen 4.0 Ultra via GEMINI_API_KEY)

**Actions:**
1. Write image gen prompts for each planned asset from research.md
2. Generate all images in parallel (up to 4 per API call)
3. Save to project `src/assets/` or `public/images/`
4. Read each generated image multimodally -- verify quality
5. Regenerate any that miss the mark (max 2 retries per image)
6. Log all prompts used

**Aspect ratio mapping:**

| Asset type | Aspect ratio |
|------------|-------------|
| Hero background | 16:9 |
| Section background | 16:9 |
| Product shot | 1:1 or 4:3 |
| Social proof / avatar | 1:1 |
| Icon / logo element | 1:1 |
| Mobile hero | 9:16 |

**Output:** Generated images in project + `.fkable/image-prompts.md`

**Gate:** Asset-gate hook (Hook 9) blocks components that import images not on disk.

---

### Phase 4: Video Generation

**References to load:** `video-gen-pipeline.md`, `scroll-video-frames.md`

**User decision points 2-4 occur here.**

**Actions:**
1. ASK user: video provider preference (Seedance 2 or Veo) -- default Seedance 2
2. ASK user: video description if not in original prompt -- default: derive from hero + mood
3. ASK user: playback mode (autoplay or GSAP scroll-controlled frames) -- default: autoplay
4. Upload best hero image to fal.ai via MCP `upload`
5. Generate video via MCP `generate` with selected model
6. If autoplay: download MP4, optionally convert to HLS segments
7. If scroll-controlled: extract frames via ffmpeg, convert to WebP, build canvas + GSAP ScrollTrigger component
8. Save video asset to project

**Output:** Hero video asset (MP4 or WebP frame sequence)

**ffmpeg check:** If scroll-controlled mode selected, verify ffmpeg: `which ffmpeg`.
If not found, warn user and offer autoplay as alternative.

**Skip condition:** If no fal.ai API key configured, skip this phase with a warning
logged to `.fkable/todo.md`.

**Video fallback:** If video generation is skipped (no API key, user declines, or
generation fails): use the best hero image as a static background with a subtle CSS
animation (slow Ken Burns scale from 1.0 to 1.05 over 20s, infinite). Update
`enhanced-prompt.md` to reflect this fallback. The page still works without video.

---

### Phase 5: Code Generation (Manus Execution Discipline)

**References to load:** `tech-stack.md`, `animation-patterns.md`

**Execution model:** Single-step observation loop from `.fkable/enhanced-prompt.md`.
Write `.fkable/plan.md` and `.fkable/todo.md` before starting.

**Build order:**

| Step | Action | [PARALLEL] |
|------|--------|------------|
| 1 | `npx create-next-app@latest` with App Router + TypeScript + Tailwind v4 | -- |
| 2 | Install deps: gsap, @gsap/react, lenis, framer-motion, hls.js, lucide-react | -- |
| 3 | shadcn/ui init + install needed components | -- |
| 4 | Design system: `tailwind.config.ts` + `globals.css` with extracted HSL tokens | -- |
| 5 | **GATE 1** -- design system validates | -- |
| 6 | Custom shadcn variants: premium, hero, liquid-glass | -- |
| 7 | Lenis smooth scroll provider (`providers/smooth-scroll.tsx`) | -- |
| 8 | [PARALLEL] Layout: navbar (liquid-glass, responsive) + footer | yes |
| 9 | Hero section: video bg + headline + subtext + CTA + entrance animations | -- |
| 10 | [PARALLEL] Content sections with GSAP ScrollTrigger reveals | yes |
| 11 | Copy integration (all text from enhanced-prompt.md) | -- |
| 12 | GSAP SplitText heading reveals | -- |
| 13 | **GATE 2** -- raw color scan (zero violations) | -- |
| 14 | SEO: metadata API, JSON-LD, semantic HTML, OpenGraph | -- |
| 15 | Responsive polish: desktop (1440px), tablet (768px), mobile (375px) | -- |
| 16 | **GATE 3** -- `npm run build` succeeds | -- |
| 17 | Install Playwright for visual verification: `npx playwright install chromium` | -- |

**Output:** Complete Next.js project + `.fkable/plan.md` + `.fkable/todo.md`

---

### Phase 6: Visual Verification [MANDATORY]

**References to load:** `seo-checklist.md`

**Actions:**
1. Start dev server: `npm run dev` (background)
2. Playwright screenshots at 3 viewports: 1440px, 768px, 375px
3. Read each screenshot multimodally -- evaluate:
   - Layout correctness, no overflow
   - Color contrast and readability
   - Animation feel (does it match the design language?)
   - Image quality and placement
   - Responsive behavior
4. Fix any issues found (each fix = new step in observation loop)
5. Re-screenshot until all viewports pass
6. Run SEO checklist verification

**Output:** `.fkable/screenshots/`

**Gate:** Do NOT proceed to Phase 7 with visual bugs. Fix and re-verify.

---

### Phase 7: Completion Gate

Run every check. No shortcuts.

- [ ] `npm run build` succeeds (zero errors, zero warnings)
- [ ] Zero raw colors (semantic tokens only -- Gate 2 clean)
- [ ] Zero placeholders, TODOs, Lorem ipsum in source
- [ ] All files < 250 lines
- [ ] Visual verification passed at all 3 viewports
- [ ] SEO checklist complete (title, meta, h1, alt, JSON-LD, OG)
- [ ] All `.fkable/todo.md` steps marked `[x]` with real observations
- [ ] Copy passes Harry Dry 3 Laws test (visualizable, falsifiable, uniquely yours)
- [ ] Animations have explicit timing constants (no GSAP/CSS defaults)
- [ ] No anti-slop violations (see ANTI-SLOP RULES)

Write completion entry to `.fkable/todo.md`:
```markdown
## Completed: {date}
All steps done. All gates passed. Visual verification passed.
Summary: {one line description}.
```

Present final result to user (decision point 5): build output, key screenshots, summary.

---

## DESIGN RULES

### Semantic Tokens Only -- No Exceptions

```tsx
// BLOCKED by Gate 2:
<div className="bg-white text-black border-gray-300">
<button className="bg-blue-600 hover:bg-blue-700 text-white">

// REQUIRED:
<div className="bg-background text-foreground border-border">
<button className="bg-primary hover:bg-primary/90 text-primary-foreground">
```

The ONLY exception: `bg-white/10` or similar opacity modifiers for glass effects.

### Design System Template (globals.css)

```css
@layer base {
  :root {
    --background: <h> <s>% <l>%;
    --foreground: <h> <s>% <l>%;
    --primary: <h> <s>% <l>%;
    --primary-foreground: <h> <s>% <l>%;
    --secondary: <h> <s>% <l>%;
    --secondary-foreground: <h> <s>% <l>%;
    --accent: <h> <s>% <l>%;
    --accent-foreground: <h> <s>% <l>%;
    --muted: <h> <s>% <l>%;
    --muted-foreground: <h> <s>% <l>%;
    --destructive: 0 84% 60%;
    --border: <h> <s>% <l>%;
    --input: <h> <s>% <l>%;
    --ring: <h> <s>% <l>%;
    --radius: 0.5rem;
    --primary-glow: <h> <s>% <l>%;
    --gradient-primary: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow)));
    --gradient-subtle: linear-gradient(180deg, hsl(var(--background)), hsl(var(--muted)));
    --shadow-elegant: 0 10px 30px -10px hsl(var(--primary) / 0.3);
    --shadow-glow: 0 0 40px hsl(var(--primary-glow) / 0.4);
    --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
}
```

All values derived from `.fkable/design-language.md`. Never invented from scratch.

### HSL Only

- All colors in `globals.css` and `tailwind.config.ts` must be HSL format
- If RGB exists in references, convert to HSL before writing tokens
- shadcn outline variants need explicit color variants (not transparent)

### Component Variants

```tsx
const buttonVariants = cva("...", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      premium: "bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]",
      hero: "bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm",
      glass: "bg-white/5 backdrop-blur-xl border border-white/10 text-foreground",
    }
  }
})
```

### Architecture Rules

- All component files < 250 lines (enforced by Gate 4)
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, `<article>`
- ES6 imports for images: `import heroImg from "@/assets/hero.jpg"`
- No raw color values anywhere in component/page files
- Feature-based file organization, not type-based
- Extract utilities and shared hooks into dedicated files

---

## TECH STACK

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js + App Router | 15 | SSR, routing, metadata API, image optimization |
| Language | TypeScript | strict | Type safety |
| Styling | Tailwind CSS | v4 | Utility-first with design system tokens |
| Components | shadcn/ui | latest | Copy-paste customizable, HSL token compatible |
| Scroll animation | GSAP + ScrollTrigger + SplitText | latest | Section reveals, heading character animations, timelines |
| Smooth scroll | Lenis | latest | Smooth scroll normalization (darkroom.engineering) |
| Micro-interaction | Motion (Framer Motion) | latest | UI hover states, entrance transitions, layout animations |
| Typography | next/font | built-in | Zero-CLS font loading (display + body pair) |
| Images | next/image | built-in | Automatic optimization, lazy loading, srcset |
| Video (autoplay) | hls.js | latest | HLS streaming for hero video backgrounds |
| Video (scroll) | GSAP + canvas | -- | ScrollTrigger-driven frame sequence playback |
| Icons | lucide-react | latest | Consistent icon set, tree-shakeable |

### Required `package.json` additions:
```
gsap @gsap/react lenis framer-motion hls.js lucide-react
```

### shadcn/ui components (install as needed):
```
button card badge separator sheet dialog scroll-area
```

---

## REFERENCE FILE ROUTING

Never load all 11 references at once. Route by pipeline phase.

| Phase | Reference files to load | Token budget |
|-------|------------------------|-------------|
| 0: Intent Capture | none | 0 |
| 1: Research Sprint | `niche-research-protocol.md`, `design-language-extraction.md` | ~2,200 |
| 2: Prompt Enhancement | `prompt-anatomy.md`, `creator-dna.md`, `copy-mastery.md` | ~4,000 |
| 3: Asset Generation | `image-gen-prompting.md` | ~1,000 |
| 4: Video Generation | `video-gen-pipeline.md`, `scroll-video-frames.md` | ~2,400 |
| 5: Code Generation | `tech-stack.md`, `animation-patterns.md` | ~3,600 |
| 6: Visual Verification | `seo-checklist.md` | ~800 |
| 7: Completion Gate | none (re-read `.fkable/` artifacts) | 0 |

**Per-stage load: 1,000-4,000 tokens.** Stays within ICM routing sweet spot.

---

## WORKING DIRECTORY STRUCTURE

```
.fkable/
  context.md              # Phase 0 -- parsed intent + image inventory
  research.md             # Phase 1 -- niche research, copy research, competitor analysis
  design-language.md      # Phase 1 -- extracted HSL tokens, typography, effects
  enhanced-prompt.md      # Phase 2 -- the Viktor Oddy-level expert prompt
  image-prompts.md        # Phase 3 -- exact prompts used for each generated image
  plan.md                 # Phase 5 -- code generation build plan
  todo.md                 # Phase 5 -- live progress log with observations
  screenshots/            # Phase 6 -- visual verification captures
    desktop-1440.png
    tablet-768.png
    mobile-375.png
  .reads                  # Hook tracking -- files read this session
  .acted                  # Hook tracking -- tool call marker
```

Add `.fkable/` to `.gitignore` -- execution artifacts, not source code.

---

## SKILL COMPOSITION

| Skill | Used in phase | Purpose |
|-------|--------------|---------|
| `/imagen` | Phase 3 | Generate all visual assets via Imagen 4.0 Ultra (GEMINI_API_KEY) |
| `/fal-ai-media` | Phase 4 | Generate hero video via fal.ai MCP (Seedance 2 or Veo) |
| `/code-review` | Phase 7 | Final code quality review before completion |
| `/security-review` | Phase 7 | Security scan before completion (if auth/input present) |

Skills are invoked internally during execution. The user does not need to
call them separately.

---

## ERROR RECOVERY

```
On step failure:
  1. STOP. Do not continue to the next step.
  2. READ the full error message. Log to .fkable/todo.md under Blockers.
  3. CLASSIFY:
     a. Typo / wrong args       -> fix and retry (same step)
     b. Wrong approach           -> update plan.md, log mutation in todo.md
     c. Missing dependency       -> insert new step before this one
     d. External issue (API key, network, permissions) -> ask user
  4. MAX 2 retries per step. After 2 failures:
     - Write full state to todo.md
     - Ask user for guidance
  5. NEVER:
     - Retry the exact same action that failed
     - Skip a failed step
     - Silently swallow an error
     - Assume "it probably worked" without verifying
```

## OBSERVATION FORMAT

After each step, log to `.fkable/todo.md` using this exact format:

```markdown
- [x] **Step name** -- what was done
  Observation: [What actually happened. Include: files created/modified,
  any surprises, measurements (build time, file count, error count).
  NOT just "done" or "completed." The completion-guard hook checks for
  the pattern `Observation:\s*\S` -- empty observations will block completion.]
```

Example:
```markdown
- [x] **Install dependencies** -- gsap, lenis, framer-motion, hls.js, lucide-react
  Observation: All 6 packages installed. Total node_modules 847 packages.
  @gsap/react pulled in as peer dep automatically. No warnings.
```

---

## GATE DEFINITIONS

### GATE 1: Design System Validates

Run after design system setup (Phase 5, Step 5). Checks:
- `--primary` defined in globals.css
- `--background` defined in globals.css
- `--foreground` defined in globals.css
- `--gradient-primary` defined in globals.css
- `--primary-glow` defined in globals.css
- All values are HSL format (3 space-separated numbers with %)
- `tailwind.config.ts` exists and references CSS variables
- Semantic naming only (no hex, no rgb, no named colors)

**Fail action:** STOP. Fix tokens before any component creation.

### GATE 2: Raw Color Scan

Run after all components written (Phase 5, Step 13). Scans for:

```bash
grep -rn 'bg-white\|bg-black\|text-white\|text-black\|bg-blue-\|bg-red-\|bg-green-\|bg-gray-\|bg-slate-\|text-gray-\|text-slate-\|bg-zinc-\|text-zinc-\|bg-neutral-\|text-neutral-' src/ app/ --include='*.tsx' --include='*.ts' --include='*.css' | grep -v node_modules | grep -v '.fkable'
```

**Required result:** ZERO matches.
**Allowed exceptions:** `bg-white/N` opacity modifiers for glass effects only.
**Fail action:** STOP. Replace every raw color with semantic token.

### GATE 3: Build Succeeds

Run after all code written (Phase 5, Step 16):

```bash
npm run build
```

**Required result:** Exit code 0. Zero errors. Zero TypeScript errors.
**Fail action:** STOP. Fix build errors. Max 2 retry cycles.

### GATE 4: Final Verification

Run at Phase 7. All sub-checks must pass:

| Check | Command / method | Pass condition |
|-------|-----------------|----------------|
| Build | `npm run build` | Exit 0 |
| Raw colors | Gate 2 scan | Zero matches |
| Placeholders | `grep -rn 'placeholder\|placehold\.co\|picsum\|via\.placeholder' src/ app/` | Zero matches |
| File sizes | Check all `.tsx` files in `src/` and `app/` | All < 250 lines |
| SEO | Verify title, meta description, h1, alt text, JSON-LD | Present on all pages |
| TODOs | `grep -rn 'TODO\|FIXME\|Lorem ipsum\|lorem ipsum' src/ app/` | Zero matches |
| Todo completion | Read `.fkable/todo.md` | All steps `[x]` with observations |
| Visual | Screenshots reviewed | All 3 viewports pass |

**Fail action:** Go back to Phase 5 execution loop. Add corrective steps.

---

## ANTI-SLOP RULES

These are explicit bans. Violating any of these is a build failure.

| # | Ban | Why |
|---|-----|-----|
| 1 | No purple-to-blue gradients | Default AI aesthetic. Instantly looks generated. |
| 2 | No Inter for display headings | Inter is body copy only. Display headings need a distinct display face. |
| 3 | No decorative blobs or radial gradients | Unless the extracted design language specifically calls for them. |
| 4 | No emojis in UI | Looks unprofessional. Use lucide-react icons. |
| 5 | No `h-screen` | Use `min-h-[100dvh]` for correct mobile viewport behavior. |
| 6 | No 3-column equal card grids with uniform shadows | The most common AI-generated layout pattern. Use asymmetric layouts, varied card sizes, or bento grids. |
| 7 | No `#000000` pure black | Use off-black from design tokens: `bg-background` with `--background: 0 0% 4%` or similar dark HSL value. Never use raw Tailwind color names. |
| 8 | No AI copywriting cliches | Banned words: "Elevate", "Seamless", "Unleash", "Next-Gen", "Revolutionize", "Game-Changing", "Cutting-Edge", "Leverage", "Synergy", "Empower". |
| 9 | No placeholder images | Generate ALL images via /imagen. Zero placeholder URLs. |
| 10 | No text in generated images | Imagen text rendering is unreliable. All text is HTML. |
| 11 | No `window.addEventListener('scroll')` | Use IntersectionObserver or GSAP ScrollTrigger. Raw scroll listeners kill performance. |
| 12 | No custom mouse cursors | Breaks accessibility and user expectations. |
| 13 | No neon outer glows via box-shadow | Use subtle `shadow-glow` from design tokens only. No `0 0 20px neon-color`. |
| 14 | No Lorem ipsum | All copy comes from enhanced-prompt.md. Every word is intentional. |
| 15 | No default Tailwind colors | Always use design system tokens. `bg-primary` not `bg-blue-600`. |

---

## EXAMPLES

```
/fkable "Build a landing page for a luxury meditation retreat in Kyoto.
         Think calm, minimal, Japanese aesthetics. Dark mode. Glass effects."
         [+ 5 reference images dropped]

/fkable "SaaS analytics dashboard landing page. Enterprise feel.
         Vercel/Linear inspired. Data visualization hero."
         [+ 6 reference images dropped]

/fkable "Premium fitness app landing page. Bold typography.
         Dark theme. Cinematic hero video of someone training."
         [+ 4 reference images dropped]
```

### Execution Flow (What the User Sees)

```
User: /fkable "Landing page for a meditation retreat" [+ images]

[Phase 0: Creates .fkable/, parses intent, inventories images]
[Phase 1: 5 agents research niche, extract design language, plan assets]
[Phase 2: Translates everything into expert-level prompt]
[Phase 3: Generates all images via /imagen in parallel]

Claude: For the hero video --
  1. Provider: Seedance 2 or Veo?
  2. Description: "Slow pan over zen garden at dawn, mist, warm light"
  3. Playback: autoplay loop or scroll-controlled?

User: Seedance 2, that description is perfect, autoplay.

[Phase 4: Generates video via fal.ai]
[Phase 5: Builds entire Next.js project with GSAP, Lenis, shadcn]
[Phase 6: Screenshots at 3 viewports, fixes issues]
[Phase 7: All gates pass]

Done. Built a meditation retreat landing page:
- Warm earth tone design system (HSL tokens from your reference images)
- 6 sections: Hero (video bg), Philosophy, Experience, Testimonials, Pricing, Footer
- Generated 8 images via /imagen, hero video via Seedance 2
- GSAP ScrollTrigger reveals, SplitText headings, Lenis smooth scroll
- Responsive at 1440/768/375 (verified via screenshots)
- Build clean. Zero raw colors. Zero placeholders.
- Run: npm run dev
```
