/**
 * square design tokens. Single source for TypeScript (3D materials, canvas textures, tests).
 * CSS mirrors these in src/styles/tokens.css. tests/tokens.test.ts keeps the two in sync
 * and checks WCAG contrast for every text pairing we use.
 *
 * The six brand colours follow the traditional cigar-wrapper shades. The UI stays warm
 * cream and almost-black brown; the active edition supplies the environmental accents. Red is
 * reserved for the favicon and functional warnings.
 */
export const wrapper = {
  claro: "#D9C3A5", // CL
  coloradoClaro: "#B58A50", // CC
  colorado: "#8B5E3C", // CO
  coloradoMaduro: "#794336", // CM
  maduro: "#432C23", // MA
  oscuro: "#191513", // OS
} as const;

export const color = {
  ...wrapper,
  paper: "#F4EDE3", // primary background
  ink: "#191513", // primary text
  inkSoft: "#432C23", // secondary text
  border: "#D4C6B6",
  accent: "#794336", // interactive
  accentDecor: "#B58A50", // decorative only, never body text on paper
  // Functional colours, kept apart from the brand set so warnings never read as decoration.
  danger: "#A32117",
  dangerOnDark: "#FF9C8F",
  success: "#2D6640",
  successOnDark: "#9CD6AE",
  notice: "#1F4F7A",
  // Functional surfaces for the cinematic chapters.
  dust: "#E8DCCB", // pale sand panel
  shadow: "#2A2421", // deep shadow panel
  shadowLine: "#3A302A", // hairlines on dark
  shadowSoft: "#CDB596", // secondary text on dark
} as const;

/** Text/background pairs the site actually uses. Each must reach WCAG AA (4.5:1 body, 3:1 large). */
export const textPairs: Array<{ fg: string; bg: string; min: number; use: string }> = [
  { fg: color.ink, bg: color.paper, min: 4.5, use: "body on paper" },
  { fg: color.inkSoft, bg: color.paper, min: 4.5, use: "secondary on paper" },
  { fg: color.accent, bg: color.paper, min: 4.5, use: "links on paper" },
  { fg: color.ink, bg: color.claro, min: 4.5, use: "body on claro surface" },
  { fg: color.inkSoft, bg: color.claro, min: 4.5, use: "secondary on claro" },
  { fg: color.paper, bg: color.ink, min: 4.5, use: "button text" },
  { fg: color.claro, bg: color.oscuro, min: 4.5, use: "body on oscuro" },
  { fg: color.coloradoClaro, bg: color.oscuro, min: 4.5, use: "accents on oscuro" },
  { fg: color.claro, bg: color.maduro, min: 4.5, use: "body on maduro" },
  { fg: color.paper, bg: color.coloradoMaduro, min: 4.5, use: "text on colorado maduro" },
  { fg: color.danger, bg: color.paper, min: 4.5, use: "errors on paper" },
  { fg: color.success, bg: color.paper, min: 4.5, use: "success on paper" },
  { fg: color.dangerOnDark, bg: color.oscuro, min: 4.5, use: "errors on oscuro" },
  { fg: color.successOnDark, bg: color.oscuro, min: 4.5, use: "success on oscuro" },
  { fg: color.claro, bg: color.shadow, min: 4.5, use: "body on shadow" },
  { fg: color.shadowSoft, bg: color.oscuro, min: 4.5, use: "secondary on oscuro" },
  { fg: color.ink, bg: color.dust, min: 4.5, use: "body on dust" },
  { fg: color.inkSoft, bg: color.dust, min: 4.5, use: "secondary on dust" },
];

/**
 * Three product editions. They are visual configurations only: the same base geometry in three
 * material finishes, each with its own environment. They are not flavours and say nothing about
 * medical effect. Our research establishes no flavours for this concept.
 *
 * `ui`/`uiSoft` keep AA contrast on the edition's `horizon` (the panel colour of its chapter).
 */
export type EditionCode = "CL" | "CM" | "OS";
export interface Edition {
  code: EditionCode;
  name: string;
  /** Primary finish of the housing. */
  finish: string;
  /** The brief's supporting colours, in order. */
  support: [string, string, string];
  metal: { metalness: number; roughness: number; wear: number };
  /** Exposed machined trim: frame chamfer and control. */
  trim: string;
  /** Engraving on the front and ink on the rear plate. */
  ink: string;
  /** Colour revealed in the etched grooves of the front artwork. */
  etch: string;
  /** Rear plate base. */
  plate: string;
  /** Smoked mouthpiece tint. */
  smoke: string;
  /** Packaging carton: base, ink, rule. */
  pack: { base: string; ink: string; rule: string };
  env: {
    place: string;
    horizon: string;
    zenith: string;
    ground: string;
    rock: string;
    sun: string;
    sunIntensity: number;
    /** Sun direction, from the scene toward the light. */
    sunDir: [number, number, number];
    ambient: number;
    dust: string;
    landform: "mesas" | "canyon" | "volcanic";
  };
  ui: string;
  uiSoft: string;
}

export const editions: Edition[] = [
  {
    code: "CL",
    name: "Claro",
    finish: "#D9C3A5",
    support: ["#F4EDE3", "#B58A50", "#432C23"],
    metal: { metalness: 0.72, roughness: 0.4, wear: 0.35 },
    trim: "#B58A50",
    ink: "#432C23",
    etch: "#432C23",
    plate: "#F4EDE3",
    smoke: "#432C23",
    pack: { base: "#F4EDE3", ink: "#432C23", rule: "#B58A50" },
    env: {
      place: "Pale desert. Sandstone formations, warm daylight, fine dust, soft shadows.",
      horizon: "#E6D6BE",
      zenith: "#A9AFA6",
      ground: "#CDB391",
      rock: "#C4A27A",
      sun: "#FFF1DC",
      sunIntensity: 3.0,
      sunDir: [6, 9, 5],
      ambient: 0.55,
      dust: "#F4EDE3",
      landform: "mesas",
    },
    ui: "#191513",
    uiSoft: "#432C23",
  },
  {
    code: "CM",
    name: "Colorado Maduro",
    finish: "#794336",
    support: ["#8B5E3C", "#B58A50", "#432C23"],
    metal: { metalness: 0.6, roughness: 0.46, wear: 0.5 },
    trim: "#B58A50",
    ink: "#D9C3A5",
    etch: "#191513",
    plate: "#8B5E3C",
    smoke: "#432C23",
    pack: { base: "#794336", ink: "#F4EDE3", rule: "#B58A50" },
    env: {
      place: "Red sandstone canyon. Rust terrain, late-afternoon sun, weathered metal.",
      horizon: "#6E4232",
      zenith: "#3B2A24",
      ground: "#8B4A36",
      rock: "#794336",
      sun: "#FFC79A",
      sunIntensity: 3.4,
      sunDir: [-9, 4, 3],
      ambient: 0.32,
      dust: "#B58A50",
      landform: "canyon",
    },
    ui: "#F4EDE3",
    uiSoft: "#E5D2BA",
  },
  {
    code: "OS",
    name: "Oscuro",
    finish: "#191513",
    support: ["#432C23", "#794336", "#D9C3A5"],
    metal: { metalness: 0.7, roughness: 0.52, wear: 0.6 },
    trim: "#794336",
    ink: "#D9C3A5",
    etch: "#D9C3A5",
    plate: "#432C23",
    smoke: "#191513",
    pack: { base: "#191513", ink: "#D9C3A5", rule: "#794336" },
    env: {
      place: "Dark volcanic rock. Charcoal textures, low-key light, deep shadow.",
      horizon: "#2A2421",
      zenith: "#121010",
      ground: "#24201E",
      rock: "#191513",
      sun: "#E9D8C0",
      sunIntensity: 2.6,
      sunDir: [9, 3.5, 3],
      ambient: 0.16,
      dust: "#794336",
      landform: "volcanic",
    },
    ui: "#F4EDE3",
    uiSoft: "#D9C3A5",
  },
];

export const editionByCode = (c: EditionCode) => editions.find((e) => e.code === c)!;

/** Every colour an edition carries, for the hard-coded colour test. */
export const editionColours = (e: Edition) => [
  e.finish, ...e.support, e.trim, e.ink, e.etch, e.plate, e.smoke, e.pack.base, e.pack.ink, e.pack.rule,
  e.env.horizon, e.env.zenith, e.env.ground, e.env.rock, e.env.sun, e.env.dust, e.ui, e.uiSoft,
];

/** Section tones for the scroll colour narrative. */
export const tones = {
  paper: { bg: color.paper, fg: color.ink, soft: color.inkSoft, line: color.border, accent: color.accent },
  claro: { bg: color.claro, fg: color.ink, soft: color.inkSoft, line: "#BFA685", accent: color.ink },
  maduro: { bg: color.maduro, fg: color.claro, soft: "#CDB596", line: "#5E4033", accent: color.coloradoClaro },
  oscuro: { bg: color.oscuro, fg: color.claro, soft: "#B9A68D", line: "#3A302A", accent: color.coloradoClaro },
  dust: { bg: color.dust, fg: color.ink, soft: color.inkSoft, line: "#CDB391", accent: color.ink },
  shadow: { bg: color.shadow, fg: color.claro, soft: color.shadowSoft, line: color.shadowLine, accent: color.coloradoClaro },
} as const;
export type Tone = keyof typeof tones;

export const space = { unit: 8 } as const;
export const motion = {
  ease: "cubic-bezier(0.2, 0.7, 0.1, 1)",
  durShort: 0.24,
  durBase: 0.6,
  durLong: 1.2,
} as const;
