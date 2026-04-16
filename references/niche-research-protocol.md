# Niche Research Protocol

> 5-agent parallel research sprint for any vertical/niche.

## When

Phase 1 of every fkable execution. Before any design or code work. No exceptions.

## Agent Deployment

Launch all 5 agents in parallel:

### Agent 1 -- Niche Analyst

- Web search: "top [vertical] companies 2025 2026"
- Web search: "[vertical] market leaders"
- Identify top 5 performers in this space
- Extract: positioning language, value propositions, tone of voice
- Note: what words appear in EVERY successful company's messaging (these are table stakes, not differentiators)

### Agent 2 -- Design Language Extractor

- Read all reference images multimodally
- Follow `design-language-extraction.md` protocol
- Extract: HSL palette, typography mood, spacing rhythm, glass/gradient/glow effects
- Output: `.fkable/design-language.md`

### Agent 3 -- Copy Researcher

- Web search: "best [vertical] landing page copy"
- Web search: "[vertical] website headlines that convert"
- Identify copy patterns that work in this specific space
- Extract: headline formulas, CTA language, social proof conventions
- Note: what emotional triggers drive this audience (fear, aspiration, urgency, belonging)

### Agent 4 -- Competitor Analyzer

- Web search: "best [vertical] landing pages 2025 2026"
- Fetch top 3-5 competitor sites via WebFetch
- Analyze: layout patterns, section order, feature presentation style
- Note: what ALL top sites have in common (baseline) vs. what differentiates the best (opportunity)

### Agent 5 -- Asset Planner

- Synthesize findings from other agents (runs last or receives their outputs)
- List every image needed with: description, aspect ratio, style direction
- Determine whether hero video is needed and describe the motion
- List any icons or illustrations needed
- Output: asset manifest for Phase 3

## Output Format

All agents write to `.fkable/research.md`:

```markdown
# Research: [Vertical/Niche]

## Top Performers
[Ranked list with positioning analysis -- what they say, how they say it]

## Positioning Language
[Words and phrases that work in this vertical. Table-stakes terms vs. differentiators.]

## Copy Patterns
[Headline formulas that convert. CTA conventions. Emotional triggers.]

## Design Patterns
[Layout conventions. Color trends. Typography preferences. Section ordering.]

## Asset Manifest
| Asset | Description | Ratio | Style Direction |
|-------|-------------|-------|-----------------|
| Hero background | ... | 16:9 | ... |
| Feature shot 1 | ... | 4:3 | ... |
| Social proof 1 | ... | 1:1 | ... |

## Video Direction
[Whether hero video is recommended. Motion description. Mood. Duration.]
```

## Rules

- Do NOT skip research even if the vertical seems obvious
- Do NOT proceed to Phase 2 until `.fkable/research.md` exists
- Do NOT rely on memory of previous research -- always search fresh
- Agent 2 depends on reference images existing (skip if none provided, rely on other agents)
- Agent 5 should run after 1-4 or receive their outputs as input
