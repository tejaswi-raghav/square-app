"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { kit, type KitPartId } from "@/content/site";
import { color } from "@/design/tokens";
import { parts, partPosition, partProgress } from "./kitSpec";
import * as tex from "./textures";

type Mats = ReturnType<typeof useKitMaterials>;

function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    document.fonts?.ready.then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);
  return ready;
}

function paper(hex: string, grain: THREE.Texture, rough = 0.92) {
  return new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: 0, bumpMap: grain, bumpScale: 0.35, roughnessMap: grain });
}

/** Physically based, matte materials: board, pulp and card. No gloss, no metal, no foil. */
function useKitMaterials() {
  const fonts = useFontsReady();
  return useMemo(() => {
    const grain = tex.grainTexture(7);
    const fine = tex.grainTexture(19);
    fine.repeat.set(6, 6);
    const printed = (map: THREE.Texture, rough = 0.88) =>
      new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: 0, bumpMap: fine, bumpScale: 0.25 });
    const sleeveTop = printed(tex.sleeveTop());
    sleeveTop.alphaTest = 0.5;
    sleeveTop.transparent = false;
    return {
      fontsReady: fonts,
      sleeve: paper(color.claro, grain),
      sleeveTop,
      lid: paper(color.oscuro, grain, 0.8),
      lidTop: printed(tex.lidTop(), 0.78),
      tray: paper(color.maduro, grain, 0.86),
      pulp: paper(color.coloradoClaro, fine, 1),
      cellOpen: new THREE.MeshStandardMaterial({ color: color.colorado, roughness: 1, bumpMap: fine, bumpScale: 0.5 }),
      cellDone: new THREE.MeshStandardMaterial({ color: color.maduro, roughness: 1, bumpMap: fine, bumpScale: 0.5 }),
      journal: paper(color.claro, fine),
      journalTop: printed(tex.journalCover()),
      pages: new THREE.MeshStandardMaterial({ color: color.paper, roughness: 1 }),
      coach: printed(tex.coachCard()),
      check: printed(tex.checkCard()),
      edgeCard: paper(color.paper, fine),
    };
    // Rebuilt once the brand font is available, so printed text uses Geist.
  }, [fonts]);
}

/** Box with a printed top face. Box face order: +x, -x, +y, -y, +z, -z. */
function PrintedSlab({ size, side, top, castShadow = true }: { size: [number, number, number]; side: THREE.Material; top: THREE.Material; castShadow?: boolean }) {
  const mats = useMemo(() => [side, side, top, side, side, side], [side, top]);
  return (
    <mesh material={mats} castShadow={castShadow} receiveShadow>
      <boxGeometry args={size} />
    </mesh>
  );
}

function Tray({ m }: { m: Mats }) {
  const [w, h, d] = parts[0].size;
  const t = 0.12;
  return (
    <group position={[0, -h / 2, 0]}>
      <mesh material={m.tray} position={[0, t / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[w, t, d]} />
      </mesh>
      {[
        [0, h / 2, d / 2 - t / 2, w, t],
        [0, h / 2, -d / 2 + t / 2, w, t],
        [w / 2 - t / 2, h / 2, 0, t, d],
        [-w / 2 + t / 2, h / 2, 0, t, d],
      ].map(([x, y, z, sx, sz], i) => (
        <mesh key={i} material={m.tray} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[sx, h, sz]} />
        </mesh>
      ))}
    </group>
  );
}

function Grid({ m }: { m: Mats }) {
  const [w, h, d] = parts[1].size;
  const cell = 1.42, gap = 0.22, span = cell * 5 + gap * 4;
  return (
    <group>
      <mesh material={m.pulp} receiveShadow castShadow>
        <boxGeometry args={[w, h, d]} />
      </mesh>
      {Array.from({ length: 25 }, (_, i) => {
        const x = -span / 2 + cell / 2 + (i % 5) * (cell + gap);
        const z = -span / 2 + cell / 2 + Math.floor(i / 5) * (cell + gap);
        return (
          <mesh key={i} material={i < 7 ? m.cellDone : m.cellOpen} position={[x, h / 2 - 0.05, z]} receiveShadow>
            <boxGeometry args={[cell, 0.12, cell]} />
          </mesh>
        );
      })}
    </group>
  );
}

function Sleeve({ m }: { m: Mats }) {
  const { w, h, d } = { w: 9.6, h: 2.4, d: 9.6 };
  const t = 0.05;
  const topMats = useMemo(() => [m.sleeve, m.sleeve, m.sleeveTop, m.sleeve, m.sleeve, m.sleeve], [m]);
  return (
    <group>
      <mesh material={topMats} position={[0, h / 2 - t / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, t, d]} />
      </mesh>
      <mesh material={m.sleeve} position={[0, -h / 2 + t / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, t, d]} />
      </mesh>
      <mesh material={m.sleeve} position={[0, 0, d / 2 - t / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h, t]} />
      </mesh>
      <mesh material={m.sleeve} position={[0, 0, -d / 2 + t / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h, t]} />
      </mesh>
    </group>
  );
}

function PartGeometry({ id, m }: { id: KitPartId; m: Mats }) {
  const p = parts.find((x) => x.id === id)!;
  switch (id) {
    case "tray":
      return <Tray m={m} />;
    case "grid":
      return <Grid m={m} />;
    case "sleeve":
      return <Sleeve m={m} />;
    case "lid":
      return (
        <group>
          <RoundedBox args={p.size} radius={0.04} smoothness={2} material={m.lid} castShadow receiveShadow />
          <mesh material={m.lidTop} position={[0, p.size[1] / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[p.size[0] - 0.1, p.size[2] - 0.1]} />
          </mesh>
        </group>
      );
    case "journal":
      return (
        <group>
          <PrintedSlab size={p.size} side={m.pages} top={m.journalTop} />
        </group>
      );
    case "coach":
      return <PrintedSlab size={p.size} side={m.edgeCard} top={m.coach} />;
    case "check":
      return <PrintedSlab size={p.size} side={m.edgeCard} top={m.check} />;
  }
}

export interface KitProps {
  /** 0 = assembled, 1 = fully exploded. A ref lets scroll drive it without re-rendering. */
  explode?: React.RefObject<number> | number;
  active?: KitPartId | null;
  onSelect?: (id: KitPartId) => void;
  hotspots?: boolean;
}

/** The square kit: a labelled industrial design concept. */
export function Kit({ explode = 0, active = null, onSelect, hotspots = false }: KitProps) {
  const m = useKitMaterials();
  const groups = useRef<Record<string, THREE.Group | null>>({});
  const current = useRef(typeof explode === "number" ? explode : 0);
  const lift = useRef<Record<string, number>>({});
  const [showHotspots, setShowHotspots] = useState(false);

  useFrame((_, dt) => {
    const target = typeof explode === "number" ? explode : explode.current ?? 0;
    current.current = THREE.MathUtils.damp(current.current, target, 6, dt);
    for (const p of parts) {
      const g = groups.current[p.id];
      if (!g) continue;
      const [x, y, z] = partPosition(p, current.current);
      const l = (lift.current[p.id] = THREE.MathUtils.damp(lift.current[p.id] ?? 0, active === p.id ? 0.7 : 0, 8, dt));
      g.position.set(x, y + l, z);
    }
    const visible = hotspots && current.current > 0.82;
    if (visible !== showHotspots) setShowHotspots(visible);
  });

  return (
    <group>
      {parts.map((p) => {
        const spec = kit.components.find((c) => c.id === p.id)!;
        const dim = !!active && active !== p.id;
        return (
          <group key={p.id} ref={(g) => void (groups.current[p.id] = g)} position={p.at}>
            <PartGeometry id={p.id} m={m} />
            {showHotspots && (
              <Html position={[p.size[0] / 2 + 0.4, p.id === "tray" ? 0.9 : 0.1, p.size[2] / 2]} zIndexRange={[20, 0]} center>
                <button
                  type="button"
                  className="hotspot"
                  aria-pressed={active === p.id}
                  aria-label={`${spec.n}. ${spec.name}`}
                  onClick={() => onSelect?.(p.id)}
                  style={{ opacity: dim ? 0.45 : 1 }}
                >
                  {spec.n}
                </button>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

export { partProgress };
