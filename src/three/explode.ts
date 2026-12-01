import type { PartId } from "@/content/device";

/**
 * The exploded assembly, laid out after the concept mockup: the housing at the bottom, the panels
 * peeling away front-left and back-right, and the internal volumes, collar and mouthpiece rising in a
 * column above. Offsets are added to each part's assembled position (units: 1 = 10 mm).
 * Plain data, so the 3D model, the SVG drawing and the tests share it.
 */
export const explodeSpec: Record<PartId, { to: [number, number, number]; from: number; until: number }> = {
  front: { to: [-2.0, -2.6, 3.0], from: 0.0, until: 0.42 },
  rear: { to: [1.6, -1.8, -3.4], from: 0.04, until: 0.46 },
  control: { to: [2.6, -2.0, 0], from: 0.08, until: 0.46 },
  mouthpiece: { to: [0, 5.8, 0], from: 0.1, until: 0.5 },
  collar: { to: [0, 4.4, 0], from: 0.14, until: 0.52 },
  frame: { to: [0, -2.0, 0], from: 0.2, until: 0.6 },
  moduleB: { to: [0, 3.6, 0.1], from: 0.4, until: 0.82 },
  moduleA: { to: [0, 3.2, 0.2], from: 0.44, until: 0.86 },
  moduleC: { to: [0, 2.2, 0.3], from: 0.48, until: 0.9 },
  power: { to: [0.3, -0.9, -1.0], from: 0.52, until: 0.94 },
  chassis: { to: [0.5, -1.6, -1.8], from: 0.56, until: 0.98 },
};

/** Assembled centre and size (w × h × d) of each part, for the 2D drawing. */
export const footprint: Record<PartId, { at: [number, number, number]; size: [number, number, number] }> = {
  frame: { at: [0, -1, 0], size: [4.4, 4.4, 1.24] },
  front: { at: [0, -1, 0.71], size: [4.3, 4.3, 0.18] },
  rear: { at: [0, -1, -0.71], size: [4.3, 4.3, 0.18] },
  control: { at: [2.24, -0.2, 0], size: [0.14, 0.92, 0.46] },
  chassis: { at: [0, -1, 0], size: [3.96, 3.96, 0.92] },
  power: { at: [0, -2.55, -0.18], size: [3.0, 0.9, 0.4] },
  moduleC: { at: [0, -1.9, 0.3], size: [3.2, 1.0, 0.08] },
  moduleA: { at: [0, -0.25, 0.12], size: [2.7, 1.5, 0.5] },
  moduleB: { at: [0, 0.88, 0], size: [1.3, 0.5, 0.5] },
  collar: { at: [0, 1.345, 0], size: [2.46, 0.29, 1.28] },
  mouthpiece: { at: [0, 2.415, 0], size: [2.26, 1.85, 1.14] },
};
