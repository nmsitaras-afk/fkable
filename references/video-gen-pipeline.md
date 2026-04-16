# Video Generation Pipeline

> fal.ai video generation workflow for hero videos.

## Two Paths

### Path A: Autoplay Hero Video (HLS)

1. Upload best hero image to fal.ai:
   ```
   mcp__fal-ai__upload(file_path)
   ```
2. Generate video:
   ```
   mcp__fal-ai__generate(
     app_id: "fal-ai/seedance-1-0-pro",  // or "fal-ai/veo-3"
     input_data: {
       prompt: "[motion description]",
       image_url: "[uploaded_url]",
       duration: "5s",
       aspect_ratio: "16:9"
     }
   )
   ```
3. Check status:
   ```
   mcp__fal-ai__status(app_id, request_id)
   ```
4. Get result:
   ```
   mcp__fal-ai__result(app_id, request_id)
   ```
5. Download video to project `public/` directory
6. Implement in component:
   ```html
   <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
     <source src="/hero.mp4" type="video/mp4" />
   </video>
   ```
7. Optional HLS conversion for large files:
   ```bash
   ffmpeg -i hero.mp4 -codec: copy -start_number 0 -hls_time 10 -hls_list_size 0 -f hls public/hero.m3u8
   ```

### Path B: Scroll-Controlled Frame Sequence

1. Steps 1-4 same as Path A
2. Extract frames:
   ```bash
   ffmpeg -i hero.mp4 -vf "fps=24,scale=1920:-1" public/frames/frame_%04d.png
   ```
3. Convert to WebP:
   ```bash
   for f in public/frames/*.png; do
     cwebp -q 80 "$f" -o "${f%.png}.webp"
     rm "$f"
   done
   ```
4. Target: 100-120 frames, WebP format, 30-80KB each
5. Implement with GSAP canvas + ScrollTrigger (see scroll-video-frames.md)

## Model Comparison

| Model | App ID | Best For | Audio | Speed |
|-------|--------|----------|-------|-------|
| Seedance 2 | `fal-ai/seedance-1-0-pro` | High motion quality, dancing, movement | No | Medium |
| Veo 3 | `fal-ai/veo-3` | Cinematic, realistic, ambient | Yes (generated) | Slower |

**Default choice**: Seedance 2 for most hero videos (faster, no unwanted audio).
**Use Veo 3 when**: cinematic realism matters more than speed, or generated ambient audio is desired.

## Motion Prompt Tips

For hero background videos, keep motion minimal:
- "Fixed camera, locked lens, no camera movements"
- "Ultra slow cinematic motion, gentle ambient movement"
- "Subtle particle drift, atmospheric lighting shifts"
- "Slow pull, barely perceptible zoom over 5 seconds"

Avoid:
- Fast motion (distracting as a background)
- Camera shake or handheld feel
- Multiple subjects moving independently
- Text or UI elements in the motion prompt

## User Decision Points

Three questions to ask the user during Phase 4:

1. **Video description**: "Describe the hero video motion" (skip if already in the original prompt)
2. **Model**: "Seedance 2 (faster, no audio) or Veo 3 (cinematic, with audio)?"
3. **Playback mode**: "Autoplay loop or GSAP scroll-controlled frames?"
