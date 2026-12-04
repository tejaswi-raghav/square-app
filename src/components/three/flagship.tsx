"use client";
/* eslint-disable react-hooks/immutability -- three.js scene objects, materials and overlay DOM nodes are mutated imperatively inside the R3F render loop (useFrame), which is how R3F is meant to be driven; nothing here is React state. */
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { color, type Edition } from "@/design/tokens";
import type { PartId } from "@/content/device";
import { anchors, buildPackaging, partT, type DeviceBuild } from "@/three/device";
import { Device } from "./Device";

/** Ground level under the device (its base). */
export const GROUND_Y = -3.2;
type OrbitImpl = React.ComponentRef<typeof OrbitControls>;

/**
 * Transparent canvas: the photographic environment plate is painted behind it in the DOM, so the
 * landscape stays photographic and the device is the only real-time object. Pixel ratio adapts.
 */
function Shell({ children, camera, fov = 26, onReady, alpha = true }: { children: React.ReactNode; camera: [number, number, number]; fov?: number; onReady?: () => void; alpha?: boolean }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: camera, fov, near: 0.3, far: 400 }}
      gl={{ antialias: true, alpha, powerPreference: "high-performance", toneMapping: THREE.AgXToneMapping, toneMappingExposure: 1.05 }}
      onCreated={() => onReady?.()}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}

/** Reflections tuned to each plate: sky above, the sun as a strip, warm ground bounce. */
function Reflections({ edition }: { edition: Edition }) {
  const e = edition.env;
  return (
    <Environment key={edition.code} resolution={128} frames={1}>
      <Lightformer form="rect" intensity={1.4} color={e.zenith} position={[0, 8, 0]} rotation-x={Math.PI / 2} scale={[30, 30, 1]} />
      <Lightformer form="rect" intensity={1.1} color={e.horizon} position={[0, 1, -10]} scale={[40, 5, 1]} />
      <Lightformer form="rect" intensity={3.6} color={e.sun} position={e.sunDir} scale={[2, 9, 1]} />
      <Lightformer form="rect" intensity={0.7} color={e.ground} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[30, 30, 1]} />
    </Environment>
  );
}

/** Key light (the sun of the plate), sky fill and a shadow catcher. Colours and angle ease between editions. */
function Light({ edition, shadowSize = 7, catcher = true }: { edition: Edition; shadowSize?: number; catcher?: boolean }) {
  const sun = useRef<THREE.DirectionalLight>(null);
  const sky = useRef<THREE.HemisphereLight>(null);
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-2.6 * dt);
    const e = edition.env;
    if (sun.current) {
      sun.current.color.lerp(new THREE.Color(e.sun), k);
      sun.current.intensity = THREE.MathUtils.lerp(sun.current.intensity, e.sunIntensity, k);
      sun.current.position.lerp(new THREE.Vector3(...e.sunDir).normalize().multiplyScalar(24), k);
    }
    if (sky.current) {
      sky.current.intensity = THREE.MathUtils.lerp(sky.current.intensity, e.ambient * 2.4, k);
      sky.current.color.lerp(new THREE.Color(e.zenith).lerp(new THREE.Color(color.paper), 0.5), k);
      sky.current.groundColor.lerp(new THREE.Color(e.ground), k);
    }
  });
  return (
    <>
      <hemisphereLight ref={sky} intensity={edition.env.ambient * 2.4} />
      <directionalLight
        ref={sun}
        position={new THREE.Vector3(...edition.env.sunDir).normalize().multiplyScalar(24)}
        intensity={edition.env.sunIntensity}
        color={edition.env.sun}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-radius={6}
        shadow-camera-left={-shadowSize}
        shadow-camera-right={shadowSize}
        shadow-camera-top={shadowSize}
        shadow-camera-bottom={-shadowSize}
      />
      {catcher && (
        <mesh rotation-x={-Math.PI / 2} position={[0, GROUND_Y, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <shadowMaterial transparent opacity={0.32} color={color.oscuro} />
        </mesh>
      )}
      <ContactShadows position={[0, GROUND_Y + 0.005, 0]} opacity={0.55} scale={12} blur={2.4} far={5} resolution={512} color={color.oscuro} />
      <Reflections edition={edition} />
    </>
  );
}

/** Pulls the camera back on tall, narrow screens so the object always fits. */
function Fit({ min = 0.55 }: { min?: number }) {
  useFrame(({ camera, size }) => {
    const zoom = Math.min(1, Math.max(min, size.width / Math.max(1, size.height) / 1.25));
    if (Math.abs(camera.zoom - zoom) > 0.001) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

/* ---------------------------------------------------------------- 01 · hero */

/**
 * The device stands in the plate's foreground, right of centre on wide screens. It turns through a
 * controlled arc, never spinning away from the front, while the camera breathes.
 */
export function HeroScene({ edition, reduced, onReady }: { edition: Edition; reduced: boolean; onReady?: () => void }) {
  const holder = useRef<THREE.Group>(null);
  return (
    <Shell camera={[0, -1, 24]} onReady={onReady}>
      <Fit min={0.6} />
      <Light edition={edition} />
      <HeroFollow holder={holder} reduced={reduced} />
      <group ref={holder}>
        <Device edition={edition} />
      </group>
    </Shell>
  );
}
/** Applies HeroRig's motion to the device holder. */
function HeroFollow({ holder, reduced }: { holder: React.RefObject<THREE.Group | null>; reduced: boolean }) {
  const { camera, size } = useThree();
  const t = useRef(0);
  useFrame((_, dt) => {
    t.current += reduced ? 0 : dt;
    const wide = size.width / size.height > 1.15;
    const g = holder.current;
    if (g) {
      g.position.x = THREE.MathUtils.damp(g.position.x, wide ? 4.4 : 0, 4, dt);
      g.rotation.y = -0.45 + Math.sin(t.current * 0.16) * 0.3;
    }
    camera.position.set(Math.sin(t.current * 0.07) * 1.2, -1.2 + Math.sin(t.current * 0.05) * 0.2, 24);
    camera.lookAt(wide ? 1.4 : 0, wide ? 0.3 : -3.4, 0);
  });
  return null;
}

/* ---------------------------------------------------------------- 04 · editions */

export type View = "three-quarter" | "front" | "rear" | "macro" | "packaging";
export const VIEWS: Record<View, { pos: [number, number, number]; target: [number, number, number] }> = {
  "three-quarter": { pos: [13.5, 1.8, 23], target: [0, 0.6, 0] },
  front: { pos: [0, 0.6, 26], target: [0, 0.6, 0] },
  rear: { pos: [0, 0.6, -26], target: [0, -0.4, 0] },
  macro: { pos: [-1.6, 0.6, 6.2], target: [-0.9, 0, 0.8] },
  packaging: { pos: [10, 2.6, 22], target: [3.4, 0.6, 0] },
};

function ViewRig({ view, controls }: { view: View; controls: React.RefObject<OrbitImpl | null> }) {
  const { camera } = useThree();
  const goal = useRef({ pos: new THREE.Vector3(...VIEWS[view].pos), target: new THREE.Vector3(...VIEWS[view].target), active: true });
  useEffect(() => {
    goal.current = { pos: new THREE.Vector3(...VIEWS[view].pos), target: new THREE.Vector3(...VIEWS[view].target), active: true };
  }, [view]);
  useFrame((_, dt) => {
    const g = goal.current, c = controls.current;
    if (!g.active || !c) return;
    const k = 1 - Math.exp(-3 * dt);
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
  const pack = useMemo(() => buildPackaging(edition), [edition]);
  useFrame((_, dt) => {
    const g = ref.current;
    if (g) g.position.y = THREE.MathUtils.damp(g.position.y, visible ? GROUND_Y + 4.3 : GROUND_Y - 8, 4, dt);
  });
  return (
    <group ref={ref} position={[5.8, GROUND_Y - 8, -1.6]} rotation={[0, -0.32, 0]}>
      <primitive object={pack} />
    </group>
  );
}

/** When the parts separate, ease the camera back so the whole assembly stays in frame. */
function ApartRig({ explode, controls }: { explode: number; controls: React.RefObject<OrbitImpl | null> }) {
  const { camera } = useThree();
  const prev = useRef(explode);
  useEffect(() => {
    const c = controls.current;
    if (!c || prev.current === explode) return;
    const dir = camera.position.clone().sub(c.target);
    const len = dir.length() * (explode > prev.current ? 1.5 : 1 / 1.5);
    prev.current = explode;
    const goal = c.target.clone().add(dir.setLength(len));
    const start = camera.position.clone();
    let t = 0;
    let raf = 0;
    const step = () => {
      t = Math.min(1, t + 0.04);
      camera.position.lerpVectors(start, goal, 1 - (1 - t) ** 3);
      c.target.y = THREE.MathUtils.lerp(c.target.y, explode > 0 ? 2.2 : 0.6, 0.08);
      c.update();
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [explode, camera, controls]);
  return null;
}

/** Product inspection: 360° rotation, zoom, presets, assembly toggle and edition change on one camera. */
export function ConfigScene({ edition, view, explode, onReady }: { edition: Edition; view: View; explode: number; onReady?: () => void }) {
  const controls = useRef<OrbitImpl | null>(null);
  return (
    <Shell camera={VIEWS["three-quarter"].pos} onReady={onReady}>
      <Fit />
      <Light edition={edition} shadowSize={10} />
      <Device edition={edition} explode={explode} />
      <ApartRig explode={explode} controls={controls} />
      <Packaging edition={edition} visible={view === "packaging"} />
      <OrbitControls ref={controls} makeDefault enablePan={false} enableDamping dampingFactor={0.08} minDistance={3} maxDistance={34} minPolarAngle={0.15} maxPolarAngle={Math.PI / 2 + 0.04} zoomSpeed={0.6} />
      <ViewRig view={view} controls={controls} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- 05 · inside */

type Key = { p: number; az: number; el: number; dist: number; target: [number, number, number]; ex: number };
const TAU = Math.PI * 2;

/**
 * The eight-stage choreography (scroll progress 0–1):
 * 1 rotates into view · 2 approach · 3 plates separate · 4 housing separates · 5 internal modules
 * · 6 travel between components · 7 annotations (throughout 5–6) · 8 reassemble.
 */
export const KEYS: Key[] = [
  { p: 0.0, az: -0.6, el: 0.18, dist: 30, target: [0, 0, 0], ex: 0 },
  { p: 0.1, az: 0.6, el: 0.2, dist: 26, target: [0, 0, 0], ex: 0 }, // 1 rotates into view
  { p: 0.2, az: 0.55, el: 0.2, dist: 18, target: [0, 0.2, 0], ex: 0 }, // 2 approach
  { p: 0.3, az: 0.7, el: 0.18, dist: 24, target: [0, 0, 0], ex: 0.32 }, // 3 plates separate
  { p: 0.42, az: 0.62, el: 0.14, dist: 36, target: [0, 1.6, 0], ex: 0.62 }, // 4 housing separates
  { p: 0.52, az: 0.55, el: 0.12, dist: 44, target: [0, 2.2, 0], ex: 1 }, // 5 the column
  { p: 0.58, az: 0.35, el: 0.15, dist: 15, target: [-2, -3.6, 3.8], ex: 1 }, // 6 travel
  { p: 0.63, az: 0.7, el: 0.2, dist: 13, target: [0, 8.2, 0], ex: 1 },
  { p: 0.68, az: 1.0, el: 0.25, dist: 12, target: [0, 2.95, 0.5], ex: 1 },
  { p: 0.73, az: 0.6, el: 0.35, dist: 10, target: [0, 4.5, 0.3], ex: 1 },
  { p: 0.78, az: 0.9, el: 0.3, dist: 11, target: [0, 0.3, 0.5], ex: 1 },
  { p: 0.84, az: 2.64, el: 0.2, dist: 15, target: [1.6, -2.8, -4.2], ex: 1 },
  { p: 0.94, az: 0.6 + TAU, el: 0.2, dist: 28, target: [0, 0.4, 0], ex: 0 }, // 8 reassemble
  { p: 1.0, az: 0.6 + TAU, el: 0.2, dist: 28, target: [0, 0.4, 0], ex: 0 },
];

export const TOUR: Array<{ id: PartId; from: number; to: number }> = [
  { id: "front", from: 0.555, to: 0.605 },
  { id: "mouthpiece", from: 0.605, to: 0.655 },
  { id: "moduleA", from: 0.655, to: 0.705 },
  { id: "moduleB", from: 0.705, to: 0.755 },
  { id: "moduleC", from: 0.755, to: 0.81 },
  { id: "rear", from: 0.81, to: 0.88 },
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

export interface Overlay {
  lines: Partial<Record<PartId, SVGPolylineElement | null>>;
  dots: Partial<Record<PartId, SVGCircleElement | null>>;
  labels: Partial<Record<PartId, HTMLElement | null>>;
}

export interface InspectState {
  /** "scroll" follows the page; "inspect" hands the camera to the visitor. */
  mode: "scroll" | "inspect";
  /** Explode amount while inspecting (0 assembled, 1 exploded). */
  explode: number;
  /** Part the camera is asked to frame while inspecting. */
  focus: PartId | null;
}

function ScrollCamera({ progress, explode, state, compact }: { progress: React.RefObject<number>; explode: React.RefObject<number>; state: React.RefObject<InspectState>; compact: boolean }) {
  const { camera } = useThree();
  const cur = useRef(sample(0));
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.filmOffset = compact ? 0 : 3;
    cam.updateProjectionMatrix();
  }, [camera, compact]);
  useFrame((_, dt) => {
    if (state.current.mode === "inspect") {
      explode.current = state.current.explode;
      return;
    }
    const s = sample(progress.current ?? 0);
    const k = 1 - Math.exp(-6 * dt);
    const c = cur.current;
    c.az += (s.az - c.az) * k;
    c.el += (s.el - c.el) * k;
    const tour = s.p > 0.55 && s.p < 0.9;
    const want = s.dist * (tour ? (compact ? 1.3 : 1.18) : 1);
    c.dist += (want - c.dist) * k;
    for (let i = 0; i < 3; i++) c.target[i] += (s.target[i] - c.target[i]) * k;
    explode.current = s.ex;
    const t = new THREE.Vector3(...c.target);
    camera.position.set(t.x + Math.sin(c.az) * Math.cos(c.el) * c.dist, t.y + Math.sin(c.el) * c.dist, t.z + Math.cos(c.az) * Math.cos(c.el) * c.dist);
    camera.lookAt(t);
  });
  return null;
}

/** In inspect mode the visitor orbits; asking to focus a part glides the target to it. */
function InspectControls({ state, build }: { state: React.RefObject<InspectState>; build: React.RefObject<DeviceBuild | null> }) {
  const controls = useRef<OrbitImpl | null>(null);
  const { camera } = useThree();
  const last = useRef<string | null>("init");
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const c = controls.current;
    if (!c) return;
    const on = state.current.mode === "inspect";
    c.enabled = on;
    if (!on) {
      last.current = "init";
      return;
    }
    if (last.current === "init") {
      c.target.set(0, state.current.explode > 0.5 ? 2 : 0, 0);
      last.current = null;
    }
    const f = state.current.focus;
    const b = build.current;
    if (f && b) {
      v.set(...anchors[f]).add(b.parts[f].position);
      b.root.parent?.localToWorld(v);
      c.target.lerp(v, 1 - Math.exp(-4 * dt));
      if (last.current !== f) {
        const dir = camera.position.clone().sub(c.target).normalize();
        camera.position.copy(v.clone().add(dir.multiplyScalar(11)));
        last.current = f;
      }
    }
    c.update();
  });
  return <OrbitControls ref={controls} enabled={false} enablePan={false} enableDamping dampingFactor={0.08} minDistance={4} maxDistance={60} />;
}

/** Thin annotation lines to a right-hand column, updated per frame from projected anchors. */
function Annotations({ build, overlay, progress, state, compact }: { build: React.RefObject<DeviceBuild | null>; overlay: React.RefObject<Overlay>; progress: React.RefObject<number>; state: React.RefObject<InspectState>; compact: boolean }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const b = build.current, o = overlay.current;
    if (!b || !o) return;
    const inspecting = state.current.mode === "inspect";
    const p = progress.current ?? 0;
    const ex = inspecting ? state.current.explode : sample(p).ex;
    const active = inspecting ? state.current.focus : activeAt(p);
    const show = inspecting ? ex > 0.5 : p > 0.4 && p < 0.9;
    const rows: Array<{ id: PartId; x: number; y: number; on: boolean }> = [];
    for (const id of Object.keys(anchors) as PartId[]) {
      const part = b.parts[id];
      if (!part) continue;
      v.set(...anchors[id]).add(part.position);
      b.root.parent?.localToWorld(v);
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width, y = (-v.y * 0.5 + 0.5) * size.height;
      const sep = partT(id, ex) > 0.6 || id === "frame";
      const inView = v.z < 1 && x > -40 && x < size.width + 40 && y > -40 && y < size.height + 40;
      rows.push({ id, x, y, on: show && sep && inView && (compact ? active === id : true) });
    }
    const colW = compact ? 0 : Math.min(290, size.width * 0.21);
    const col = rows.filter((r) => r.on).sort((a, b) => a.y - b.y);
    const gap = Math.min(64, (size.height - 160) / Math.max(1, col.length));
    const ys: number[] = [];
    let last = 100 - gap;
    for (const r of col) ys.push((last = Math.max(r.y, last + gap)));
    const over = (ys[ys.length - 1] ?? 0) - (size.height - 80);
    if (over > 0) for (let i = 0; i < ys.length; i++) ys[i] = Math.max(100 + i * gap, ys[i] - over);
    const lx = size.width - 28 - colW;
    col.forEach((r, i) => {
      const ly = ys[i];
      const label = o.labels[r.id], line = o.lines[r.id], dot = o.dots[r.id];
      const isActive = active === r.id;
      if (label) {
        label.style.opacity = active && !isActive ? "0.22" : "1";
        label.dataset.active = String(isActive);
        if (!compact) {
          label.style.transform = `translate(${lx + 10}px, ${ly - 12}px)`;
          label.style.width = `${colW}px`;
        }
      }
      line?.setAttribute("points", compact ? "" : `${lx},${ly} ${lx - 18},${ly} ${r.x},${r.y}`);
      line?.setAttribute("opacity", active && !isActive ? "0.15" : "0.85");
      dot?.setAttribute("cx", String(r.x));
      dot?.setAttribute("cy", String(r.y));
      dot?.setAttribute("opacity", "1");
    });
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

/** The exploded assembly on a studio sweep, tilted like a drawing-board layout, with AO and grain. */
export function InsideScene({
  edition,
  progress,
  overlay,
  state,
  compact,
  quality = "high",
  onReady,
}: {
  edition: Edition;
  progress: React.RefObject<number>;
  overlay: React.RefObject<Overlay>;
  state: React.RefObject<InspectState>;
  compact: boolean;
  quality?: "high" | "low";
  onReady?: () => void;
}) {
  const explode = useRef(0);
  const build = useRef<DeviceBuild | null>(null);
  return (
    <Shell camera={[12, 4, 26]} fov={28} onReady={onReady}>
      <Fit min={0.5} />
      {/* Lit as the street is lit: low sun from the right and behind, warm sand bounce, cool sky fill. */}
      <hemisphereLight intensity={0.75} color={color.paper} groundColor={color.maduro} />
      <directionalLight position={[14, 10, -6]} intensity={3.4} color={color.paper} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={14} shadow-camera-bottom={-12} />
      <directionalLight position={[-10, 6, 12]} intensity={0.9} color={color.claro} />
      <directionalLight position={[0, -8, 6]} intensity={0.5} color={color.coloradoClaro} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.6} color={color.paper} position={[10, 6, -4]} rotation-y={-Math.PI / 3} scale={[3, 12, 1]} />
        <Lightformer form="rect" intensity={1.0} color={color.claro} position={[-6, 8, 8]} scale={[12, 6, 1]} />
        <Lightformer form="rect" intensity={0.9} color={color.coloradoClaro} position={[0, -6, 4]} rotation-x={-Math.PI / 2} scale={[20, 20, 1]} />
      </Environment>
      <group rotation-z={compact ? 0 : -0.12}>
        <Device edition={edition} explode={explode} onBuild={(b) => (build.current = b)} />
      </group>
      {/* Dust hanging in the light, as in the street. */}
      <Sparkles count={quality === "high" ? 70 : 30} scale={[34, 26, 18]} size={2.2} speed={0.18} opacity={0.45} color={color.claro} noise={0.6} />
      <ContactShadows position={[0, -5.6, 0]} opacity={0.5} scale={30} blur={2.6} far={5} resolution={512} color={color.oscuro} />
      <ScrollCamera progress={progress} explode={explode} state={state} compact={compact} />
      <InspectControls state={state} build={build} />
      <Annotations build={build} overlay={overlay} progress={progress} state={state} compact={compact} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- renders */

/** Fixed views for the product stills (transparent background, composited onto the plates later). */
export function RenderScene({ edition, view, onReady }: { edition: Edition; view: "front" | "rear" | "three-quarter"; onReady?: () => void }) {
  return (
    <Shell camera={VIEWS[view].pos} onReady={onReady}>
      <Light edition={edition} catcher={false} />
      <Device edition={edition} />
      <LookAt />
    </Shell>
  );
}
function LookAt() {
  const { camera } = useThree();
  useEffect(() => camera.lookAt(0, 0.2, 0), [camera]);
  return null;
}
