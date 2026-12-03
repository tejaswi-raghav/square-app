import { device, type PartId } from "@/content/device";
import { explodeSpec, footprint } from "@/three/explode";

/**
 * Front-elevation technical drawing of the exploded assembly, in the mockup's layout: the column of
 * parts on the left, a numbered label column on the right. Used where WebGL is unavailable and as the
 * readable alternative to the 3D sequence. Positions come from src/three/explode.ts.
 */
const S = 40; // px per unit (10 mm)
const X0 = 7, Y0 = 9.8; // origin offset in units

export function ExplodedDrawing({ className, title = "Exploded front elevation of the वि concept" }: { className?: string; title?: string }) {
  const ids = (Object.keys(footprint) as PartId[]).sort((a, b) => footprint[a].at[2] + explodeSpec[a].to[2] - (footprint[b].at[2] + explodeSpec[b].to[2]));
  const pos = (id: PartId) => {
    const f = footprint[id], t = explodeSpec[id].to;
    // a light oblique: depth shifts parts up and right, so stacked panels stay visible
    const z = f.at[2] + t[2];
    return { x: f.at[0] + t[0] + z * 0.35, y: f.at[1] + t[1] + z * 0.2, w: f.size[0], h: f.size[1] };
  };
  const px = (x: number) => (x + X0) * S;
  const py = (y: number) => (Y0 - y) * S;
  const W = 14 * S + 400, H = 16.2 * S;
  const order: PartId[] = ["mouthpiece", "collar", "moduleB", "moduleA", "moduleC", "control", "rear", "chassis", "power", "frame", "front"];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`drawing ${className ?? ""}`} role="img" aria-labelledby="drawing-title">
      <title id="drawing-title">{title}</title>
      <defs>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      {ids.map((id) => {
        const p = pos(id);
        const kind = device.parts.find((x) => x.id === id)!.kind;
        if (id === "mouthpiece") {
          const b = p.y - p.h / 2, t = p.y + p.h / 2;
          return <path key={id} className="drawing__part drawing__part--smoke" d={`M${px(p.x - 1.12)} ${py(b)} L${px(p.x - 0.82)} ${py(t)} L${px(p.x + 0.82)} ${py(t)} L${px(p.x + 1.12)} ${py(b)} Z`} />;
        }
        const reserved = kind === "research" || id === "power";
        return (
          <rect
            key={id}
            x={px(p.x - p.w / 2)}
            y={py(p.y + p.h / 2)}
            width={p.w * S}
            height={p.h * S}
            rx={reserved ? 0 : Math.min(28, p.w * S * 0.17)}
            className={`drawing__part drawing__part--${reserved ? "reserved" : "solid"}`}
            fill={reserved ? "url(#hatch)" : undefined}
          />
        );
      })}
      {order.map((id, i) => {
        const p = pos(id);
        const part = device.parts.find((x) => x.id === id)!;
        const ax = px(p.x + p.w / 2 - 0.15), ay = py(p.y);
        const lx = 14 * S + 40, ly = 40 + i * ((H - 110) / (order.length - 1));
        return (
          <g key={id} className={`drawing__callout ${part.kind === "research" ? "is-research" : ""}`}>
            <polyline points={`${ax},${ay} ${lx - 30},${ly} ${lx - 8},${ly}`} />
            <circle cx={ax} cy={ay} r="3" />
            <text x={lx} y={ly + 5}>
              <tspan className="drawing__n">{String(part.n).padStart(2, "0")}</tspan> {part.name}
            </text>
            <text x={lx} y={ly + 26} className="drawing__s">
              {part.status}
            </text>
          </g>
        );
      })}
      <text x={10} y={H - 8} className="drawing__note">
        Front elevation, exploded. One square is 10 mm; hatching marks the reserved research volume, not a design.
      </text>
    </svg>
  );
}
