"use client";
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import type { KitPartId } from "@/content/site";
import { Kit } from "./Kit";
import { CameraRig, Studio } from "./Studio";

/** Subtle cursor-responsive tilt plus an entrance: the device settles onto its shadow. */
function Float({ children, reduced, spin = 0 }: { children: React.ReactNode; reduced: boolean; spin?: number }) {
  const g = useRef<THREE.Group>(null);
  const t0 = useRef<number | null>(null);
  const { pointer } = useThree();
  useFrame(({ clock }, dt) => {
    if (!g.current) return;
    if (t0.current === null) t0.current = clock.elapsedTime;
    const t = Math.min(1, (clock.elapsedTime - t0.current) / 1.6);
    const e = reduced ? 1 : 1 - Math.pow(1 - t, 4);
    g.current.position.y = (1 - e) * 2.2;
    const baseY = -0.38 + (1 - e) * -0.9 + (reduced ? 0 : clock.elapsedTime * spin);
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, baseY + (reduced ? 0 : pointer.x * 0.18), 4, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, reduced ? 0 : -pointer.y * 0.07, 4, dt);
  });
  return <group ref={g}>{children}</group>;
}

export function HeroScene({
  reduced = false,
  onReady,
  finish,
  code,
  mood = "studio",
}: {
  reduced?: boolean;
  onReady?: () => void;
  finish?: string;
  code?: string;
  mood?: "studio" | "night";
}) {
  const lightInk = !code || ["CO", "CM", "MA", "OS"].includes(code);
  return (
    <Studio camera={[12, 6.5, 19]} fov={26} onCreated={onReady} mood={mood}>
      <group position={[0, 0, 0]}>
        <PresentationControls global={false} cursor snap speed={1.4} polar={[-0.15, 0.35]} azimuth={[-0.9, 0.9]}>
          <Float reduced={reduced}>
            <Kit finish={finish} code={code} lightInk={lightInk} />
          </Float>
        </PresentationControls>
      </group>
    </Studio>
  );
}

export type View = "three-quarter" | "front" | "top" | "side" | "macro";
const VIEWS: Record<View, { pos: [number, number, number]; look: [number, number, number] }> = {
  "three-quarter": { pos: [12, 6, 16], look: [0, 0, 0] },
  front: { pos: [0, 0.6, 20], look: [0, 0, 0] },
  top: { pos: [0.01, 21, 0.01], look: [0, 0, 0] },
  side: { pos: [20, 0.6, 0], look: [0, 0, 0] },
  macro: { pos: [3.2, 2.6, 7.5], look: [1.2, 1.4, 1.0] },
};

function Spin({ active, children }: { active: boolean; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current && active) g.current.rotation.y += dt * 0.12;
  });
  return <group ref={g}>{children}</group>;
}

/** 360° viewer: drag to turn, choose a viewpoint, and it idles in a slow turn. */
export function ShowcaseScene({ view, reduced = false, onReady }: { view: View; reduced?: boolean; onReady?: () => void }) {
  const pos = useRef(new THREE.Vector3(...VIEWS[view].pos));
  const look = useRef(new THREE.Vector3(...VIEWS[view].look));
  useEffect(() => {
    pos.current.set(...VIEWS[view].pos);
    look.current.set(...VIEWS[view].look);
  }, [view]);
  return (
    <Studio camera={VIEWS["three-quarter"].pos} fov={28} onCreated={onReady}>
      <CameraRig pos={pos} look={look} />
      <PresentationControls global={false} cursor speed={1.6} polar={[-0.3, 0.5]} azimuth={[-Infinity, Infinity]}>
        <Spin active={!reduced && view === "three-quarter"}>
          <Kit />
        </Spin>
      </PresentationControls>
    </Studio>
  );
}

/** Scroll-controlled exploded assembly. `progress` is written by GSAP ScrollTrigger. */
export function ExplodedScene({
  progress,
  active,
  onSelect,
  finish,
  code,
}: {
  progress: React.RefObject<number>;
  active: KitPartId | null;
  onSelect: (id: KitPartId) => void;
  finish?: string;
  code?: string;
}) {
  const pos = useRef(new THREE.Vector3(16, 6, 14));
  const look = useRef(new THREE.Vector3(0, 0, 0));
  const explode = useRef(0);
  const { size } = useThree();
  useFrame(() => {
    const p = progress.current ?? 0;
    explode.current = Math.min(1, p * 1.25);
    const k = explode.current;
    const narrow = size.width < size.height;
    const back = narrow ? 1.55 : 1;
    // The shells separate front to back, so the camera swings to the side as they open.
    pos.current.set((16 + k * 12) * back, (6 + k * 3) * back, (14 - k * 2) * back);
    look.current.set(0, k * 1.2, 0);
  });
  return (
    <group>
      <CameraRig pos={pos} look={look} speed={5} />
      <Kit explode={explode} active={active} onSelect={onSelect} hotspots finish={finish} code={code} lightInk={!code || ["CO", "CM", "MA", "OS"].includes(code)} />
    </group>
  );
}

export function ExplodedStudio({ onReady, ...props }: Parameters<typeof ExplodedScene>[0] & { onReady?: () => void }) {
  return (
    <Studio camera={[16, 6, 14]} fov={30} onCreated={onReady}>
      <ExplodedScene {...props} />
    </Studio>
  );
}

/** Closing shot: one key light on near-black, a slow sway. */
function Sway({ reduced, children }: { reduced: boolean; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (g.current) g.current.rotation.y = -0.5 + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.15) * 0.35);
  });
  return (
    <group ref={g} rotation={[0, -0.5, 0]}>
      {children}
    </group>
  );
}

export function ClosingScene({ reduced = false, onReady }: { reduced?: boolean; onReady?: () => void }) {
  return (
    <Studio mood="night" camera={[0, 2.5, 19]} fov={26} onCreated={onReady}>
      <Sway reduced={reduced}>
        <Kit />
      </Sway>
    </Studio>
  );
}
