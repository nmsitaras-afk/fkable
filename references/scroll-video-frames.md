# Scroll Video Frames

> Complete GSAP canvas + image sequence component for scroll-controlled video.

## The Complete Component

```tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ScrollVideoProps {
  frameCount: number;
  framePath: string; // e.g., "/frames/frame_" -- files named frame_0001.webp
  width: number;
  height: number;
}

export function ScrollVideo({ frameCount, framePath, width, height }: ScrollVideoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    const images: HTMLImageElement[] = [];
    const playhead = { frame: 0 };

    // Preload all frames
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = `${framePath}${String(i + 1).padStart(4, "0")}.webp`;
      if (i === 0) {
        img.onload = () => ctx.drawImage(img, 0, 0, width, height);
      }
      images.push(img);
    }

    gsap.to(playhead, {
      frame: frameCount - 1,
      ease: "none",
      snap: "frame",
      onUpdate: () => {
        const frameIndex = Math.round(playhead.frame);
        if (images[frameIndex]?.complete) {
          ctx.clearRect(0, 0, width, height);
          ctx.drawImage(images[frameIndex], 0, 0, width, height);
        }
      },
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        pin: true,
        scrub: 0.5,
      },
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} style={{ height: `${frameCount * 8}px` }}>
      <canvas
        ref={canvasRef}
        className="w-full h-screen object-contain sticky top-0"
      />
    </div>
  );
}
```

## Usage

```tsx
<ScrollVideo
  frameCount={120}
  framePath="/frames/frame_"
  width={1920}
  height={1080}
/>
```

## Performance Guidelines

- **Max 120 frames** -- more causes memory issues on mobile devices
- **WebP format only** -- 30-80KB per frame vs 200KB+ for PNG
- **Canvas width**: 1920px max (scale down for mobile via CSS, not canvas resolution)
- **Preload strategy**: all frames load on component mount (no lazy loading for scroll video)
- **scrub: 0.5** gives slight smoothing (0 = instant response, 1 = noticeable lag)
- **pin: true** keeps the canvas fixed while the user scrolls through the sequence
- **Container height**: `frameCount * 8px` controls scroll distance (higher multiplier = slower playback)

## Frame Extraction Commands

Extract frames from the generated MP4:

```bash
# Extract at 24fps, scale to 1920px wide (height auto)
ffmpeg -i hero.mp4 -vf "fps=24,scale=1920:-1" public/frames/frame_%04d.png

# Convert all PNGs to WebP at 80% quality, then remove PNGs
for f in public/frames/*.png; do
  cwebp -q 80 "$f" -o "${f%.png}.webp"
  rm "$f"
done
```

## Frame Count Targeting

| Source Duration | FPS | Raw Frames | Target (after trim) |
|----------------|-----|------------|---------------------|
| 3s | 24 | 72 | 72 |
| 5s | 24 | 120 | 120 |
| 5s | 30 | 150 | 120 (drop every 4th) |
| 10s | 24 | 240 | 120 (extract at fps=12) |

If raw frame count exceeds 120, reduce the extraction fps:
```bash
ffmpeg -i hero.mp4 -vf "fps=12,scale=1920:-1" public/frames/frame_%04d.png
```

## Mobile Considerations

- Test on real devices (canvas rendering varies)
- Consider disabling scroll video on mobile and falling back to autoplay `<video>`:
  ```tsx
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  if (isMobile) return <video autoPlay loop muted playsInline ... />;
  ```
- Reduce frame count to 60 for mobile if scroll video is kept
