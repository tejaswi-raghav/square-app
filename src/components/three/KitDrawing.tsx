import { color } from "@/design/tokens";
import { parts, partPosition, type Part } from "./kitSpec";

/**
 * Static isometric drawing of the square inhaler, generated from the same geometry as the 3D model.
 * Used as the poster while 3D loads, and as the fallback without WebGL or on low-power devices.
 */
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const mix = (c: number) => Math.round(c * (1 - k) + 0x19 * k);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}

const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6);
const iso = (x: number, y: number, z: number): [number, number] => [(x - z) * C, (x + z) * S - y];
const pts = (a: [number, number][]) => a.map((p) => p.map((v) => v.toFixed(3)).join(",")).join(" ");

function faces(p: Part, at: [number, number, number]) {
  const [w, h, d] = p.size, [cx, cy, cz] = at;
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
  return {
    top: [iso(x0, y1, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x0, y1, z1)],
    right: [iso(x1, y1, z0), iso(x1, y1, z1), iso(x1, y0, z1), iso(x1, y0, z0)],
    front: [iso(x0, y1, z1), iso(x1, y1, z1), iso(x1, y0, z1), iso(x0, y0, z1)],
    box: { x0, x1, y0, y1, z1 },
  };
}

function Part3({ p, at }: { p: Part; at: [number, number, number] }) {
  const f = faces(p, at);
  const stroke = shade(p.color, 0.55);
  const { x0, x1, y0, y1, z1 } = f.box;
  return (
    <g strokeWidth={0.02} stroke={stroke} strokeLinejoin="round">
      <polygon points={pts(f.right)} fill={shade(p.color, 0.18)} />
      <polygon points={pts(f.top)} fill={shade(p.color, 0.05)} />
      <polygon points={pts(f.front)} fill={p.id === "back" ? shade(p.color, 0.3) : p.color} />
      {p.id === "front" &&
        Array.from({ length: 25 }, (_, i) => {
          const cell = 0.36, gap = 0.2, span = cell * 5 + gap * 4;
          const x = (x0 + x1) / 2 - span / 2 + (i % 5) * (cell + gap);
          const y = (y0 + y1) / 2 + span / 2 + 0.25 - Math.floor(i / 5) * (cell + gap);
          return (
            <polygon key={i} stroke="none" fill={i < 7 ? color.coloradoMaduro : color.border}
              points={pts([iso(x, y, z1), iso(x + cell, y, z1), iso(x + cell, y - cell, z1), iso(x, y - cell, z1)])} />
          );
        })}
      {p.id === "cartridge" && (
        <polygon stroke="none" fill={color.coloradoClaro}
          points={pts([iso(x0 + 0.15, y1 - 0.25, z1), iso(x1 - 0.15, y1 - 0.25, z1), iso(x1 - 0.15, y0 + 0.25, z1), iso(x0 + 0.15, y0 + 0.25, z1)])} />
      )}
    </g>
  );
}

export function KitDrawing({ explode = 0, title = "Drawing of the square inhaler concept" }: { explode?: number; title?: string }) {
  const placed = parts.map((p) => ({ p, at: partPosition(p, explode) }));
  // Painter's order for a view from +x, +y, +z: furthest (smallest x + y + z) first.
  const order = [...placed].sort((a, b) => a.at[0] + a.at[1] + a.at[2] - (b.at[0] + b.at[1] + b.at[2]));
  const all = placed.flatMap(({ p, at }) => {
    const f = faces(p, at);
    return [...f.top, ...f.right, ...f.front];
  });
  const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
  const pad = 0.8;
  const minX = Math.min(...xs) - pad, minY = Math.min(...ys) - pad;
  const vb = `${minX.toFixed(2)} ${minY.toFixed(2)} ${(Math.max(...xs) - minX + pad).toFixed(2)} ${(Math.max(...ys) - minY + pad).toFixed(2)}`;
  return (
    <svg viewBox={vb} role="img" aria-label={title} style={{ width: "100%", height: "100%" }}>
      <title>{title}</title>
      {order.map(({ p, at }) => (
        <Part3 key={p.id} p={p} at={at} />
      ))}
    </svg>
  );
}
