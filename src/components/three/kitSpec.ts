import { color } from "@/design/tokens";
import type { KitPartId } from "@/content/site";

/**
 * Geometry of the square inhaler concept, shared by the WebGL model, the SVG fallback and the tests.
 * 1 unit = 10 mm. Body 42 × 42 × 14 mm, standing upright, front facing +z; mouthpiece on top.
 * Parts separate along z (front to back) and the mouthpiece lifts upward.
 */
export interface Part {
  id: KitPartId;
  size: [number, number, number];
  at: [number, number, number];
  explode: [number, number, number];
  color: string;
  order: number;
}

export const BODY = { w: 4.2, h: 4.2, d: 1.4 };
export const OUTER = { w: 4.2, h: 5.2, d: 1.4 };

export const parts: Part[] = [
  { id: "back", size: [4.2, 4.2, 0.7], at: [0, 2.1, -0.35], explode: [0, 0, -5.4], color: color.maduro, order: 6 },
  { id: "battery", size: [3.2, 1.3, 0.42], at: [0, 1.0, -0.15], explode: [0, 0, -3.4], color: color.oscuro, order: 5 },
  { id: "controller", size: [3.4, 1.6, 0.08], at: [0, 1.4, 0.12], explode: [0, 0, -1.6], color: color.colorado, order: 4 },
  { id: "engine", size: [1.6, 0.5, 0.5], at: [0, 3.85, 0], explode: [0, 0.6, 1.6], color: color.oscuro, order: 3 },
  { id: "cartridge", size: [2.2, 1.5, 0.6], at: [0, 2.9, 0], explode: [0, 0, 3.4], color: color.coloradoClaro, order: 2 },
  { id: "mouthpiece", size: [1.5, 1.0, 0.9], at: [0, 4.7, 0], explode: [0, 2.6, 0], color: color.coloradoMaduro, order: 1 },
  { id: "front", size: [4.2, 4.2, 0.7], at: [0, 2.1, 0.35], explode: [0, 0, 5.6], color: color.claro, order: 0 },
];

/** Vertical centre of the assembled device, used to centre it in scenes. */
export const CENTER_Y = OUTER.h / 2;

export function partProgress(explode: number, order: number) {
  const start = order * 0.075;
  const t = Math.min(1, Math.max(0, (explode - start) / 0.55));
  return t * t * (3 - 2 * t);
}

export function partPosition(p: Part, explode: number): [number, number, number] {
  const k = partProgress(explode, p.order);
  return [p.at[0] + p.explode[0] * k, p.at[1] + p.explode[1] * k, p.at[2] + p.explode[2] * k];
}
