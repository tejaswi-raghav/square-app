import * as THREE from "three";
import { color } from "@/design/tokens";

/**
 * Printed surfaces for the kit, drawn on canvas at runtime: no image downloads.
 * Uses the page's Geist font once it has loaded.
 */

const FONT = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--font-geist-sans").trim() || "Helvetica, Arial, sans-serif";
const MONO = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() || "ui-monospace, monospace";

function canvas(size = 1024) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return [c, c.getContext("2d")!] as const;
}

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function toTexture(c: HTMLCanvasElement, srgb = true, onBoxTop = false) {
  const t = new THREE.CanvasTexture(c);
  if (onBoxTop) {
    // A box's top face maps UVs a quarter-turn from a plane; turn the print to match.
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI / 2;
  }
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/** Fibre-paper grain, used as bump and roughness variation. */
export function grainTexture(seed = 7) {
  const [c, g] = canvas(512);
  const img = g.createImageData(512, 512);
  const r = seeded(seed);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 118 + (r() - 0.5) * 70;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // fibres
  g.globalAlpha = 0.12;
  for (let i = 0; i < 900; i++) {
    g.strokeStyle = r() > 0.5 ? "#000" : "#fff";
    g.lineWidth = 0.6 + r() * 0.8;
    const x = r() * 512, y = r() * 512, a = r() * Math.PI, l = 6 + r() * 22;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  const t = toTexture(c, false);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

const DEVA = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--font-noto-deva").trim() || "sans-serif";

/**
 * Front face engraving, on a transparent background so the edition finish shows through:
 * the वि/V wordmark, the edition code, a 5 × 5 day counter and one small status square.
 * `light` engraves in pale ink for the dark editions.
 */
export function frontFace(code = "OS", light = true) {
  const [c, g] = canvas();
  g.clearRect(0, 0, 1024, 1024);
  const ink = light ? "rgba(242,242,240,0.62)" : "rgba(20,20,20,0.6)";
  const faint = light ? "rgba(242,242,240,0.16)" : "rgba(20,20,20,0.14)";
  const cell = 34, gap = 22, total = cell * 5 + gap * 4, ox = 1024 - 96 - total, oy = 120;
  for (let i = 0; i < 25; i++) {
    g.fillStyle = i < 7 ? ink : faint;
    g.fillRect(ox + (i % 5) * (cell + gap), oy + Math.floor(i / 5) * (cell + gap), cell, cell);
  }
  // status: one square, the only coloured element on the device
  g.fillStyle = color.signal;
  g.fillRect(96, 120, 22, 22);
  g.fillStyle = ink;
  g.font = `500 150px ${DEVA()}`;
  g.textBaseline = "alphabetic";
  g.fillText("वि", 92, 900);
  const w = g.measureText("वि").width;
  g.font = `200 140px ${FONT()}`;
  g.fillText("/", 92 + w + 6, 896);
  const w2 = g.measureText("/").width;
  g.font = `500 150px ${FONT()}`;
  g.fillText("V", 92 + w + w2 + 14, 900);
  g.font = `400 30px ${MONO()}`;
  g.textAlign = "right";
  g.fillText(`${code} · concept 001`, 928, 900);
  return toTexture(c);
}

/** Back face: prescription label area; transparent elsewhere so the finish shows. */
export function backFace() {
  const [c, g] = canvas();
  g.clearRect(0, 0, 1024, 1024);
  g.fillStyle = color.white;
  g.fillRect(96, 300, 832, 420);
  g.fillStyle = color.carbon;
  g.font = `600 52px ${FONT()}`;
  g.fillText("prescription only", 140, 390);
  g.font = `400 28px ${MONO()}`;
  const rows = ["patient", "prescriber", "course ends", "concept · not for human use"];
  rows.forEach((r, i) => {
    g.fillStyle = color.carbon;
    g.fillText(r, 140, 470 + i * 62);
    if (i < 3) {
      g.fillStyle = color.border;
      g.fillRect(420, 476 + i * 62, 460, 3);
    }
  });
  g.fillStyle = "rgba(242,242,240,0.7)";
  g.font = `400 26px ${MONO()}`;
  g.fillText("no nicotine · no flavours · no heat", 96, 940);
  return toTexture(c);
}

/** Cartridge label: says plainly that it is empty. */
export function cartridgeLabel() {
  const [c, g] = canvas(512);
  g.fillStyle = color.coloradoClaro;
  g.fillRect(0, 0, 512, 512);
  g.fillStyle = color.oscuro;
  g.font = `600 54px ${FONT()}`;
  g.fillText("varenicline", 36, 120);
  g.font = `400 26px ${MONO()}`;
  g.fillText("cartridge · concept", 36, 180);
  g.fillText("dose: not established", 36, 380);
  g.fillText("empty · not for use", 36, 430);
  return toTexture(c);
}

/** Circuit board: square traces, no decoration beyond what boards look like. */
export function boardTexture() {
  const [c, g] = canvas(512);
  g.fillStyle = color.colorado;
  g.fillRect(0, 0, 512, 512);
  const r = seeded(11);
  g.strokeStyle = color.coloradoClaro;
  g.lineWidth = 3;
  for (let i = 0; i < 40; i++) {
    const x = Math.round(r() * 16) * 32, y = Math.round(r() * 16) * 32;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (r() > 0.5 ? 96 : 0), y + (r() > 0.5 ? 0 : 96));
    g.stroke();
  }
  g.fillStyle = color.oscuro;
  g.fillRect(200, 180, 112, 112);
  g.fillRect(64, 360, 64, 64);
  return toTexture(c);
}

/** Small data URL of a material swatch, for the 2D material list. */
export function swatchDataUrl(hex: string, seed = 3) {
  const [c, g] = canvas(160);
  g.fillStyle = hex;
  g.fillRect(0, 0, 160, 160);
  const r = seeded(seed);
  g.globalAlpha = 0.1;
  for (let i = 0; i < 260; i++) {
    g.strokeStyle = r() > 0.5 ? "#000" : "#fff";
    const x = r() * 160, y = r() * 160, a = r() * Math.PI, l = 3 + r() * 12;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  return c.toDataURL("image/png");
}
