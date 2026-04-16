# fkable — Reference Routing

> Layer 1: Routes pipeline phases to the correct reference files.

## Reference Loading by Phase

| Phase | Load These References | Skip Everything Else |
|-------|---------------------|---------------------|
| 0: Intent Capture | — (no references needed) | all |
| 1: Research Sprint | `niche-research-protocol.md`, `design-language-extraction.md` | 9 others |
| 2: Prompt Enhancement | `prompt-anatomy.md`, `creator-dna.md`, `copy-mastery.md` | 8 others |
| 3: Asset Generation | `image-gen-prompting.md` | 10 others |
| 4: Video Generation | `video-gen-pipeline.md`, `scroll-video-frames.md` | 9 others |
| 5: Code Generation | `tech-stack.md`, `animation-patterns.md` | 9 others |
| 6-7: Verification | `seo-checklist.md` | 10 others |

## Shared Resources

- Working directory: `.fkable/` (created Phase 0, holds all Layer 4 artifacts)
- Hooks: `hooks/` (9 files, activate when `.fkable/` exists)
- Skills: `/imagen` (Phase 3), `/fal-ai-media` (Phase 4)
