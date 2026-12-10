import type { CSSProperties } from "react";
import type { Portrait } from "@/content/artworks";

/**
 * Crop style for a portrait inside a fixed-ratio frame (overflow hidden). With `center` + `zoom`
 * the point (x%, y%) of the photo is moved to the middle of the frame, so the same crop holds at
 * every viewport width. Without them it falls back to `focus` (object-position).
 */
export function portraitStyle(p: Portrait): CSSProperties | undefined {
  if (p.center && p.zoom) {
    return {
      transformOrigin: `${p.center.x}% ${p.center.y}%`,
      transform: `translate(${50 - p.center.x}%, ${50 - p.center.y}%) scale(${p.zoom})`,
    };
  }
  return p.focus ? { objectPosition: p.focus } : undefined;
}
