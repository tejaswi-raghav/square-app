"use client";
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import type { KitPartId } from "@/content/site";
import { Kit } from "./Kit";
import { CameraRig, Studio } from "./Studio";

/** Subtle cursor-responsive tilt plus an entrance: the kit settles onto its shadow. */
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
    const baseY = -0.62 + (1 - e) * -0.9 + (reduced ? 0 : clock.elapsedTime * spin);
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, baseY + (reduced ? 0 : pointer.x * 0.18), 4, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, reduced ? 0 : -pointer.y * 0.07, 4, dt);
  });
  return <group ref={g}>{children}</group>;
}

export function HeroScene({ reduced = false, onReady }: { reduced?: boolean; onReady?: () => void }) {
  return (
    <Studio camera={[13, 12.5, 18]} fov={26} onCreated={onReady}>
      <group position={[0, 0, 0]}>
        <PresentationControls global={false} cursor snap speed={1.4} polar={[-0.15, 0.35]} azimuth={[-0.9, 0.9]}>
          <Float reduced={reduced}>
            <group position={[0, -1.2, 0]}>
              <Kit />
            </group>
          </Float>
        </PresentationControls>
      </group>
    </Studio>
  );
}

export type View = "three-quarter" | "front" | "top" | "side" | "macro";
const VIEWS: Record<View, { pos: [number, number, number]; look: [number, number, number] }> = {
  "three-quarter": { pos: [12, 10, 15], look: [0, 0.4, 0] },
  front: { pos: [0, 2.6, 21], look: [0, 0.6, 0] },
  top: { pos: [0.01, 22, 0.01], look: [0, 0, 0] },
  side: { pos: [21, 2.6, 0], look: [0, 0.6, 0] },
  macro: { pos: [6.2, 3.4, 6.6], look: [3.4, 1.9, 3.6] },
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
          <group position={[0, -1.2, 0]}>
            <Kit />
          </group>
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
}: {
  progress: React.RefObject<number>;
  active: KitPartId | null;
  onSelect: (id: KitPartId) => void;
}) {
  const pos = useRef(new THREE.Vector3(13, 9, 17));
  const look = useRef(new THREE.Vector3(0, 0.5, 0));
  const explode = useRef(0);
  const { size } = useThree();
  useFrame(() => {
    const p = progress.current ?? 0;
    explode.current = Math.min(1, p * 1.25);
    const k = explode.current;
    const narrow = size.width < size.height;
    const back = narrow ? 1.55 : 1;
    pos.current.set((13 + k * 5) * back, (9 + k * 9) * back, (17 + k * 9) * back);
    look.current.set(-k * 3.2, 0.5 + k * 3.3, 0);
  });
  return (
    <group>
      <CameraRig pos={pos} look={look} speed={5} />
      <Kit explode={explode} active={active} onSelect={onSelect} hotspots />
    </group>
  );
}

export function ExplodedStudio({ onReady, ...props }: Parameters<typeof ExplodedScene>[0] & { onReady?: () => void }) {
  return (
    <Studio camera={[13, 9, 17]} fov={30} onCreated={onReady}>
      <group position={[0, -1.2, 0]}>
        <ExplodedScene {...props} />
      </group>
    </Studio>
  );
}

/** Closing shot: one key light on near-black, a slow sway. */
function Sway({ reduced, children }: { reduced: boolean; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (g.current) g.current.rotation.y = -0.9 + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.15) * 0.35);
  });
  return (
    <group ref={g} position={[0, -1.2, 0]} rotation={[0, -0.9, 0]}>
      {children}
    </group>
  );
}

export function ClosingScene({ reduced = false, onReady }: { reduced?: boolean; onReady?: () => void }) {
  return (
    <Studio mood="night" camera={[0, 7.5, 17]} fov={24} onCreated={onReady} shadowY={-1.2}>
      <Sway reduced={reduced}>
        <Kit />
      </Sway>
    </Studio>
  );
}
