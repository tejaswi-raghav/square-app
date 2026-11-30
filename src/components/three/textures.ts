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

/** Sleeve top: Claro board, wordmark, square window cut out (alpha). */
export function sleeveTop() {
  const [c, g] = canvas();
  g.fillStyle = color.claro;
  g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = color.oscuro;
  g.font = `600 112px ${FONT()}`;
  g.textBaseline = "alphabetic";
  g.fillText("square", 72, 950);
  g.fillRect(72, 72, 34, 34);
  g.font = `400 30px ${MONO()}`;
  g.fillStyle = color.maduro;
  g.fillText("sq-01  quit kit", 72, 830);
  g.fillText("concept. not for sale.", 600, 950);
  g.textAlign = "right";
  g.fillText("96 × 96 × 24", 952, 104);
  // window
  g.clearRect(352, 352, 320, 320);
  return toTexture(c, true, true);
}

/** Lid: Oscuro with an embossed 5 × 5 grid and a small wordmark. */
export function lidTop() {
  const [c, g] = canvas();
  g.fillStyle = color.oscuro;
  g.fillRect(0, 0, 1024, 1024);
  const cell = 64, gap = 12, total = cell * 5 + gap * 4, o = (1024 - total) / 2;
  for (let i = 0; i < 25; i++) {
    const x = o + (i % 5) * (cell + gap), y = o + Math.floor(i / 5) * (cell + gap);
    g.fillStyle = i < 7 ? color.coloradoClaro : color.maduro;
    g.fillRect(x, y, cell, cell);
  }
  g.fillStyle = color.claro;
  g.font = `600 64px ${FONT()}`;
  g.fillText("square", 72, 960);
  g.font = `400 26px ${MONO()}`;
  g.fillStyle = color.coloradoClaro;
  g.textAlign = "right";
  g.fillText("break the habit.", 952, 960);
  return toTexture(c);
}

/** Coach card: a square-module pattern standing in for a referral code. Not scannable. */
export function coachCard() {
  const [c, g] = canvas();
  g.fillStyle = color.coloradoClaro;
  g.fillRect(0, 0, 1024, 1024);
  const r = seeded(42), n = 21, m = 18, o = 512 - (n * m) / 2;
  g.fillStyle = color.paper;
  g.fillRect(o - 24, o - 24, n * m + 48, n * m + 48);
  g.fillStyle = color.oscuro;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (finder) {
        const fx = x % 14, fy = y % 14;
        const ring = fx === 0 || fx === 6 || fy === 0 || fy === 6;
        const core = fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4;
        if (ring || core) g.fillRect(o + x * m, o + y * m, m, m);
      } else if (r() > 0.52) g.fillRect(o + x * m, o + y * m, m, m);
    }
  g.font = `600 56px ${FONT()}`;
  g.fillText("scan at the chair", 72, 140);
  g.font = `400 28px ${MONO()}`;
  g.fillStyle = color.maduro;
  g.fillText("coach card · concept, not a live code", 72, 960);
  return toTexture(c, true, true);
}

/** Clinic check card: the follow-up record. */
export function checkCard() {
  const [c, g] = canvas();
  g.fillStyle = color.paper;
  g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = color.oscuro;
  g.font = `600 56px ${FONT()}`;
  g.fillText("clinic check", 72, 140);
  g.font = `400 30px ${MONO()}`;
  const rows = ["referred by", "quit date", "follow-up visit", "checked result", "next step"];
  rows.forEach((row, i) => {
    const y = 300 + i * 120;
    g.fillStyle = color.maduro;
    g.fillText(row, 72, y);
    g.fillStyle = color.border;
    g.fillRect(420, y + 8, 532, 3);
  });
  g.strokeStyle = color.oscuro;
  g.lineWidth = 4;
  g.strokeRect(420, 300 + 3 * 120 - 44, 44, 44);
  g.fillStyle = color.maduro;
  g.fillText("completed by clinic staff · concept", 72, 960);
  return toTexture(c, true, true);
}

/** Trigger journal cover. */
export function journalCover() {
  const [c, g] = canvas();
  g.fillStyle = color.claro;
  g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = color.oscuro;
  g.font = `600 96px ${FONT()}`;
  g.fillText("trigger", 72, 200);
  g.fillText("journal", 72, 300);
  g.font = `600 420px ${FONT()}`;
  g.fillStyle = color.coloradoClaro;
  g.textAlign = "right";
  g.fillText("25", 980, 940);
  g.textAlign = "left";
  g.font = `400 28px ${MONO()}`;
  g.fillStyle = color.maduro;
  g.fillText("notice · delay · replace · return", 72, 380);
  return toTexture(c, true, true);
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
