/**
 * The वि device concept: the parts of the industrial design model, in the words the site uses.
 *
 * Ground rules (from the design brief and our research):
 * - The exterior is an industrial design concept. It is a model, not a working device.
 * - Drug-delivery internals are NOT designed. Varenicline's established use is oral; that does not
 *   establish a safe inhalation route. So the reservoir, the delivery mechanism and the dose control are
 *   shown only as reserved research volumes, with no aerosol, heating or dosing design.
 * - No dose, ingredient quantity, approval identifier or flavour is stated anywhere.
 */
export type PartKind = "exterior" | "structure" | "interface" | "research";

export interface DevicePart {
  id: PartId;
  n: number;
  name: string;
  kind: PartKind;
  /** What the part is in the concept. */
  what: string;
  /** Material of the model, or "reserved volume" for research modules. */
  material: string;
  /** Honest status line. */
  status: string;
}

export type PartId =
  | "mouthpiece"
  | "collar"
  | "front"
  | "control"
  | "frame"
  | "chassis"
  | "moduleA"
  | "moduleB"
  | "moduleC"
  | "power"
  | "rear";

export const device = {
  name: "वि",
  line: "V by square.",
  code: "SQ-01",
  status: "Industrial design concept. Investigational, not for human use. It holds no drug, has no delivery mechanism and no established dose.",
  /** Model dimensions. One square face; the mouthpiece rises from the top. */
  size: { w: 44, h: 44, d: 16, overall: 66, unit: "mm" },
  parts: [
    {
      id: "mouthpiece",
      n: 1,
      name: "Mouthpiece",
      kind: "exterior",
      what: "A smoked, tapered mouthpiece that keeps the hand-to-mouth ritual people find hardest to give up. Shape only: it carries no airflow design.",
      material: "Smoked polymer, edition tint",
      status: "Conceptual form",
    },
    {
      id: "collar",
      n: 2,
      name: "Machined collar",
      kind: "structure",
      what: "Seats the mouthpiece on the housing. A turned, aged-brass ring in the model.",
      material: "Machined brass trim",
      status: "Conceptual form",
    },
    {
      id: "front",
      n: 3,
      name: "Front panel",
      kind: "exterior",
      what: "Brushed metal printed with the front artwork: वि and the lone rider from the concept art, in a tint of the edition finish. No flavour name and no claim.",
      material: "Brushed metal, printed artwork",
      status: "Conceptual form",
    },
    {
      id: "control",
      n: 4,
      name: "Side control",
      kind: "interface",
      what: "A single recessed button. Its function is not defined, because what the device should do has not been established.",
      material: "Machined trim",
      status: "Function undefined",
    },
    {
      id: "frame",
      n: 5,
      name: "Housing frame",
      kind: "structure",
      what: "The square outer frame with machined chamfers. Front and rear panels close onto it with minimal seams.",
      material: "Brushed metal, edition finish",
      status: "Conceptual form",
    },
    {
      id: "chassis",
      n: 6,
      name: "Internal chassis",
      kind: "structure",
      what: "A ribbed tray that holds the reserved internal volumes in place. Structural placeholder.",
      material: "Matte polymer placeholder",
      status: "Placeholder",
    },
    {
      id: "moduleA",
      n: 7,
      name: "Research module A · formulation",
      kind: "research",
      what: "Reserved volume for a medicine reservoir. No formulation exists: what it would hold, and how much, can only come from laboratory work, clinical trials and a regulator.",
      material: "Reserved volume",
      status: "Unresolved research",
    },
    {
      id: "moduleB",
      n: 8,
      name: "Research module B · delivery",
      kind: "research",
      what: "Reserved volume for a delivery mechanism. Nothing is designed here: no aerosol, no heating, no mechanism. Varenicline's established use is as a tablet; that does not show inhaling it is safe.",
      material: "Reserved volume",
      status: "Unresolved research",
    },
    {
      id: "moduleC",
      n: 9,
      name: "Research module C · dose control",
      kind: "research",
      what: "Reserved for whatever control a prescriber and regulator would require, such as locking between uses. No dose is set or suggested.",
      material: "Reserved volume",
      status: "Unresolved research",
    },
    {
      id: "power",
      n: 10,
      name: "Power placeholder",
      kind: "structure",
      what: "Space held for a power source. There is no electrical design.",
      material: "Placeholder volume",
      status: "Placeholder",
    },
    {
      id: "rear",
      n: 11,
      name: "Rear panel and plate",
      kind: "exterior",
      what: "A screwed-on technical plate in the manner of old equipment tags: edition, research candidate, status and safety, with space reserved for prescribed-use information.",
      material: "Brushed metal with printed plate",
      status: "Conceptual form",
    },
  ] satisfies DevicePart[],
};

/** The rear plate. Placeholders are marked; nothing here is a dose, quantity or approval. */
export function rearPlate(code: string, name: string) {
  return {
    head: "V by square.",
    ref: `${code} / 001`,
    rows: [
      ["Edition", `${code} · ${name}`],
      ["Research candidate", "Varenicline (active pharmaceutical research candidate)"],
      ["Ingredients", "Not established. No formulation exists."],
      ["Purpose", "Researched as support for stopping nicotine use"],
      ["Status", "Investigational concept. Not approved by any regulator."],
    ] as Array<[string, string]>,
    warning: "Investigational · not for human use",
    safety: "Non-functional model. Contains no drug. No dose has been established for any inhaled form of varenicline.",
    reserved: "Prescribed-use information · reserved until clinically validated and legally approved",
    batch: "Batch  ________",
    maker: "Manufacturer  ________",
  };
}

export const partById = (id: PartId) => device.parts.find((p) => p.id === id)!;
