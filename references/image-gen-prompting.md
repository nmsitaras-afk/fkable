# Image Generation Prompting

> How to write image generation prompts for website assets using Imagen 4.0 Ultra.

## Prompt Templates by Asset Type

**Hero Background**:
```
Cinematic [mood] background, [color palette description], ultra high resolution, 16:9 aspect ratio, [texture/effect], no text, no UI elements, no people unless specified. Professional photography quality.
```

**Section Background**:
```
Abstract [mood] gradient background, [dominant color] to [secondary color], subtle [texture], smooth transitions, 16:9 aspect ratio, ultra high resolution. No objects, no text.
```

**Product/Feature Shot**:
```
Clean studio photograph of [product], [lighting style], [background color], centered composition, professional product photography, 4:3 aspect ratio, ultra high resolution.
```

**Social Proof Avatar**:
```
Professional headshot portrait, [gender], [age range], [ethnicity], warm studio lighting, neutral background, friendly expression, 1:1 aspect ratio, ultra high resolution.
```

**Icon/Illustration**:
```
Minimal flat icon of [concept], [color], clean lines, [style: geometric/organic], transparent background feel, 1:1 aspect ratio, ultra high resolution.
```

## Aspect Ratio Mapping

| Asset | Ratio | Imagen Parameter |
|-------|-------|-----------------|
| Hero background | 16:9 | `"aspectRatio": "16:9"` |
| Section background | 16:9 | `"aspectRatio": "16:9"` |
| Product shot | 4:3 | `"aspectRatio": "4:3"` |
| Social proof avatar | 1:1 | `"aspectRatio": "1:1"` |
| Icon/illustration | 1:1 | `"aspectRatio": "1:1"` |

## Quality Modifiers

Append to any prompt for best results:
- "Ultra high resolution"
- "Professional quality"
- "8K detail"
- "Sharp focus"
- "Clean composition"

## Lighting Modifiers

Choose one per prompt based on mood:
- **Studio** -- even, controlled, professional (product shots)
- **Natural** -- soft, warm, organic (lifestyle imagery)
- **Cinematic** -- dramatic, directional, high contrast (hero backgrounds)
- **Warm** -- golden hour, amber tones (inviting, human)
- **Cool** -- blue-white, clinical, modern (tech, SaaS)

## Anti-Patterns

- NEVER include text or words in image prompts (AI-generated text is always illegible garbage)
- NEVER request busy or cluttered compositions (clean compositions only for web assets)
- NEVER use "stock photo" in prompts (triggers generic, lifeless output)
- NEVER prompt for multiple focal points (one subject, one composition)
- ALWAYS specify lighting explicitly (do not leave it to the model)
- ALWAYS specify aspect ratio (do not rely on defaults)
- ALWAYS include "no text" for backgrounds and abstract imagery
