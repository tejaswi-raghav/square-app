import * as THREE from "three";
import { color, type Edition } from "@/design/tokens";
import type { PartId } from "@/content/device";
import { block, loft, plate, roundedRect, screw, type Section } from "./geometry";
import * as T from "./textures";

/**
 * The वि device: one base geometry, three material configurations.
 * Built with plain three.js so the website and the GLB exporter share it exactly.
 *
 * Units: 1 = 10 mm. Body 44 × 44 × 16 mm, centred so the whole object (body + collar + mouthpiece)
 * sits roughly on the origin. Front faces +z, mouthpiece up +y.
 */

export const BODY = { w: 4.4, h: 4.4, frameDepth: 1.24, panel: 0.18, cy: -1.0 };
const ZP = BODY.frameDepth / 2 + BODY.panel / 2; // panel centre z
export const TOP = BODY.cy + BODY.h / 2; // 1.2

import { explodeSpec } from "./explode";
export { explodeSpec };

const smooth = (t: number) => t * t * (3 - 2 * t);
export function partT(id: PartId, e: number) {
  const s = explodeSpec[id];
  return smooth(Math.min(1, Math.max(0, (e - s.from) / (s.until - s.from))));
}

/** A point on each part where its annotation line lands, in the part's local frame. */
export const anchors: Record<PartId, [number, number, number]> = {
  mouthpiece: [0.7, 2.7, 0.2],
  collar: [1.25, 1.32, 0],
  front: [-1.4, BODY.cy + 1.4, ZP + 0.1],
  control: [2.3, BODY.cy + 0.8, 0],
  frame: [-2.2, BODY.cy - 1.2, 0.3],
  chassis: [-1.6, BODY.cy - 0.6, -0.5],
  moduleA: [-1.3, BODY.cy + 0.75, 0.4],
  moduleB: [0.6, TOP - 0.15, 0.25],
  moduleC: [1.6, BODY.cy - 0.9, 0.34],
  power: [1.5, BODY.cy - 1.3, -0.2],
  rear: [1.4, BODY.cy - 1.4, -ZP - 0.1],
};

/** Artwork tint: the edition finish, lifted toward the warm canvas so the figure stays legible. */
export function artTint(e: Edition) {
  const k = e.code === "CL" ? 0.5 : e.code === "CM" ? 0.3 : 0.58;
  return new THREE.Color(e.finish).lerp(new THREE.Color(color.paper), k);
}

/** Maps a flat shape's UVs to 0..1 across its bounding box. */
function normaliseUV(g: THREE.BufferGeometry) {
  g.computeBoundingBox();
  const b = g.boundingBox!;
  const uv = g.attributes.uv as THREE.BufferAttribute;
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) - b.min.x) / (b.max.x - b.min.x), (pos.getY(i) - b.min.y) / (b.max.y - b.min.y));
  uv.needsUpdate = true;
}

export interface BuildOptions {
  /** Draw canvas textures (browser only). The exporter keeps them; tests turn them off. */
  textures?: boolean;
}

export function deviceMaterials(e: Edition, opts: BuildOptions = {}) {
  const tx = opts.textures !== false;
  const brushed = tx ? T.brushed(11) : null;
  const wear = tx ? T.weathering(5, e.metal.wear) : null;
  const shell = new THREE.MeshStandardMaterial({
    name: `shell-${e.code}`,
    color: e.finish,
    metalness: e.metal.metalness,
    roughness: Math.min(1, e.metal.roughness * 1.9),
    roughnessMap: brushed,
    bumpMap: brushed,
    bumpScale: 0.35,
    map: wear,
  });
  const trim = new THREE.MeshStandardMaterial({
    name: `trim-${e.code}`,
    color: e.trim,
    metalness: 0.88,
    roughness: 0.62,
    roughnessMap: brushed,
    bumpMap: brushed,
    bumpScale: 0.25,
    map: wear,
  });
  const smoke = new THREE.MeshPhysicalMaterial({
    name: `smoke-${e.code}`,
    color: new THREE.Color(e.smoke).lerp(new THREE.Color(color.paper), 0.62),
    metalness: 0,
    roughness: 0.1,
    transmission: 0.88,
    thickness: 0.6,
    ior: 1.49,
    attenuationColor: new THREE.Color(e.smoke).lerp(new THREE.Color(color.claro), 0.25),
    attenuationDistance: 1.6,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  });
  const polymer = new THREE.MeshStandardMaterial({ name: "polymer", color: color.shadow, metalness: 0, roughness: 0.82 });
  const chimney = new THREE.MeshStandardMaterial({ name: "chimney", color: color.oscuro, metalness: 0.2, roughness: 0.5 });
  // The front artwork: the character figure and वि from the concept mockup, printed in a tint of
  // the edition finish so each edition reads as its own colourway.
  const artwork = new THREE.MeshStandardMaterial({
    name: `artwork-${e.code}`,
    map: tx ? T.figureArt() : null,
    color: artTint(e),
    emissive: artTint(e).multiplyScalar(0.06),
    emissiveMap: tx ? T.figureArt() : null,
    metalness: 0.25,
    roughness: 0.72,
    bumpMap: tx ? brushed : null,
    bumpScale: 0.12,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const plateMat = new THREE.MeshStandardMaterial({
    name: `plate-${e.code}`,
    map: tx ? T.rearLabel(e) : null,
    color: tx ? "#ffffff" : e.plate,
    metalness: 0.45,
    roughness: 0.6,
    bumpMap: brushed,
    bumpScale: 0.15,
  });
  const research = new THREE.MeshStandardMaterial({
    name: "research-volume",
    color: color.coloradoClaro,
    map: tx ? T.hatch(color.coloradoClaro) : null,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: THREE.DoubleSide,
    metalness: 0,
    roughness: 1,
  });
  const researchLine = new THREE.LineBasicMaterial({ name: "research-edge", color: color.coloradoClaro, transparent: true, opacity: 0.95 });
  return { shell, trim, smoke, polymer, chimney, artwork, plate: plateMat, research, researchLine, maps: { brushed, wear } };
}
export type DeviceMaterials = ReturnType<typeof deviceMaterials>;

function mesh(g: THREE.BufferGeometry, m: THREE.Material, name: string, shadows = true) {
  const o = new THREE.Mesh(g, m);
  o.name = name;
  o.castShadow = shadows;
  o.receiveShadow = shadows;
  return o;
}

/** A reserved research volume: hatched translucent box with crisp edges. Not a design. */
function reserved(w: number, h: number, d: number, m: DeviceMaterials, name: string) {
  const grp = new THREE.Group();
  const g = new THREE.BoxGeometry(w, h, d);
  grp.add(mesh(g, m.research, `${name}-volume`, false));
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(g), m.researchLine);
  edges.name = `${name}-edges`;
  grp.add(edges);
  // corner ticks: drafting marks that read as "volume held, contents undecided"
  return grp;
}

export function buildDevice(e: Edition, opts: BuildOptions = {}) {
  const m = deviceMaterials(e, opts);
  const root = new THREE.Group();
  root.name = `vi-device-${e.code}`;
  const parts = {} as Record<PartId, THREE.Group>;
  const add = (id: PartId, ...children: THREE.Object3D[]) => {
    const g = new THREE.Group();
    g.name = id;
    children.forEach((c) => g.add(c));
    parts[id] = g;
    root.add(g);
    return g;
  };

  // Housing frame: a square ring with machined chamfers.
  const ring = plate(BODY.w, BODY.h, 0.8, BODY.frameDepth, 0.06, { w: BODY.w - 0.34, h: BODY.h - 0.34, r: 0.64 });
  ring.translate(0, BODY.cy, 0);
  // a turned recess where the control sits
  const recess = block(0.08, 1.15, 0.62, 0.04);
  recess.translate(BODY.w / 2 - 0.02, BODY.cy + 0.8, 0);
  add("frame", mesh(ring, m.shell, "frame-ring"), mesh(recess, m.chimney, "frame-control-recess"));

  // Front and rear panels: inset slightly so the seam reads as a fine shadow line.
  const panelGeo = () => plate(BODY.w - 0.1, BODY.h - 0.1, 0.76, BODY.panel, 0.045).translate(0, BODY.cy, 0);
  const artGeo = new THREE.ShapeGeometry(roundedRect(BODY.w - 0.34, BODY.h - 0.34, 0.6), 24);
  normaliseUV(artGeo);
  artGeo.translate(0, BODY.cy, ZP + BODY.panel / 2 + 0.003);
  add("front", mesh(panelGeo().translate(0, 0, ZP), m.shell, "front-panel"), mesh(artGeo, m.artwork, "front-artwork", false));

  const rearPanel = mesh(panelGeo().translate(0, 0, -ZP), m.shell, "rear-panel");
  const tag = plate(3.5, 3.36, 0.14, 0.035, 0.012);
  tag.translate(0, BODY.cy, -ZP - BODY.panel / 2 - 0.018);
  const tagFace = new THREE.PlaneGeometry(3.42, 3.28);
  tagFace.rotateY(Math.PI);
  tagFace.translate(0, BODY.cy, -ZP - BODY.panel / 2 - 0.037);
  const screws = [-1, 1].flatMap((sx) =>
    [-1, 1].map((sy) => {
      const s = screw();
      s.translate(sx * 1.56, BODY.cy + sy * 1.49, -ZP - BODY.panel / 2 - 0.06);
      return mesh(s, m.trim, `rear-screw-${sx > 0 ? "r" : "l"}${sy > 0 ? "t" : "b"}`);
    }),
  );
  add("rear", rearPanel, mesh(tag, m.trim, "rear-plate-base"), mesh(tagFace, m.plate, "rear-plate-label", false), ...screws);

  // Side control: a single machined button.
  const btn = plate(0.46, 0.92, 0.2, 0.14, 0.035);
  btn.rotateY(Math.PI / 2);
  btn.translate(BODY.w / 2 + 0.04, BODY.cy + 0.8, 0);
  add("control", mesh(btn, m.trim, "control-button"));

  // Collar: turned brass ring that seats the mouthpiece.
  const collar: Section[] = [
    { y: TOP - 0.02, w: 2.34, d: 1.18, n: 4 },
    { y: TOP + 0.03, w: 2.46, d: 1.28, n: 4 },
    { y: TOP + 0.24, w: 2.46, d: 1.28, n: 4 },
    { y: TOP + 0.29, w: 2.3, d: 1.16, n: 4 },
  ];
  add("collar", mesh(loft(collar), m.trim, "collar-ring"));

  // Mouthpiece: smoked, tapered, with an inner chimney visible through it.
  const y0 = TOP + 0.29;
  const mp: Section[] = [
    { y: y0, w: 2.24, d: 1.12, n: 7 },
    { y: y0 + 0.08, w: 2.26, d: 1.14, n: 7 },
    { y: y0 + 0.9, w: 2.02, d: 0.98, n: 6.5 },
    { y: y0 + 1.62, w: 1.74, d: 0.8, n: 6 },
    { y: y0 + 1.74, w: 1.7, d: 0.77, n: 6 },
    { y: y0 + 1.8, w: 1.62, d: 0.7, n: 5.5 },
    { y: y0 + 1.83, w: 1.5, d: 0.6, n: 5 },
  ];
  const chimney = loft([
    { y: y0 + 0.02, w: 0.6, d: 0.3, n: 3 },
    { y: y0 + 1.8, w: 0.5, d: 0.2, n: 3 },
  ]);
  const slot = new THREE.ShapeGeometry(roundedRect(0.82, 0.14, 0.07));
  slot.rotateX(-Math.PI / 2);
  slot.translate(0, y0 + 1.835, 0);
  add("mouthpiece", mesh(loft(mp, 96), m.smoke, "mouthpiece-shell"), mesh(chimney, m.chimney, "mouthpiece-chimney"), mesh(slot, m.chimney, "mouthpiece-slot", false));

  // Internal chassis: ribbed tray (structural placeholder).
  const trayWall = plate(3.96, 3.96, 0.6, 0.92, 0.02, { w: 3.7, h: 3.7, r: 0.48 }).translate(0, BODY.cy, 0);
  const trayBack = plate(3.96, 3.96, 0.6, 0.08, 0.015).translate(0, BODY.cy, -0.42);
  const ribs = [-1.25, 0.35].map((dy, i) => mesh(block(3.66, 0.06, 0.8, 0.02).translate(0, BODY.cy + dy, -0.02), m.polymer, `chassis-rib-${i}`));
  add("chassis", mesh(trayWall, m.polymer, "chassis-wall"), mesh(trayBack, m.polymer, "chassis-back"), ...ribs);

  // Reserved research volumes and the power placeholder.
  add("moduleA", reserved(2.7, 1.5, 0.5, m, "moduleA-formulation").translateY(BODY.cy + 0.75).translateZ(0.12));
  add("moduleB", reserved(1.3, 0.5, 0.5, m, "moduleB-delivery").translateY(TOP - 0.32));
  add("moduleC", reserved(3.2, 1.0, 0.08, m, "moduleC-dose-control").translateY(BODY.cy - 0.9).translateZ(0.3));
  add("power", reserved(3.0, 0.9, 0.4, m, "power-placeholder").translateY(BODY.cy - 1.55).translateZ(-0.18));

  return { root, parts, mats: m };
}
export type DeviceBuild = ReturnType<typeof buildDevice>;

/** Places every part for an explode amount (0 assembled, 1 fully exploded). */
export function applyExplode(b: DeviceBuild, e: number) {
  for (const id of Object.keys(b.parts) as PartId[]) {
    const k = partT(id, e);
    const [x, y, z] = explodeSpec[id].to;
    b.parts[id].position.set(x * k, y * k, z * k);
  }
}

/** Packaging: a rigid two-piece carton with typographic faces. */
export function buildPackaging(e: Edition, opts: BuildOptions = {}) {
  const tx = opts.textures !== false;
  const W = 5.8, H = 8.6, D = 2.6;
  const paper = (map: THREE.Texture | null) =>
    new THREE.MeshStandardMaterial({ name: `carton-${e.code}`, color: tx ? "#ffffff" : e.pack.base, map, roughness: 0.86, metalness: 0 });
  const side = paper(tx ? T.packFace(e, "side") : null);
  const top = paper(tx ? T.packFace(e, "top") : null);
  const front = paper(tx ? T.packFace(e, "front") : null);
  const back = paper(tx ? T.packFace(e, "back") : null);
  const plain = paper(null);
  plain.color.set(e.pack.base);
  const g = new THREE.BoxGeometry(W, H, D);
  const box = new THREE.Mesh(g, [side, side, top, plain, front, back]);
  box.name = `carton-${e.code}`;
  box.castShadow = box.receiveShadow = true;
  // the lid line: a fine groove a third of the way down
  const seam = new THREE.Mesh(new THREE.BoxGeometry(W + 0.01, 0.02, D + 0.01), new THREE.MeshStandardMaterial({ color: e.pack.rule, roughness: 0.9 }));
  seam.position.y = H / 2 - 2.4;
  seam.name = "carton-lid-seam";
  const grp = new THREE.Group();
  grp.name = `vi-packaging-${e.code}`;
  grp.add(box, seam);
  return grp;
}
