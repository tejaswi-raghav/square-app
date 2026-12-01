/**
 * square design tokens. Single source for TypeScript (3D materials, canvas textures, tests).
 * CSS mirrors these in src/styles/tokens.css. tests/tokens.test.ts keeps the two in sync
 * and checks WCAG contrast for every text pairing we use.
 *
 * The six brand colours follow the traditional cigar-wrapper shades. They stand for the
 * substance people are moving away from, so they are used flat and matte: no gold, no
 * leather, no wood.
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
  // वि/V identity
  white: "#F2F2F0", // monochrome white
  carbon: "#141414", // carbon black
  signal: "#C60000", // signature brushstroke red: emblem, interruptions, selected brand moments only
  whiteSoft: "#B8B6B0", // secondary text on carbon
  carbonLine: "#2E2E2C", // hairlines on carbon
  carbonEdge: "#3A3A38", // borders on carbon
  carbonMid: "#4A4A48", // inactive marks on carbon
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
  { fg: color.white, bg: color.carbon, min: 4.5, use: "body on carbon" },
  { fg: color.whiteSoft, bg: color.carbon, min: 4.5, use: "secondary on carbon" },
  { fg: color.white, bg: color.signal, min: 4.5, use: "text on signature red (large labels only)" },
];

/**
 * Six visual editions. Colour and landscape only: they are not flavours, and nothing about
 * their contents differs. `ui` is the text colour that keeps AA contrast on that edition's sky.
 */
export type EditionCode = "CL" | "CC" | "CO" | "CM" | "MA" | "OS";
export const editions: Array<{
  code: EditionCode;
  name: string;
  finish: string;
  sky: string;
  ground: string;
  light: string;
  ui: string;
  uiSoft: string;
  place: string;
  terrain: "dunes" | "golden" | "canyon" | "ridges" | "volcanic" | "stone";
}> = [
  { code: "CL", name: "Claro", finish: "#D9C3A5", sky: "#E8DCCB", ground: "#CDB391", light: "#FFF6E8", ui: "#191513", uiSoft: "#4A3A30", place: "Pale sandstone, open desert, diffused daylight", terrain: "dunes" },
  { code: "CC", name: "Colorado Claro", finish: "#B58A50", sky: "#D6AE74", ground: "#A87B44", light: "#FFD9A0", ui: "#191513", uiSoft: "#3A2A1E", place: "Golden dunes, late-afternoon sun", terrain: "golden" },
  { code: "CO", name: "Colorado", finish: "#8B5E3C", sky: "#B08B6D", ground: "#7A5234", light: "#F3D2B0", ui: "#191513", uiSoft: "#2E2118", place: "Earthy canyons, natural rock", terrain: "canyon" },
  { code: "CM", name: "Colorado Maduro", finish: "#794336", sky: "#6E3A2E", ground: "#5C2F25", light: "#FFB89A", ui: "#F2F2F0", uiSoft: "#E3CFC6", place: "Red sandstone mountains, dramatic sky", terrain: "ridges" },
  { code: "MA", name: "Maduro", finish: "#432C23", sky: "#2A1E19", ground: "#35241D", light: "#E9B48C", ui: "#F2F2F0", uiSoft: "#CDBDB2", place: "Volcanic terrain, deep shadow", terrain: "volcanic" },
  { code: "OS", name: "Oscuro", finish: "#191513", sky: "#141414", ground: "#24201E", light: "#E6E4DE", ui: "#F2F2F0", uiSoft: "#B8B6B0", place: "Black stone, monochrome darkness", terrain: "stone" },
];

/** Section tones for the scroll colour narrative. */
export const tones = {
  paper: { bg: color.paper, fg: color.ink, soft: color.inkSoft, line: color.border, accent: color.accent },
  claro: { bg: color.claro, fg: color.ink, soft: color.inkSoft, line: "#BFA685", accent: color.ink },
  maduro: { bg: color.maduro, fg: color.claro, soft: "#CDB596", line: "#5E4033", accent: color.coloradoClaro },
  oscuro: { bg: color.oscuro, fg: color.claro, soft: "#B9A68D", line: "#3A302A", accent: color.coloradoClaro },
  carbon: { bg: color.carbon, fg: color.white, soft: color.whiteSoft, line: color.carbonLine, accent: color.white },
  open: { bg: "#E8DCCB", fg: color.ink, soft: "#4A3A30", line: "#CDB391", accent: color.ink },
} as const;
export type Tone = keyof typeof tones;

export const space = { unit: 8 } as const;
export const motion = {
  ease: "cubic-bezier(0.2, 0.7, 0.1, 1)",
  durShort: 0.24,
  durBase: 0.6,
  durLong: 1.2,
} as const;
