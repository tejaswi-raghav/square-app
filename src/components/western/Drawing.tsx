import { device, type PartId } from "@/content/device";

/**
 * Side-elevation technical drawing of the exploded assembly (depth runs left to right, rear to front).
 * Used where WebGL is unavailable, and as the accessible, readable alternative to the 3D sequence.
 * Positions mirror src/three/device.ts.
 */
type Shape = { id: PartId; z: number; y: number; d: number; h: number; kind: "solid" | "reserved" | "smoke" };
const S = 52; // px per unit (10 mm)
const shapes: Shape[] = [
  { id: "rear", z: -0.71 - 4.4, y: -1, d: 0.18, h: 4.3, kind: "solid" },
  { id: "chassis", z: -2.6, y: -1, d: 0.92, h: 3.96, kind: "solid" },
  { id: "power", z: -0.18 - 1.4, y: -2.55 - 0.4, d: 0.4, h: 0.9, kind: "reserved" },
  { id: "frame", z: 0, y: -1, d: 1.24, h: 4.4, kind: "solid" },
  { id: "moduleB", z: 0.35, y: 0.88 + 1.15, d: 0.5, h: 0.5, kind: "reserved" },
  { id: "moduleC", z: 0.3 + 1.5, y: -1.9 - 0.3, d: 0.08, h: 1.0, kind: "reserved" },
  { id: "moduleA", z: 0.12 + 2.7, y: -0.25 + 0.2, d: 0.5, h: 1.5, kind: "reserved" },
  { id: "front", z: 0.71 + 4.2, y: -1, d: 0.18, h: 4.3, kind: "solid" },
  { id: "collar", z: 0, y: 1.345 + 2.0, d: 1.28, h: 0.29, kind: "solid" },
];
const X = (z: number) => (z + 6) * S;
const Y = (y: number) => (7.6 - y) * S;

export function ExplodedDrawing({ className, title = "Exploded side elevation of the वि concept" }: { className?: string; title?: string }) {
  const label = (id: PartId) => device.parts.find((p) => p.id === id)!;
  const mp = { base: 1.49 + 3.6, top: 3.42 + 3.6 };
  const ids: PartId[] = ["mouthpiece", "collar", "moduleB", "front", "moduleA", "moduleC", "frame", "chassis", "power", "rear"];
  const anchor = (id: PartId): [number, number] => {
    if (id === "mouthpiece") return [X(0.4), Y((mp.base + mp.top) / 2)];
    const s = shapes.find((x) => x.id === id)!;
    return [X(s.z + s.d / 2), Y(s.y + s.h / 2) + 6];
  };
  const W = 12 * S + 380, H = 11.4 * S;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`drawing ${className ?? ""}`} role="img" aria-labelledby="drawing-title">
      <title id="drawing-title">{title}</title>
      <defs>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <line x1={X(-6)} x2={X(6)} y1={Y(-3.4)} y2={Y(-3.4)} className="drawing__axis" />
      <line x1={X(0)} x2={X(0)} y1={Y(7.4)} y2={Y(-3.6)} className="drawing__axis" strokeDasharray="10 4 2 4" />
      {shapes.map((s) => (
        <rect
          key={s.id}
          x={X(s.z - s.d / 2)}
          y={Y(s.y + s.h / 2)}
          width={s.d * S}
          height={s.h * S}
          rx={s.kind === "solid" ? Math.min(8, s.d * S * 0.3) : 0}
          className={`drawing__part drawing__part--${s.kind}`}
          fill={s.kind === "reserved" ? "url(#hatch)" : undefined}
        />
      ))}
      <path
        className="drawing__part drawing__part--smoke"
        d={`M${X(-0.55)} ${Y(mp.base)} L${X(-0.33)} ${Y(mp.top - 0.15)} Q${X(0)} ${Y(mp.top + 0.08)} ${X(0.33)} ${Y(mp.top - 0.15)} L${X(0.55)} ${Y(mp.base)} Z`}
      />
      {ids.map((id, i) => {
        const [ax, ay] = anchor(id);
        const ly = 40 + i * ((H - 80) / (ids.length - 1));
        const lx = 12 * S + 40;
        const p = label(id);
        return (
          <g key={id} className={`drawing__callout ${p.kind === "research" ? "is-research" : ""}`}>
            <polyline points={`${ax},${ay} ${lx - 24},${ly} ${lx - 6},${ly}`} />
            <circle cx={ax} cy={ay} r="3" />
            <text x={lx} y={ly + 5}>
              <tspan className="drawing__n">{String(p.n).padStart(2, "0")}</tspan> {p.name}
            </text>
          </g>
        );
      })}
      <text x={X(-6)} y={H - 8} className="drawing__note">
        Side elevation · rear ← → front · 1 square = 10 mm · hatched = reserved research volume, not designed
      </text>
    </svg>
  );
}
