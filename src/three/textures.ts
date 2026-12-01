import * as THREE from "three";
import type { Edition } from "@/design/tokens";
import { rearPlate } from "@/content/device";

/**
 * Procedural surface textures, drawn on canvas in the browser (also used by the GLB exporter,
 * which runs in a browser). No downloaded imagery.
 */

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

/** Resolves a next/font family from its CSS variable, with a fallback stack. */
function fam(cssVar: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  return v ? `${v}, ${fallback}` : fallback;
}
export const fonts = () => ({
  deva: fam("--font-noto-serif-deva", '"Noto Serif Devanagari", serif'),
  serif: fam("--font-bodoni", '"Bodoni Moda", Didot, serif'),
  cond: fam("--font-barlow-cond", '"Barlow Condensed", "Arial Narrow", sans-serif'),
});

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function tex(c: HTMLCanvasElement, srgb: boolean, repeat = 1) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  return t;
}

/** Brushed metal: fine horizontal grain. Used as a roughness and bump map. */
export function brushed(seed = 3) {
  const [c, g] = canvas(1024, 1024);
  const r = rng(seed);
  g.fillStyle = "rgb(128,128,128)";
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 9000; i++) {
    const y = r() * 1024, x = r() * 1024, len = 80 + r() * 600;
    const v = Math.round(100 + r() * 60);
    g.strokeStyle = `rgba(${v},${v},${v},${0.25 + r() * 0.35})`;
    g.lineWidth = r() < 0.9 ? 1 : 2;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + len, y + (r() - 0.5) * 0.6);
    g.stroke();
  }
  return tex(c, false, 1);
}

/** Weathering: a near-white multiplier with soft mottling, dust in corners and fine scratches. */
export function weathering(seed = 7, amount = 0.5) {
  const [c, g] = canvas(1024, 1024);
  const r = rng(seed);
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90 * amount + 12; i++) {
    const x = r() * 1024, y = r() * 1024, rad = 20 + r() * 140;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    const a = 0.02 + r() * 0.05 * amount;
    grd.addColorStop(0, `rgba(70,52,40,${a})`);
    grd.addColorStop(1, "rgba(70,52,40,0)");
    g.fillStyle = grd;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 260 * amount; i++) {
    const x = r() * 1024, y = r() * 1024, len = 6 + r() * 60, ang = (r() - 0.5) * 1.2;
    g.strokeStyle = `rgba(255,255,255,${0.12 + r() * 0.2})`;
    g.lineWidth = 0.7;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.stroke();
  }
  return tex(c, true, 1);
}

/**
 * The front engraving: वि, set in Noto Serif Devanagari and slanted by hand (the font has no
 * italic), placed as a maker's mark. Returned as a colour map and a matching bump map.
 */
export function engraving(ink: string, size = 1024) {
  const draw = (fill: string, bg: string | null) => {
    const [c, g] = canvas(size, size);
    if (bg) {
      g.fillStyle = bg;
      g.fillRect(0, 0, size, size);
    }
    g.save();
    g.translate(size * 0.14, size * 0.36);
    g.transform(1, 0, -0.21, 1, 0, 0); // custom oblique, about 12°
    g.font = `600 ${size * 0.26}px ${fonts().deva}`;
    g.fillStyle = fill;
    g.textBaseline = "alphabetic";
    g.fillText("वि", 0, 0);
    g.restore();
    return c;
  };
  const map = tex(draw(ink, null), true);
  const bump = tex(draw("#000000", "#ffffff"), false);
  map.wrapS = map.wrapT = bump.wrapS = bump.wrapT = THREE.ClampToEdgeWrapping;
  return { map, bump };
}

function hairline(g: CanvasRenderingContext2D, x0: number, x1: number, y: number, w = 2) {
  g.fillRect(x0, y - w / 2, x1 - x0, w);
}

/** Wraps a sentence into lines that fit `max` pixels. */
function wrap(g: CanvasRenderingContext2D, text: string, max: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const t = line ? line + " " + w : w;
    if (g.measureText(t).width > max && line) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

/** The rear technical plate, in the manner of an old equipment tag. */
export function rearLabel(e: Edition) {
  const W = 1024, H = 980;
  const [c, g] = canvas(W, H);
  const f = fonts();
  const p = rearPlate(e.code, e.name);
  g.fillStyle = e.plate;
  g.fillRect(0, 0, W, H);
  g.fillStyle = e.ink;
  const L = 70, R = W - 70;
  g.font = `500 74px ${f.serif}`;
  g.fillText(p.head, L, 130);
  g.font = `500 34px ${f.cond}`;
  g.textAlign = "right";
  g.fillText(p.ref, R, 128);
  g.textAlign = "left";
  hairline(g, L, R, 168, 3);
  g.font = `600 30px ${f.cond}`;
  g.fillText("RESEARCH CONCEPT", L, 214);
  hairline(g, L, R, 236, 1.5);
  let y = 282;
  for (const [k, v] of p.rows) {
    g.font = `600 25px ${f.cond}`;
    g.fillText(k.toUpperCase(), L, y);
    g.font = `400 25px ${f.cond}`;
    for (const line of wrap(g, v, R - L - 250)) {
      g.fillText(line, L + 250, y);
      y += 32;
    }
    y += 10;
  }
  hairline(g, L, R, y, 1.5);
  y += 52;
  g.font = `700 38px ${f.cond}`;
  g.fillText(p.warning.toUpperCase(), L, y);
  // Hatched warning block, drawn in the plate ink.
  for (let i = 0; i < 4; i++) {
    const x = R - 110 + i * 26;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + 14, y);
    g.lineTo(x + 30, y - 30);
    g.lineTo(x + 16, y - 30);
    g.fill();
  }
  y += 44;
  g.font = `400 23px ${f.cond}`;
  for (const line of wrap(g, p.safety, R - L)) {
    g.fillText(line, L, y);
    y += 30;
  }
  y += 16;
  g.setLineDash([8, 6]);
  g.strokeStyle = e.ink;
  g.lineWidth = 1.5;
  g.strokeRect(L, y, R - L, 70);
  g.setLineDash([]);
  g.font = `500 21px ${f.cond}`;
  g.fillText(p.reserved.toUpperCase(), L + 18, y + 43);
  return tex(c, true);
}

/** Diagonal hatch for reserved research volumes: unresolved, so drawn, not rendered as a part. */
export function hatch(ink: string) {
  const [c, g] = canvas(256, 256);
  g.strokeStyle = ink;
  g.lineWidth = 3;
  for (let i = -256; i < 512; i += 22) {
    g.beginPath();
    g.moveTo(i, 256);
    g.lineTo(i + 256, 0);
    g.stroke();
  }
  return tex(c, true, 2);
}

export type PackFace = "front" | "back" | "side" | "top";

/** Packaging carton faces. Typography only. */
export function packFace(e: Edition, face: PackFace) {
  const W = 640, H = face === "top" ? 300 : face === "side" ? 300 : 960;
  const [c, g] = canvas(face === "side" ? 300 : W, face === "side" ? 960 : H);
  const f = fonts();
  const cw = c.width, ch = c.height;
  g.fillStyle = e.pack.base;
  g.fillRect(0, 0, cw, ch);
  g.fillStyle = e.pack.ink;
  g.strokeStyle = e.pack.rule;
  g.lineWidth = 2;
  g.strokeRect(24, 24, cw - 48, ch - 48);
  if (face === "front") {
    g.save();
    g.translate(cw / 2 - 150, ch * 0.5);
    g.transform(1, 0, -0.21, 1, 0, 0);
    g.font = `600 300px ${f.deva}`;
    g.fillText("वि", 0, 0);
    g.restore();
    g.font = `500 44px ${f.serif}`;
    g.textAlign = "center";
    g.fillText("V by square.", cw / 2, ch * 0.66);
    g.fillStyle = e.pack.rule;
    g.fillRect(cw / 2 - 40, ch * 0.7, 80, 2);
    g.fillStyle = e.pack.ink;
    g.font = `600 30px ${f.cond}`;
    g.fillText(`${e.code} · ${e.name.toUpperCase()}`, cw / 2, ch * 0.76);
    g.font = `500 22px ${f.cond}`;
    g.fillText("INDUSTRIAL DESIGN CONCEPT · NOT FOR HUMAN USE", cw / 2, ch - 64);
  } else if (face === "back") {
    const p = rearPlate(e.code, e.name);
    g.font = `500 40px ${f.serif}`;
    g.fillText(p.head, 60, 110);
    g.font = `500 22px ${f.cond}`;
    let y = 170;
    for (const [k, v] of p.rows) {
      g.font = `600 20px ${f.cond}`;
      g.fillText(k.toUpperCase(), 60, y);
      y += 28;
      g.font = `400 22px ${f.cond}`;
      for (const l of wrap(g, v, cw - 120)) {
        g.fillText(l, 60, y);
        y += 28;
      }
      y += 14;
    }
    g.font = `700 28px ${f.cond}`;
    g.fillText(p.warning.toUpperCase(), 60, y + 20);
    g.font = `400 20px ${f.cond}`;
    y += 60;
    for (const l of wrap(g, p.safety, cw - 120)) {
      g.fillText(l, 60, y);
      y += 26;
    }
  } else if (face === "side") {
    g.save();
    g.translate(cw / 2 + 12, ch / 2);
    g.rotate(-Math.PI / 2);
    g.font = `600 34px ${f.cond}`;
    g.textAlign = "center";
    g.fillText(`V BY SQUARE.  ·  ${e.code} / 001`, 0, 0);
    g.restore();
  } else {
    g.font = `600 120px ${f.deva}`;
    g.textAlign = "center";
    g.fillText("वि", cw / 2, ch / 2 + 40);
  }
  const t = tex(c, true);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

let woodcut: HTMLImageElement | null = null;
let woodcutLoaded: Promise<HTMLImageElement> | null = null;
/** Loads the supplied woodcut rider once. */
export function woodcutReady() {
  if (!woodcutLoaded)
    woodcutLoaded = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve((woodcut = img));
      img.src = "/art/woodcut-rider.webp";
    });
  return woodcutLoaded;
}
/** Back-compat for the exporter. */
export const figureReady = () => woodcutReady().then(() => undefined);

/**
 * The etched front: the woodcut rider cut into the metal, with वि cut deeper at the upper left.
 * Returns a colour map (finish with the groove colour revealed), a bump map (grooves sit lower) and a
 * roughness map (grooves are matte). Redrawn per edition, and again when the woodcut and fonts arrive.
 */
export function etching(e: Edition) {
  const N = 1024;
  const shape = () => {
    const [c, g] = canvas(N, N);
    // white = untouched surface, black = groove
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, N, N);
    if (woodcut) {
      g.save();
      g.globalAlpha = 0.92;
      g.drawImage(woodcut, 0, 0, N, N);
      g.restore();
      // clear a quiet field at the upper left for the mark
      const grd = g.createRadialGradient(N * 0.2, N * 0.2, 0, N * 0.2, N * 0.2, N * 0.42);
      grd.addColorStop(0, "rgba(255,255,255,1)");
      grd.addColorStop(0.62, "rgba(255,255,255,0.95)");
      grd.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, N, N);
    }
    g.save();
    g.translate(N * 0.07, N * 0.33);
    g.transform(1, 0, -0.21, 1, 0, 0);
    g.font = `700 ${N * 0.27}px ${fonts().deva}`;
    g.fillStyle = "#000000";
    g.fillText("वि", 0, 0);
    g.restore();
    return c;
  };
  const mask = shape();
  // colour: finish everywhere, the etch colour in the grooves
  const [cc, cg] = canvas(N, N);
  const md = mask.getContext("2d")!.getImageData(0, 0, N, N).data;
  const out = cg.createImageData(N, N);
  const base = hexRGB(e.finish), groove = hexRGB(e.etch);
  for (let i = 0; i < md.length; i += 4) {
    const k = 1 - md[i] / 255; // 1 in the groove
    out.data[i] = base[0] + (groove[0] - base[0]) * k;
    out.data[i + 1] = base[1] + (groove[1] - base[1]) * k;
    out.data[i + 2] = base[2] + (groove[2] - base[2]) * k;
    out.data[i + 3] = 255;
  }
  cg.putImageData(out, 0, 0);
  const [rc, rg] = canvas(N, N);
  rg.drawImage(mask, 0, 0);
  rg.globalCompositeOperation = "difference";
  rg.fillStyle = "#ffffff";
  rg.fillRect(0, 0, N, N); // inverted: grooves bright = rough
  const map = tex(cc, true);
  const bump = tex(mask, false);
  const rough = tex(rc, false);
  for (const t of [map, bump, rough]) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return { map, bump, rough };
}

function hexRGB(h: string): [number, number, number] {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
