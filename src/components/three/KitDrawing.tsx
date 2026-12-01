import { color } from "@/design/tokens";
import { parts, partPosition, type Part } from "./kitSpec";

/**
 * Static isometric drawing of the kit, generated from the same geometry as the 3D model.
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
const pts = (a: [number, number][]) => a.map((p) => p.map((v) => v.toFixed(2)).join(",")).join(" ");

function Box({ p, at }: { p: Part; at: [number, number, number] }) {
  const [w, h, d] = p.size, [cx, cy, cz] = at;
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
  const top = [iso(x0, y1, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x0, y1, z1)];
  const right = [iso(x1, y1, z0), iso(x1, y1, z1), iso(x1, y0, z1), iso(x1, y0, z0)];
  const front = [iso(x0, y1, z1), iso(x1, y1, z1), iso(x1, y0, z1), iso(x0, y0, z1)];
  const stroke = shade(p.color, 0.55);
  return (
    <g strokeWidth={0.03} stroke={stroke} strokeLinejoin="round">
      <polygon points={pts(right)} fill={shade(p.color, 0.18)} />
      <polygon points={pts(front)} fill={shade(p.color, 0.32)} />
      <polygon points={pts(top)} fill={p.color} />
      {p.id === "grid" &&
        Array.from({ length: 25 }, (_, i) => {
          const s = 1.42, g = 0.22, span = s * 5 + g * 4;
          const x = cx - span / 2 + (i % 5) * (s + g), z = cz - span / 2 + Math.floor(i / 5) * (s + g);
          return <polygon key={i} points={pts([iso(x, y1, z), iso(x + s, y1, z), iso(x + s, y1, z + s), iso(x, y1, z + s)])} fill={i < 7 ? color.maduro : color.colorado} stroke="none" />;
        })}
      {(p.id === "lid" || p.id === "sleeve") && (
        <polygon
          points={pts([iso(cx - 1.6, y1, cz - 1.6), iso(cx + 1.6, y1, cz - 1.6), iso(cx + 1.6, y1, cz + 1.6), iso(cx - 1.6, y1, cz + 1.6)])}
          fill={p.id === "sleeve" ? color.oscuro : color.maduro}
          stroke="none"
        />
      )}
    </g>
  );
}

export function KitDrawing({ explode = 0, title = "Drawing of the square kit concept" }: { explode?: number; title?: string }) {
  const placed = parts.map((p) => ({ p, at: partPosition(p, explode) }));
  // Painter's order: lower and further-back parts first. Assembled, the sleeve covers everything.
  const order = placed.sort((a, b) => {
    if (explode < 0.05) return a.p.id === "sleeve" ? 1 : b.p.id === "sleeve" ? -1 : a.at[1] - b.at[1];
    return a.at[0] + a.at[1] * 2 - (b.at[0] + b.at[1] * 2);
  });
  const vb = explode > 0.05 ? "-15 -15 25 22" : "-9.5 -6 19 13";
  return (
    <svg viewBox={vb} role="img" aria-label={title} style={{ width: "100%", height: "100%" }}>
      <title>{title}</title>
      <polygon points={pts([iso(-6, 0, -6), iso(6, 0, -6), iso(6, 0, 6), iso(-6, 0, 6)])} fill={color.oscuro} opacity={0.06} />
      {order.map(({ p, at }) => (
        <Box key={p.id} p={p} at={at} />
      ))}
    </svg>
  );
}
