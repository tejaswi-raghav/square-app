import * as THREE from "three";

/**
 * Geometry helpers for the वि device. Pure three.js: runs in the browser and in the GLB exporter.
 * Units: 1 = 10 mm.
 */

/** A rounded-rectangle outline centred on the origin. */
export function roundedRect(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x + w, y + h - r);
  shape.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(x + r, y + h);
  shape.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(x, y + r);
  shape.absarc(x + r, y + r, r, Math.PI, (3 * Math.PI) / 2, false);
  return shape;
}

/** Same outline, wound the other way, for holes. */
function roundedRectHole(w: number, h: number, r: number) {
  const p = new THREE.Path();
  const x = -w / 2, y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  p.moveTo(x + r, y);
  p.absarc(x + r, y + r, r, (3 * Math.PI) / 2, Math.PI, true);
  p.lineTo(x, y + h - r);
  p.absarc(x + r, y + h - r, r, Math.PI, Math.PI / 2, true);
  p.lineTo(x + w - r, y + h);
  p.absarc(x + w - r, y + h - r, r, Math.PI / 2, 0, true);
  p.lineTo(x + w, y + r);
  p.absarc(x + w - r, y + r, r, 0, -Math.PI / 2, true);
  p.lineTo(x + r, y);
  return p;
}

/** UVs in world units (so tiling textures keep a constant scale on every part). */
function worldUV(g: THREE.BufferGeometry, scale = 0.25) {
  const uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * scale, uv.getY(i) * scale);
  uv.needsUpdate = true;
  return g;
}

/**
 * A machined plate: rounded-rectangle extrusion with a small chamfer, centred in z.
 * `hole` makes it a frame.
 */
export function plate(w: number, h: number, r: number, depth: number, bevel = 0.04, hole?: { w: number; h: number; r: number }) {
  const s = roundedRect(w - bevel * 2, h - bevel * 2, Math.max(0.01, r - bevel));
  if (hole) s.holes.push(roundedRectHole(hole.w + bevel * 2, hole.h + bevel * 2, hole.r + bevel));
  const g = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.001, depth - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 24,
  });
  g.translate(0, 0, -(depth - bevel * 2) / 2);
  g.computeVertexNormals();
  return worldUV(g);
}

/** Superellipse point: a rounded square that stays machined rather than pillowy. */
function superellipse(t: number, a: number, b: number, n = 4.5): [number, number] {
  const c = Math.cos(t), s = Math.sin(t);
  return [a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)];
}

export interface Section {
  y: number;
  w: number;
  d: number;
  /** Superellipse exponent: 2 is an ellipse, higher is squarer. */
  n?: number;
}

/**
 * Lofts a closed solid through horizontal superellipse sections (bottom to top), capped at both ends.
 * Used for the mouthpiece and the collar.
 */
export function loft(sections: Section[], segments = 72, capTop = true, capBottom = true) {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const ring = segments + 1;
  let vLen = 0;
  sections.forEach((s, j) => {
    if (j > 0) vLen += Math.abs(s.y - sections[j - 1].y);
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const [x, z] = superellipse(t, s.w / 2, s.d / 2, s.n ?? 4.5);
      pos.push(x, s.y, z);
      uv.push((i / segments) * (s.w + s.d) * 0.5, vLen * 0.25);
    }
  });
  for (let j = 0; j < sections.length - 1; j++)
    for (let i = 0; i < segments; i++) {
      const a = j * ring + i, b = a + 1, c = a + ring, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  const cap = (j: number, up: boolean) => {
    const s = sections[j];
    const center = pos.length / 3;
    pos.push(0, s.y, 0);
    uv.push(0.5, 0.5);
    for (let i = 0; i < segments; i++) {
      const a = j * ring + i, b = a + 1;
      if (up) idx.push(center, b, a);
      else idx.push(center, a, b);
    }
  };
  if (capTop) cap(sections.length - 1, true);
  if (capBottom) cap(0, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A cheese-head screw with a slot, axis along z. */
export function screw(r = 0.09, h = 0.05) {
  const head = new THREE.CylinderGeometry(r, r * 1.04, h, 24, 1);
  head.rotateX(Math.PI / 2);
  return head;
}

/** Rounded box built from a chamfered extrusion (no drei dependency, exportable). */
export function block(w: number, h: number, d: number, r = 0.06) {
  return plate(w, h, r, d, Math.min(0.03, d / 4));
}
