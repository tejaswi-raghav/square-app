"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { kit, type KitPartId } from "@/content/site";
import { color } from "@/design/tokens";
import { CENTER_Y, parts, partPosition, partProgress } from "./kitSpec";
import * as tex from "./textures";

/** World scale of the device in every scene, and how far below the origin its base sits. */
export const DEVICE_SCALE = 1.5;
export const DEVICE_BASE_Y = -CENTER_Y * DEVICE_SCALE;

type Mats = ReturnType<typeof useDeviceMaterials> & { frontFace: THREE.Material };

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

/** Matte, physically based materials: bead-blasted polymer and soft-touch silicone. No chrome, no gloss. */
function useDeviceMaterials() {
  const fonts = useFontsReady();
  return useMemo(() => {
    const grain = tex.grainTexture(7);
    grain.repeat.set(5, 5);
    const matte = (hex: string, rough = 0.72) =>
      new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: 0, bumpMap: grain, bumpScale: 0.12 });
    const printed = (map: THREE.Texture, rough = 0.7) =>
      new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: 0, bumpMap: grain, bumpScale: 0.08 });
    return {
      fontsReady: fonts,
      // Matte anodised-metal concept finish: low gloss, a little metalness, no chrome.
      shellFront: new THREE.MeshStandardMaterial({ color: color.oscuro, roughness: 0.42, metalness: 0.55, bumpMap: grain, bumpScale: 0.05 }),
      shellBack: new THREE.MeshStandardMaterial({ color: color.oscuro, roughness: 0.5, metalness: 0.45, bumpMap: grain, bumpScale: 0.05 }),
      backFace: new THREE.MeshStandardMaterial({ map: tex.backFace(), transparent: true, roughness: 0.7, metalness: 0 }),
      mouth: matte(color.coloradoMaduro, 0.55),
      cartridge: new THREE.MeshPhysicalMaterial({ color: color.claro, roughness: 0.35, transmission: 0.35, thickness: 0.4, metalness: 0 }),
      cartridgeLabel: printed(tex.cartridgeLabel(), 0.8),
      board: printed(tex.boardTexture(), 0.6),
      dark: matte(color.oscuro, 0.6),
      mesh: new THREE.MeshStandardMaterial({ color: color.coloradoClaro, roughness: 0.45, metalness: 0.2 }),
    };
    // Rebuilt once the brand fonts are available, so printed text uses Geist and Noto.
  }, [fonts]);
}

/** A flat printed decal on the +z (or, flipped, -z) face of a part. */
function Decal({ w, h, z, flip = false, material }: { w: number; h: number; z: number; flip?: boolean; material: THREE.Material }) {
  return (
    <mesh material={material} position={[0, 0, z]} rotation={[0, flip ? Math.PI : 0, 0]}>
      <planeGeometry args={[w, h]} />
    </mesh>
  );
}

function PartGeometry({ id, m }: { id: KitPartId; m: Mats }) {
  const p = parts.find((x) => x.id === id)!;
  const [w, h, d] = p.size;
  switch (id) {
    case "front":
      return (
        <group>
          <RoundedBox args={[w, h, d]} radius={0.12} smoothness={3} material={m.shellFront} castShadow receiveShadow />
          <Decal w={w - 0.3} h={h - 0.3} z={d / 2 + 0.002} material={m.frontFace} />
        </group>
      );
    case "back":
      return (
        <group>
          <RoundedBox args={[w, h, d]} radius={0.12} smoothness={3} material={m.shellBack} castShadow receiveShadow />
          <Decal w={w - 0.3} h={h - 0.3} z={-d / 2 - 0.002} flip material={m.backFace} />
        </group>
      );
    case "mouthpiece":
      return (
        <group>
          <RoundedBox args={[w, h, d]} radius={0.22} smoothness={4} material={m.mouth} castShadow receiveShadow />
          <mesh material={m.dark} position={[0, h / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[w * 0.55, d * 0.22]} />
          </mesh>
        </group>
      );
    case "cartridge":
      return (
        <group>
          <RoundedBox args={[w, h, d]} radius={0.08} smoothness={2} material={m.cartridge} castShadow />
          <Decal w={w * 0.86} h={h * 0.7} z={d / 2 + 0.002} material={m.cartridgeLabel} />
        </group>
      );
    case "engine":
      return (
        <group>
          <RoundedBox args={[w, h, d]} radius={0.06} smoothness={2} material={m.dark} castShadow />
          <mesh material={m.mesh} position={[0, h / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[d * 0.7, d * 0.7]} />
          </mesh>
        </group>
      );
    case "controller":
      return (
        <mesh material={[m.dark, m.dark, m.dark, m.dark, m.board, m.dark]} castShadow>
          <boxGeometry args={[w, h, d]} />
        </mesh>
      );
    case "battery":
      return <RoundedBox args={[w, h, d]} radius={0.08} smoothness={2} material={m.dark} castShadow />;
  }
}

export interface KitProps {
  /** 0 = assembled, 1 = fully exploded. A ref lets scroll drive it without re-rendering. */
  explode?: React.RefObject<number> | number;
  active?: KitPartId | null;
  onSelect?: (id: KitPartId) => void;
  hotspots?: boolean;
  /** Edition finish colour; the shells blend to it smoothly. */
  finish?: string;
  /** Edition code engraved on the front. */
  code?: string;
  /** Engrave in pale ink (for dark finishes). */
  lightInk?: boolean;
}

/** The वि/V inhaler: a labelled industrial design concept, centred on its own origin. */
export function Kit({ explode = 0, active = null, onSelect, hotspots = false, finish = color.oscuro, code = "OS", lightInk = true }: KitProps) {
  const base = useDeviceMaterials();
  const frontFace = useMemo(
    () => new THREE.MeshStandardMaterial({ map: tex.frontFace(code, lightInk), transparent: true, roughness: 0.6, metalness: 0.2 }),
    // Engraving follows the edition; rebuilt with the base materials once fonts load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [code, lightInk, base],
  );
  const m: Mats = useMemo(() => ({ ...base, frontFace }), [base, frontFace]);
  const target = useMemo(() => new THREE.Color(finish), [finish]);
  const targetBack = useMemo(() => new THREE.Color(finish).multiplyScalar(0.72), [finish]);
  const groups = useRef<Record<string, THREE.Group | null>>({});
  const current = useRef(typeof explode === "number" ? explode : 0);
  const lift = useRef<Record<string, number>>({});
  const [showHotspots, setShowHotspots] = useState(false);

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-4 * dt);
    m.shellFront.color.lerp(target, k);
    m.shellBack.color.lerp(targetBack, k);
    const goal = typeof explode === "number" ? explode : explode.current ?? 0;
    current.current = THREE.MathUtils.damp(current.current, goal, 6, dt);
    for (const p of parts) {
      const g = groups.current[p.id];
      if (!g) continue;
      const [x, y, z] = partPosition(p, current.current);
      const l = (lift.current[p.id] = THREE.MathUtils.damp(lift.current[p.id] ?? 0, active === p.id ? 0.45 : 0, 8, dt));
      g.position.set(x, y + l, z);
    }
    const visible = hotspots && current.current > 0.82;
    if (visible !== showHotspots) setShowHotspots(visible);
  });

  return (
    <group scale={DEVICE_SCALE}>
      <group position={[0, -CENTER_Y, 0]}>
        {parts.map((p) => {
          const spec = kit.components.find((c) => c.id === p.id)!;
          const dim = !!active && active !== p.id;
          return (
            <group key={p.id} ref={(g) => void (groups.current[p.id] = g)} position={p.at}>
              <PartGeometry id={p.id} m={m} />
              {showHotspots && (
                <Html position={[p.size[0] / 2 + 0.3, p.size[1] / 2, p.size[2] / 2]} zIndexRange={[20, 0]} center>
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
    </group>
  );
}

export { partProgress };
