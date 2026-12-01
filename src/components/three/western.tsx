"use client";
/* eslint-disable react-hooks/immutability -- three.js scene objects, materials and overlay DOM nodes are mutated imperatively inside the R3F render loop (useFrame), which is how R3F is meant to be driven; nothing here is React state. */
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { color, type Edition } from "@/design/tokens";
import type { PartId } from "@/content/device";
import { anchors, buildPackaging, explodeSpec, partT, type DeviceBuild } from "@/three/device";
import { Device } from "./Device";
import { GROUND_Y, Landscape } from "./Landscape";

type OrbitImpl = React.ComponentRef<typeof OrbitControls>;

/** Shared canvas: soft shadows, filmic tone mapping, capped pixel ratio for stable frame rates. */
function Shell({ children, camera, fov = 30, onReady, exposure = 1.05 }: { children: React.ReactNode; camera: [number, number, number]; fov?: number; onReady?: () => void; exposure?: number }) {
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 1.6]}
      camera={{ position: camera, fov, near: 0.3, far: 900 }}
      gl={{ antialias: true, powerPreference: "high-performance", toneMapping: THREE.AgXToneMapping, toneMappingExposure: exposure }}
      onCreated={() => onReady?.()}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}

/** Reflections for the metal: a warm sky panel, a sun strip and a ground bounce, regenerated per edition. */
function Reflections({ edition }: { edition: Edition }) {
  const e = edition.env;
  return (
    <Environment key={edition.code} resolution={128} frames={1}>
      <color attach="background" args={[e.horizon]} />
      <Lightformer form="rect" intensity={1.6} color={e.zenith} position={[0, 8, 0]} rotation-x={Math.PI / 2} scale={[30, 30, 1]} />
      <Lightformer form="rect" intensity={1.2} color={e.horizon} position={[0, 1, -10]} scale={[40, 4, 1]} />
      <Lightformer form="rect" intensity={4} color={e.sun} position={e.sunDir} scale={[2, 8, 1]} />
      <Lightformer form="rect" intensity={0.6} color={e.ground} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[30, 30, 1]} />
    </Environment>
  );
}

/** Pulls the camera back on tall, narrow screens so the object always fits. */
function Fit({ min = 0.55 }: { min?: number }) {
  useFrame(({ camera, size }) => {
    const aspect = size.width / Math.max(1, size.height);
    const zoom = Math.min(1, Math.max(min, aspect / 1.25));
    if (Math.abs(camera.zoom - zoom) > 0.001) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

/** Slow cinematic drift: a dolly that breathes, never a spin. */
function Drift({ base, look, reduced, amp = 1 }: { base: [number, number, number]; look: [number, number, number]; reduced: boolean; amp?: number }) {
  const { camera } = useThree();
  const t0 = useRef(0);
  useFrame((_, dt) => {
    t0.current += reduced ? 0 : dt;
    const t = t0.current;
    camera.position.set(base[0] + Math.sin(t * 0.13) * 1.4 * amp, base[1] + Math.sin(t * 0.09) * 0.25 * amp, base[2] + Math.cos(t * 0.11) * 0.8 * amp);
    camera.lookAt(look[0], look[1], look[2]);
  });
  return null;
}

/* ---------------------------------------------------------------- Chapter 01 */

/** The assembled device against a desert, turning slowly. Offsets it right on wide screens. */
export function IntroScene({ edition, reduced, onReady }: { edition: Edition; reduced: boolean; onReady?: () => void }) {
  return (
    <Shell camera={[4, -1.2, 15]} onReady={onReady}>
      <Fit min={0.62} />
      <Drift base={[3.6, -1.6, 15.5]} look={[-1.6, 0.4, 0]} reduced={reduced} amp={0.8} />
      <Reflections edition={edition} />
      <Landscape edition={edition} />
      <group position={[0, 0.02, 0]}>
        <Device edition={edition} spin={reduced ? 0 : 0.16} />
      </group>
      <ContactShadows position={[0, GROUND_Y + 0.01, 0]} opacity={0.5} scale={14} blur={2.2} far={8} resolution={512} color={color.oscuro} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- Chapter 02 */

export type View = "three-quarter" | "front" | "rear" | "side" | "macro" | "packaging";
const VIEWS: Record<View, { pos: [number, number, number]; target: [number, number, number] }> = {
  "three-quarter": { pos: [9, 1.5, 15], target: [0, 0, 0] },
  front: { pos: [0, 0.2, 17], target: [0, 0, 0] },
  rear: { pos: [0, 0.2, -17], target: [0, 0, 0] },
  side: { pos: [17, 0.4, 0.01], target: [0, 0, 0] },
  macro: { pos: [-2.2, -0.2, 5.2], target: [-1.3, 0.3, 0.6] },
  packaging: { pos: [10, 3, 19], target: [3.2, 0.4, 0] },
};

function ViewRig({ view, controls }: { view: View; controls: React.RefObject<OrbitImpl | null> }) {
  const { camera } = useThree();
  const goal = useRef({ pos: new THREE.Vector3(...VIEWS[view].pos), target: new THREE.Vector3(...VIEWS[view].target), active: true });
  useEffect(() => {
    goal.current = { pos: new THREE.Vector3(...VIEWS[view].pos), target: new THREE.Vector3(...VIEWS[view].target), active: true };
  }, [view]);
  useFrame((_, dt) => {
    const g = goal.current;
    const c = controls.current;
    if (!g.active || !c) return;
    const k = 1 - Math.exp(-3.2 * dt);
    camera.position.lerp(g.pos, k);
    c.target.lerp(g.target, k);
    c.update();
    if (camera.position.distanceTo(g.pos) < 0.02) g.active = false;
  });
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const stop = () => (goal.current.active = false);
    c.addEventListener("start", stop);
    return () => c.removeEventListener("start", stop);
  }, [controls]);
  return null;
}

function Packaging({ edition, visible }: { edition: Edition; visible: boolean }) {
  const ref = useRef<THREE.Group>(null);
  // Rebuilt per edition: the carton is printed, not tinted.
  const pack = useMemo(() => buildPackaging(edition), [edition]);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.exp(-4 * dt);
    g.position.y = THREE.MathUtils.lerp(g.position.y, visible ? GROUND_Y + 4.3 : GROUND_Y - 6, k);
  });
  return (
    <group ref={ref} position={[5.6, GROUND_Y - 6, -1.6]} rotation={[0, -0.32, 0]}>
      <primitive object={pack} />
    </group>
  );
}

/** The configurator: same camera and geometry for every edition; materials and world transition. */
export function EditionScene({ edition, view, explode = 0, onReady }: { edition: Edition; view: View; explode?: number; onReady?: () => void }) {
  const controls = useRef<OrbitImpl | null>(null);
  return (
    <Shell camera={VIEWS["three-quarter"].pos} onReady={onReady}>
      <Fit />
      <Reflections edition={edition} />
      <Landscape edition={edition} shadowSize={10} />
      <Device edition={edition} explode={explode} />
      <Packaging edition={edition} visible={view === "packaging"} />
      <ContactShadows position={[0, GROUND_Y + 0.01, 0]} opacity={0.5} scale={18} blur={2.2} far={8} resolution={512} color={color.oscuro} />
      <OrbitControls
        ref={controls}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={3.2}
        maxDistance={30}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 + 0.05}
        zoomSpeed={0.6}
      />
      <ViewRig view={view} controls={controls} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- Chapter 03 */

type Key = { p: number; az: number; el: number; dist: number; target: [number, number, number]; ex: number };
const TAU = Math.PI * 2;
/** The scroll choreography of the exploded view. */
export const KEYS: Key[] = [
  { p: 0.0, az: 0.6, el: 0.2, dist: 20, target: [0, -6, 0], ex: 0 }, // enters from below
  { p: 0.08, az: 0.6, el: 0.2, dist: 19, target: [0, 0, 0], ex: 0 },
  { p: 0.24, az: 0.6 + TAU, el: 0.24, dist: 19, target: [0, 0, 0], ex: 0 }, // one full orbit
  { p: 0.4, az: 0.7 + TAU, el: 0.16, dist: 30, target: [0, 1, 0], ex: 0.5 }, // panels separate
  { p: 0.52, az: 0.55 + TAU, el: 0.12, dist: 44, target: [0, 2.2, 0], ex: 1 }, // the column, as in the mockup
  { p: 0.57, az: 0.35 + TAU, el: 0.15, dist: 14, target: [-2, -3.6, 3.8], ex: 1 },
  { p: 0.62, az: 0.7 + TAU, el: 0.2, dist: 12, target: [0, 8.2, 0], ex: 1 },
  { p: 0.67, az: 1.0 + TAU, el: 0.25, dist: 11, target: [0, 2.95, 0.5], ex: 1 },
  { p: 0.72, az: 0.6 + TAU, el: 0.35, dist: 9, target: [0, 4.5, 0.3], ex: 1 },
  { p: 0.77, az: 0.9 + TAU, el: 0.3, dist: 10, target: [0, 0.3, 0.5], ex: 1 },
  { p: 0.83, az: 2.64 + TAU, el: 0.2, dist: 15, target: [1.6, -2.8, -4.2], ex: 1 }, // around to the rear plate
  { p: 0.93, az: 0.6 + 2 * TAU, el: 0.22, dist: 19, target: [0, 0, 0], ex: 0 }, // reassembles
  { p: 1.0, az: 0.6 + 2 * TAU, el: 0.22, dist: 19, target: [0, 0, 0], ex: 0 },
];

/** Which part the camera is visiting at a given progress. */
export const TOUR: Array<{ id: PartId; from: number; to: number }> = [
  { id: "front", from: 0.545, to: 0.595 },
  { id: "mouthpiece", from: 0.595, to: 0.645 },
  { id: "moduleA", from: 0.645, to: 0.695 },
  { id: "moduleB", from: 0.695, to: 0.745 },
  { id: "moduleC", from: 0.745, to: 0.8 },
  { id: "rear", from: 0.8, to: 0.87 },
];
export const activeAt = (p: number) => TOUR.find((t) => p >= t.from && p < t.to)?.id ?? null;

const ease = (t: number) => t * t * (3 - 2 * t);
export function sample(p: number): Key {
  const i = Math.max(0, KEYS.findIndex((k) => k.p > p) - 1);
  const a = KEYS[i], b = KEYS[Math.min(KEYS.length - 1, i + 1)];
  const t = b.p === a.p ? 1 : ease(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
  const l = (x: number, y: number) => x + (y - x) * t;
  return { p, az: l(a.az, b.az), el: l(a.el, b.el), dist: l(a.dist, b.dist), target: [l(a.target[0], b.target[0]), l(a.target[1], b.target[1]), l(a.target[2], b.target[2])], ex: l(a.ex, b.ex) };
}

function ScrollCamera({ progress, explode, compact }: { progress: React.RefObject<number>; explode: React.RefObject<number>; compact: boolean }) {
  const { camera } = useThree();
  useEffect(() => {
    // Shift the subject left so the annotation column sits on the right, as in the mockup.
    const cam = camera as THREE.PerspectiveCamera;
    cam.filmOffset = compact ? 0 : 3;
    cam.updateProjectionMatrix();
  }, [camera, compact]);
  const cur = useRef(sample(0));
  useFrame((_, dt) => {
    const s = sample(progress.current ?? 0);
    const k = 1 - Math.exp(-6 * dt);
    const c = cur.current;
    c.az += (s.az - c.az) * k;
    c.el += (s.el - c.el) * k;
    c.dist += (s.dist - c.dist) * k;
    for (let i = 0; i < 3; i++) c.target[i] += (s.target[i] - c.target[i]) * k;
    explode.current = s.ex;
    const t = new THREE.Vector3(...c.target);
    camera.position.set(t.x + Math.sin(c.az) * Math.cos(c.el) * c.dist, t.y + Math.sin(c.el) * c.dist, t.z + Math.cos(c.az) * Math.cos(c.el) * c.dist);
    camera.lookAt(t);
  });
  return null;
}

export interface Overlay {
  svg: SVGSVGElement | null;
  lines: Partial<Record<PartId, SVGPolylineElement | null>>;
  dots: Partial<Record<PartId, SVGCircleElement | null>>;
  labels: Partial<Record<PartId, HTMLElement | null>>;
}

/**
 * Thin technical annotation lines: each label sits in a column at the edge of the frame, joined to its
 * part by a hairline with an elbow. Updated every frame from the projected anchor, without React state.
 */
function Annotations({ build, overlay, progress, compact }: { build: React.RefObject<DeviceBuild | null>; overlay: React.RefObject<Overlay>; progress: React.RefObject<number>; compact: boolean }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  const ex = useRef(0);
  useFrame(() => {
    const b = build.current, o = overlay.current;
    if (!b || !o) return;
    const p = progress.current ?? 0;
    const active = activeAt(p);
    const show = p > 0.36 && p < 0.88;
    const rows: Array<{ id: PartId; x: number; y: number; side: number; on: boolean }> = [];
    ex.current = sample(p).ex;
    for (const id of Object.keys(anchors) as PartId[]) {
      const part = b.parts[id];
      if (!part) continue;
      v.set(...anchors[id]).add(part.position);
      b.root.parent?.localToWorld(v);
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width;
      const y = (-v.y * 0.5 + 0.5) * size.height;
      const sep = partT(id, ex.current) > 0.6 || id === "frame";
      const inView = v.z < 1 && x > -40 && x < size.width + 40 && y > -40 && y < size.height + 40;
      const on = show && sep && inView && (compact ? active === id : true);
      rows.push({ id, x, y, side: compact ? (x < size.width / 2 ? -1 : 1) : 1, on });
    }
    // Column layout, resolving overlaps from top to bottom.
    const colW = compact ? 0 : Math.min(300, size.width * 0.22);
    for (const side of [-1, 1]) {
      const col = rows.filter((r) => r.side === side && r.on).sort((a, b) => a.y - b.y);
      // Space labels evenly enough to fit, then lift the column if it runs off the bottom.
      const gap = Math.min(66, (size.height - 150) / Math.max(1, col.length));
      const ys: number[] = [];
      let last = 96 - gap;
      for (const r of col) ys.push((last = Math.max(r.y, last + gap)));
      const over = (ys[ys.length - 1] ?? 0) - (size.height - 70);
      if (over > 0) for (let i = 0; i < ys.length; i++) ys[i] = Math.max(96 + i * gap, ys[i] - over);
      for (const [i, r] of col.entries()) {
        const ly = ys[i];
        const lx = side < 0 ? 24 + colW : size.width - 24 - colW;
        const label = o.labels[r.id], line = o.lines[r.id], dot = o.dots[r.id];
        const isActive = active === r.id;
        if (label) {
          label.style.opacity = active && !isActive ? "0.38" : "1";
          label.dataset.active = String(isActive);
          if (compact) {
            label.style.transform = "";
          } else {
            label.style.transform = `translate(${side < 0 ? 24 : lx + 8}px, ${ly - 14}px)`;
            label.style.width = `${colW}px`;
            label.style.textAlign = side < 0 ? "right" : "left";
          }
        }
        const elbow = side < 0 ? lx + 8 + 16 : lx - 16;
        line?.setAttribute("points", compact ? "" : `${side < 0 ? 24 + colW + 12 : lx},${ly} ${elbow},${ly} ${r.x},${r.y}`);
        line?.setAttribute("opacity", active && !isActive ? "0.3" : "0.9");
        dot?.setAttribute("cx", String(r.x));
        dot?.setAttribute("cy", String(r.y));
        dot?.setAttribute("opacity", "1");
      }
    }
    for (const r of rows)
      if (!r.on) {
        const label = o.labels[r.id];
        if (label) label.style.opacity = "0";
        o.lines[r.id]?.setAttribute("points", "");
        o.dots[r.id]?.setAttribute("opacity", "0");
      }
  });
  return null;
}

/** The exploded assembly on a warm studio sweep, driven entirely by scroll. */
export function ExplodedScene({ edition, progress, overlay, compact, onReady }: { edition: Edition; progress: React.RefObject<number>; overlay: React.RefObject<Overlay>; compact: boolean; onReady?: () => void }) {
  const explode = useRef(0);
  const build = useRef<DeviceBuild | null>(null);
  return (
    <Shell camera={[12, 4, 15]} onReady={onReady} exposure={1.0}>
      <Fit min={0.5} />
      <color attach="background" args={[color.dust]} />
      <fog attach="fog" args={[color.dust, 40, 90]} />
      <hemisphereLight intensity={0.9} color={color.paper} groundColor={color.claro} />
      <directionalLight position={[9, 16, 8]} intensity={2.6} color={color.paper} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} />
      <directionalLight position={[-12, 4, -6]} intensity={0.7} color={color.coloradoClaro} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.4} color={color.paper} position={[5, 8, 8]} scale={[12, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} color={color.coloradoClaro} position={[-9, 2, -4]} rotation-y={Math.PI / 2} scale={[14, 2, 1]} />
        <Lightformer form="rect" intensity={0.8} color={color.claro} position={[0, -5, 6]} scale={[16, 4, 1]} />
      </Environment>
      <Device edition={edition} explode={explode} onBuild={(b) => (build.current = b)} />
      <ContactShadows position={[0, -5.2, 0]} opacity={0.35} scale={30} blur={3} far={14} resolution={512} color={color.maduro} />
      <ScrollCamera progress={progress} explode={explode} compact={compact} />
      <Annotations build={build} overlay={overlay} progress={progress} compact={compact} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- Chapter 06 */

export function ClosingScene({ edition, reduced, onReady }: { edition: Edition; reduced: boolean; onReady?: () => void }) {
  return (
    <Shell camera={[6, -1.2, 64]} fov={28} onReady={onReady}>
      <Drift base={[6, -1.4, 64]} look={[-7, 3.6, 0]} reduced={reduced} amp={0.6} />
      <Reflections edition={edition} />
      <Landscape edition={edition} shadowSize={6} />
      <Device edition={edition} spin={reduced ? 0 : 0.05} />
      <ContactShadows position={[0, GROUND_Y + 0.01, 0]} opacity={0.45} scale={10} blur={2.4} far={6} resolution={256} color={color.oscuro} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- renders */

/** Fixed views used to generate the front and rear renders. */
export function RenderScene({ edition, view, onReady }: { edition: Edition; view: "front" | "rear" | "three-quarter"; onReady?: () => void }) {
  const pos = VIEWS[view].pos;
  return (
    <Shell camera={pos} onReady={onReady}>
      <Reflections edition={edition} />
      <Landscape edition={edition} dust={false} />
      <Device edition={edition} />
      <ContactShadows position={[0, GROUND_Y + 0.01, 0]} opacity={0.5} scale={14} blur={2.2} far={8} resolution={512} color={color.oscuro} />
      <LookAt />
    </Shell>
  );
}
function LookAt() {
  const { camera } = useThree();
  useEffect(() => camera.lookAt(0, 0, 0), [camera]);
  return null;
}

export { explodeSpec };
