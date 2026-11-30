import { color } from "@/design/tokens";
import type { KitPartId } from "@/content/site";

/**
 * Geometry of the square kit concept, shared by the WebGL model and the SVG fallback,
 * so both always show the same object. 1 unit = 10 mm. Outer size 96 × 24 × 96 mm.
 * y is up; the kit lies flat. Parts are listed bottom to top.
 */
export interface Part {
  id: KitPartId;
  /** size: width (x), height (y), depth (z) */
  size: [number, number, number];
  /** resting centre */
  at: [number, number, number];
  /** direction and distance travelled when fully exploded */
  explode: [number, number, number];
  color: string;
  /** order in which parts separate (0 first) */
  order: number;
}

export const OUTER = { w: 9.6, h: 2.4, d: 9.6 };

export const parts: Part[] = [
  { id: "tray", size: [9.3, 1.75, 9.3], at: [0, 0.875, 0], explode: [0, 0, 0], color: color.maduro, order: 6 },
  { id: "grid", size: [9.0, 0.3, 9.0], at: [0, 0.25, 0], explode: [0, 1.9, 0], color: color.coloradoClaro, order: 5 },
  { id: "journal", size: [8.6, 0.34, 8.6], at: [0, 0.57, 0], explode: [0, 3.5, 0], color: color.claro, order: 4 },
  { id: "coach", size: [8.6, 0.04, 8.6], at: [0, 0.76, 0], explode: [0, 5.0, 0], color: color.coloradoClaro, order: 3 },
  { id: "check", size: [8.6, 0.04, 8.6], at: [0, 0.81, 0], explode: [0, 6.3, 0], color: color.paper, order: 2 },
  { id: "lid", size: [9.4, 0.42, 9.4], at: [0, 1.96, 0], explode: [0, 8.2, 0], color: color.oscuro, order: 1 },
  { id: "sleeve", size: [9.6, 2.4, 9.6], at: [0, 1.2, 0], explode: [-12.5, 0, 0], color: color.claro, order: 0 },
];

/** Smooth, staggered separation: part i moves during its own slice of the 0–1 range. */
export function partProgress(explode: number, order: number) {
  const start = order * 0.075;
  const t = Math.min(1, Math.max(0, (explode - start) / 0.55));
  return t * t * (3 - 2 * t);
}

export function partPosition(p: Part, explode: number): [number, number, number] {
  const k = partProgress(explode, p.order);
  return [p.at[0] + p.explode[0] * k, p.at[1] + p.explode[1] * k, p.at[2] + p.explode[2] * k];
}
